# Werk It!

**Junte tudo. Menos o juízo.**

[Jogar no GitHub Pages](https://paulociano.github.io/werk-it/)

Jogo narrativo Merge-2 sobre a rotina de um homem gay adulto, com humor escrachado, cultura drag, amizades, romances, aplicativos fictícios de encontros e minigames integrados à história.

## Direção aprovada — 08/12/2026
- Nome de trabalho: Werk It!; repositório oficial https://github.com/paulociano/werk-it.
- Navegador desktop/mobile, publicação planejada via GitHub Pages.
- Combinação dos três conceitos: reconstrução pessoal, recuperação da boate e vida amorosa/social.
- Cidade fictícia inspirada no Brasil, linguagem adulta, palavrões e duplo sentido.
- Protagonista de história fixa e aparência personalizável.
- Core: gerar e combinar dois objetos iguais, cumprir pedidos, ganhar estrelas e desbloquear histórias.
- Ilustrações profissionais e animações expressivas.

## Documentos
- [Conceito oficial](docs/CONCEPT.md): direção aprovada, detalhes criativos de trabalho e contrato do slice.
- [Story Bible](docs/STORY_BIBLE.md): elenco, cidade, temporadas, escaleta e contrato narrativo.
- [Game Design Document](docs/GAME_DESIGN_DOCUMENT.md): regras, economia experimental, pedidos, dados, arquitetura candidata, testes e gates.
- [Alternativas históricas](docs/CONCEPT_OPTIONS.md): propostas originais, substituídas pelo conceito oficial.

## Estado inicial
Pré-produção. Conceito aprovado em sua direção; Story Bible e GDD v0.1 registrados, aguardam refinamento de arte, playtest e validação técnica. Não há código, assets finais, build ou publicação ativa. Nome e marcas fictícias ainda não verificados comercialmente.

## Marcos previstos na pré-produção
1. Character Bible, World Bible, Art Bible, wireframes e contratos de asset.
2. Grounding de versões e protótipo merge com placeholders e testes.
3. Vertical slice completo, com arte aprovada, dois capítulos e minigame.
4. Playtest, ajuste de economia e expansão da primeira temporada.
5. QA e publicação no GitHub Pages.

## Metodologia
[Skill Arsenal](https://github.com/paulociano/skill-arsenal), stack game-development-cycle, skills game-development-engineering, screenwriting-story-structure, narrative-dialogue-engineering, to-spec e save-game-persistence-engineering. O GitHub é a fonte oficial. Parâmetros provisórios não são resultados verificados; decisões de direção aprovadas não devem ser alteradas silenciosamente.

## Pré-produção artística
- [Character Bible](docs/CHARACTER_BIBLE.md) — identidades, expressões, poses, modularidade de Davi.
- [World Bible](docs/WORLD_BIBLE.md) — Nova Aurora, sets, layouts e estados.
- [Merge Comedy Catalog](docs/MERGE_COMEDY_CATALOG.md) — 24 objetos e 4 geradores, comicidade visual e textual.
- [Art Direction Options](docs/ART_DIRECTION_OPTIONS.md) — três estilos históricos; Camp Pop 2.5D selecionado.
- [Visual Production Prompts](prompts/VISUAL_PRODUCTION_PROMPTS.md) — prompts de personagens, cenários, itens, geradores e QA.

Requisito aprovado nesta etapa: até objetos genéricos do merge devem ter comicidade própria, formas ambíguas e duplo sentido. Direção Camp Pop 2.5D Cinematic CGI 3D aprovada em 08/12/2026. Próximo gate: validar o lote 001. Nenhum asset definitivo aprovado ou importado no repositório até esta atualização.

## Produção visual — Camp Pop 2.5D Cinematic CGI 3D
- [Art Bible v1.1](docs/ART_BIBLE.md): estilo oficial aprovado e contratos de produção.
- [Batch 001](prompts/BATCH_001.md): prompts executáveis e nomes de arquivos.
- [Asset Manifest](docs/ASSET_MANIFEST.json): inventário e status verificáveis; caminhos planejados não são arquivos existentes.

Refinamento camp_pop_1.1: acabamento de longa de animação CGI 3D, mantendo arte raster e runtime 2D/2.5D. O draft anterior de Davi exige nova revisão antes de ser master. Prompts do lote atualizados; caminhos intactos.

## Protótipo 0.1 (09/12/2026)
O estado histórico de pré-produção acima foi superado pelo primeiro recorte de regras: [Café, caos e carão](prototype/index.html), [contrato e QA](docs/PROTOTYPE_001.md). BATCH 001: 11 masters aprovados, 7 exports normalizados; legibilidade visual e playtest ainda pendentes. Execute via servidor HTTP local, sem dependências; não há publicação ativa confirmada.

## Playtest web
[Instruções de publicação e QA](docs/WEB_RELEASE.md). Fonte de publicação planejada: branch `gh-pages`, raiz. [Smoke test](qa/smoke/index.html) disponível no snapshot; execução no browser pendente. URL prevista https://paulociano.github.io/werk-it/; ativação Pages ainda necessária.

## Episódio 01 — protótipo 0.2
Playtest humano de café: 8/8 aprovados. [E01 experimental](episode-01/index.html), [contrato e testes](docs/EPISODE_01_PROTOTYPE.md), [BATCH 002](prompts/BATCH_002.md). Limpeza com placeholders até aprovação; protótipo original preservado.

## E01 0.3
[Drag & drop e BATCH 002](docs/E01_DRAG_AND_BATCH_002.md). Sete previews PNG verificados; arte aguardando aprovação. A raiz abre o E01. Contrato de drag testado; navegador e dispositivo pendentes.

## E01 0.4
Playtest humano 0.3: 8/8 aprovados, incluindo BATCH 002. [Persistência local experimental](docs/E01_SAVE_004.md): IndexedDB, recuperação e export/import; testes de runtime e playtest 0.4 pendentes.

## E01 0.5
[Apartamento e diálogos](docs/E01_APARTMENT_005.md), [BATCH 003](prompts/BATCH_003.md). A0 integrado, A1 e retratos aguardam assets; fallback identificado. Save e regras preservados. Playtest 0.4 parcial 7/8, QA isolado não confirmado.

## 0.6 — E02 and BATCH 003
[Implementation and QA](docs/E02_006.md) · [BATCH 004 prompts](prompts/BATCH_004.md). E02 rules and migration, preview artwork pending visual approval; Bateu! pending.

## 0.8 — Game feel, som e Bateu!
[Detalhes v0.7](docs/E07_GAME_FEEL.md) · [Detalhes v0.8](docs/E08_BATEU_AUDIO.md). Desenvolvimento direto na main. Interface de jogo, 14 previews B004, seis cenas cômicas, efeitos audiovisuais e minigame opcional com save v3. QA visual/device e assets finais ainda pendentes.

## 0.9 — BATCH 007 preview
[Integration and QA](docs/BATCH_007_ART.md). Twelve expression portraits for Dália and Caio, real opening art and save-initialization background, environmental UI art. Davi expressions blocked by lateral edge contact; neutral retained. All ten masters received. Browser QA and visual approval pending.

## 0.9.1 — HUD livre e QA de retratos
HUD e navegação inferior sem molduras. [QA do atlas facial](qa/batch-007/index.html): validação estrita de margens e extração condicionada. Davi v02 reprovado; fallback neutro preservado. QA visual em navegador pendente.

## 0.9.2 — Dicas contextuais
Ajuda opcional, sem gasto de energia/moedas ou ações automáticas. [Contrato e QA](docs/E09_HINTS.md). A campanha, os assets e o save v3 permanecem compatíveis.

## 0.9.3 — Closet de Davi (fundação)
[Contrato e QA](docs/E093_CLOSET.md) · [BATCH 008](prompts/BATCH_008.md). Perfil cosmético local separado do save da campanha; três fundos funcionais, um retrato existente, novos looks aguardando arte. Browser/device QA pendente.

## 0.9.3.1 — BATCH 008 integrado
Três looks selecionáveis, retratos normalizados 1024×1024 com margens de 32px; roupa selecionada preservada nos diálogos. Masters mantidos; [QA e exceções](docs/E093_CLOSET.md). Revisão humana e navegador pendentes.

## 0.9.4 — Expressões no Closet e preparação BATCH 010
[Contrato e QA](docs/E094_CLOSET_EXPRESSIONS.md) · [BATCH 010](prompts/BATCH_010.md). Prévia das expressões registradas por look; preset A permanece retido. Sem alteração de save ou economia. Novos masters planejados, não gerados no commit.

## 0.9.4.1 — BATCH 010 recebido
Davi casual v04 normalizado e integrado como preview; três looks com seis expressões. Bia e Bruno: masters de identidade RGB revisados, ainda sem retratos de runtime. [QA](docs/BATCH_010_QA.json) · [Próximo lote](prompts/BATCH_011.md). Browser e aprovação artística humana pendentes.

## 0.10 — Episódio 03 e BATCH 011
[Contrato e QA](docs/E03_010.md). Três novos pedidos, duas cenas, Bia e Bruno em diálogo, nova conquista e migração v1–v3 para v4. Retratos de runtime são previews normalizados; revisão humana e playtest em navegador pendentes. Objetos escondidos permanece no roadmap.

## 0.15 — Primeira temporada jogável

Da mudança de Davi à reabertura do Último Salto. A rota principal cobre **10 episódios, 27 pedidos, 22 cenas e oito famílias de merge**. Os geradores de Bar, Perucas, Sex Toys e Cruising aparecem na oitava coluna do tabuleiro conforme a história avança. Atividades opcionais incluem Bateu!, CSI Paetê, o café com Caio, as comandas do bar e as deixas de abertura. A conclusão das atividades entra no save v8 e as atividades podem ser rejogadas.

O save local importa versões 1–7. Na migração do v5, itens de Tecnologia viram itens de Sex Toys e itens de Palco viram itens de Cruising, com os mesmos níveis, posições e IDs de instância. O tabuleiro aceita arraste, toque ou teclado. Use as setas para navegar, Enter ou Espaço para selecionar e Escape para limpar a seleção. Os itens do pedido ficam visíveis juntos, inclusive em telas estreitas.

**Cenas da história** · Todas as 22 cenas exibem o cenário em destaque com as falas e os retratos. Em oito momentos, `Ver cenário` abre uma tomada entre falas ou depois do diálogo. A faxina e a reabertura têm transições entre as duas artes e permitem comparar antes e depois. As cenas podem ser revistas em Bastidores → História. Use **Pausar** para voltar ao tabuleiro e **Retomar cena** para voltar à última fala ou tomada, inclusive se recarregar a mesma aba. Durante a leitura, o jogo prepara a próxima imagem em segundo plano.

**Closet do Davi** · Use as moedas da campanha para comprar fundos opcionais. Veja cada fundo na prévia, compre com o saldo do jogo e salve o visual para usá-lo nos diálogos. O save da campanha conserva os fundos comprados ao exportar e importar.

**Arte e áudio da temporada** · Os 28 sprites e os quatro cenários do [BATCH 012](prompts/BATCH_012.md) estão integrados. O [manifesto](docs/ASSET_MANIFEST.json) registra os masters e exports. Duas trilhas acompanham os locais da campanha. A vinheta toca na reabertura e o efeito de pista é usado no CSI Paetê. O menu Bastidores permite ajustar música e efeitos separadamente.

**Rodar localmente** · Na raiz, execute `python3 -m http.server 3000` e abra `http://localhost:3000/`. Os testes de regras rodam com `node --test tests/*.test.mjs`.

**QA** · Rota completa em Chromium, toque emulado a 360×800, teclado, saves v4 e v5 importados, reload e reprises. Inspeção de largura também a 390×844 e 1024×768. Medição local com Chromium a 1280×900, a partir da tela inicial, registrou ~21,6 MB → ~1,2 MB de imagens na primeira tela de jogo. Playtest humano de ritmo e aprovação artística do BATCH 012 pendentes.

## Próximas iterações

1. **Jornada da temporada.** Mostrar os capítulos, locais visitados, reformas e atividades em um painel de progresso.
2. **Fluidez do merge.** Testar em celulares reais e medir o tempo entre tocar no gerador e ver o item. A partir das medições, reduzir toques repetidos e reprocessamento visual no tabuleiro e na bolsa.
3. **Pós-final.** Experimentar pedidos opcionais do Último Salto, com objetivos curtos e motivos para continuar usando as famílias desbloqueadas. Ajustar energia, tempo entre cenas e preços do Closet com os resultados do playtest.

## 0.16 — Jornada da Temporada (fundação)
O atalho **Jornada** mostra a rota dos dez episódios, pedidos entregues, reformas e atividades opcionais, a partir do save existente. A conclusão depende da cena final do episódio, não apenas do último pedido. Sem mudanças de economia ou formato de save. Mapa ilustrado B013-01 ainda pendente de revisão/export; rota textual responsiva como fallback funcional. [Contrato e QA](docs/E016_JOURNEY.md).

## 0.17 — Prévia visual do BATCH 013
Jornada ilustrada com dez marcadores interativos, três cenários de atividades carregados sob demanda. Quatro PNGs de runtime, cinco masters totalmente decodificados; palco C2 retido em QA e dois atlases ainda bloqueados. Nenhuma mudança de save ou regras. [Contrato e QA](docs/E017_BATCH_013.md). Aprovação humana, WebP, execução integral de testes e navegador pendentes.

## 0.19 — Bis do Último Salto
Após a cena “A noite é nossa”, quatro pedidos opcionais usam as oito famílias de itens. Cada entrega vale 15 moedas, uma única vez. A Jornada continua completa e a conquista final permanece acessível. O save v7 aceita o campo opcional `encoreCount` após a primeira entrega. Versões anteriores do jogo não reconhecem o saldo com bônus. Valores experimentais para playtest.

## 0.20 — Recarga de energia
A energia volta a cada 2 minutos, um ponto por vez, até 100. O contador usa o relógio do aparelho e inclui o tempo com a aba fechada. Ao chegar a 100, o tempo excedente é descartado. Os dois primeiros usos gratuitos continuam disponíveis. Com energia zerada, Descansar concede 20 pontos sem reiniciar a contagem. Em saves antigos, a contagem começa na primeira abertura com esta versão.

## 0.21 — Experiência de jogo
Dicas contextuais, proteção ao descartar peças do pedido, vagas da bolsa, orientação de toque, teclado e movimento reduzido. [Auditoria, evidências e roteiro de validação](docs/E021_EXPERIENCE.md).

## 0.22 — A cidade é uma passarela

Depois da cena final da primeira temporada, abra **Jogar temporada 02 · Festival da Orla** acima do tabuleiro. Escolha Jade ou Vênus para a direção. A escolha permanece na partida e altera os pedidos 2 e 10 e o epílogo. Cada episódio tem um pedido, uma abertura e um desfecho. O roteiro permite reler as cenas e pausar para jogar o bis. A Jornada original continua dedicada à T01.

Dez entregas valem 290 moedas no total. A T02 usa os geradores já liberados e não consome estrelas. O campo opcional festival guarda a direção, o número de entregas e a pausa no save v7. Exporte o progresso antes de alternar versões. Builds anteriores não reconhecem o saldo da T02.

Sete WebPs derivados dos masters do lote 020, carregados conforme o local. O mapa é ilustrativo. Os testes percorrem as duas rotas com retomada e verificam o saldo, os bloqueios e a disponibilidade de arte. Revisão visual no navegador e ajustes de ritmo ainda pendentes.

## 0.23 — Acervo de Nova Aurora
- **Closet** inclui academia, brunch e gala. As cenas usam expressões de Bia e Bruno e preservam o look escolhido por Davi.
- **Bateu!** permite trocar entre Caio, Nando e Igor. Trocar de perfil reinicia a conversa. Só o primeiro papo concluído concede cinco moedas, inclusive quando o jogador decide encerrar.
- **Jornada** exibe as dez conquistas da T01 e o elenco em Bastidores. **Casa** abre o álbum depois da reabertura.
- A geração, a combinação, o nível máximo e as recompensas usam sequências de seis quadros. A preferência de movimento reduzido mantém os sinais de progresso sem as animações.

[Inventário técnico](docs/runtime-previews.json) · [Escopo e verificação](docs/E023_PREVIEWS.md)

## 0.24 — Jade e Vênus no Festival da Orla
O lote 021 traz dois retratos de direção e dois atlas RGBA de seis expressões. Os originais em art-source/masters/characters usam 1254 × 1254 para os retratos e 1536 × 1024 para os atlas. A ordem é gargalhada, surpresa, deboche, preocupação, determinação e emoção. As 14 cópias WebP de 384 × 384 são carregadas sob demanda. O roteiro usa as expressões que correspondem às falas de cada personagem, com retorno ao retrato neutro em caso de falha. Sem mudanças nas recompensas, nos textos ou nos saves. Revisão artística pendente.

## 0.25 — Expressões nos Bastidores
O lote 022 adiciona Lúcia, Miguel, Toni, Igor e Nando. Cada personagem tem um retrato neutro e seis expressões na ordem do lote 021, com 35 arquivos WebP de 384 × 384 ao todo. Em Jornada → Bastidores, selecione uma expressão ou volte à vista de corpo inteiro. Jade e Vênus também têm esse controle. No Bateu!, Igor e Nando reagem às respostas na conversa. A figurinha original substitui a reação se a imagem falhar.

## 0.26 — Elenco completo nos Bastidores
O lote 023 traz os retratos de César e Alex e seis expressões de cada um, com 14 WebPs de 384 × 384. Os dez personagens da galeria agora têm oito opções cada. Caio usa as artes existentes de sorriso tímido e ironia leve. Se a imagem de corpo inteiro falhar, o seletor continua disponível para escolher outro retrato.

## 0.27 — O elenco entra em cena

Os episódios 4 a 10 ganharam 20 falas e uma passagem do bar para o camarim depois do expediente. O elenco usa os retratos e expressões já disponíveis. Toda fala da primeira temporada tem uma expressão e um retrato neutro de reserva.

As chaves das falas em `src/core/season-one.mjs` identificam os pontos de retomada. Preserve as chaves existentes ao editar o roteiro. Para inserir uma fala, use uma chave inédita na cena. Os cortes continuam vinculados à fala original mesmo quando a posição dela muda.

## 0.28 — Entregas conjuntas e diálogos em cena

Abra **Fila de pedidos** para ver os itens dos próximos pedidos. Quando dois ou mais pedidos consecutivos estiverem prontos, **Entregar juntos** mostra a quantidade e a recompensa total. **Entregar!** continua entregando só o primeiro. O jogo usa cada peça uma única vez, inclusive na bolsa, e grava o lote em uma única atualização.

Na campanha, a fila respeita o episódio e os geradores liberados. As cenas continuam em ordem e cada uma mantém seu custo. No Festival da Orla, as entregas preservam a direção escolhida e exibem os desfechos do lote na sequência. Os pedidos do Bis formam uma fila separada.

Em 70 falas da primeira temporada, um segundo personagem reage à conversa. Quem fala fica em destaque. Voltar ou retomar uma fala restaura a posição de cada personagem. A preferência do sistema por movimento reduzido desativa as transições.

## 0.29 — Vida do Davi

O tabuleiro passou de 7 × 9 para 8 × 11. Os 12 geradores têm posições próprias na grade, incluindo os quatro que antes ficavam na bancada. Saves antigos preservam linha, coluna, nível e identificador de cada item. A bolsa mantém oito espaços.

Abra **Vida do Davi** para ver os objetivos e localizar cada gerador. As quatro histórias são opcionais e podem avançar ao mesmo tempo. A adoção está disponível no início, o skincare depois da visita de Dália, a história de intimidade depois de conhecer Caio e o almoço de família ao fim do episódio 3.

Cada história usa uma família de quatro níveis. Entregue os níveis 2, 3 e 4 nessa ordem, pelo painel. A entrega final rende 25 moedas uma vez e libera as casas ocupadas pelo gerador e pelas sobras da família, inclusive na bolsa. Os diálogos continuam no painel, os itens descobertos ficam na coleção e Paçoca aparece em Casa depois da adoção. Os pedidos principais e suas recompensas continuam independentes.

## 0.30 — Acompanhar uma história

Em **Vida do Davi**, escolha uma história liberada e toque em **Acompanhar no tabuleiro**. As dicas passam a apontar para o gerador, o par ou a peça na bolsa necessários para aquele capítulo. A faixa mostra a meta, os toques que faltam no gerador e o custo em energia depois dos usos grátis. Quando já houver peças suficientes, combine os pares e abra a faixa para fazer a entrega.

**Voltar à campanha** restaura as dicas anteriores. Ao concluir a história ou recarregar a página, o acompanhamento termina. As entregas e os capítulos continuam salvos. Acompanhamento e dicas não movem peças nem gastam recursos por conta própria.

## 0.31 — Cenas de Vida do Davi

Cada uma das 12 tarefas começa com uma cena. Toque no gerador ou abra a história em **Vida do Davi**. Assistir ou pular libera o acompanhamento da tarefa sem gastar energia. Fechar com Esc deixa a cena pendente. **Rever cena** não altera o progresso.

As quatro histórias têm cenários próprios e usam os retratos e as reações da campanha. Partidas anteriores conservam as entregas e podem rever as cenas dos capítulos concluídos.

## 0.32 — Academia e Parada

Aula experimental abre ao concluir o episódio 4. Debaixo da bandeira abre ao concluir o episódio 6. A mala de treino e a maleta de adereços ocupam os cantos da nova linha do tabuleiro de 8 × 12. A migração para o formato 9 mantém as 88 casas anteriores nas mesmas posições.

Os seis arcos de Vida do Davi somam 18 cenas. O símbolo ▶ indica uma cena pendente e volta a ser + quando o gerador está pronto para criar peças.

## 0.33 — Entregas em conjunto na Vida do Davi

Com pelo menos duas tarefas prontas, abra **Vida do Davi** para conferir os itens e as moedas antes de entregar tudo de uma vez. Também dá para entregar só o capítulo selecionado. O resumo mostra todas as conversas liberadas e cada história guarda seu próprio histórico.

A entrega aceita peças do tabuleiro e da bolsa. Só entram capítulos com cena assistida ou pulada. Se algum item ou capítulo do grupo mudar, nenhuma entrega do grupo é registrada.

## 0.34 — Mesa em cena

Ao entregar pedidos, as cenas liberadas usam as estrelas previstas e seguem em sequência. A passagem entre episódios acontece sobre a mesa. A conclusão da temporada preserva a tela da conquista.

Toque na fala para avançar. O controle **Auto** e o menu **Bastidores** permitem interromper ou reativar o avanço automático. A leitura para quando a aba fica oculta. As entregas de Vida do Davi reproduzem as conversas sobre a mesa e mantêm o histórico em cada história.

Selecione uma peça para destacar pares. **Combinar** usa o par mais próximo e mantém o resultado na casa selecionada. Se houver outro par, o atalho fica disponível para a próxima combinação.

## 0.35 — Abertura de camarim

O manequim alterna três perucas enquanto os arquivos iniciais são pré-carregados. O botão **Entrar** aparece após o ciclo de 2,4 segundos, com limite de espera de 6 segundos. A preferência por movimento reduzido remove a animação e a espera mínima. O jogo só começa ao escolher **Entrar**.

## 0.36 — Mesa ampliada

A mesa mantém as 96 casas e ganha mais largura. Em telas acima de 700 px, os pedidos e a bolsa ficam na lateral. Em telas menores, o pedido aparece acima e a bolsa ocupa uma fileira abaixo da mesa.

Toque na ilustração de um pedido para localizar a peça disponível na mesa ou na bolsa. Se a peça ainda faltar, o jogo destaca o gerador. Essa consulta não gasta energia nem altera a seleção.

## 0.37 — Perucas em 3D

A abertura e o carregamento da partida usam a mesma faixa de três sprites transparentes em WebP. O original está em `art-source/masters/ui/wig-loader-v01.png`. Cada quadro de 320 × 360 fica em cena por 800 ms. A abertura inicia o ciclo quando a imagem está pronta, preservando o limite de seis segundos e o modo de movimento reduzido.
