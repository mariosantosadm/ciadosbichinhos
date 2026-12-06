# Aprendizados do time (memória)

> Lista viva do que o Mário aprovou, recusou ou corrigiu. Todos os agentes leem antes de trabalhar.
> Formato: `- AAAA-MM-DD — <o que o Mário decidiu/corrigiu> — <regra prática para os agentes>`.
> Quando uma decisão nova substituir uma antiga, a antiga fica marcada "substituído em AAAA-MM-DD".
> Fontes desta primeira versão (06/12/2026): `CLAUDE.md`, `pautas/pendentes.md`, `.claude/commands/*.md`, git log e decisões do Mário passadas pelo Claude principal.

## Processo

- 2026-11-07 — Nova direção editorial: Brasília/DF + cão idoso, 3 posts por semana, teste de 8 semanas a partir de 09/11 — preparação dom/ter/qui (`/preparar`), post seg/qua/sex (`/post`), 15 minutos por dia. *(O foco em "cão idoso" está em revisão: ver Pauta, 06/12.)*
- 2026-11-20 — Check-in semanal passou de sexta para sábado, porque sexta é dia de post — o `/semana` roda no sábado de manhã; sábado não tem post.
- 2026-11-23 — Carrossel de Instagram pausado (o blog não tem Instagram) — o `social-media` só faz Pinterest até o fim do teste de 8 semanas.
- 2026-11-28 — Responder sempre em português (Brasil) — vale para todos os agentes e para resumos, relatórios e respostas curtas.
- 2026-11 (fluxo do `CLAUDE.md`) — Nada vai para `src/content/blog/`, commit ou push de post sem o "aprovado" do Mário; rascunhos do `/preparar` ficam em `rascunhos/` e nunca são publicados — commit direto na `main`, sem PR; antes de commitar post: slugs reais dos links internos, `astro check`, build e preview.
- 2026-11 (fluxo do `CLAUDE.md`) — Depois de todo commit de post, entregar o link do pin e o do post só após tentar abri-los (~20 s, até 3 min) — nunca dizer que o pin foi gerado sem abri-lo; se a rede estiver bloqueada, entregar os links e avisar que não deu para conferir.

## Pauta

- 2026-11-07 — Nada de "pode comer X" novo; planejamento semanal a partir de `pautas/pendentes.md`, sem calendário fechado do mês — o `pesquisador-seo` só alimenta o backlog e não duplica post publicado nem pendente.
- 2026-11-07 — Segunda é sempre pauta sênior (a preparação cai no domingo, sem telefone) — não agendar pauta local que dependa de ligação para segunda.
- 2026-11-07 — Páginas por região administrativa ficaram para uma fase 2 — não propor agora.
- 2026-11-24 — Adoção no DF virou panorama dos serviços gratuitos do GDF (não havia canal oficial de adoção; ONG por nome está fora) — sem fonte oficial, a pauta muda de recorte em vez de citar terceiros.
- 2026-11-28 — Posts de fogos ficam perto do Réveillon, quando a busca sobe (cão idoso e fogos foi de 30/11 para 28/12; calor foi para 30/11) — pauta sazonal entra na semana de pico de busca, não semanas antes. *(O bloco "23/12 lei, 25/12 gato, 28/12 cão" de 28/11 foi substituído em 06/12.)*
- 2026-12-05 — Pauta local que não fechar a verificação é trocada, nunca publicada sem confirmar; em 09/12 e 11/12 a castração é a primeira substituta, antes da reserva sênior — manter sempre uma substituta definida para cada local.
- 2026-12-06 — Natal com posts de Natal e de compra (21/12 presente, 23/12 cama comparativo, 25/12 ceia), fogos em 28/12 e 30/12; zoológico e gato com medo de fogos foram para janeiro — reforça a regra de 28/11: cada data recebe o tema que as pessoas buscam naquela semana.
- 2026-12-06 — O comparativo de cama ortopédica será post novo (com afiliado); o guia informativo existente fica como está — não transformar post informativo em post de afiliado; criar o comparativo à parte e linkar.
- 2026-12-06 — O Mário pediu para questionar o foco em "cão idoso" (parecia restrito); estudo de posicionamento em andamento — até o "aprovado" dele, seguir o foco atual do `CLAUDE.md`; não mudar pilares por conta própria.

## Texto

- 2026-11 (`CLAUDE.md`) — Nunca citar fonte não consultada; nunca dizer que há revisão veterinária; sem dose, sem diagnóstico — também sem calmante, floral ou feromônio e sem "induzir vômito em casa".
- 2026-12-02 — Categoria "cuidados" para post que vale para cão, gato e silvestre — usar essa categoria quando o tema não for de uma espécie só.
- 2026-12-03 — Título de post até ~65 caracteres (o revisor encurta; o Mário aceitou) — o `redator` já escreve dentro do limite; o `revisor-tecnico` corta se passar.

## Foto

- 2026-12-03 — O Mário trocou uma foto com pessoas identificáveis em destaque ("parece vincular duas pessoas e tirar o contexto") — preferir fotos sem rosto em destaque, principalmente em posts locais.
- 2026-12-03 — Foto da Agência Brasília pode ser usada com crédito do fotógrafo — preencher `heroImageCredit` (aparece no post e no pin).
- 2026-11 (`/post`) — A foto é escolha do Mário — não buscar nem trocar por conta própria; foto vertical: avisar antes de seguir.

## Pin / Pinterest

- 2026-12-02 — Site reivindicado; 4 feeds RSS (um por pasta) conectados; pins agora são automáticos — não criar pin manual (duplica); o `social-media` preenche `pinterestTitle`, `pinterestDescription` e `pinBoard` antes do commit do post.
- 2026-12-02 — Posts até 02/12 ficaram fora dos feeds (já tinham sido pinados à mão) — não colocar posts antigos nos feeds.
- 2026-12-03 — Título do Rich Pin vem do `og:title` da página, sem o sufixo " | Cia dos Bichinhos" — não reintroduzir o sufixo no `og:title`.
- 2026-12-06 — Pins de reforço do bebedouro e da ração: o Mário achou ok — pin de reforço é permitido, desde que não duplique um pin existente (arte/texto novos).
- 2026-11-23 → 2026-12-02 — Pin manual pelo "Salvar do URL" foi o método até a conexão dos feeds — fica só como plano B, se um feed não conectar.

## Local (Brasília/DF)

- 2026-11 (`CLAUDE.md`) — Nada local vai ao ar sem o Mário ter confirmado (telefone ou fonte oficial); todo post local informa a data da última verificação; nada de pet shop, banho e tosa ou clínica — os agentes levantam candidatos, nunca confirmam.
- 2026-12-01 — A Lei 7.870/2026 existe e revoga leis antigas, mas está suspensa por liminar — citar a lei que a fonte oficial cita e informar que o novo código está suspenso, sem afirmar qual vale; conferir no SINJ-DF a cada pauta que toque lei distrital.
- 2026-12-02 — Manter o 190 da PM no post de maus-tratos, conforme a Sepan — canal de denúncia só como a página oficial apresenta.
- 2026-12-05 (rodada do `/semana`) — HVEP sob nova gestão desde 01/12 — reler as páginas da Sepan na véspera; regra (ex.: CadÚnico) só se estiver na página oficial.

## Afiliado

- 2026-11 (`CLAUDE.md`) — Selo "Publicidade" e a frase "Como associados Amazon, ganhamos com compras qualificadas."; sem preço; sem "o melhor"; links só os fornecidos pelo Mário — sem link do Mário até a véspera, o post sai com `affiliate: false` ou troca de data.
- 2026-12-03 — A Amazon avisou: 3 compras qualificadas em ~90 dias ou a conta é encerrada — priorizar posts de compra com intenção clara nas datas de maior compra (Natal) e links internos dos posts informativos para os de afiliado.

## Dados

- 2026-11-20 — Cloudflare comparado pela semana fechada; coleta automática no sábado (GitHub Actions) — o `analista` usa `scripts/dados-semana.mjs` e os dados que o Mário colar (Pinterest, Amazon); nunca inventar número.
- 2026-12-05 (rodada do `/semana`, sem objeção do Mário) — Volume baixo (poucos cliques e impressões) não foi motivo para antecipar pauta — mudanças de data precisam de motivo concreto (dado forte, sazonalidade ou pedido do Mário).
