# Werk It! — Merge Comedy Catalog
v0.1 | 08/12/2026 | Requisito do usuário: até itens genéricos devem trazer comicidade da cultura gay, formas ambíguas e duplo sentido. Esta tabela altera apresentação, não IDs, níveis, pedidos ou economia do GDD. Nomes de trabalho; texto separado de sprites.

## Gramática de humor
Cada item tem função reconhecível + uma gag visual e/ou verbal. Forma insinuante abstrata (alça sinuosa, duas curvas, bico exagerado, volumes geométricos), design de embalagem camp, expressões e contraste luxo/banalidade. Manter objeto cotidiano reconhecível, sem anatomia explícita. Não depender de bandeira, rosa ou glitter em tudo; alternar piada visual, trocadilho, ironia, dramatização e callback de personagem. Humor adulto com palavrões em texto quando apropriado; não fazer identidade ou corpo de alguém a piada. Nomes e descriptions localizáveis, sem texto baked. Ícone reconhecível sem ler a legenda a 48–64px; família e nível distinguíveis por silhueta/complexidade, não só cor. Nome engraçado no catálogo e nome funcional/subtítulo no pedido quando necessário. Usar mesma gag nas variantes do item.
## Catálogo P0 — 24 itens
| ID (item.) | Nome cômico / objeto funcional | Gag visual | Descrição de descoberta |
|---|---|---|---|
| cleaning.01 | Esponja de Baixa Autoestima / esponja | esponja dupla curva, fenda ondulada, espreme uma gota | Absorve água. Críticas, não. |
| cleaning.02 | Kit Passa Pano / kit limpeza | spray de cintura curvada, pano em laço dramático | Ideal para sujeira e ex que não presta. |
| cleaning.03 | Balde do Babado / balde | balde redondo, alça ondulada e espanador de plumas | Cabe água, detergente e meia fofoca. |
| cleaning.04 | Carrinho da Faxina Moral / carrinho | rodinhas cromadas, plumas, frascos sinuosos | Limpa tudo, menos o histórico do grupo. |
| cleaning.05 | Turbo Suga Drama / equipamento | aspirador compacto com mangueira em S e bocal largo | Sucção profissional. Julgamento incluso. |
| cleaning.06 | Central da Purificação / central | estação cromada, cúpula e spray duplo, pose de troféu | Até a consciência sai perfumada. |
| coffee.01 | Café de Emergência Emocional / sachê | sachê inflado com lacre em laço, grãos salientes | Acorda até a vontade de responder o ex. |
| coffee.02 | Caneca de Intenções Duvidosas / xícara | cerâmica arredondada, alça espiral assimétrica com duas curvas, pires oval | Segure pela alça. Pelo amor de Deus. |
| coffee.03 | CapuChino Safado / cappuccino | espuma em dois domos abstratos e arabesco, colher curvada | Quente, cremoso e cheio de segundas intenções. |
| coffee.04 | Brunch dos Expostos / bandeja | duas frutas redondas, croissant arqueado, caneca sinuosa | O café esfriou. A fofoca, não. |
| coffee.05 | Estação do Bico Quente / cafeteira | bicos cromados curvos, manoplas exageradas | Pressão alta e excelente desempenho. |
| coffee.06 | Barista Sem Vergonha / estação premium | máquina com volumes simétricos abstratos, acabamento teatral | Faz espuma melhor que muita promessa. |
| beauty.01 | Batom Boca de Fofoca / batom | cápsula coral com tampa em coração estilizado | Promete longa duração. O segredo, nem tanto. |
| beauty.02 | Duo Sem Filtro / duo | blush com duas metades e batom inclinado, espelho com moldura de sobrancelha | Para corar de vergonha por escolha própria. |
| beauty.03 | Paleta da Inveja / paleta | godês contrastantes em leque de palco | 12 tons de quem não liga, mas liga. |
| beauty.04 | Kit Cara de Pau / kit | pincéis em leque dramático, frascos curvos | Cobertura total para escolhas questionáveis. |
| beauty.05 | Maleta Não Nasci Ontem / maleta | fecho ornamental em lábios, divisórias coloridas | Documentos? Não. Evidências de glamour. |
| beauty.06 | Camarim Milagre Imediato / camarim | espelho luminoso com moldura de cílios, maleta | A luz é cara. A autoestima é por conta da casa. |
| fashion.01 | Retalho de Dignidade / retalho | tecido enrolado em curvas, canto franzido | Sobrou de um vestido e de três decisões ruins. |
| fashion.02 | Kit Costura e Cala / kit | fita métrica serpenteante, tesoura e carretel | Fecha a roupa. Fecha a boca, não. |
| fashion.03 | Corset Aperta Mas Não Sufoca / corset | cintura exagerada, laços largos, costura legível | Postura impecável. Boletos intactos. |
| fashion.04 | Figurino Não Vim Brincar / figurino | manequim simples, ombreiras esculturais, franjas | Atenção: entrada dramática inevitável. |
| fashion.05 | Look Causa Constrangimento / gala | vestido de gala com volume assimétrico e cauda | O convite dizia esporte fino. Problema deles. |
| fashion.06 | Diva de Utilidade Pública / figurino diva | traje-troféu de plumas geométricas e cristais | Aprovado pelo conselho imaginário das gostosas. |

## Geradores (fixos, distinguíveis de itens)
gen.cleaning: Caixa da Mudança do Caralho — caixa amassada, fita em X, canto de pano; spawn quique da tampa.
gen.coffee: Cafeteira de Segundas Intenções — alça e bicos sinuosos; vapor curto em espiral.
gen.beauty: Necessaire Sem Juízo — bolsa com fecho de boca estilizada; abre e exibe batom.
gen.fashion: Baú da Humilhação Chique — baú violeta com tecido escapando; tampa faz reverência.
Texto em UI: botão claro 'Gerar'; tooltip humorístico separado do custo. Nenhum spawn/merge exige clicar na gag.

## Feedback
Primeira descoberta: card com nome, descrição e família/nível; animação única 180–300ms (alvo GDD), expressão de personagem em marcos, sons curtos originais. Repetição usa feedback conciso, sem popup a cada merge. Exemplos: 'Subiu de nível. A dignidade, nem tanto.'; 'Esses dois não têm química.' (incompatível, explicar que só iguais combinam); 'Tá lotado, mona. Libere uma célula.' (board cheio). Oferecer modo de linguagem suavizada futuramente, sem esconder função. Nada de bloquear input para fazer piada.
## Expansão de catálogo (propostas)
Academia: Halter de Ego Inflado (peso de pontas arredondadas); Drinks: Coqueteleira de Segredos (cintura sinuosa); Skincare: Sérum do Filtro Real; Pride: Leque Corta Clima; Decoração: Vela de Intenções Suspeitas (espiral abstrata); Viagem: Mala de Bagagem Emocional; Tecnologia: Carregador de Energia Social; Perucas: Lace de Procedência Duvidosa. Expandir só após validar P0.
## QA e condição de parada
Cada item: nome funcional, gag específica, família/nível, spriteId, asset visual aprovado, direitos/proveniência, contraste no tabuleiro claro/escuro, alpha, 48/64px, sem colisão de silhuetas entre níveis; reconhecer pelo menos função e nível sem texto auxiliar em teste de comparação. Se ambiguidade comprometer função, reduzir a gag ou deslocá-la para descrição. Parar após 24 itens e 4 geradores aprovados; não produzir catálogo futuro em massa. Ainda não há render nem teste de legibilidade.
