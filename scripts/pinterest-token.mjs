#!/usr/bin/env node
// Troca de tokens OAuth do Pinterest (API v5). Roda só no GitHub Actions.
// Uso:
//   node scripts/pinterest-token.mjs code     (usa PINTEREST_AUTH_CODE: primeira autorização)
//   node scripts/pinterest-token.mjs refresh  (usa PINTEREST_REFRESH_TOKEN: toda semana)
// Lê PINTEREST_APP_ID e PINTEREST_APP_SECRET. Grava os tokens novos em
// $RUNNER_TEMP/pinterest-access-token e $RUNNER_TEMP/pinterest-refresh-token
// (nunca imprime os valores; o workflow mascara e salva o refresh token como secret).
import { writeFile } from 'node:fs/promises';
import path from 'node:path';

const REDIRECT_URI = 'https://ciadosbichinhos.com.br/';
const mode = process.argv[2];
const { PINTEREST_APP_ID: id, PINTEREST_APP_SECRET: secret } = process.env;
if (!id || !secret) throw new Error('Faltam PINTEREST_APP_ID e/ou PINTEREST_APP_SECRET');

const body = new URLSearchParams();
if (mode === 'code') {
  const code = (process.env.PINTEREST_AUTH_CODE || '').trim();
  if (!code) throw new Error('Falta PINTEREST_AUTH_CODE');
  body.set('grant_type', 'authorization_code');
  body.set('code', code);
  body.set('redirect_uri', REDIRECT_URI);
} else if (mode === 'refresh') {
  const rt = process.env.PINTEREST_REFRESH_TOKEN;
  if (!rt) throw new Error('Falta PINTEREST_REFRESH_TOKEN');
  body.set('grant_type', 'refresh_token');
  body.set('refresh_token', rt);
} else {
  throw new Error('Modo deve ser "code" ou "refresh"');
}

const res = await fetch('https://api.pinterest.com/v5/oauth/token', {
  method: 'POST',
  headers: {
    Authorization: 'Basic ' + Buffer.from(`${id}:${secret}`).toString('base64'),
    'Content-Type': 'application/x-www-form-urlencoded',
  },
  body,
});
const data = await res.json().catch(() => ({}));
if (!res.ok || !data.access_token) {
  throw new Error(`Pinterest recusou a troca de token (HTTP ${res.status}): ${data.message || data.error || 'sem detalhe'}`);
}
const dir = process.env.RUNNER_TEMP || '/tmp';
await writeFile(path.join(dir, 'pinterest-access-token'), data.access_token, { mode: 0o600 });
if (data.refresh_token) {
  await writeFile(path.join(dir, 'pinterest-refresh-token'), data.refresh_token, { mode: 0o600 });
}
const dias = (s) => (s ? `${Math.round(s / 86400)} dias` : '?');
console.log(
  `[pinterest-token] ok (${mode}). Access token vale ${dias(data.expires_in)}; ` +
    (data.refresh_token ? `refresh token novo vale ${dias(data.refresh_token_expires_in)}.` : 'sem refresh token novo.') +
    ` Escopos: ${data.scope || '?'}`
);
