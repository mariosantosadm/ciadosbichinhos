# Aprendizados do time (memória)

> Decisões e correções do Mário que não estão no `CLAUDE.md` nem em `estrategia/base.md`. Formato: `- AAAA-MM-DD — decisão — regra prática`. Decisão substituída sai da lista. Enxugado em 06/12/2026; atualizado em 02/01/2027.

## Pauta
- 2026-12-06 — Novo posicionamento aprovado (ver `estrategia/base.md`) — pilares e pesos valem para janeiro e para as reservas.
- 2026-11-07 / 12-06 — Segunda é sempre pet idoso (preparação no domingo, sem telefone) — não marcar para segunda pauta local que dependa de ligação nem trocar sem nova decisão.
- 2026-11-07 — Páginas por região administrativa ficam para uma fase 2 — não propor agora.
- 2026-11-28 / 12-06 — Pauta sazonal entra na semana em que a busca sobe — cada data recebe o tema que as pessoas buscam naquela semana.
- 2026-12-05 / 12-10 — Pauta local que não fechar a verificação é trocada, nunca publicada sem confirmar; cada pauta local tem substituta. Pauta atrasada sai no dia em que o Mário puder, sem pular a verificação.
- 2026-11-24 — Sem fonte oficial, a pauta muda de recorte em vez de citar terceiros (ONG pelo nome fica fora).
- 2026-12-06 — Post informativo não vira post de afiliado: cria-se o comparativo à parte e linka-se.
- 2026-12-18 — O `revisor-tecnico` checa canibalização entre pautas próximas e o post corta o trecho que é tema do outro.
- 2026-12-24 / 2027-01-01 — "Sobras da ceia" não saiu (ceia é 24/12, o post sairia 25/12); o Mário disse que Ano-Novo não é forte de ceia, e o tema de 01/01 virou "pet sumiu depois dos fogos" — conferir se a data de publicação ainda faz sentido para o ângulo (ceia, Natal, Réveillon).
- 2027-01 — Leitura dos 10 cliques aprovada: manter a direção DF/serviço gratuito (8 de 9 cliques em 90 dias vieram de páginas locais). Antirrábica antecipada para 06/01; "gato com medo de fogos" saiu do calendário por perder o gancho do Réveillon — priorizar o local; janeiro ainda será revisado pelo Mário.
- 2026-12-2x — Usar só os links internos aprovados; link novo precisa de "aprovado".

## Texto
- 2026-11 — Além de dose e diagnóstico, nada de calmante, floral, feromônio ou "induzir vômito em casa".
- 2026-12-02 — Categoria "cuidados" para tema que vale para mais de uma espécie.
- 2026-12-03 / 12-18 — Título acima de 65 caracteres: o `redator` encurta e leva o resto ao `pinSubtitle`, mantendo o slug.
- 2026-12-16 — Post novo não contradiz post publicado — conferir o que os posts linkados já afirmam.
- 2027-01 — Post publicado antes do dia marcado leva a data real de publicação (o site não filtra data futura).
- 2027-01 — Erro a evitar: rodar `astro check` e build antes do commit; frontmatter sem chaves duplicadas.

## Foto e pin
- 2026-11 — A foto é escolha do Mário: ele manda o link; o agente só confere (horizontal, pessoas/rosto, logotipo, alt) e avisa se for vertical. Não buscar nem trocar por conta própria.
- 2026-12-03 / 12-16 / 2027-01 — Preferir foto sem rosto identificável e sem logotipo, sobretudo em post local; horizontal; combina com o tema e não assusta. Foto de fogos serve para post de lei; cão calmo ao ar livre serve para pet perdido. Regra de guia pede cão de guia.
- 2026-12-03 — Foto da Agência Brasília entra com crédito em `heroImageCredit`.
- 2026-12-02 — Pins automáticos pelos 4 feeds RSS — não criar pin manual (duplica). O `social-media` preenche `pinterestTitle`, `pinterestDescription` e `pinBoard` antes do commit. Posts até 02/12 ficam fora dos feeds.
- 2026-12-03 — Título do Rich Pin vem do `og:title` sem o sufixo " | Cia dos Bichinhos".
- 2026-12-06 / 12-23 — Pin de reforço: arte e texto novos; o Mário agenda à mão; o `social-media` não agenda por conta própria.

## Local
- 2026-12-13 / 2027-01 — Verificação: o Claude monta a lista de fontes oficiais; o Mário confere com o Claude in Chrome e devolve a tabela item | trecho | data; "não consta" não vai ao ar como fato, e o post sai com a data da verificação.
- 2027-01 — Nada local "candidato" entra no texto sem confirmação (ex.: FAQ da Sepan sobre resgate ficou fora) — levantar candidatos, nunca afirmar.
- 2026-12-01 / 2027-01 — Lei ambígua (6.647 x 7.870, suspensa por liminar): o post diz que não afirma qual prevalece, com multa e fiscalização condicionadas à lei vigente — conferir no SINJ-DF a cada pauta que toque lei distrital.
- 2026-12-18 / 12-16 — Não afirmar o que a fonte não traz (gratuidade, microchip); página com 404 não serve de fonte.
- 2026-12-02 — Canal de denúncia só como a página oficial apresenta.
- 2026-12-05 — HVEP sob nova gestão desde 01/12 — reler as páginas da Sepan na véspera.
- 2026-12-13 — Notícia da Agência Brasília vale quando a página do serviço está desatualizada: atribuir no texto com a data e avisar.
- 2026-12-10 — Cada parque tem norma própria; fonte oficial antiga entra com o ano e "confirme"; órgão como a Caesb entra como referência, sem concluir o que a fonte não diz. Sem norma encontrada, o post diz isso com a data.

## Afiliado
- 2026-11 — Sem link do Mário até a véspera, o post sai com `affiliate: false` ou muda de data.
- 2026-12-03 — Aviso da Amazon (3 compras qualificadas em ~90 dias): priorizar compra com intenção clara e links internos para os posts de afiliado.
- 2026-12-2x — Só o Mário fornece links e dados de produto (ele cola o texto da página); nunca buscar nem inventar. Caixa de produto sem foto é aceita. Comparativo de camas aprovado sem promessa de saúde.

## Processo e dados
- 2026-12-07 — Rascunho do `/preparar` (redator + revisor) aprovado — manter o fluxo.
- 2026-12-18 — Link novo para post publicado precisa do "aprovado", sem mudar `updatedDate` nem o rodapé de verificação.
- 2026-11-20 / 12-14 — Coleta automática no sábado; Pinterest via API desde 14/12; o `analista` usa `scripts/dados-semana.mjs` e o que o Mário colar, sem inventar número. Token `GH_PAT_SECRETS` expira em 14/12/2027.
- 2026-12-12 — Top 50 consultas ordenado por impressões.
- 2026-12-06 — Clique e venda de afiliado se medem pelo relatório de Associados; o GA4 não serve. Pendente: teste do evento de clique em "Ver na Amazon".
- 2026-12-05 — Mudar data de pauta só com motivo concreto.
