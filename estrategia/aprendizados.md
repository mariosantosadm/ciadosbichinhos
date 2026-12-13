# Aprendizados do time (memória)

> Decisões e correções do Mário que não estão no `CLAUDE.md` nem em `estrategia/base.md`. Formato: `- AAAA-MM-DD — decisão — regra prática`. Decisão substituída sai da lista. Enxugado em 06/12/2026; atualizado em 12/12/2026.

## Pauta
- 2026-12-06 — Novo posicionamento aprovado em 06/12/2026 (ver `estrategia/base.md`) — pilares e pesos valem para janeiro e para as reservas. O calendário de dezembro fica como está.
- 2026-11-07 / 12-06 — Segunda é sempre pet idoso (a preparação cai no domingo, sem telefone), mantida mesmo dando ~33% — não marcar para segunda pauta local que dependa de ligação nem trocar sem nova decisão.
- 2026-11-07 — Páginas por região administrativa ficam para uma fase 2 — não propor agora.
- 2026-11-28 / 12-06 — Pauta sazonal entra na semana em que a busca sobe (fogos perto do Réveillon, Natal com posts de Natal e de compra) — cada data recebe o tema que as pessoas buscam naquela semana.
- 2026-12-05 — Pauta local que não fechar a verificação é trocada, nunca publicada sem confirmar — cada pauta local tem uma substituta definida.
- 2026-12-10 — Lago Paranoá: não havia norma específica e o post saiu honesto ("não encontramos"), com a regra geral e os parques à beira do lago — quando a busca oficial não acha norma, o post diz isso com a data em vez de trocar de pauta; troca só quando o que vai ao ar não pôde ser confirmado.
- 2026-12-10 — Post de 09/12 (parques) saiu em 10/12 porque o Mário estava doente — pauta atrasada sai no dia em que o Mário puder, sem pular a verificação.
- 2026-11-24 — Sem fonte oficial, a pauta muda de recorte em vez de citar terceiros (adoção virou o panorama dos serviços do GDF) — ONG citada pelo nome fica fora.
- 2026-12-06 — O comparativo de cama ortopédica é um post novo, com afiliado — post informativo não vira post de afiliado: cria-se o comparativo à parte e linka-se.

## Texto
- 2026-11 — Além de dose e diagnóstico, nada de calmante, floral, feromônio ou "induzir vômito em casa".
- 2026-12-02 — Categoria "cuidados" para tema que vale para mais de uma espécie.
- 2026-12-03 — O revisor encurta título acima de ~65 caracteres e o Mário aceitou — o `redator` já escreve dentro do limite.

## Foto e pin
- 2026-11 — A foto é escolha do Mário — não buscar nem trocar por conta própria. Foto vertical: avisar antes de seguir.
- 2026-12-03 / 12-11 — Foto com pessoas identificáveis em destaque foi trocada; aprovadas depois: cão na cama sem pessoas, corgi na grama, filhote na guia na beira do lago (Pexels) — preferir foto sem rosto em destaque, principalmente em post local; tema de regra de guia pede cão de guia na foto.
- 2026-12-03 — Foto da Agência Brasília pode ser usada com crédito do fotógrafo — preencher `heroImageCredit`, que aparece no post e no pin.
- 2026-12-02 — Pins automáticos pelos 4 feeds RSS (um por pasta) — não criar pin manual, porque duplica. O `social-media` preenche `pinterestTitle`, `pinterestDescription` e `pinBoard` antes do commit. Pin manual ("Salvar do URL") só como plano B, se um feed falhar.
- 2026-12-02 — Posts até 02/12 ficam fora dos feeds (já foram pinados à mão) — não incluí-los.
- 2026-12-03 — O título do Rich Pin vem do `og:title` sem o sufixo " | Cia dos Bichinhos" — não reintroduzir o sufixo.
- 2026-12-06 — Pin de reforço (bebedouro, ração) aprovado — permitido com arte e texto novos, sem duplicar pin existente.
- 2026-12-06 — Mário manteve os pins de posts locais saindo pelo feed — não tirar post local do feed do Pinterest.

## Local
- 2026-12-01 — A Lei 7.870/2026 está suspensa por liminar — citar a lei que a fonte oficial cita, dizer que o novo código está suspenso, sem afirmar qual vale; conferir no SINJ-DF a cada pauta que toque lei distrital.
- 2026-12-02 — Canal de denúncia só como a página oficial apresenta (ex.: o 190 da PM no post de maus-tratos, conforme a Sepan).
- 2026-12-05 — HVEP sob nova gestão desde 01/12 — reler as páginas da Sepan na véspera; regra (ex.: CadÚnico) só se estiver na página oficial.
- 2026-12-13 — Notícia da Agência Brasília (portal oficial do GDF) vale como fonte quando a página do serviço está desatualizada: atribuir no texto ("segundo notícia de DD/MM"), avisar que a página pode estar desatualizada e escrever no futuro o que a notícia dá como previsto.
- 2026-12-10 — Regra do Asa Sul ou regra geral não valem para Águas Claras e Dom Bosco: cada parque tem norma própria (IN 151/2014); resolveu uma matéria de 2016 do Brasília Ambiental — "ver gente com cachorro" não confirma regra; não estender a regra de um parque a outro; fonte oficial antiga entra com o ano no texto e "confirme".
- 2026-12-10 — Caesb citada no post do Paranoá sem afirmar qualidade da água — órgão oficial entra como referência, sem o post concluir o que a fonte não diz.

## Afiliado
- 2026-11 — Sem link do Mário até a véspera, o post sai com `affiliate: false` ou muda de data.
- 2026-12-03 — Aviso da Amazon: 3 compras qualificadas em ~90 dias — priorizar compra com intenção clara nas datas fortes (Natal) e links internos dos posts com tráfego para os de afiliado.
- 2026-12-12 — Pendente: links do presente de Natal até 20/12 e da cama ortopédica até 22/12 — sem link nessas datas, vale a regra da véspera.

## Processo e dados
- 2026-12-07 — Post casa cheia aprovado sem mudanças, do rascunho do `/preparar` (redator + revisor) — manter esse fluxo nos dias de preparação.
- 2026-11-20 — Coleta automática no sábado; Cloudflare comparado pela semana fechada — o `analista` usa `scripts/dados-semana.mjs` e o que o Mário colar (Pinterest, Amazon), sem inventar número.
- 2026-12-12 — Coleta nova (top 50 consultas, consultas por página, filtro local) funcionou; top 50 ordenado por impressões — o `analista` usa essa ordem.
- 2026-12-06 — Clique e venda de afiliado se medem pelo relatório de Associados colado no `/semana` — o GA4 não serve para isso. Pendente antes de 21/12: teste técnico (só conferir se o evento de clique em "Ver na Amazon" dispara, aceitando os cookies); a medida oficial continua sendo o relatório de Associados.
- 2026-12-05 — Volume baixo não justificou antecipar pauta — mudar data só com motivo concreto (dado forte, sazonalidade ou pedido do Mário).
