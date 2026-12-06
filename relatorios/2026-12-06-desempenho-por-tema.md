# Desempenho por tema — Cia dos Bichinhos — 2026-12-06

> **Pergunta do Mário:** o foco em "cão idoso" restringe demais?
>
> **Fontes:** resumos de `relatorios/dados/` (13/11, 20/11, 21/11, 28/11 e 05/12, e os de 30/10 e 07/11 só como contexto), `relatorios/dados/2026-12-06-pinterest-overview.csv`, relatórios semanais e briefing de dezembro em `relatorios/`, e o frontmatter dos 51 posts em `src/content/blog/`. Os resumos já trazem **todas** as páginas com impressão, então não precisei abrir os JSON completos (eles ficam só para auditoria).
>
> **Sem dados:** vendas da Amazon (não coladas) e cliques em afiliado no GA4 (sem dados em todas as coletas). GA4 e Cloudflare têm volume de 0 a 20 visitas por semana e não separam bem por tema, então ficaram fora desta análise. Nenhum número foi estimado.

## Como os números foram somados

- **Search Console, 4 janelas de 7 dias sem sobreposição:** 04–10/11 (coleta de 13/11), 12–18/11 (21/11), 19–25/11 (28/11) e 26/11–02/12 (05/12). Total de 28 dias, de 04/11 a 02/12, **sem o dia 11/11**.
- **A coleta de 20/11 (janela 11–17/11) ficou de fora da soma.** Ela repete 6 dos 7 dias da coleta de 21/11, e somar as duas contaria as mesmas impressões duas vezes.
- **Antes de 04/11 quase não havia dado:** de 3 a 9 impressões por semana no site todo, e só 16 de 36 posts estavam indexados em 04/11. Os posts antigos (agosto a outubro) só entraram no índice entre 04 e 07/11. Na prática, eles tiveram **cerca de 4 semanas de índice**, não 3 meses.
- **"Melhor posição"** é a melhor posição média semanal da página em alguma das 4 janelas. Não é a posição de uma busca específica.
- A soma por página dá 451 impressões; o total do site nas 4 janelas é 445. A diferença vem do próprio Search Console, que agrega por página de um jeito e por site de outro. Não muda a leitura.
- **No período inteiro foram 5 cliques no site todo.** Qualquer comparação aqui é **sinal**, não tendência.

## Classificação dos 51 posts

| Grupo | Posts | Critério |
| --- | --- | --- |
| 1. Cão idoso | 7 | idoso/sênior no título ou no tema |
| 2. Local Brasília/DF | 7 | lugar, regra ou serviço do DF |
| 3. "Pode comer" / alimentação | 7 | "pode comer", "comeu" (tóxicos) |
| 4. Gato: comportamento e curiosidades | 12 | gato, sem foco em sintoma |
| 5. Saúde e cuidados gerais | 15 | sintomas, cuidados e comportamento de cão/pet em geral |
| 6. Compras / afiliado | 3 | `affiliate: true` (bebedouro, ração) e Black Friday |

Casos de fronteira: "gato se lambendo demais" (categoria `cuidados`) ficou em saúde; "ansiedade de separação", "etiqueta pet", "enriquecimento ambiental" e "brinquedo" (comportamento de cão/pet) ficaram em saúde e cuidados gerais; a Black Friday tem `affiliate: false`, mas é post de compra e ficou no grupo 6.

## Resultado por grupo (Search Console, 04/11 a 02/12)

| Grupo | Posts | Publicação | Impressões | Cliques | Melhor posição | Posts com ≥1 impressão | Última janela (26/11–02/12) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1. Cão idoso | 7 | 26/08 a 30/11 (5 de 7 depois de 09/11) | **9** | 0 | 4,0 | 2 de 7 | 3 |
| 2. Local DF | 7 | **15/11 a 04/12 (todos)** | **97** | **4** | **2,8** | 5 de 7 | 80 |
| 3. "Pode comer" | 7 | 03/09 a 03/11 | **211** | 1 | 7,0 / 7,3 | 7 de 7 | 63 |
| 4. Gato | 12 | 27/08 a 06/11 | **73** | 0 | 3,7 | 6 de 12 | 21 |
| 5. Saúde e cuidados gerais | 15 | 14/08 a 02/11 | **13** | 0 | 1,0 | 6 de 15 | 1 |
| 6. Compras / afiliado | 3 | 13/10 a 05/11 | **39** | 0 | 3,5 | 2 de 3 | 1 |

### Comparação justa: mesma janela, só posts que já estavam no ar a semana inteira

Para reduzir o viés de idade, a tabela abaixo usa só a última janela (26/11–02/12) e só posts publicados até 26/11.

| Grupo | Posts no ar a semana toda | Impressões | Por post |
| --- | --- | --- | --- |
| 2. Local DF | 4 (metrô, Parque, Água Mineral, GDF) | 55 | ~14 |
| 3. "Pode comer" | 7 | 63 | ~9 |
| 4. Gato | 12 | 21 | ~2 |
| 6. Compras | 3 | 1 | ~0,3 |
| 1. Cão idoso | 6 (sem o ofegante) | 1 | ~0,2 |
| 5. Saúde e cuidados gerais | 15 | 1 | ~0,1 |

**Detalhe importante:** os posts locais tinham de 1 a 11 dias de vida no início dessa janela. Os de cão idoso tinham de 3 a 92 dias. **Os locais, mais novos, apareceram mais.** Então a idade não explica a diferença entre esses dois grupos.

## Leitura grupo a grupo

### 1. Cão idoso: sem sinal no evergreen, sinal fraco no sazonal

| Post | Publicado | Dias até 02/12 | Impressões | Melhor posição |
| --- | --- | --- | --- | --- |
| Sinais de artrite em cachorro idoso | 26/08 | 98 | 0 | — |
| Cama ortopédica para cachorro idoso | 24/10 | 39 | 0 | — |
| Com quantos anos o cachorro fica idoso | 09/11 | 23 | 0 | — |
| Passeio com cachorro idoso no calor | 11/11 | 21 | 7 | 4,0 |
| Casa adaptada para cachorro idoso | 16/11 | 16 | 0 | — |
| Viagem de fim de ano com o cachorro idoso | 23/11 | 9 | 0 | — |
| Cachorro idoso ofegante no calor | 30/11 | 2 | 2 | 5,5 |

- **Os 4 evergreen (artrite, cama, idade por porte, casa adaptada) não tiveram nenhuma impressão em 4 semanas,** mesmo indexados e com links internos desde 20/11. Artrite e cama já tiveram tempo de índice parecido com o dos outros posts antigos (cerca de 4 semanas) e não apareceram. Isso é **sinal negativo fraco**: o volume do site é pequeno, mas outros grupos com a mesma idade de índice apareceram.
- **Os 2 que apareceram juntam idoso + calor** (passeio e ofegante), em posições de 1ª página (4,0 e 5,5). São poucas impressões (7 e 2), mas a posição é boa.
- **Sem dado ainda:** viagem de fim de ano (9 dias) e ofegante (2 dias de janela). Casa adaptada (16 dias) está no limite.
- A calculadora de idade (página, não post) teve 4 impressões na posição 47,3 em 12–18/11 e depois sumiu.

### 2. Local Brasília/DF: o único sinal positivo claro

| Post | Publicado | Dias até 02/12 | Impressões | Cliques | Melhor posição |
| --- | --- | --- | --- | --- | --- |
| Metrô e ônibus do DF | 15/11 | 17 | 5 | 0 | 3,0 |
| Parque da Cidade | 18/11 | 14 | 10 | 0 | 7,4 |
| Água Mineral | 20/11 | 12 | 14 | 0 | 2,8 |
| Serviços gratuitos do GDF | 25/11 | 7 | 43 | 3 | 8,1 |
| Guia Pet em Brasília | 27/11 | 5 | 25 | 1 | 6,1 |
| Maus-tratos no DF | 02/12 | 0 | — | — | (fora da janela) |
| Eixão do Lazer | 04/12 | — | — | — | (fora da janela, ainda fora do índice) |

- **4 dos 5 cliques do período inteiro vieram daqui**, e todos os 5 posts com janela tiveram impressão, sempre na 1ª página ou perto (2,8 a 9,3).
- É o grupo **mais novo** de todos, e mesmo assim lidera em impressões por post.
- O filtro de "buscas locais" do resumo marcou 0 em todas as coletas. Ele só conta consultas com "Brasília/DF" no texto. As consultas visíveis que combinam com o GDF ("atendimento gratuito veterinário", "agendamento veterinario publico") não citam a cidade. Então **não sei se quem viu é de Brasília**, só que as páginas locais aparecem.
- Ressalva: 43 das 97 impressões são de um post só (GDF), numa única semana.

### 3. "Pode comer" / alimentação: muita impressão, quase toda inútil

| Post | Publicado | Impressões | Cliques | Melhor posição |
| --- | --- | --- | --- | --- |
| Xilitol (bala/chiclete) | 31/10 | 83 | 1 | 7,3 |
| Banana | 06/10 | 57 | 0 | 79,5 |
| Maçã | 03/11 | 33 | 0 | 82,4 |
| Chocolate branco (gato) | 01/11 | 28 | 0 | 27,6 |
| Ovo | 16/10 | 5 | 0 | 91,0 |
| Chocolate (cão) | 19/10 | 3 | 0 | 87,7 |
| Atum (gato) | 03/09 | 2 | 0 | 7,0 (1 impressão) |

- O grupo lidera em impressões (211), mas **98 delas (banana, maçã, ovo, chocolate) estão na posição 80 ou pior**, onde ninguém clica.
- **Só o xilitol funciona:** 83 impressões na 1ª página e 1 clique. É toxicidade/urgência ("comeu, e agora?"), não "pode comer X". Mesmo assim, 1 clique em 83 impressões é pouco.
- Leitura: **sinal negativo para "pode comer X"** (confirma a regra de não fazer post novo desse tipo) e **sinal positivo fraco para urgência/toxicidade**.

### 4. Gato: comportamento e curiosidades: sinal fraco, sem clique

- 73 impressões, 0 cliques. Metade dos posts (6 de 12) apareceu.
- Destaques: **"Gato preto dá mau-olhado?"** (13 impressões, posição 3,0 a 4,5 em todas as janelas) e **"Gato sabe quando vai morrer?"** (50 impressões, posição subindo de 44 para 14,6).
- Os de comportamento prático (caixa de areia, se escondendo, parou de brincar, ronrona, apresentar gato novo) **não apareceram** em 4 semanas de índice.
- "O que os gatos enxergam" saiu do índice (rastreado pela última vez em 07/11).
- Leitura: **sinal positivo fraco**, concentrado em 2 posts de mito/curiosidade.

### 5. Saúde e cuidados gerais: sinal negativo

- **15 posts, 13 impressões, 0 cliques.** Na última janela, 1 impressão no grupo inteiro.
- São quase todos posts antigos (agosto a outubro), com o mesmo tempo de índice dos posts de "pode comer" e de gato, que apareceram bem mais.
- A posição 1,0 é da "fantasia no pet" com 2 impressões; não indica tema forte.
- "Sinais de que seu pet está doente" saiu do índice (rastreado em 19/11).
- Leitura: tema genérico, muito disputado por sites grandes. **Ampliar o blog para cuidados gerais não mostrou retorno.**

### 6. Compras / afiliado: sinal negativo na busca, sem dado de venda

- Ração para gatos castrados: 32 impressões, melhor posição 15,3, e **sumiu na última janela**. Bebedouro: 7 impressões, posição 3,5 a 13,8. Black Friday: nenhuma impressão no Search Console.
- **Sem dado de clique em afiliado nem de venda**, então não dá para dizer se o grupo converte.

## Pinterest (06/11 a 06/12, orgânico)

O que dá para inferir é pouco, porque **as pastas não batem com os grupos de tema**. Por exemplo, a pasta Comportamento tem o guia Pet em Brasília (local) e a viagem do cão idoso; Saúde e Segurança tem o ofegante (idoso), o GDF e o maus-tratos (locais). E os pins até 02/12 foram criados à mão, sem registro no repositório de qual post foi para qual pasta.

| Pasta | Impressões | Cliques no pin | Cliques para o site | Salvamentos |
| --- | --- | --- | --- | --- |
| Cuidados e Higiene | 413 | 1 | 0 | 0 |
| Comportamento | 175 | 0 | 0 | 0 |
| Saúde e Segurança | 67 | 1 | 0 | 0 |
| Alimentação | 30 | 0 | 0 | 0 |

- **Cuidados e Higiene é praticamente o pin da Black Friday:** 404 das 413 impressões. Sem ele, a pasta fica com menos de 10. O mesmo pin ainda aparece com mais 5 impressões na versão canônica, então a conta é aproximada.
- **Sem a Black Friday, Comportamento lidera (175)**, mas a pasta mistura local, idoso e outros temas, e não sei quantos pins há em cada pasta. Não dá para atribuir isso a um tema.
- **Alimentação é a pasta mais fraca (30)**, coerente com o resultado ruim de "pode comer" na busca. Mas também pode ter menos pins. Não sei.
- **Engajamento zero em todos os temas:** 2 cliques no pin, 0 para o site e 0 salvamentos no mês. Hoje o Pinterest não diz qual tema traz leitor, porque nenhum trouxe.
- O único sinal é que **um pin sazonal de compra (Black Friday) teve distribuição muito maior** que os outros. É um pin só, e pode ter sido sorte do algoritmo.

## Conclusão

| Sinal | Grupos |
| --- | --- |
| **Positivo** | **Local DF** (claro, mesmo com os posts mais novos); **gato: mitos e curiosidades** (fraco, 2 posts, sem clique); **urgência/toxicidade** (xilitol, 1 post) |
| **Sem sinal ainda (falta tempo)** | Cão idoso **sazonal/situacional**: ofegante (2 dias de janela), viagem de fim de ano (9 dias), casa adaptada (16 dias); maus-tratos e Eixão (fora da janela) |
| **Negativo** | **Cão idoso evergreen** (artrite e cama sem impressão, fraco); **"pode comer X"** (posições 80+); **saúde e cuidados gerais** (15 posts, 13 impressões); **compras/afiliado na busca** |

### O que isso sugere sobre o foco em cão idoso

1. **O nicho estreito não é o problema.** Abrir para temas gerais já foi testado sem querer: os 15 posts de saúde e cuidados gerais, com o mesmo tempo de índice, trouxeram 13 impressões e nenhum clique. Mais amplo, nesse caso, não trouxe mais tráfego.
2. **O que não funcionou foi o cão idoso genérico** (artrite, cama, idade, casa adaptada): são buscas disputadas, sem nada que diferencie o blog. Os dois posts de idoso que apareceram têm um recorte específico (calor), e foram direto para a 1ª página.
3. **O que diferencia o blog hoje é o local.** É o único grupo com clique de verdade (4 de 5) e aparece mais rápido que todos os outros. Pelos dados, **o posicionamento mais forte é "Brasília/DF" primeiro e "cão idoso" como recorte secundário**, de preferência sazonal ou local (por exemplo, idoso + calor do DF, ou idoso + passeio em parque do DF). Cão idoso como identidade principal não tem apoio nos dados.
4. **Gato (mitos e curiosidades) mostra algum sinal** que o foco atual não aproveita. São só 2 posts e nenhum clique, então é algo a observar, não motivo para mudar a pauta.
5. **Ressalvas:** são 445 impressões e 5 cliques em 4 semanas, num domínio novo. Um post a mais ou a menos muda o quadro. Os posts de idoso mais recentes (viagem, ofegante, casa adaptada) ainda não tiveram tempo. **Reavaliar no fim do teste de 8 semanas (semana de 04/01/2027)**, com a medida local por página e o `rowLimit` maior que já foram propostos em 28/11 e 05/12. Sem isso, continuaremos sem saber por quais buscas os cliques chegam.

---
_Dados ausentes: vendas da Amazon (não coladas), cliques em afiliado no GA4 (sem dados), mapeamento pin → post no Pinterest (pins manuais até 02/12), consultas por página no Search Console (a coleta mostra só 10 consultas, sem cruzar com a página). Nenhum número foi estimado._
