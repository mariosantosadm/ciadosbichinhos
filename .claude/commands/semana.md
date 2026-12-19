---
description: Coleta dados semanais, gera o relatório via analista e propõe pautas via pesquisador-seo
---

Siga esta sequência, sem pular etapas:

## (a) Coleta de dados

Primeiro rode `git pull origin main`. Todo sábado às 07:07 (Brasília) o workflow `.github/workflows/dados-semana.yml` coleta os dados no GitHub Actions, com as credenciais guardadas nos Secrets do repositório, e commita o resumo na `main`. Se `relatorios/dados/<AAAA-MM-DD>-resumo.md` de hoje já existir com as fontes `ok`, use esse e pule para o passo (b).

Só se o resumo de hoje não existir ou tiver fontes "não configurado"/"erro", rode localmente `npm run dados-semana` (chama `node --use-env-proxy scripts/dados-semana.mjs` — a flag é necessária para o Node alcançar a API da Cloudflare neste ambiente). Sem `.env` e chave neste ambiente, não insista: diga ao Mário que a coleta automática falhou e peça para ele conferir a aba Actions do GitHub. A coleta gera `relatorios/dados/<AAAA-MM-DD>.json` (completo) e `relatorios/dados/<AAAA-MM-DD>-resumo.md` (compacto) com a indexação de cada URL do sitemap (comparada à coleta anterior) e os últimos 7 dias de Search Console, GA4 e Cloudflare Web Analytics, comparados aos 7 dias anteriores. Fontes não configuradas ou com erro ficam marcadas como tal no resumo; o script nunca inventa número.

O Pinterest é coletado pela API (seção "Pinterest (API)" do resumo, desde 14/12/2026). Se essa seção vier com erro ou "não configurado", o token pode ter caído: avise o Mário (o workflow "Pinterest — autorizar (uma vez)" refaz a conexão) e, nesse caso, peça os dados do Pinterest Analytics. Se o Mário colou o relatório de Associados Amazon nesta conversa, guarde-o para passar ao `analista` no próximo passo (o script não coleta essa fonte). **Se não colou, peça** (o relatório de Associados é a única medida confiável de clique e compra na Amazon: o GA4 só registra quem aceita cookies) e siga sem ele.

## (b) Agente `analista`

Invoque o agente `analista`, apontando para o resumo de hoje (`relatorios/dados/<AAAA-MM-DD>-resumo.md`) e repassando os dados que o Mário colou (se houver). Ele salva `relatorios/<AAAA-MM-DD>-semana.md`. Mostre a resposta dele ao Mário sob o título `[analista]`.

## (c) Agente `pesquisador-seo`

Invoque o agente `pesquisador-seo`, passando o relatório que o `analista` acabou de salvar como contexto. Peça pautas para manter no backlog 3 posts por semana (segunda, quarta e sexta), seguindo os pilares e pesos de `estrategia/base.md` (Brasília/DF 45%, pet idoso com recorte sazonal ou do DF 30%, compras com critério 15%, oportunidade 10%), sem duplicar posts já publicados nem o que já está pendente (confira `src/content/blog/`). Ele salva `pautas/<AAAA-MM-DD>.md` e atualiza `pautas/pendentes.md` (o backlog vivo de pautas ainda não publicadas). Mostre a resposta dele ao Mário sob o título `[pesquisador-seo]`.

## (c2) Agente `estrategista`

Invoque o `estrategista` para atualizar `estrategia/aprendizados.md` com as decisões e correções do Mário desde o último sábado (passe um resumo do que foi aprovado, recusado ou corrigido na semana) e para limpar itens substituídos, mantendo o arquivo em no máximo ~1 página. Ele não muda `estrategia/base.md` sem "aprovado".

## (c3) Agente `oraculo` (primeiro sábado do mês)

No primeiro sábado de cada mês, invoque o `oraculo` depois do analista, para a análise de fundo (o que mudar, o que parar de fazer, o que medir). Ele salva `relatorios/<AAAA-MM-DD>-oraculo.md`. Mostre o diagnóstico e a tabela de decisões sob o título `[oraculo]`; nada é aplicado sem o "aprovado" do Mário.

## (d) Commit

Rode `astro check` e `npm run build` para garantir que nada quebrou. Commit e push direto na `main`, sem Pull Request, dos arquivos gerados (`relatorios/dados/<data>.json`, `relatorios/dados/<data>-resumo.md`, `relatorios/<data>-semana.md`, `pautas/<data>.md`, `pautas/pendentes.md`, `estrategia/aprendizados.md` e, no primeiro sábado do mês, `relatorios/<data>-oraculo.md`) — **nunca** do `.env` nem de qualquer arquivo de credencial.

## Regra inegociável

**Este comando nunca escreve posts nem comita posts.** Ele só coleta dados, analisa e propõe pautas. Escolher uma pauta e criar o arquivo do post é sempre via `/post`, depois da aprovação explícita do Mário.
