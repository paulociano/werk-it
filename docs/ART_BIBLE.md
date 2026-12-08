# Werk It! — ART BIBLE
v1.1 | 08/12/2026 | **Camp Pop 2.5D — Cinematic CGI 3D (refinamento aprovado pelo usuário).** Autoridade visual do projeto. Substitui a escolha pendente de ART_DIRECTION_OPTIONS.md, que permanece histórico. Os detalhes técnicos abaixo são baseline de produção, sujeitos à validação do lote 001, não a testes já realizados.

## 1. Tese
Sitcom gay brasileira adulta em assets raster 2D com aparência de CGI 3D cinematográfico, expressões teatrais, objetos domésticos camp e humor visual de duplo sentido. Premium casual game, não desenho infantil, não fotorealismo. O merge é a ação prioritária; cada prop deve ter função evidente e personalidade própria. Timing cômico editorial e luz de palco são influências subordinadas, não estilos alternativos.

## 2. Tokens e linguagem
| Token | Hex | Função |
|---|---|---|
| plum | #3B2049 | tinta, contraste, marca |
| magenta | #DB4A9B | ação e glamour |
| coral | #F67867 | calor e comédia |
| teal | #176C74 | contraponto e superfícies |
| gold | #F5C45B | conquistas e metais |
| ivory | #FFF2E4 | superfícies claras |
Usar cor por função, não só decoração. Rosa e arco-íris não são obrigatórios. Iluminação global simulada, luz superior esquerda suave, bounce light e oclusão ambiente discreta em junções; realces controlados, contraste no contorno, materiais PBR estilizados, sem aparência de plástico uniforme. Materiais distinguíveis (cerâmica brilhante, metal cromado, tecido acetinado, papel fosco). Contornos definidos pela geometria, luz e contraste local; evitar linhas de tinta dominantes. Formas arredondadas, bevels e detalhes grandes. A paleta é referência, não limite de todas as cores de pele, cenário ou item. Verificar contraste do UI real; fontes ainda não licenciadas/selecionadas: display condensada expressiva e sans arredondada de alta legibilidade, texto real em DOM/engine.

## 3. Personagens
Identidade conforme CHARACTER_BIBLE.md, sem alterar rostos por estilo. Adultos, cabeça aproximadamente 1/5–1/6 da altura, olhos e sobrancelhas expressivos, mãos naturais estilizadas, proporções adultas caricaturais. Silhueta distinta por personagem e roupa. Master em 3:2, quatro vistas corpo inteiro (frente, 3/4, perfil, costas), mesma escala e baseline, fundo neutro; vista isolada de runtime 2:3 RGBA. Retratos quadrados 512 ou 1024; exportar após verificar recorte. Davi preset A é referência de identidade cosmética, não aparência única. Camadas do avatar têm registro comum; nenhum rig/camada presumido a partir de render achatado.
Poses/expressões derivam do master aprovado; lateralidade real (sinal e brinco) não pode mudar. Dália/César mantêm anatomia facial e marcas; peruca, maquiagem e figurino mudam. Pele com translucidez sutil, olhos volumétricos com reflexos coerentes, cabelo em mechas escultóricas, tecidos com costuras e dobras plausíveis. Atuação: antecipação, pausa de reação, sobrancelha, gesto, recuperação. Sem personagens de franquias ou pessoas reais.

## 4. Props e geradores
Câmera ortográfica estilizada 3/4 frontal, vista levemente de cima (~15–25° como alvo, não medida de render). Frente e lado direito visíveis de modo coerente; evitar perspectiva extrema. Key light superior esquerda; sombra de contato curta, sem chão baked. Ocupação alvo 78–86% de canvas com margem, base/pivot consistente (centro inferior do objeto, coordenadas normalizadas registradas após QA). Master isolado 1024×1024 PNG RGBA; 512 quando suficiente; export 256×256 RGBA ou atlas com padding/extrusão após validação. O gerador ocupa célula normal mas tem silhueta robusta e estado visual próprio. Família evolui por complexidade, não mero recolor; legibilidade em 48/64 CSS px e zoom de board. Usar gags do MERGE_COMEDY_CATALOG: alças sinuosas, volumes geométricos ambíguos, bicos exagerados, plumas e luxo aplicado à banalidade. Insinuação abstrata, sem anatomia explícita. Um gag dominante por objeto, função reconhecível. Nomes, números, labels e piadas no catálogo/DOM, nunca baked no sprite. Nenhum emoji como asset final.

## 5. Cenários
WORLD_BIBLE é autoridade de layout. Wide 3:2 1536×1024 ou maior, câmera 3/4, profundidade por planos, pontos fixos de arquitetura, luz quente de dia e teatral à noite, cores específicas do distrito. Background sem personagens/HUD/texto; preservar área de atuação e diálogo. Portrait 2:3 dedicado se crop não respeitar landmarks. Reformas mudam props/materiais autorizados, não geometria e perspectiva. A0 apartment: porta verde esquerda, cozinha azul esquerda, sofá centro, janela fundo-direita, corredor direita, piso claro. Camadas e pivôs quando necessários, não prometer extração automática de planos.

## 6. UI e motion
Board 7×9, células neutras, ícones protagonistas, HUD conciso, até três pedidos; cor não é única indicação de nível/estado. Desktop board/painel lateral, mobile portrait com safe areas e toque/teclado. Grid spacing 4/8/12/16, radius funcional, sombra seletiva. Contraste, foco, texto escalável e reduced-motion. Ações claras apesar de microcopy adulta.
Motion: spawn 150–250ms, merge 180–300ms, recompensa 300–600ms; squash/stretch breve, antecipação de Dália, faíscas localizadas, sem bloquear ação ou flashes. Animações de pose por frames se necessário, preferir movimento parametrizado para props. Nenhum áudio/asset externo sem proveniência.

## 7. Pipeline e gate
1. Primeiro Davi master; validar identidade e render.
2. Dália master com mesmo núcleo de estilo.
3. Apartamento A0.
4. Cadeia coffee L1–L6 e gerador separado; gerar um atlas ou individuais, testar escala.
5. Mockup de board com assets aprovados, não afirmar gameplay.
6. Revisar estilo, alpha, dimensões reais, margens, baseline, identidade, silhuetas a 48/64px, estados e licenças/proveniência. Corrigir por delta, manter masters válidos. Só então aprovar lote e expandir.
Status: planned → generated → qa_passed → approved → exported; rejected quando falha. Não marcar generated sem render real; approved exige revisão. Arquivos master em art-source/masters, runtime em public/assets; nunca sobrescrever master aprovado silenciosamente. IDs, caminhos, prompt, styleVersion, ref, dimensões alvo/reais, status, provenance e pivot no ASSET_MANIFEST.json. Não confundir manifesto com arquivos existentes.
Batch 001 definido em prompts/BATCH_001.md. O estilo é aprovado; os renders ainda requerem aprovação. Não há build nem testes de runtime nesta fase.


## 8. Refinamento obrigatório de render — camp_pop_1.1
Pedido do usuário: acabamento mais renderizado em 3D, referência de qualidade de longas CGI como Pixar/DreamWorks, sem copiar IP ou personagens. Estética de longa de animação original para público adulto, com humor gay/camp, materiais táteis, iluminação cinematográfica e formas esculpidas. Substitui qualquer instrução anterior de volume pintado, contorno desenhado dominante ou acabamento plano. Render visual 3D não implica malha, rig, PBR maps ou mudança da engine: runtime segue 2D/2.5D com PNGs/WebP, salvo decisão técnica futura explícita. IDs, paleta, enquadramentos, famílias, dimensões, transparência e caminhos permanecem. Sem blur de profundidade em ícones. Master Davi anterior (camp_pop_1.0, draft) deve ser reavaliado ou refeito antes de servir de referência; preservar identidade e corrigir lateralidade; não sobrescrever arquivo aprovado. QA: volume por luz/oclusão, acabamento de materiais, ausência de traços planos, clareza em escala real e continuidade. Nenhum novo render validado nesta atualização.
