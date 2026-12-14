#!/usr/bin/env node
// Coleta dados semanais do blog (Search Console, GA4, Cloudflare Web Analytics) para o /semana.
// Nunca inventa números: fonte não configurada ou que falhe é registrada como tal, e o
// script segue coletando as outras. Não usa nenhuma chamada a modelo de IA — só HTTP puro.

import { mkdir, writeFile, readdir } from 'node:fs/promises';
import { readFileSync, existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createSign } from 'node:crypto';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

try {
  process.loadEnvFile(path.join(ROOT, '.env'));
} catch {
  // sem .env — segue só com variáveis já exportadas no ambiente, se houver
}

const OUT_DIR = path.join(ROOT, 'relatorios/dados');
const SITE_DOMAIN = 'ciadosbichinhos.com.br';
// Página de post: /blog/<slug>/ — exclui a lista /blog/ em si.
const IS_POST_URL = /\/blog\/[^/]+\/$/;
// Quantas consultas trazer no ranking geral (era 10 até 06/12/2026; com 10, o top cobria só ~9% das impressões).
const TOP_QUERIES = 50;
const GSC_SITE_URL = process.env.GSC_SITE_URL || `sc-domain:${SITE_DOMAIN}`;

// Termos que marcam uma busca como local (Brasília/DF). Sintaxe RE2 do Search Console.
// Ficaram de fora termos ambíguos num blog pet, como "guará" (lobo-guará).
const LOCAL_QUERY_REGEX =
  'bras[ií]lia|distrito federal|\\bdf\\b|\\bgdf\\b|asa (sul|norte)|lago (sul|norte)|[aá]guas claras|taguatinga|plano piloto|ceil[aâ]ndia|vicente pires|park way|' +
  // Lugares e serviços locais que os posts cobrem e que aparecem sem "Brasília" na busca (incluídos em 06/12/2026).
  'parque da cidade|[aá]gua mineral|parque nacional|metr[ôo]|eix[ãa]o|parano[aá]|parc[ãa]o|sepan|hvep|agenda df';

// ---------- datas ----------

function isoDate(d) {
  return d.toISOString().slice(0, 10);
}

function daysAgo(n) {
  const d = new Date();
  d.setUTCDate(d.getUTCDate() - n);
  return d;
}

const TODAY = isoDate(new Date());

// Search Console tem atraso de dados de ~2-3 dias; usamos 3 como fim da janela "atual".
const GSC_DELAY_DAYS = 3;
const gscCurrentEnd = isoDate(daysAgo(GSC_DELAY_DAYS));
const gscCurrentStart = isoDate(daysAgo(GSC_DELAY_DAYS + 6));
const gscPrevEnd = isoDate(daysAgo(GSC_DELAY_DAYS + 7));
const gscPrevStart = isoDate(daysAgo(GSC_DELAY_DAYS + 13));

// GA4 e Cloudflare: últimos 7 dias corridos (até ontem) e os 7 anteriores.
const recentEnd = isoDate(daysAgo(1));
const recentStart = isoDate(daysAgo(7));
const prevEnd = isoDate(daysAgo(8));
const prevStart = isoDate(daysAgo(14));

// ---------- auth Google (service account, JWT assinado na mão — sem dependências) ----------

function base64url(input) {
  const buf = Buffer.isBuffer(input) ? input : Buffer.from(input);
  return buf.toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

async function getGoogleAccessToken(scope) {
  const keyFilePath = process.env.GOOGLE_SERVICE_ACCOUNT_KEY_FILE;
  const key = JSON.parse(readFileSync(keyFilePath, 'utf8'));
  const now = Math.floor(Date.now() / 1000);
  const header = { alg: 'RS256', typ: 'JWT' };
  const claims = {
    iss: key.client_email,
    scope,
    aud: 'https://oauth2.googleapis.com/token',
    iat: now,
    exp: now + 3600,
  };
  const unsigned = `${base64url(JSON.stringify(header))}.${base64url(JSON.stringify(claims))}`;
  const signer = createSign('RSA-SHA256');
  signer.update(unsigned);
  signer.end();
  const signature = base64url(signer.sign(key.private_key));
  const jwt = `${unsigned}.${signature}`;

  const res = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion: jwt,
    }),
  });
  if (!res.ok) throw new Error(`token OAuth falhou: HTTP ${res.status} ${await res.text()}`);
  const data = await res.json();
  return data.access_token;
}

// ---------- Search Console ----------

async function fetchSearchConsole() {
  const token = await getGoogleAccessToken('https://www.googleapis.com/auth/webmasters.readonly');

  async function query(startDate, endDate, dimensions, rowLimit = 10, dimensionFilterGroups) {
    const res = await fetch(
      `https://searchconsole.googleapis.com/webmasters/v3/sites/${encodeURIComponent(GSC_SITE_URL)}/searchAnalytics/query`,
      {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          startDate,
          endDate,
          dimensions,
          rowLimit,
          ...(dimensionFilterGroups ? { dimensionFilterGroups } : {}),
        }),
      }
    );
    if (!res.ok) throw new Error(`HTTP ${res.status} ${await res.text()}`);
    return res.json();
  }

  function totalsFrom(resp) {
    const row = resp.rows?.[0];
    return row
      ? { clicks: row.clicks, impressions: row.impressions, ctr: row.ctr, position: row.position }
      : { clicks: 0, impressions: 0, ctr: 0, position: 0 };
  }

  const localFilter = [
    { filters: [{ dimension: 'query', operator: 'includingRegex', expression: LOCAL_QUERY_REGEX }] },
  ];

  const [totalsCurrent, totalsPrev, pages, queries, localCurrent, localPrev, localQueries, pageQueries] = await Promise.all([
    query(gscCurrentStart, gscCurrentEnd, []),
    query(gscPrevStart, gscPrevEnd, []),
    query(gscCurrentStart, gscCurrentEnd, ['page'], 1000),
    query(gscCurrentStart, gscCurrentEnd, ['query'], 1000),
    query(gscCurrentStart, gscCurrentEnd, [], 1, localFilter),
    query(gscPrevStart, gscPrevEnd, [], 1, localFilter),
    query(gscCurrentStart, gscCurrentEnd, ['query'], 20, localFilter),
    query(gscCurrentStart, gscCurrentEnd, ['page', 'query'], 1000),
  ]);

  // Consultas por página: as 3 consultas com mais impressões de cada página (mostra de onde vem cada clique).
  const porPagina = new Map();
  for (const r of pageQueries.rows || []) {
    const [pagina, consulta] = r.keys;
    if (!porPagina.has(pagina)) porPagina.set(pagina, []);
    porPagina.get(pagina).push({ consulta, clicks: r.clicks, impressions: r.impressions, position: r.position });
  }
  const consultasPorPagina = [...porPagina.entries()].map(([pagina, cs]) => ({
    pagina,
    consultas: cs.sort((a, b) => b.impressions - a.impressions).slice(0, 3),
  }));

  const paginas = (pages.rows || []).map((r) => ({
    pagina: r.keys[0],
    clicks: r.clicks,
    impressions: r.impressions,
    ctr: r.ctr,
    position: r.position,
  }));

  return {
    janela: { atual: [gscCurrentStart, gscCurrentEnd], anterior: [gscPrevStart, gscPrevEnd] },
    atraso_dados_dias: GSC_DELAY_DAYS,
    totais: { atual: totalsFrom(totalsCurrent), anterior: totalsFrom(totalsPrev) },
    paginas_com_impressao: paginas,
    posts_com_impressao: paginas.filter((p) => IS_POST_URL.test(p.pagina)).length,
    // A API ordena por cliques; com quase nenhum clique a ordem fica arbitrária. Ordena por impressões e corta no top.
    top_consultas: [...(queries.rows || [])].sort((a, b) => b.impressions - a.impressions).slice(0, TOP_QUERIES).map((r) => ({
      consulta: r.keys[0],
      clicks: r.clicks,
      impressions: r.impressions,
      ctr: r.ctr,
      position: r.position,
    })),
    consultas_por_pagina: consultasPorPagina,
    buscas_locais: {
      regex: LOCAL_QUERY_REGEX,
      totais: { atual: totalsFrom(localCurrent), anterior: totalsFrom(localPrev) },
      consultas: (localQueries.rows || []).map((r) => ({
        consulta: r.keys[0],
        clicks: r.clicks,
        impressions: r.impressions,
        position: r.position,
      })),
    },
  };
}

// ---------- Indexação (URL Inspection API) ----------
// Inspeciona cada URL do sitemap publicado. "Indexada" = veredito PASS do Google.
// Cota da API: 2.000 inspeções/dia por propriedade — o sitemap cabe com folga.

async function fetchSitemapUrls() {
  async function locs(url) {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`sitemap ${url}: HTTP ${res.status}`);
    const xml = await res.text();
    return [...xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)].map((m) => m[1]);
  }
  const index = await locs(`https://${SITE_DOMAIN}/sitemap-index.xml`);
  const nested = await Promise.all(index.filter((u) => u.endsWith('.xml')).map(locs));
  return [...new Set(nested.flat())];
}

async function fetchIndexacao() {
  const token = await getGoogleAccessToken('https://www.googleapis.com/auth/webmasters.readonly');
  const urls = await fetchSitemapUrls();
  if (urls.length === 0) throw new Error('sitemap sem URLs');

  async function inspect(url) {
    // A API às vezes devolve 5xx/429 passageiro numa URL isolada: tenta de novo antes de desistir.
    let res;
    for (let tentativa = 1; tentativa <= 4; tentativa++) {
      res = await fetch('https://searchconsole.googleapis.com/v1/urlInspection/index:inspect', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ inspectionUrl: url, siteUrl: GSC_SITE_URL, languageCode: 'pt-BR' }),
      });
      if (res.ok || !(res.status >= 500 || res.status === 429) || tentativa === 4) break;
      await new Promise((r) => setTimeout(r, 2000 * 2 ** (tentativa - 1)));
    }
    if (!res.ok) throw new Error(`inspeção de ${url}: HTTP ${res.status} ${await res.text()}`);
    const r = (await res.json()).inspectionResult?.indexStatusResult || {};
    return {
      url,
      indexada: r.verdict === 'PASS',
      veredito: r.verdict || null,
      situacao: r.coverageState || null,
      ultimo_rastreamento: r.lastCrawlTime || null,
    };
  }

  const resultados = [];
  const CONCORRENCIA = 4;
  for (let i = 0; i < urls.length; i += CONCORRENCIA) {
    resultados.push(...(await Promise.all(urls.slice(i, i + CONCORRENCIA).map(inspect))));
  }

  const posts = resultados.filter((r) => IS_POST_URL.test(r.url));
  const porSituacao = {};
  for (const r of resultados) {
    const k = r.situacao || 'sem informação';
    porSituacao[k] = (porSituacao[k] || 0) + 1;
  }

  return {
    total: resultados.length,
    indexadas: resultados.filter((r) => r.indexada).length,
    posts_total: posts.length,
    posts_indexados: posts.filter((r) => r.indexada).length,
    por_situacao: porSituacao,
    urls: resultados,
  };
}

// Última coleta salva antes de hoje com indexação ok, para comparar semana a semana.
async function previousIndexacao() {
  let files;
  try {
    files = await readdir(OUT_DIR);
  } catch {
    return null;
  }
  const candidatos = files
    .filter((f) => /^\d{4}-\d{2}-\d{2}\.json$/.test(f) && f < `${TODAY}.json`)
    .sort()
    .reverse();
  for (const f of candidatos) {
    try {
      const data = JSON.parse(readFileSync(path.join(OUT_DIR, f), 'utf8'));
      if (data.indexacao?.status === 'ok') {
        const { total, indexadas, posts_total, posts_indexados } = data.indexacao.dados;
        return { data: f.replace('.json', ''), total, indexadas, posts_total, posts_indexados };
      }
    } catch {
      // arquivo antigo ilegível — ignora e tenta o próximo
    }
  }
  return null;
}

// ---------- GA4 ----------

async function fetchGA4() {
  const propertyId = process.env.GA4_PROPERTY_ID;
  const token = await getGoogleAccessToken('https://www.googleapis.com/auth/analytics.readonly');

  async function runReport(startDate, endDate, dimensions, metrics, dimensionFilter) {
    const res = await fetch(`https://analyticsdata.googleapis.com/v1beta/properties/${propertyId}:runReport`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        dateRanges: [{ startDate, endDate }],
        dimensions: dimensions.map((name) => ({ name })),
        metrics: metrics.map((name) => ({ name })),
        ...(dimensionFilter ? { dimensionFilter } : {}),
        limit: 50,
      }),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status} ${await res.text()}`);
    return res.json();
  }

  function totalsFrom(resp) {
    const row = resp.rows?.[0];
    return row
      ? { usuarios: Number(row.metricValues[0].value), sessoes: Number(row.metricValues[1].value) }
      : { usuarios: 0, sessoes: 0 };
  }

  const [totalsCurrent, totalsPrev, affiliateClicks] = await Promise.all([
    runReport(recentStart, recentEnd, [], ['activeUsers', 'sessions']),
    runReport(prevStart, prevEnd, [], ['activeUsers', 'sessions']),
    runReport(recentStart, recentEnd, ['pagePath'], ['eventCount'], {
      filter: { fieldName: 'eventName', stringFilter: { value: 'affiliate_click' } },
    }),
  ]);

  return {
    janela: { atual: [recentStart, recentEnd], anterior: [prevStart, prevEnd] },
    totais: { atual: totalsFrom(totalsCurrent), anterior: totalsFrom(totalsPrev) },
    cliques_afiliado_por_pagina: (affiliateClicks.rows || []).map((r) => ({
      pagina: r.dimensionValues[0].value,
      cliques: Number(r.metricValues[0].value),
    })),
  };
}

// ---------- Cloudflare Web Analytics ----------
// Os dados de RUM/Web Analytics só existem no schema GraphQL sob `viewer.accounts(...)`
// (não sob `viewer.zones(...)`), filtrados por requestHost — confirmado via introspecção
// contra a API real. O accountTag é obtido a partir do zoneTag via REST, então o Mário só
// precisa configurar CLOUDFLARE_API_TOKEN e CLOUDFLARE_ZONE_ID (sem credencial extra).

async function fetchCloudflare() {
  const token = process.env.CLOUDFLARE_API_TOKEN;
  const zoneTag = process.env.CLOUDFLARE_ZONE_ID;

  async function cfFetch(url, opts = {}) {
    const res = await fetch(url, {
      ...opts,
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json', ...(opts.headers || {}) },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status} ${await res.text()}`);
    return res.json();
  }

  const zoneInfo = await cfFetch(`https://api.cloudflare.com/client/v4/zones/${zoneTag}`);
  const accountTag = zoneInfo.result?.account?.id;
  if (!accountTag) throw new Error('não foi possível obter o accountTag a partir da zona');

  async function query(since, until) {
    const gql = `
      query ($accountTag: String!, $requestHost: String!, $since: Time!, $until: Time!) {
        viewer {
          accounts(filter: { accountTag: $accountTag }) {
            total: rumPageloadEventsAdaptiveGroups(
              limit: 100
              filter: { requestHost: $requestHost, datetime_geq: $since, datetime_leq: $until }
            ) {
              sum { visits }
            }
            topPaths: rumPageloadEventsAdaptiveGroups(
              limit: 10
              orderBy: [sum_visits_DESC]
              filter: { requestHost: $requestHost, datetime_geq: $since, datetime_leq: $until }
            ) {
              sum { visits }
              dimensions { requestPath }
            }
          }
        }
      }`;
    const data = await cfFetch('https://api.cloudflare.com/client/v4/graphql', {
      method: 'POST',
      body: JSON.stringify({ query: gql, variables: { accountTag, requestHost: SITE_DOMAIN, since, until } }),
    });
    if (data.errors && data.errors.length) throw new Error(JSON.stringify(data.errors));
    return data.data.viewer.accounts[0];
  }

  function sumVisits(account) {
    return (account.total || []).reduce((acc, g) => acc + (g.sum?.visits || 0), 0);
  }

  const [current, prev] = await Promise.all([
    query(`${recentStart}T00:00:00Z`, `${recentEnd}T23:59:59Z`),
    query(`${prevStart}T00:00:00Z`, `${prevEnd}T23:59:59Z`),
  ]);

  return {
    janela: { atual: [recentStart, recentEnd], anterior: [prevStart, prevEnd] },
    visitas: { atual: sumVisits(current), anterior: sumVisits(prev) },
    top_paginas: (current.topPaths || []).map((g) => ({
      pagina: g.dimensions?.requestPath,
      visitas: g.sum?.visits,
    })),
  };
}

// ---------- Pinterest (API v5, conta do Mário) ----------
// PINTEREST_ACCESS_TOKEN vem do passo "Renovar token do Pinterest" do workflow
// (scripts/pinterest-token.mjs). Os números do Pinterest chegam com atraso de 1-2 dias.

async function fetchPinterest() {
  const token = process.env.PINTEREST_ACCESS_TOKEN;
  const METRICS = ['IMPRESSION', 'SAVE', 'PIN_CLICK', 'OUTBOUND_CLICK', 'ENGAGEMENT'];

  async function pFetch(pathAndQuery) {
    const res = await fetch(`https://api.pinterest.com/v5${pathAndQuery}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status} em ${pathAndQuery.split('?')[0]}: ${(await res.text()).slice(0, 300)}`);
    return res.json();
  }

  async function totals(start, end) {
    const q = new URLSearchParams({ start_date: start, end_date: end, metric_types: METRICS.join(',') });
    const data = await pFetch(`/user_account/analytics?${q}`);
    const s = data?.all?.summary_metrics || data?.ALL?.summary_metrics || {};
    return {
      impressoes: s.IMPRESSION ?? 0,
      salvamentos: s.SAVE ?? 0,
      cliques_no_pin: s.PIN_CLICK ?? 0,
      cliques_para_o_site: s.OUTBOUND_CLICK ?? 0,
      engajamento: s.ENGAGEMENT ?? 0,
    };
  }

  const [atual, anterior] = await Promise.all([totals(recentStart, recentEnd), totals(prevStart, prevEnd)]);

  let top_pins = [];
  let top_pins_erro;
  try {
    const q = new URLSearchParams({
      start_date: recentStart,
      end_date: recentEnd,
      sort_by: 'IMPRESSION',
      num_of_pins: '25',
      metric_types: METRICS.join(','),
    });
    const data = await pFetch(`/user_account/analytics/top_pins?${q}`);
    const pins = (data.pins || []).slice(0, 15);
    top_pins = await Promise.all(
      pins.map(async (p) => {
        let titulo = '';
        let link = '';
        try {
          const info = await pFetch(`/pins/${p.pin_id}`);
          titulo = info.title || '';
          link = info.link || '';
        } catch {
          /* sem detalhe do pin */
        }
        const m = p.metrics || {};
        return {
          pin_id: p.pin_id,
          titulo,
          link: link.replace(/^https?:\/\/(www\.)?ciadosbichinhos\.com\.br/, ''),
          impressoes: m.IMPRESSION ?? 0,
          salvamentos: m.SAVE ?? 0,
          cliques_para_o_site: m.OUTBOUND_CLICK ?? 0,
        };
      })
    );
  } catch (err) {
    top_pins_erro = err.message;
  }

  return {
    janela: { atual: [recentStart, recentEnd], anterior: [prevStart, prevEnd] },
    totais: { atual, anterior },
    top_pins,
    ...(top_pins_erro ? { top_pins_erro } : {}),
  };
}

// ---------- orquestração ----------

async function collectSource(requiredVars, fetchFn, extraCheck) {
  const missing = requiredVars.filter((v) => !process.env[v]);
  if (missing.length > 0) {
    return { status: 'nao_configurado', faltando: missing };
  }
  if (extraCheck) {
    const extraProblem = extraCheck();
    if (extraProblem) return { status: 'nao_configurado', faltando: [extraProblem] };
  }
  try {
    const dados = await fetchFn();
    return { status: 'ok', dados };
  } catch (err) {
    return { status: 'erro', mensagem: err.message };
  }
}

function pct(atual, anterior) {
  if (!anterior) return atual ? '+∞%' : '0%';
  const v = ((atual - anterior) / anterior) * 100;
  return `${v >= 0 ? '+' : ''}${v.toFixed(1)}%`;
}

function tableRows(rows, cols) {
  if (!rows || rows.length === 0) return '_sem dados_';
  const header = `| ${cols.map((c) => c.label).join(' | ')} |`;
  const sep = `| ${cols.map(() => '---').join(' | ')} |`;
  const body = rows.map((r) => `| ${cols.map((c) => r[c.key] ?? '').join(' | ')} |`).join('\n');
  return [header, sep, body].join('\n');
}

function statusLine(src) {
  return `- Status: ${src.status === 'nao_configurado' ? `não configurado (faltando: ${src.faltando.join(', ')})` : `erro — ${src.mensagem}`}`;
}

function ratio(n, total) {
  return total ? `${n}/${total} (${((n / total) * 100).toFixed(0)}%)` : `${n}/${total}`;
}

function buildResumoMarkdown(date, full) {
  const lines = [`# Resumo semanal — ${date}`, ''];

  // Indexação — métrica principal
  lines.push('## Indexação no Google (métrica principal)');
  const idx = full.indexacao;
  if (idx.status !== 'ok') {
    lines.push(statusLine(idx));
  } else {
    const d = idx.dados;
    const ant = full.indexacao_anterior;
    lines.push(`- URLs do sitemap indexadas: ${ratio(d.indexadas, d.total)}`);
    lines.push(`- Posts indexados: ${ratio(d.posts_indexados, d.posts_total)}`);
    if (ant) {
      lines.push(
        `- Coleta anterior (${ant.data}): URLs ${ratio(ant.indexadas, ant.total)}, posts ${ratio(ant.posts_indexados, ant.posts_total)}`
      );
    } else {
      lines.push('- Coleta anterior: nenhuma ainda — esta é a linha de base.');
    }
    lines.push('', '### Por situação no Google');
    lines.push(
      tableRows(
        Object.entries(d.por_situacao)
          .sort((a, b) => b[1] - a[1])
          .map(([situacao, qtd]) => ({ situacao, qtd })),
        [
          { key: 'situacao', label: 'Situação' },
          { key: 'qtd', label: 'URLs' },
        ]
      )
    );
    const naoIndexadas = d.urls.filter((u) => !u.indexada);
    if (naoIndexadas.length > 0) {
      lines.push('', '### URLs ainda não indexadas');
      lines.push(
        tableRows(
          naoIndexadas.map((u) => ({
            url: u.url.replace(`https://${SITE_DOMAIN}`, ''),
            situacao: u.situacao ?? '',
            rastreio: u.ultimo_rastreamento ? u.ultimo_rastreamento.slice(0, 10) : 'nunca',
          })),
          [
            { key: 'url', label: 'URL' },
            { key: 'situacao', label: 'Situação' },
            { key: 'rastreio', label: 'Último rastreamento' },
          ]
        )
      );
    }
  }
  lines.push('');

  // Search Console
  lines.push('## Search Console');
  const gsc = full.search_console;
  if (gsc.status !== 'ok') {
    lines.push(statusLine(gsc));
  } else {
    const d = gsc.dados;
    lines.push(`- Janela atual: ${d.janela.atual[0]} a ${d.janela.atual[1]} (dados com atraso de ${d.atraso_dados_dias} dias)`);
    lines.push(`- Janela anterior: ${d.janela.anterior[0]} a ${d.janela.anterior[1]}`);
    lines.push(`- Cliques: ${d.totais.atual.clicks} (anterior: ${d.totais.anterior.clicks}, ${pct(d.totais.atual.clicks, d.totais.anterior.clicks)})`);
    lines.push(`- Impressões: ${d.totais.atual.impressions} (anterior: ${d.totais.anterior.impressions}, ${pct(d.totais.atual.impressions, d.totais.anterior.impressions)})`);
    lines.push(`- CTR: ${(d.totais.atual.ctr * 100).toFixed(2)}% (anterior: ${(d.totais.anterior.ctr * 100).toFixed(2)}%)`);
    lines.push(`- Posição média: ${d.totais.atual.position.toFixed(1)} (anterior: ${d.totais.anterior.position.toFixed(1)})`);
    lines.push(`- Posts com pelo menos 1 impressão: ${d.posts_com_impressao}`);
    const posicao = (r) => ({ ...r, position: r.position.toFixed(1) });
    lines.push('', `### Páginas com impressão (${d.paginas_com_impressao.length})`, tableRows(d.paginas_com_impressao.map(posicao), [
      { key: 'pagina', label: 'Página' },
      { key: 'clicks', label: 'Cliques' },
      { key: 'impressions', label: 'Impressões' },
      { key: 'position', label: 'Posição' },
    ]));
    lines.push('', `### Top ${TOP_QUERIES} consultas`, tableRows(d.top_consultas.map(posicao), [
      { key: 'consulta', label: 'Consulta' },
      { key: 'clicks', label: 'Cliques' },
      { key: 'impressions', label: 'Impressões' },
      { key: 'position', label: 'Posição' },
    ]));
    if (d.consultas_por_pagina?.length) {
      lines.push('', '### Consultas por página (até 3 por página, por impressões)');
      const linhas = [];
      for (const pg of d.consultas_por_pagina) {
        for (const c of pg.consultas) linhas.push({ pagina: pg.pagina.replace(/^https?:\/\/[^/]+/, ''), ...c, position: c.position.toFixed(1) });
      }
      lines.push(tableRows(linhas, [
        { key: 'pagina', label: 'Página' },
        { key: 'consulta', label: 'Consulta' },
        { key: 'clicks', label: 'Cliques' },
        { key: 'impressions', label: 'Impressões' },
        { key: 'position', label: 'Posição' },
      ]));
    }
    const loc = d.buscas_locais;
    lines.push('', '### Buscas locais (Brasília/DF)');
    lines.push(`- Impressões: ${loc.totais.atual.impressions} (anterior: ${loc.totais.anterior.impressions}, ${pct(loc.totais.atual.impressions, loc.totais.anterior.impressions)})`);
    lines.push(`- Cliques: ${loc.totais.atual.clicks} (anterior: ${loc.totais.anterior.clicks})`);
    lines.push('', tableRows(loc.consultas.map(posicao), [
      { key: 'consulta', label: 'Consulta' },
      { key: 'clicks', label: 'Cliques' },
      { key: 'impressions', label: 'Impressões' },
      { key: 'position', label: 'Posição' },
    ]));
  }

  // GA4
  lines.push('', '## GA4');
  const ga4 = full.ga4;
  if (ga4.status !== 'ok') {
    lines.push(statusLine(ga4));
  } else {
    const d = ga4.dados;
    lines.push(`- Janela atual: ${d.janela.atual[0]} a ${d.janela.atual[1]}`);
    lines.push(`- Usuários: ${d.totais.atual.usuarios} (anterior: ${d.totais.anterior.usuarios}, ${pct(d.totais.atual.usuarios, d.totais.anterior.usuarios)})`);
    lines.push(`- Sessões: ${d.totais.atual.sessoes} (anterior: ${d.totais.anterior.sessoes}, ${pct(d.totais.atual.sessoes, d.totais.anterior.sessoes)})`);
    lines.push('', '### Cliques em afiliado por página', tableRows(d.cliques_afiliado_por_pagina, [
      { key: 'pagina', label: 'Página' },
      { key: 'cliques', label: 'Cliques' },
    ]));
  }

  // Cloudflare
  lines.push('', '## Cloudflare Web Analytics');
  const cf = full.cloudflare;
  if (cf.status !== 'ok') {
    lines.push(statusLine(cf));
  } else {
    const d = cf.dados;
    lines.push(`- Janela atual: ${d.janela.atual[0]} a ${d.janela.atual[1]}`);
    lines.push(`- Visitas: ${d.visitas.atual} (anterior: ${d.visitas.anterior}, ${pct(d.visitas.atual, d.visitas.anterior)})`);
    lines.push('', '### Páginas mais vistas', tableRows(d.top_paginas, [
      { key: 'pagina', label: 'Página' },
      { key: 'visitas', label: 'Visitas' },
    ]));
  }

  // Pinterest
  lines.push('', '## Pinterest (API)');
  const pin = full.pinterest;
  if (pin.status !== 'ok') {
    lines.push(statusLine(pin));
  } else {
    const d = pin.dados;
    const a = d.totais.atual;
    const b = d.totais.anterior;
    lines.push(`- Janela atual: ${d.janela.atual[0]} a ${d.janela.atual[1]} (o Pinterest atualiza com 1-2 dias de atraso)`);
    lines.push(`- Impressões: ${a.impressoes} (anterior: ${b.impressoes}, ${pct(a.impressoes, b.impressoes)})`);
    lines.push(`- Salvamentos: ${a.salvamentos} (anterior: ${b.salvamentos}, ${pct(a.salvamentos, b.salvamentos)})`);
    lines.push(`- Cliques no pin: ${a.cliques_no_pin} (anterior: ${b.cliques_no_pin})`);
    lines.push(`- Cliques para o site: ${a.cliques_para_o_site} (anterior: ${b.cliques_para_o_site}, ${pct(a.cliques_para_o_site, b.cliques_para_o_site)})`);
    lines.push('', '### Pins com mais impressões na semana', tableRows(d.top_pins, [
      { key: 'titulo', label: 'Pin' },
      { key: 'link', label: 'Link' },
      { key: 'impressoes', label: 'Impressões' },
      { key: 'salvamentos', label: 'Salvamentos' },
      { key: 'cliques_para_o_site', label: 'Cliques p/ site' },
    ]));
    if (d.top_pins_erro) lines.push('', `_Top pins indisponível: ${d.top_pins_erro}_`);
  }

  lines.push('', '---', `_Gerado em ${full.gerado_em}_`);
  return lines.join('\n') + '\n';
}

async function main() {
  await mkdir(OUT_DIR, { recursive: true });
  console.log(`[dados-semana] Coletando dados para ${TODAY}...`);

  const keyFileCheck = () =>
    existsSync(process.env.GOOGLE_SERVICE_ACCOUNT_KEY_FILE || '') ? null : 'GOOGLE_SERVICE_ACCOUNT_KEY_FILE (arquivo não existe)';
  const indexacao = await collectSource(['GOOGLE_SERVICE_ACCOUNT_KEY_FILE'], fetchIndexacao, keyFileCheck);
  const gsc = await collectSource(['GOOGLE_SERVICE_ACCOUNT_KEY_FILE'], fetchSearchConsole, keyFileCheck);
  const ga4 = await collectSource(['GOOGLE_SERVICE_ACCOUNT_KEY_FILE', 'GA4_PROPERTY_ID'], fetchGA4, keyFileCheck);
  const cloudflare = await collectSource(['CLOUDFLARE_API_TOKEN', 'CLOUDFLARE_ZONE_ID'], fetchCloudflare);
  const pinterest = await collectSource(['PINTEREST_ACCESS_TOKEN'], fetchPinterest);

  const full = {
    gerado_em: new Date().toISOString(),
    indexacao,
    indexacao_anterior: await previousIndexacao(),
    search_console: gsc,
    ga4,
    cloudflare,
    pinterest,
  };

  const jsonPath = path.join(OUT_DIR, `${TODAY}.json`);
  const resumoPath = path.join(OUT_DIR, `${TODAY}-resumo.md`);
  await writeFile(jsonPath, JSON.stringify(full, null, 2));
  await writeFile(resumoPath, buildResumoMarkdown(TODAY, full));

  const statusLabel = (s) => (s.status === 'ok' ? 'ok' : s.status);
  console.log(
    `[dados-semana] Indexação: ${statusLabel(indexacao)} | Search Console: ${statusLabel(gsc)} | GA4: ${statusLabel(ga4)} | Cloudflare: ${statusLabel(cloudflare)} | Pinterest: ${statusLabel(pinterest)}`
  );
  console.log(`[dados-semana] Salvo em ${path.relative(ROOT, jsonPath)} e ${path.relative(ROOT, resumoPath)}`);
}

main().catch((err) => {
  console.error('[dados-semana] Erro fatal:', err);
  process.exitCode = 1;
});
