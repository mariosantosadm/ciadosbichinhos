# Afiliados: post de seg 21/12/2026

**Pauta:** "Presente de Natal para pet idoso (cão e gato): o que ajuda de verdade no dia a dia"
**Agente:** `curador-afiliados` · **Data:** 19/12/2026 · **Base:** seção A de `estrategia/candidatos-afiliados-2026-12-12.md`

> Este arquivo não altera nenhum post. O texto é do `redator`, passa pelo `revisor-tecnico` e só vai ao ar com o "aprovado" do Mário.
> Prazo dos links: **dom 20/12**. Sem links até lá, o post sai com `affiliate: false` (regra de 2026-11).
> Nenhum link, ASIN ou preço aqui é link de afiliado. Os endereços `amazon.com.br/dp/...` servem só para abrir a página e conferir. O link que vai ao ar é o que o Mário gerar no SiteStripe.

---

## 1. Lista final (4 produtos, cada um com principal e 1 alternativa)

O post é de **critérios, não de lista**. Cada caixa fica logo abaixo do parágrafo que explica o critério e serve de exemplo dele. Cama e rampa grande não ganham seção própria: uma linha linkando `cama-ortopedica-para-cachorro-idoso-guia-de-escolha`, `casa-adaptada-para-cachorro-idoso-piso-escada-sofa-e-cama` e `black-friday-pet-o-que-vale-a-pena-comprar-e-o-que-nao`.

| # | Produto principal | Alternativa (se o principal falhar) | Espécie | Critério que ilustra no texto | O que o anúncio precisa informar para entrar |
|---|---|---|---|---|---|
| 1 | PET ARENA Tapete de Snuffle para cães (B08D6Q93C4) | PET ARENA Tapete de Snuffle para raças grandes/gatos (B09YQL3G73) | cão (e gato) | **Faro no ritmo dele:** atividade que o pet idoso faz parado, em casa, sem impacto. Escolher pelo tamanho do focinho e do corpo, por ser lavável e por não ter peças soltas | Medidas em cm; "lavável" (máquina ou à mão); material. Não repetir "melhora a digestão", "alivia o estresse" |
| 2 | Tubline Escada Rampa One para Cães (B07MVNRVC6) | Rampa Pet de Madeira Ajustável e Antiderrapante (B0FW5WH45Q) | cão pequeno e gato (alt.: cão médio/grande) | **Evitar o pulo** do sofá ou da cama. Escolher pela carga máxima maior que o peso do pet, pela altura que alcança e pelo degrau ou piso antiderrapante | Carga máxima em kg; altura e medidas em cm; material; antiderrapante. **Entra na "linha única" de cama e rampa, com a caixa logo abaixo e link para a casa adaptada; o texto não vira seção de rampa** |
| 3 | Fonte já usada no post do bebedouro (link do Mário: `https://link.amazon/B0b2fuap3`) | AMICUS Fonte AQUA MINI 1,2 L inox (B07KCKB64D) | gato (e cão) | **Água à vista e fácil de manter**, para a rotina do gato idoso. Escolher por reservatório que mostra o nível, filtro fácil de trocar e peças que desmontam para lavar | Capacidade; filtro; se desmonta para lavar; voltagem. Não prometer que o gato vai beber mais |
| 4 | Pet Games Caixona de Areia (B0BKLTZQHM) | Caixa de Areia Gato Gigante Alvorada Bandeja Big (B0GMK2BD7M) | gato | **Entrada baixa e caixa grande e aberta** para o gato idoso entrar sem saltar. Escolher pela altura da entrada em cm e pelo comprimento (cerca de 1,5 vez o gato) | **Altura da entrada (ou da borda) em cm**; medidas. Não repetir "90% dos gatos idosos sofrem dores" |

**A5 (peitoral com alça de apoio): fica fora.** Os títulos falam em artrite e reabilitação e as notas vistas eram baixas. Não há anúncio limpo.

**Regra de quantidade:** precisam passar pelo menos 3 dos 4. Se só 2 passarem, avisar o Mário e o coordenador antes de escrever (o post pode sair com 2 caixas ou com `affiliate: false`, decisão dele).

**Por que a alternativa da caixa de areia é a Alvorada e não a KittyGoHere:** a KittyGoHere informa a entrada (7,6 cm), mas é "feita nos EUA" e dificilmente chega antes de 24/12. A Alvorada é nacional. Se ela também não informar a altura da entrada em cm, o item 4 cai.

**Pontos para o `revisor-tecnico`:**
- A escada (item 2) não pode abrir uma seção de rampa: é a linha única da pauta, com a caixa logo abaixo.
- Na parte do gato, linkar `gato-dorme-muito-quantas-horas-por-dia-e-normal` e `gato-sabe-quando-vai-morrer-entenda-o-mito`.
- Toda característica citada na nota da caixa sai do relatório do Chrome (trecho do anúncio). O que o relatório marcar "não consta" não vai para o texto.
- Sem preço, sem "o melhor", sem "alivia", "acalma", "ajuda nas articulações".

---

## 2. Prompt para o Claude in Chrome

Colar no Claude in Chrome com a conta de Associados Amazon logada e o endereço de entrega já salvo na conta.

````text
Você vai me ajudar a conferir 4 produtos na Amazon Brasil e gerar os links de afiliado. Depois vai fazer um teste no Google Analytics. Responda em português.

REGRAS (valem para tudo)
- NÃO compre nada. NÃO adicione nada ao carrinho. NÃO clique em "Comprar agora", "Adicionar ao carrinho", "Inscreva-se" nem "Assinar". Se algum botão desses for o único caminho, pare e me avise.
- NÃO anote preço em lugar nenhum, nem no relatório.
- NÃO me pergunte o CEP. Use o endereço de entrega que já está na conta (o "Enviar para" no topo da página). Se o "Enviar para" não mostrar uma cidade do DF (Brasília ou outra região administrativa), pare e me avise, sem digitar CEP.
- Copie os textos exatamente como estão na página (sem resumir e sem traduzir). Se uma informação não estiver na página, escreva "não consta". Não deduza nada.
- Os endereços abaixo são só para abrir a página. O link que eu quero é o gerado pelo SiteStripe.

PRODUTOS (para cada um, teste o principal; se ele falhar em qualquer critério de aprovação, teste a alternativa; se os dois falharem, marque o item como "sem produto" e siga para o próximo)

1. Tapete de farejar
   Principal: https://www.amazon.com.br/dp/B08D6Q93C4
   Alternativa: https://www.amazon.com.br/dp/B09YQL3G73
   Trechos para copiar: medidas (cm), material, se é lavável (e como), base antiderrapante, para qual porte/espécie.

2. Escada ou rampa para sofá e cama
   Principal: https://www.amazon.com.br/dp/B07MVNRVC6
   Alternativa: https://www.amazon.com.br/dp/B0FW5WH45Q
   Trechos para copiar: carga máxima (kg), altura total e medidas (cm), número de degraus ou níveis de regulagem, material, se o piso ou degrau é antiderrapante. Se houver variações (cor ou material), anote qual variação está selecionada e o que muda entre elas.
   Critério extra: o anúncio precisa informar a carga máxima. Se não informar, conta como falha.

3. Fonte de água
   Principal: https://link.amazon/B0b2fuap3 (este já é um link meu; abra e confira se o produto continua à venda)
   Alternativa: https://www.amazon.com.br/dp/B07KCKB64D
   Trechos para copiar: capacidade (L), tipo de filtro e troca, se desmonta para lavar, material, voltagem, nível de ruído (se constar).

4. Caixa de areia de entrada baixa
   Principal: https://www.amazon.com.br/dp/B0BKLTZQHM
   Alternativa: https://www.amazon.com.br/dp/B0GMK2BD7M
   Trechos para copiar: medidas (comprimento x largura x altura, em cm), ALTURA DA ENTRADA ou da borda mais baixa (em cm), material, se é aberta (sem tampa).
   Critério extra: o anúncio precisa informar a altura da entrada ou da borda em cm (no texto, na ficha técnica ou numa imagem com medidas). Se não informar, conta como falha.

CRITÉRIOS DE APROVAÇÃO (para todos os produtos)
a) A página abre e o produto está disponível para compra (sem "Não disponível", "Indisponível" ou "Disponível com estes vendedores" sem prazo).
b) Com o endereço da conta, a entrega mais rápida mostrada (frete grátis ou pago, tanto faz) chega ATÉ 23/12/2026. Anote a data exatamente como a página mostra (ex.: "Entrega GRÁTIS: terça-feira, 22 de dezembro"). Se só houver entrega a partir de 24/12, conta como falha.
c) Anote quem vende e quem envia ("Enviado por" / "Vendido por"), como aparece.
d) Os critérios extras do item (2 e 4), se houver.

PARA CADA PRODUTO APROVADO
1. Copie o TÍTULO EXATO do anúncio.
2. Copie os trechos pedidos no item, de "Sobre este item", da ficha técnica ("Informações do produto" / "Detalhes técnicos") ou da descrição. Diga de onde veio cada trecho.
3. Copie à parte, entre aspas, qualquer frase do anúncio que prometa efeito na saúde ou no comportamento (ex.: "alivia", "acalma", "reduz ansiedade", "articulações", "dor", "recomendado por veterinários", "o melhor"). Eu não vou usar essas frases. Só quero saber que existem.
4. Gere o link curto pelo SiteStripe: na barra de Associados no topo da página, clique em "Obter link" (ou "Texto"), escolha "Link curto" e copie o link.
5. Confira a tag: abra o link curto numa aba nova e veja o endereço final na barra do navegador. Ele precisa conter "tag=ciadosbichinh-20". Se não contiver, gere de novo pelo SiteStripe. Se ainda não aparecer, anote "tag não confirmada" e siga.
   Se a barra do SiteStripe não aparecer, pare e me avise: provavelmente a conta de Associados não está logada.

TESTE DO GA4 (depois dos produtos)
1. Abra https://ciadosbichinhos.com.br/blog/bebedouro-automatico-para-gatos-e-caes-vale-a-pena/
2. Se aparecer o aviso de cookies, clique em "Aceitar". Se o aviso não aparecer, role até o rodapé, clique em "Preferências de cookies" e depois em "Aceitar".
3. Role até a primeira caixa "Publicidade" e clique no botão "Ver na Amazon". Vai abrir uma aba da Amazon: só feche a aba, sem comprar. Anote a hora do clique.
4. Abra o Google Analytics 4 da propriedade do Cia dos Bichinhos (ID de medição G-7C1KRZQXCT) e vá em Relatórios > Tempo real (Realtime).
5. No cartão "Contagem de eventos por Nome do evento", procure o evento do clique. O nome esperado é "affiliate_click", mas anote o nome exatamente como aparecer. Se ele aparecer, clique nele e anote os parâmetros que o cartão mostrar (por exemplo product, post, link_url).
6. O tempo real pode atrasar alguns minutos. Se o evento não aparecer, espere 2 minutos e olhe de novo, até 3 vezes. Se ainda assim não aparecer, diga isso, liste os eventos que aparecem no cartão e diga se há algum bloqueador de anúncios ativo no navegador.

RELATÓRIO FINAL (sem preço)
Tabela 1, produtos:
| Item | Usado (principal / alternativa / sem produto) | ASIN | Título exato | Disponível? | Entrega mais rápida (texto da página) | Enviado por / Vendido por | Link curto do SiteStripe | Tag ciadosbichinh-20 confirmada? |

Depois, para cada produto usado, uma lista:
- Trechos do anúncio (texto exato + de onde veio)
- Itens pedidos que "não constam"
- Frases de promessa encontradas (só para eu saber)
- Se o principal falhou: qual critério falhou

Tabela 2, teste do GA4:
| Hora do clique | Cookies aceitos? | Evento apareceu no Tempo real? | Nome do evento como aparece | Parâmetros vistos | Observação |
````

---

## 3. Moldura das caixas

Padrão dos posts já publicados com `affiliate: true` (`bebedouro-automatico-para-gatos-e-caes-vale-a-pena.md`, `melhor-racao-para-gatos-castrados-comparativo.md`), o mesmo HTML do componente `src/components/AffiliateBox.astro`. A medição do clique (`affiliate_click`, em `src/layouts/PostLayout.astro`) depende de `data-affiliate="true"` e lê `data-product` e `data-post`.

### Frontmatter

```yaml
affiliate: true
```

### Bloco do topo (logo depois do frontmatter)

```markdown
> **Publicidade:** este artigo tem links de afiliados. Se você comprar por eles, o Cia dos Bichinhos pode receber uma comissão, sem custo adicional pra você. Como associados Amazon, ganhamos com compras qualificadas.
```

### Caixa (uma por produto, abaixo do parágrafo do critério)

Placeholders: `{{TITULO}}` = título do anúncio, que pode ser encurtado sem acrescentar nada que não esteja nele (sem "o melhor", sem promessa). `{{NOTA}}` = uma frase só com características do relatório do Chrome (pode sair, a linha é opcional). `{{LINK}}` = link curto do SiteStripe enviado pelo Mário. `{{SLUG_DO_POST}}` = slug final do post.

```html
<aside class="affiliate-box" aria-label="Recomendação de produto patrocinada">
<span class="badge badge-publicidade affiliate-box__badge">Publicidade</span>
<div class="affiliate-box__content">
<div class="affiliate-box__info">
<p class="affiliate-box__product">{{TITULO}}</p>
<p class="affiliate-box__note">{{NOTA}}</p>
<a class="btn btn-accent affiliate-box__cta" href="{{LINK}}" target="_blank" rel="sponsored nofollow noopener" data-affiliate="true" data-product="{{DATA_PRODUCT}}" data-post="{{SLUG_DO_POST}}">Ver na Amazon</a>
</div>
</div>
<p class="affiliate-box__disclosure">Este é um link de afiliado: se você comprar por ele, o Cia dos Bichinhos pode ganhar uma comissão, sem custo extra pra você. Saiba mais na nossa <a href="/disclosure/">página de disclosure</a>.</p>
</aside>
```

`data-product` de cada caixa (fixo, para o relatório de cliques):

| Item | `data-product` | Exemplo de `{{NOTA}}` (só se o anúncio confirmar cada parte) |
|---|---|---|
| 1 | `natal-tapete-farejar` | "Tapete de tecido com {{MEDIDAS}} cm; o anúncio informa que é lavável {{COMO}}." |
| 2 | `natal-escada-sofa` | "Carga máxima de {{KG}} kg e {{ALTURA}} cm de altura, segundo o anúncio. Confira o peso do seu pet." |
| 3 | `natal-fonte-agua` | "Reservatório de {{L}} L com filtro; o anúncio informa que {{DESMONTA/LAVA}}." |
| 4 | `natal-caixa-areia-baixa` | "Caixa aberta de {{MEDIDAS}} cm, com entrada de {{ALTURA_ENTRADA}} cm, segundo o anúncio." |

Observação: o item 3, se ficar com o link já usado no bebedouro, mantém `{{LINK}}` = `https://link.amazon/B0b2fuap3` só depois de o Chrome confirmar que o anúncio continua ativo e com a tag.

---

## 4. Próximos passos

1. Mário roda o prompt da seção 2 e cola o relatório (até dom 20/12).
2. Curador preenche as caixas com os links e trechos do relatório (só o que constar).
3. `redator` escreve o rascunho do `/preparar` em `rascunhos/`, com as caixas nos pontos do critério; `revisor-tecnico` revisa; Mário aprova na seg 21/12.
4. Resultado do teste do GA4: registrar em `estrategia/aprendizados.md` (pendente de 2026-12-06), pelo `estrategista`.
