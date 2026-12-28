#!/usr/bin/env node
// Coleta pontual do Search Console: 90 dias por dia, página, consulta, país e aparelho.
// Só leitura. Usa a mesma conta de serviço do dados-semana. Saída: relatorios/dados/gsc-historico-<data>.json
import { mkdir, writeFile } from 'node:fs/promises';
import { readFileSync } from 'node:fs';
import { createSign } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITE = process.env.GSC_SITE_URL || 'sc-domain:ciadosbichinhos.com.br';
const b64 = (x) => Buffer.from(x).toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');

async function token() {
  const key = JSON.parse(readFileSync(process.env.GOOGLE_SERVICE_ACCOUNT_KEY_FILE, 'utf8'));
  const now = Math.floor(Date.now() / 1000);
  const u = `${b64(JSON.stringify({ alg: 'RS256', typ: 'JWT' }))}.${b64(JSON.stringify({
    iss: key.client_email, scope: 'https://www.googleapis.com/auth/webmasters.readonly',
    aud: 'https://oauth2.googleapis.com/token', iat: now, exp: now + 3600 }))}`;
  const s = createSign('RSA-SHA256'); s.update(u); s.end();
  const r = await fetch('https://oauth2.googleapis.com/token', { method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion: `${u}.${b64(s.sign(key.private_key))}` }) });
  if (!r.ok) throw new Error(`OAuth HTTP ${r.status}`);
  return (await r.json()).access_token;
}

const iso = (d) => d.toISOString().slice(0, 10);
const daysAgo = (n) => { const d = new Date(); d.setUTCDate(d.getUTCDate() - n); return d; };
const fim = iso(daysAgo(3));
const ini = iso(daysAgo(92));
const t = await token();

async function q(dimensions, startDate = ini, endDate = fim, rowLimit = 5000) {
  const r = await fetch(`https://searchconsole.googleapis.com/webmasters/v3/sites/${encodeURIComponent(SITE)}/searchAnalytics/query`, {
    method: 'POST', headers: { Authorization: `Bearer ${t}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ startDate, endDate, dimensions, rowLimit, dataState: 'final' }) });
  if (!r.ok) throw new Error(`GSC HTTP ${r.status} ${await r.text()}`);
  return (await r.json()).rows || [];
}
const fmt = (rows) => rows.map((x) => ({ k: x.keys, clicks: x.clicks, impressions: x.impressions, ctr: x.ctr, position: x.position }));

const out = { gerado_em: new Date().toISOString(), janela: [ini, fim], site: SITE };
out.por_dia = fmt(await q(['date']));
out.por_pagina = fmt(await q(['page']));
out.por_consulta = fmt(await q(['query']));
out.por_pagina_e_consulta = fmt(await q(['page', 'query']));
out.por_pais = fmt(await q(['country']));
out.por_aparelho = fmt(await q(['device']));
out.ultimos_28 = { janela: [iso(daysAgo(31)), fim], total: fmt(await q([], iso(daysAgo(31)), fim)) };
await mkdir(path.join(ROOT, 'relatorios/dados'), { recursive: true });
const arq = path.join(ROOT, `relatorios/dados/gsc-historico-${iso(new Date())}.json`);
await writeFile(arq, JSON.stringify(out, null, 1));
console.log('ok', arq, out.por_dia.length, 'dias;', out.por_consulta.length, 'consultas;', out.por_pagina.length, 'páginas');
