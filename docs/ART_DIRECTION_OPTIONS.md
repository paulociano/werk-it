# Werk It! — Art Direction Options
v0.1 | 08/12/2026 | Escolha pendente; greenfield, sem art lock ou masters aprovados. Os três estilos devem mostrar o mesmo Davi preset A, Dália, apartamento A0 e caneca coffee.02 para comparação justa. Briefs originais; não copiar IP.

## Tese comum
Uma sitcom brasileira adulta que transborda do diálogo para a própria silhueta dos objetos. O tabuleiro é funcional antes de ser decorado. Expressão de personagem, gag de prop e mudança de ambiente são os elementos assinatura. Referências anteriores (Hollywood Merge para estrutura de jogo, cartoons de sitcom para acting, palco drag para contraste) são inspiração declarada, não análise visual medida nem autorização de cópia.

## A — Camp Pop 2.5D (recomendação)
Eixo: volume pintado estilizado. Personagens com proporções adultas caricaturais, cabeça ~1/5–1/6 altura, mãos expressivas, silhuetas arredondadas e contorno seletivo. Props volumétricos em 3/4, materiais cerâmicos, vinil, metal e tecido simplificados; sombras suaves e highlights controlados, não plástico uniforme. Ambientes com perspectiva 3/4 e profundidade em camadas, quente de dia e teatral à noite.
Paleta candidata: ameixa #3B2049, magenta #DB4A9B, coral #F67867, petróleo #176C74, dourado #F5C45B, marfim #FFF2E4. Fundo do board neutro, cor de família só como apoio. Tipografia: display condensada e expressiva para marca, sans arredondada legível para UI. UI com abas, cards compactos, espaço regular 4/8/12/16px, profundidade seletiva; bordas arredondadas só onde comunicam interação. Motion squash/stretch e micro-pauses, sem efeito em cadeia que bloqueie input. Gag por curva, brilho e material. Risco: alto custo de consistência do volume; mitigar com master, luz e câmera fixas.
Dials: energia alta, densidade média, detalhe médio, dependência de assets alta, motion alto reativo, variância moderada.

## B — Deboche Editorial
Eixo: desenho 2D gráfico, contorno audacioso, proporções alongadas, ângulos geométricos, blocos chapados e sombras de 1–2 tons. Props com silhouettes exageradas de pôster, estampas abstratas, contraste de cores. Cenários em perspectiva simplificada, composição de revista e quadrinhos, luz via blocos. Paleta: tinta #241B35, framboesa #E83981, lima #C6E64E, turquesa #32B9B1, azul #466BC9, creme #FFF1D3. Display itálica compacta, sans UI limpa; layout editorial com caixas de fala e stickers pontuais, sem cobrir board. Motion snappy, cortes de reação, slides e deformação de contorno. Risco: ícones podem parecer planos e menos táteis; testar reconhecimento e feedback.
Dials: energia alta, densidade média-baixa, detalhe baixo-médio, dependência de assets média, motion médio-alto, variância moderada.

## C — Novela Neon
Eixo: ilustração digital de novela animada, anatomia adulta semi-realista estilizada, rosto detalhado, luz cinematográfica de palco, figurinos luxuosos. Props em 3/4 com materiais ricos e formas humorísticas controladas; fundos pintados com profundidade e luz local; preservar contraste em ambiente noturno. Paleta: azul-noite #201F42, vinho #6D255A, fúcsia #F25BB0, ciano #48C4D8, ouro #E7B65B, pêssego #FBE2CC. Display elegante com itálico teatral, sans neutra para UI; superfícies escuras e claros painéis de board, sem neon em todo elemento. Motion de holofote, antecipação teatral, transições por cena. Risco: produção e legibilidade em telas pequenas; detalhe de rosto e efeitos não devem competir com o merge.
Dials: energia média-alta, densidade média, detalhe alto, dependência de assets alta, motion médio, variância baixa.

## Comparação
A enfatiza tato e evolução de itens; B enfatiza humor gráfico e custo modular; C enfatiza narrativa, glamour e cinema. Recomendação A com timing de reação de B e iluminação de C apenas como referências subordinadas; não misturar estilos de render. Aprovação humana antes de promover ART_BIBLE.md como estilo final. Nenhuma imagem de teste foi gerada.

## Contrato transversal de produção (proposto, independente do estilo)
- Item master isolado PNG RGBA, canvas 512×512 ou 1024×1024, 3/4, luz superior esquerda, base/pivô consistente, objeto ocupa ~78–86% sem cortar; validar em 48/64px, sombras locais sem fundo baked. Export runtime 256×256 ou atlas conforme profiling. Níveis claramente distintos; geradores visualmente maiores sem alterar tamanho da célula. Não usar emoji como asset final.
- Personagens: master multi-view, retratos 1:1, full-body 2:3; alpha, escala e identidade fixas. Variantes baseadas no master; modularidade do avatar requer camadas realmente separadas e QA.
- Cenários: master landscape 3:2, portrait 2:3 dedicado se necessário, câmera e âncoras da WORLD_BIBLE. Foreground/props separados quando necessário; iluminação por estado.
- UI: textos reais em HTML/engine, iconografia separada; contraste, teclado, touch e reduced-motion. HUD simples, prioridade ao board e pedidos.
- Humor em cada asset: ler MERGE_COMEDY_CATALOG; nomes e textos localizados, design sugestivo abstrato e função legível, uma gag dominante por item. Evitar anatomia explícita, caricatura discriminatória, excesso de glitter e cores repetitivas.
- Arquivo: assetId estável, snake_case em filenames, art-source/masters e public/assets/exports, referência e prompt registrados, versão, licença/proveniência, dimensão, alpha, pivot, status. Sem prometer rig, layers ou atlas correto até validar.
- Gate: produzir depois da escolha apenas 1 master de Davi, 1 Dália, 1 cenário A0, 6 itens coffee e 1 gerador; testar leitura e continuidade antes dos outros. Revisar até aprovação, depois avançar para lote P0. Ainda não existem renders ou testes.
