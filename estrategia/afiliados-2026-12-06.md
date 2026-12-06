# Plano de afiliados: 06/12/2026

> Agente: `curador-afiliados`. Documento de planejamento: **não altera nenhum post**. Toda caixa em post existente é alteração de post publicado e segue o fluxo normal (`redator` escreve, `revisor-tecnico` revisa, "aprovado" do Mário). Links só os que o Mário mandar; sem preço, sem "o melhor", sem promessa de efeito, sem suplemento, petisco "funcional" ou remédio.

## 0. Contexto e expectativa honesta

- **Meta Amazon:** 3 compras qualificadas em cerca de 90 dias, contados do aviso de 03/12 (por volta de 03/03/2027).
- **Hoje:** só bebedouro automático e ração para gatos castrados têm `affiliate: true`. Na busca, os dois quase não aparecem (bebedouro com 1 impressão; ração fora da lista em 05/12).
- **Tráfego real é pequeno:** 164 impressões e 4 cliques no Search Console na semana de 26/11 a 02/12 (resumo de 05/12). Os posts com impressão são quase todos locais ou de segurança, com pouca intenção de compra. **Caixas nesses posts ajudam, mas sozinhas provavelmente não fecham 3 compras.** As melhores apostas são os dois posts de Natal (21/12 e 23/12, que entram no feed do Pinterest sozinhos por serem posteriores a 03/12) e itens baratos e de decisão rápida (garrafinha, pote dobrável, tapete, caixa de areia).
- **Pré-requisito (ação 3 do relatório de 05/12):** o Mário testa o clique no link do bebedouro e confere se o evento de afiliado aparece no GA4. Sem isso, não saberemos se as caixas novas geram clique.
- **Não contar compras próprias ou de familiares.** Isso costuma ser vedado no contrato de Associados; o Mário confere nos termos oficiais (associados.amazon.com.br), junto com o "plano B" já anotado em `pautas/posicionamento-2026-12.md` (não confirmado).
- **Concentrar links:** o mesmo produto (ex.: uma garrafinha com pote) pode servir a 3 posts de passeio. Um link só, repetido onde faz sentido, facilita para o Mário e concentra cliques num anúncio.

### Regras de montagem para qualquer post existente que receber caixa

1. `affiliate: true` no frontmatter.
2. Bloco "Publicidade" no topo, igual ao do bebedouro e da ração (com a frase "Como associados Amazon, ganhamos com compras qualificadas.").
3. Caixa no padrão `<aside class="affiliate-box">` (selo, nome do produto, nota curta, "Ver na Amazon" com `rel="sponsored nofollow noopener"`, `data-affiliate="true"`, `data-product`, `data-post` e linha de disclosure).
4. **No máximo 1 ou 2 caixas por post**, dentro da seção que já fala daquele cuidado. Nunca dentro de "Quando procurar o veterinário", nem colada em sinal de emergência.
5. Em post local: **não mexer em title, description nem em nenhuma informação local** (regra do relatório de 05/12). A caixa entra só na parte de "cuidados de tutor", que o próprio post já separa como "não são regras".

## 1. Mapa de oportunidades

Ordem: primeiro os posts com impressão (resumo de 05/12), depois os sem impressão com intenção de compra clara.

### 1A. Posts com impressão: onde a caixa cabe

| Prioridade | Post (impressões / posição) | Ponto do texto | Tipo de produto | Por que ajuda o leitor | Critério para o Mário escolher na Amazon |
|---|---|---|---|---|---|
| **1** | `pet-em-brasilia-guia-para-passear-com-o-cachorro-no-df` (25 / 6,1; 1 clique) | "Antes de sair", logo depois do item **"Leve água** num pote dobrável ou numa garrafinha com bico" | Garrafinha de passeio com pote/bico acoplado **ou** pote dobrável de silicone | O texto já manda levar; a caixa mostra um exemplo do que o próprio post descreve | Capacidade informada (algo entre 350 e 600 ml cabe na mão); bico ou pote que abre e fecha com uma mão; trava contra vazamento; material atóxico declarado no anúncio (sem BPA); fácil de lavar; avaliações sem queixa de vazamento |
| 1 (2ª caixa, opcional) | mesmo post | Item **"Leve saquinhos"** | Dispenser de saquinhos que prende na guia + refis | Mesmo motivo; item barato e recorrente | Refil em rolo padrão (fácil de achar depois); prendedor que encaixa na guia; quantidade de rolos informada |
| **2** | `pode-levar-cachorro-e-gato-no-metro-e-no-onibus-do-df` (3 / 9,3) | "Dicas para a viagem ser tranquila", item **"Leve água"** (potinho dobrável e garrafinha) | **Mesmo link** da garrafinha/pote do guia | Reaproveita o produto e o texto já existente | Os mesmos do item 1 |
| 2 (opcional) | mesmo post | "E no ônibus?", parágrafo **"E os gatos?"** ("vale acostumá-lo antes, em casa, com calma") | Peitoral com guia para gato (tipo H ou colete) | O post já diz que muitos gatos não andam de guia e sugere treino em casa | Ajuste em pelo menos 2 pontos; tabela de medidas por circunferência de tórax no anúncio; fecho que não abre sozinho; tecido leve. **Não** usar como "regra": a lei pede coleira e guia, e o texto não pode virar "precisa comprar" |
| **3** | `passeio-com-cachorro-idoso-no-calor-horario-ritmo-e-piso` (1 / 8,0) | "O que fazer em casa, antes e depois" (oferecer água; **"esconder petiscos para ele farejar"**) | (a) mesma garrafinha; (b) tapete de farejar (snuffle mat) | O post troca parte do passeio por faro em casa nos dias quentes; o tapete é o jeito pronto de fazer isso | Tapete: lavável na máquina ou à mão (dito no anúncio); base antiderrapante; tiras bem presas, sem peças pequenas soltas; tamanho compatível com o focinho do cão; nível de dificuldade baixo (cão idoso). **Não** usar botinha/sapatinho para pata: pode tirar firmeza do cão idoso e o post não recomenda |
| **4** | `cachorro-idoso-ofegante-no-calor-quando-e-normal-e-quando-preocupa` (2 / 5,5) | "O que fazer em casa nos dias quentes", item **"Água fresca sempre por perto, em mais de um ponto da casa"** | Pote extra de inox ou cerâmica, com base antiderrapante | Ajuda a cumprir o "mais de um ponto da casa" | Inox ou cerâmica (o Black Friday já cita como mais fáceis de higienizar); base de borracha que não desliza; capacidade adequada ao porte; **sem pote elevado** (o post da casa adaptada manda falar com o vet antes) |
| 4 (cautela) | mesmo post | Item "Ofereça opções. Uma cama mais fresca num cômodo" | Colchonete/tapete "gelado" ou cama de tecido respirável | Opção de descanso fresco | Só se o anúncio não exigir eletricidade nem água congelada; capa lavável; espessura baixa para o cão sair fácil. **O texto não pode dizer que "resfria", "refresca o cão" nem que evita golpe de calor.** Se o `revisor-tecnico` achar que vira promessa, fica de fora |
| **5** | `cachorro-comeu-bala-ou-chiclete-sem-acucar-o-perigo-do-xilitol` (25 / 9,6) | "Como evitar acidentes", item **"Descarte embalagens e restos em lixeiras com tampa"** | Lixeira com tampa e trava (pedal ou tampa com trava) | Prevenção concreta que o post já recomenda; casa cheia no Natal aumenta o risco | Tampa com trava ou pedal que o cão não abre com o focinho; base estável que não tomba; capacidade para cozinha. **Caixa longe de "O que fazer se ele comeu"**. Fazer junto com a eventual troca de title/description depois da coleta de 12/12 (relatório de 05/12), para não mexer no post duas vezes |

### 1B. Posts com impressão: onde **não** cabe

| Post | Por que não |
|---|---|
| `servicos-gratuitos-para-pets-no-df-o-que-o-gdf-oferece` (43 / 8,1; 3 cliques) | Post de serviço público e gratuito. Selo "Publicidade" no topo de um panorama do GDF soa contraditório e pode custar a confiança que está trazendo os únicos cliques. O relatório de 05/12 também pede para não mexer no texto. Só links internos |
| `maus-tratos-ou-animal-abandonado-no-df-a-quem-recorrer` | Tema de denúncia e animal em sofrimento. Qualquer produto ali é de mau gosto |
| `pode-levar-cachorro-na-agua-mineral-veja-a-regra-do-parque` (9 / 4,4) | O post é sobre cão **não** entrar. Kit de passeio fica forçado; o caminho é o link para o guia (ação 2 do relatório), que já terá a caixa |
| `gato-sabe-quando-vai-morrer-entenda-o-mito` (18 / 14,6) | Fim de vida. Produto ali parece oportunismo |
| `gato-pode-comer-chocolate-branco-entenda-o-risco` (10 / 29,8) | O único gancho seria "petiscos próprios para gatos", e comida/petisco em post de intoxicação não combina com a linha do blog |
| `cachorro-pode-comer-banana` e `...-maca` (posição 80+) | Fora de alcance na busca e o produto natural seria comida/petisco. Não vale |
| `fantasia-no-pet-e-seguro-vestir-o-cachorro-ou-o-gato` (1 / 4,0) | Vender fantasia num post que questiona se é seguro contradiz o texto |
| `gato-preto-da-mau-olhado...`, Eixão, Parque da Cidade | Sem gancho de compra (superstição) ou post local que o relatório pede para não mexer agora. Parque da Cidade pode receber o kit de passeio no futuro, se voltar a ter impressão |

### 1C. Posts sem impressão, mas com intenção de compra (segunda leva)

| Post | Ponto do texto | Tipo de produto | Critério |
|---|---|---|---|
| `viagem-de-fim-de-ano-levar-ou-deixar-o-cachorro-idoso` (**sazonal: dezembro**) | "Durante o trajeto", item "Garanta que ele viaje seguro e confortável no carro" | Cinto de segurança para cão (engate no cinto do carro + peitoral) **ou** caixa de transporte | Cinto: prende no **peitoral, nunca na coleira**; engate compatível com o fecho do cinto; comprimento ajustável. Caixa: o pet fica em pé e se vira dentro (critério do Black Friday); ventilação em mais de um lado; trava firme. Prioridade se der para aprovar antes de 20/12 |
| `casa-adaptada-para-cachorro-idoso-piso-escada-sofa-e-cama` | "Piso" (tapete com base emborrachada) e "Sofá e cama" (rampa ou escadinha) | Passadeira/tapete antiderrapante; rampa para sofá | Ver critérios da seção 2. É o post que mais se presta a caixa, mas não tem impressão: entra depois do 21/12 e do 23/12, ou junto |
| `quantas-caixas-de-areia-um-gato-precisa` | "Tamanho e tipo de caixa" | Caixa de areia grande, sem tampa | Cerca de 1,5 vez o comprimento do gato (critério do próprio post); medidas em cm no anúncio; borda baixa na entrada para gato idoso |
| `cama-ortopedica-para-cachorro-idoso-guia-de-escolha` | Final de "O que observar na hora de escolher" | **Nenhuma caixa.** Só link para o comparativo de 23/12 | O guia continua informativo (decisão de `pautas/pendentes.md`) |
| `sinais-de-artrite-em-cachorro-idoso-quando-procurar-o-vet` | — | **Não cabe caixa** | Post de sinais de doença; produto perto disso vira promessa de alívio. Já linka a casa adaptada, que é onde a compra entra |
| `enriquecimento-ambiental...` e `como-escolher-o-brinquedo-certo...` | "O que fazer" (brinquedo que libera petisco; arranhador) | Brinquedo dispenser de petisco; arranhador estável | Sem impressão; baixa prioridade |

## 2. Lista para o Mário escolher os links

### 2A. Post de 21/12: "Presente de Natal para pet idoso" (cão e gato)

Escopo da pauta: **critérios, não lista de produtos**; cama e rampa em uma linha cada, linkando o guia da cama (o comparativo só sai em 23/12; depois, trocar o link) e a casa adaptada. Sugestão: **3 a 5 links no total** (2 a 3 de cão, 1 a 2 de gato), cada um dentro da seção do critério que ele exemplifica. Links até **dom 20/12**; sem links, `affiliate: false` (decisão já registrada).

**Para cão idoso**

| Tipo de produto | Por que é presente útil | Critério objetivo para escolher | Evitar |
|---|---|---|---|
| Passadeira ou tapete antiderrapante | Atende o caminho cama → água → porta (casa adaptada) | Base emborrachada que não desliza; lavável; comprimento que cubra o trajeto; borda baixa para o cão não tropeçar | Tapete com base de tecido comum; franjas |
| Rampa ou escadinha para sofá/cama | Evita o pulo | Superfície antiderrapante; inclinação suave (rampa longa); largura maior que o corpo do cão; **carga máxima informada** acima do peso dele; estrutura que não balança | Degraus altos ou estreitos para cão de porte grande |
| Tapete de farejar ou brinquedo que libera petisco | Faro é atividade que o cão idoso aguenta bem | Lavável; sem peças pequenas soltas; tamanho adequado ao focinho; nível fácil | Brinquedo duro demais para dente sensível; brinquedo pequeno que pode ser engolido |
| Luz noturna com sensor (tomada) | O post da casa adaptada cita luz fraca no corredor | De tomada, sem fio no chão; luz fraca/amarelada; sensor de presença | Modelos a pilha soltos no chão (o cão derruba) |
| Peitoral de apoio com alça | Ajuda a dar suporte em escada e carro | Tabela de medidas por tórax; acolchoado; alça firme. **Texto deve dizer para pedir ao vet que mostre o uso** (como a casa adaptada já diz) | Promessa de "reabilitação" |
| Cama ortopédica | Só uma linha, com link para o guia/comparativo | (ver 2B) | Caixa de cama aqui: deixar a escolha para o post de 23/12 |

**Para gato idoso**

| Tipo de produto | Por que é presente útil | Critério objetivo | Evitar |
|---|---|---|---|
| Fonte de água | Liga com o post do bebedouro, que já tem 2 links do Mário | Os critérios da tabela do post do bebedouro (ruído, limpeza, filtro, nível mínimo). **Pode reaproveitar um dos links já fornecidos, se o Mário quiser** | Prometer que o gato vai beber mais |
| Caixa de areia de borda baixa e grande | Gato idoso pode ter dificuldade de pular a borda | Entrada rebaixada (altura da borda informada em cm no anúncio); cerca de 1,5 vez o comprimento do gato; sem tampa ou tampa removível | Caixa pequena; caixa com entrada por cima |
| Degrau ou rampa para sofá/janela | Gato idoso continua querendo lugar alto | Base antiderrapante; degraus largos; estável; tecido arranhável é bônus | Escadas leves que tombam |
| Cama baixa e macia (tipo ninho ou com borda baixa) | Lugar quente e fácil de entrar | Borda de entrada baixa; capa lavável; base antiderrapante. **Sem cama elétrica** | Prometer "aquecer articulações" |
| Arranhador horizontal (papelão) ou baixo | Gato idoso arranha deitado ou em pé no chão | Estável; tamanho que caiba o gato esticado; refil vendido à parte é bônus | Torre alta e leve |

**O que o post deve dizer para evitar (sem link):** suplemento e petisco "para articulação"; calmante, floral ou feromônio; roupinha e fantasia (link para o post da fantasia); brinquedo pequeno ou com peça solta; cama alta ou elevada para cão com mobilidade reduzida; comida da ceia como "presente" (linka o post da ceia de 25/12 depois que sair e os de chocolate/xilitol).

### 2B. Post de 23/12: "Cama ortopédica para cachorro idoso: modelos comparados"

**Quantas:** 2 a 4. Sugestão: **3**, cada uma cobrindo um perfil diferente, para o "qual escolher" ficar natural:

| Perfil | Tipo de cama | Por que escolher este tipo |
|---|---|---|
| A. Cão com mobilidade reduzida ou porte grande | Colchão ortopédico **sem borda ou com borda baixa**, perto do chão | Entra e sai sem degrau (critérios "altura das bordas" e "altura em relação ao chão" do guia) |
| B. Cão que gosta de apoiar a cabeça / se enrolar | Cama com **bordas (encosto) em 3 ou 4 lados**, borda de entrada mais baixa | Critério "bordas que sustentam a cabeça" |
| C. Cão com escapes de xixi | Cama com **capa removível lavável + capa interna impermeável** | Critério "capa removível e lavável" (o guia cita incontinência) |
| D. (opcional) Cão pequeno | Mesma lógica, tamanho P | Só se o Mário quiser cobrir porte pequeno |

**Checklist para cada anúncio (critérios do guia `cama-ortopedica-para-cachorro-idoso-guia-de-escolha`):**

1. **Espuma:** o anúncio diz o tipo (viscoelástica/memory foam ou espuma ortopédica) e, de preferência, a **espessura em cm** e a densidade. Se o anúncio diz "ortopédica" mas o enchimento é fibra, flocos ou "siliconizada", **não serve**.
2. **Firmeza:** procure nas avaliações comentários sobre "afundar" ou "amassar com poucos meses". Muitos comentários assim, descartar.
3. **Tamanho:** dimensões em cm no anúncio, com mais de um tamanho disponível. O post vai ensinar a medir o cão esticado e somar margem.
4. **Bordas:** altura das bordas e da entrada informadas (ou visíveis nas fotos).
5. **Capa:** removível, com zíper, e lavável (ideal: diz se vai à máquina). Capa interna impermeável é diferencial.
6. **Base:** antiderrapante; ventilada ou de tecido respirável é bônus (Brasília no calor).
7. **Altura em relação ao chão:** baixa. **Evitar cama suspensa/elevada** para o perfil A.
8. **Entrega:** chegar antes do Natal ajuda a conversão; vendedor com boa reputação e política de troca clara (critério do post de Black Friday).

**Descartar:** anúncio que promete "alivia dor", "trata artrite" ou "recomendado por veterinários" (o blog não pode repetir e não deve parecer que endossa); anúncio sem medidas; cama "ortopédica" só no nome.

**O que o Mário manda até ter 22/12:** os 2 a 4 links, uma foto de capa (ou escolhe no Pexels) e, para cada cama, o **texto do anúncio colado** (título, medidas, espuma, espessura, capa, base). O post só afirma o que estiver nesse texto, como no bebedouro ("Reunimos abaixo apenas o que consta nos anúncios").

## 3. Estrutura sugerida para o comparativo de camas (texto final é do `redator`)

Modelo: o comparativo de ração (seções por produto + tabela + "qual escolher") com o cuidado do bebedouro ("o que o anúncio informa").

**Frontmatter:** `affiliate: true`; `species: cachorro`; `category: cuidados`; `pilar: cuidar`; `pinBoard` definido no "aprovado" (sugestão: `cuidados-e-higiene`); `pinTitle`/`pinSubtitle` e `pinterestTitle`/`pinterestDescription` do `social-media`. Title sem "melhor" (ex.: "Cama ortopédica para cachorro idoso: modelos comparados").

1. **Bloco "Publicidade"** no topo, com a frase da Amazon.
2. **Resposta rápida:** não existe uma cama certa para todo cão idoso; o que muda a escolha é porte, mobilidade, se ele apoia a cabeça e se tem escapes. Nome dos modelos comparados e o perfil de cada um em uma frase.
3. **O que comparamos (e por quê):** os 7 critérios do guia em tabela "Critério | Por que importa" (espuma, firmeza, tamanho, bordas, capa, base/ventilação, altura). Link para o guia em vez de repetir a explicação.
4. **Antes de escolher: meça o cão.** Medir esticado, do nariz à ponta do rabo, e somar margem; observar onde ele dorme hoje (do guia).
5. **Os modelos: o que o anúncio informa.** Aviso de que só reproduzimos o que está nos anúncios e de que vale conferir a página. Uma seção H3 por cama, com:
   - caixa de afiliado (padrão `affiliate-box`, nota curta com tamanho/tipo, sem preço);
   - uma frase de apresentação;
   - lista: espuma e espessura, dimensões, bordas, capa, base, tamanhos disponíveis (o que faltar no anúncio vira "não informado");
   - **Para quem faz sentido** (perfil A, B ou C);
   - **Pontos de atenção** (ex.: borda alta para cão que tropeça; capa não vai à máquina; espessura não informada).
6. **Lado a lado:** tabela com as camas em colunas e os 7 critérios em linhas; "não informado" onde o anúncio não diz. Nota: dados dos anúncios, podem mudar.
7. **Qual escolher:** por perfil, em bullets ("Seu cão tem dificuldade para levantar ou é de porte grande?" → modelo A; "Gosta de apoiar a cabeça?" → B; "Tem escapes de xixi?" → C; "Mora em casa quente e ele fica muito parado?" → a de base ou capa mais respirável).
8. **Cuidados com a cama no dia a dia:** onde posicionar (local fresco, sem escada, perto da família; link para a casa adaptada), lavar a capa, sinal de troca (espuma não volta à forma).
9. **Quando procurar o veterinário:** cama ajuda no conforto e **não trata dor nem artrite**; dificuldade persistente para levantar, mancar ou gemer pedem consulta. Link para sinais de artrite.
10. Rodapé informativo padrão ("não substitui a avaliação de um médico-veterinário").

**Links internos:** guia da cama, casa adaptada, sinais de artrite, com quantos anos o cachorro fica idoso / calculadora; e o presente de Natal de 21/12. Depois do "aprovado", o guia da cama passa a linkar o comparativo (alteração já prevista na pauta).

**Frases a não usar:** "a melhor cama", "alivia a dor", "trata/previne artrite", "recomendada por veterinários", qualquer preço ou "custo-benefício" com valor.

## 4. Ordem sugerida

1. **Esta semana:** teste do evento de clique no GA4 (pré-requisito).
2. **Até 20/12:** links do presente de Natal (3 a 5). **Até 22/12:** 2 a 4 camas + texto dos anúncios + foto.
3. **Junto com os links do Natal (mesmo pedido ao Mário):** 1 link de garrafinha/pote dobrável, para o guia Pet em Brasília, o metrô e o passeio no calor (uma alteração, três posts). Opcional: cinto de segurança/caixa de transporte para a viagem de fim de ano, se der para aprovar antes das festas.
4. **Depois de 23/12:** casa adaptada (tapete e rampa), caixa de areia, pote extra no ofegante e lixeira no xilitol (este, junto com a decisão de 12/12 sobre title/description).
