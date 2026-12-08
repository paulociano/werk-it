# Werk It! — World Bible
v0.1 | 08/12/2026 | Layout e ambientação propostos. Fonte: CONCEPT.md e STORY_BIBLE.md. Cidade imaginária; referências brasileiras sem reproduzir marcas ou endereços reais.

## Tese
Nova Aurora é uma metrópole quente, de calçadas portuguesas, edifícios modernos e antigos, botecos, cafeterias, comércio e vida noturna. O contraste entre rotina e extravagância cria comédia visual: glamour improvisado, adesivos e cartazes fictícios, objetos domésticos com duplo sentido, decoração que conta histórias. A comunidade é diversa; nem todo cenário é rosa ou arco-íris. A identidade de cada distrito vem de arquitetura, materiais, luz e usos.

## Mapa lógico (não geográfico)
Vila Jasmim conecta Distrito Neon e Praça do Sol; Distrito Neon conecta Centro Antigo; Centro Antigo conecta Mirante; Mirante conecta Orla do Lago. Mapa 2D ilustrado com nós desbloqueáveis; sem navegação livre na V1.
| ID | Região e locais | Identidade | Progressão proposta |
|---|---|---|---|
| district.jasmim | apartamento, condomínio, café | paredes claras, azulejos, plantas, coral e verde | E01 |
| district.neon | Último Salto, rua, camarim | fachada vintage, roxo, petróleo, dourado, neon local | E02 |
| district.sol | academia, feira | concreto claro, frutas, azul e amarelo | S1 intermediária |
| district.antigo | ateliê, brechó, teatro | ladrilho, tijolo, madeira, esmeralda | S1 |
| district.mirante | restaurante e rooftop | skyline, âmbar e índigo | S1 |
| district.orla | lago, praça de eventos | verde, água, bandeirolas, palco temporário | S2 |
A ordem após E02 é proposta. O mapa não deve exibir locais fechados como jogáveis.

## Sets P0
### loc.apartment — apartamento de Davi (cerca de 44 m², layout fictício)
Adjacências: entrada abre na sala; cozinha americana atrás/esquerda; corredor à direita para quarto e banheiro; janela grande ao fundo/direita. Câmera master wide 3/4 vista da entrada, mesma orientação em todos os estados. Landmarks: porta verde à esquerda próxima, janela com vista de prédios ao fundo direita, bancada de azulejo azul à esquerda, sofá/parede de quadros ao centro, piso de ladrilho claro. Eixo secundário 3/4 de cozinha para sofá só após master aprovado; não inverter portas/janelas.
A0 mudança: caixas, sofá coberto, planta caída, cabides, caneca de alça sinuosa, bolsa, fita adesiva. A1 primeira faxina E01: caixas reorganizadas, sofá limpo, planta ereta; invariantes permanecem. A2 decoração: luminária, quadros, almofadas, planta e tapete; A3 fim S1: acabamento e fotos de memórias. Luz diurna quente; versão noite muda luz e exterior, não geometria. Props móveis em camadas; espaço para personagem entre sofá e janela e UI inferior, sem texto baked.
### loc.club.entry — fachada/entrada Último Salto
Fachada estreita de prédio antigo, porta dupla central, letreiro vazio para texto em runtime, janela alta esquerda, marquise dourada, bilheteria à direita. E02 teaser; C0 pintura descascada e lâmpadas apagadas, C1 limpeza/pintura, C2 letreiro aceso e fila opcional como camada de NPC. Manter alvenaria e portas.
### loc.club.stage — salão e palco
Entrada pelo fundo, bar à esquerda, palco ao fundo central com cortinas vinho, pista no meio, corredor do camarim à direita, cabine DJ lateral direita junto ao palco. Colunas próximas às paredes, bola espelhada central, piso quadriculado escuro. Master wide da entrada, câmera frontal palco para shows (vista derivada da mesma planta). C0 decadente: refletores quebrados, balde de goteira, caixas; C1 palco/bar reparados; C2 ensaio; C3 abertura: luzes e decoração festivas, mesmas âncoras. Slice requer somente master C0 (ou teaser) e não implica produzir todos os estados.
### loc.club.dressing — camarim
Corredor à esquerda, bancada com espelho de lâmpadas ao fundo, cabideiro à direita, duas cadeiras centrais, caixas baixas perto da porta. Lâmpadas douradas, parede ameixa, madeira clara. Perucas e acessórios como props móveis; gag: cabideiro que parece estar julgando o visitante. C0 bagunçado, C1 organizado, C2 evento. P1 ou teaser se necessário.
## Sets P1
| ID | Âncoras e câmera master | Estados e humor |
|---|---|---|
| loc.cafe | balcão em L à esquerda, janela frontal direita, mesas centrais, porta fundo | manhã/noite, dois dates na mesma mesa, canecas ambíguas |
| loc.gym | recepção esquerda, espelho fundo, halteres direita, corredor central | treino/evento; pesos com formas arredondadas, cartazes fictícios |
| loc.atelier | mesa de corte central, rolos de tecido esquerda, manequins direita, janela fundo | bagunça→coleção; fita métrica dramática |
| loc.rooftop | parapeito fundo, skyline, bar direita, mesas esquerda | date, festa, chuva (camada) |
| loc.theater | palco frontal, cortinas, coxias laterais | ensaio, competição, show |
| loc.pride | praça/lago ao fundo, percurso central, palco lateral, barracas | montagem→evento→desmontagem |
| loc.street | passeio, cruzamento, fachada clube e café em quadras diferentes | dia/noite, cartazes e eventos; manter posições |
Cada set P1 exige master, mapa de câmera e estado detalhado antes de produção; tabela não é planta validada.

## Contrato técnico e continuidade
Cenários de diálogo: master paisagem 1536×1024 ou maior (alvo), portrait dedicado 1024×1536 quando crop perder landmarks; cena UI define áreas seguras, não esticar. Cenários e props separados: background plate sem personagens, foreground optional alpha e state overlays quando viável; imagem-mestra limpa + versão de referência composta. Pivôs e coordenadas normalizadas registrados no manifest. Iluminação coerente; não redesenhar layout para mudar horário. Para cada asset registrar setId, cameraId, stateId, palette/styleVersion, dimensions, masterRef, license, status. QA comparar portas, janelas, mobiliário, escala, eixos, cores, sombra, recorte mobile, legibilidade de personagem e área de diálogo. Não gerar texto/logotipos baked; UI adiciona texto real localizável. Nenhuma planta/render foi validada ainda.
