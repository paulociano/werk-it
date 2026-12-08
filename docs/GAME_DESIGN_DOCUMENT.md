# Werk It! — Game Design Document
v0.1 | 08/12/2026 | Especificação de pré-produção. Requisitos de direção: CONCEPT.md. Narrativa: STORY_BIBLE.md. Números são hipóteses iniciais, não balanceamento validado.

## 1. Objetivo, público e experiência
Jogo casual adulto, single-player, browser desktop/mobile, português brasileiro inicial, visual 2D/2.5D. O jogador combina objetos para cumprir pedidos motivados por acontecimentos, ganha estrelas e desbloqueia cenas e transformações. Desejo de retorno vem de novas descobertas, comédia e progresso visível, não de punição, compras ou streaks obrigatórios.
User stories: como jogador, quero combinar objetos com feedback inequívoco; entender o próximo pedido; recuperar um tabuleiro cheio; abrir cenas com estrelas; escolher resposta e recusar romance; experimentar aparência sem alterar história; retomar após reload; jogar por toque, mouse ou teclado; desligar som/movimento excessivo.
Não-goals slice: login, pagamentos, ads, multiplayer, backend, cloud save, open world, ranking, tempo real de namoro, IA generativa runtime.

## 2. Escopo e progressão
Slice: 7 colunas × 9 linhas (63 células), responsivo; 4 cadeias de 6 níveis (24 itens), 4 geradores, 2 capítulos, 10 pedidos, 5 personagens, apartamento e área inicial/teaser da boate, 1 minigame Bateu!, personalização mínima, save local, feedback audiovisual. Protótipo de regras pode usar placeholders declarados; arte final do slice após bíblias aprovadas.
V1 alvo: 10 episódios da S1, 8–12 cadeias de 6–10 níveis, 4–6 minigames, 6 locais. Longo prazo: 3 temporadas, 20 cadeias, ~200 itens. Quantidades sujeitas a prova de produção e diversão.
Core loop: spawn → merge → pedido → moedas/XP/estrelas → gastar estrela em cena ou transformação → novo pedido/gerador → loop. Merges são a ação principal; história é recompensa; minigames interrompem o ritmo de modo contextual. Sessões desejadas 5–15 min, sem promessa de retenção.

## 3. Board e regras
Cada célula guarda null, itemInstance ou generatorInstance. IDs de catálogo separados de IDs únicos de instância. Generator não é item de merge no slice, fica em célula fixa; inventário acessível via UI. 59 células de item com quatro geradores; no início alguns geradores podem estar bloqueados, mas ocupam célula reservada. Nenhuma célula inacessível na rota crítica.
Ações: selecionar, arrastar ou selecionar origem e destino; teclado setas/enter/escape. Mover para célula vazia; dois itens distintos em instância com mesmo itemDefId e level, não max, geram novo instanceId no destino e origem fica vazia; merge de itens diferentes não altera estado (troca explícita opcional futura); mesma instância, max level, gerador ou origem inválida: sem alteração. Preview e feedback não mutam estado. Sempre validar antes de commit; colisão de input simultâneo resolve por fila/revision. Uma transação, um efeito; animação não é fonte de verdade.
Gerar: tocar gerador aberto, escolher célula vazia determinística próxima (empate por row-major); pagar 1 energia somente se houver espaço e spawn válido; no slice gerador sempre gera L1 da família. Se energia zero, mensagem e recuperação. Board cheio: nenhuma cobrança; oferecer merge disponível, guardar item, descarte com confirmação ou reorganizar; nunca forçar descarte de item de missão. Inventário começa com 8 slots, guardar/retirar em operação atômica; se cheio, bloquear sem custo. Descarte só item não protegido, sem recompensa ou com undo limitado à última ação não conflitada; tutorial protege itens indispensáveis. Não permitir softlock: pedido de emergência ou gerador de limpeza sempre acessível; opção de reorganizar/descartar itens comuns confirmada. Não cobrar moeda por recuperação.
Nível L requer 2^(L-1) itens base; L1..L6: 1,2,4,8,16,32; merges necessários = 2^(L-1)-1. Custos de pedidos devem considerar estoque existente e soma de equivalentes base. No slice nenhum pedido crítico acima de L4; L5/L6 descobertas opcionais.

## 4. Catálogo inicial e geradores
IDs item.<family>.<level> (ex. item.cleaning.01); IDs de gerador gen.<family>. Os nomes são texto localizável; nextItemId nulo no nível final. A família visual deve evoluir coerentemente.
| Família | L1 | L2 | L3 | L4 | L5 | L6 | Gerador |
|---|---|---|---|---|---|---|---|
| cleaning | Esponja | Kit de limpeza | Balde completo | Carrinho de faxina | Equipamento profissional | Central de limpeza | Caixa da mudança |
| coffee | Sachê de café | Xícara | Cappuccino | Bandeja de brunch | Estação de café | Barista premium | Cafeteira |
| beauty | Batom | Duo de maquiagem | Paleta | Kit de maquiagem | Maleta profissional | Camarim portátil | Necessaire de Dália |
| fashion | Retalho | Kit de costura | Corset | Figurino | Look de gala | Figurino de diva | Baú de figurinos |
Desbloqueios: cleaning/coffee inicial; beauty em E02 ao entrar no clube; fashion por cena de E02, antes de pedidos dependentes. Catálogo data-driven: id,family,level,nextItemId,nameKey,spriteId,discovered,protected. discovered pertence ao save, não catálogo imutável. Geradores têm id,family,dropItemId,unlockCondition,cost.
Expansão planejada: perucas, roupas casuais, calçados, acessórios, skincare, academia, drinks, tecnologia, presentes, mensagens fictícias, decoração, cozinha, Pride, palco, viagem, fotografia. Expandir só com pedidos, história e arte coerentes; não reutilizar marca real.

## 5. Economia inicial
Energia E: capacidade 100, começa 100, custo 1 por spawn, regen proposta +1 a cada 2 min até cap usando tempo decorrido; merge/mover/dialogue/minigame gratuitos. Recuperação acessível: se E=0 e não houver merge/pedido, botão descanso concede 20 energia até cap uma vez por sessão de recuperação (reset só quando E regenerar naturalmente para >=20), sem anúncios/pagamento. Melhor opção a testar: energia desativada no tutorial/slice se interromper o ritmo; nunca bloquear história crítica por espera obrigatória. Tutorial dois primeiros spawns grátis (não contabilizados na tabela de custo teórico).
Moedas: recompensa por pedido, usadas em cosméticos/decoração opcional, nunca necessárias para ver história. Inicial 0. XP: por pedido e primeira descoberta (1 por nova evolução), nível provisório a cada 50 XP (level = 1+floor(xp/50)); não bloquear E01/E02 por level. Estrelas narrativas: apenas pedidos de história, gasto por ação única de progresso, sem conversão ou compra. Recompensas atômicas e idempotentes. UI mostra saldo e próximo objetivo.
| Pedido ID | Episódio | Requisito | Base teórica | Estrelas | Moedas | XP |
|---|---|---|---:|---:|---:|---:|
| o01 | E01 | cleaning L2 | 2 | 1 | 10 | 5 |
| o02 | E01 | coffee L2 | 2 | 1 | 10 | 5 |
| o03 | E01 | cleaning L3 | 4 | 1 | 15 | 8 |
| o04 | E01 | coffee L3 | 4 | 1 | 15 | 8 |
| o05 | E01 | cleaning L2 + coffee L2 | 4 | 2 | 20 | 10 |
| o06 | E02 | beauty L2 | 2 | 1 | 10 | 5 |
| o07 | E02 | fashion L2 | 2 | 1 | 10 | 5 |
| o08 | E02 | beauty L3 + coffee L2 | 6 | 2 | 25 | 12 |
| o09 | E02 | fashion L3 + cleaning L2 | 6 | 2 | 25 | 12 |
| o10 | E02 | fashion L4 | 8 | 3 | 35 | 15 |
Totais teóricos: 40 itens base (38 energia após 2 spawns gratuitos), 15 estrelas, 175 moedas, 85 XP de pedidos + descobertas. Total de merges exigidos com inventário vazio e itens dedicados aos pedidos = 40 - 13 = 27 (13 itens entregues). Conferir em teste.
Gates: E01 custo 1 conversa Dália após o01, 2 reforma inicial após o03, 3 visita/encerramento após o05; total 6. E02 entrada automática após E01 (desbloqueia beauty), após o06 gastar 1 para abrir baú fashion; após o08 gastar 3 para cena com Caio/Bateu!; após o10 gastar 5 para compromisso de Davi e figurino desaparecido; total 9. Gates requerem pedidos específicos e saldo. Saldo final zero na rota crítica; replay não cobra nem dá recompensa. Nenhuma estrela necessária em conteúdo opcional. Minigame não paga estrelas de história.
Entrega: conferir multiset de requisitos em board/inventário, permitir selecionar substituição somente se explicitamente especificada (não no slice), não consumir item superior automaticamente; confirmar transação remove IDs usados e credita rewards uma vez, marca completedOrder. Mostrar progresso antes de entregar. Sem saldo negativo. Não permitir repetir pedido de história. Ordem de desbloqueio não pode solicitar gerador fechado.

## 6. História, vida e minigames
Narrative state e grafo conforme STORY_BIBLE. Capítulos, cenas e falas com IDs estáveis; diálogo por retratos/expressões, escolhas curtas, caixas de texto skip/replay, logs de história. Flags de relação alteram falas e cenas opcionais, sem romance obrigatório. Celular: Bateu!, Condomínio do Caos, mapa, agenda, memórias, closet. Sem conexão real a Grindr/WhatsApp, sem dados íntimos reais.
Bateu! slice: sequência de 3 mensagens fictícias com Caio; escolher resposta humor/interesse/amizade/encerrar; saída respeitada, cada rota termina, recompensa opcional fixa de 5 moedas pela primeira conclusão (não por romance), claimId minigame.bateu.first; pode pular e seguir sem perda de estrela. Estado preservado antes/depois. Meta duração 30–90 s, sem timer.
Expansões: Serve the Look (tema + peças), Bar Disaster (ordens de drinks), Lip Sync Battle (ritmo com áudio original e alternativa sem tempo), Group Chat Chaos (interpretar mensagens), Date Night (escolhas), Morning After (objetos escondidos), Gym Crush (coordenação), Photo Shoot (composição). Cada um: trigger narrativo, objetivo, input, pontuação determinística, retry/skip, rewardId, testes. Falhar não retira itens/estrelas nem bloqueia arco crítico.
Avatar: história/nome/idade fixos, aparência escolhida por presets/modularidade aprovada em arte; pele, cabelo, barba, corpo e roupa sem atributos de poder ou valor social. Slice mínimo 2 presets de cabelo, 3 tons de pele, 2 roupas, sujeitos a validação de custo de arte. Alteração cosmética não muda romance, voz ou pronome. Persistir IDs e fallback de asset.

## 7. UX, arte e áudio
Views: menu/continue, personalização, board, pedidos (até 3 visíveis, ordem controlada por capítulo), hub/apartamento, diálogo, celular, minigame, closet/settings. HUD energia, estrelas, moedas, próximo objetivo; XP acessível sem poluir. Desktop com board central e painel lateral, mobile portrait com board e pedidos compactos, safe areas. Touch targets alvo >=44 CSS px quando possível; board pode escalar/zoom controlado, nunca cortar células. Teclado, foco visível, leitura sem depender só de cor, contraste, texto escalável, legendas, som e motion configuráveis. Tema adulto, sem assets finais aprovados.
Motion: spawn 150–250ms, merge 180–300ms, recompensa 300–600ms, feedback inválido curto; parâmetros de teste, não bloquear inputs; alternativa reduzida sem flash/trepidação. Renderizar o resultado confirmado da simulação. Áudio original/licenciado, buses music/sfx, mute, inicializar após interação, não tocar automaticamente antes de consentimento do navegador. Art Bible define escala, câmera, atlas, alpha, paleta e qualidade; assets de props legíveis a 48–64px, master/export separados, manifest com assetId, caminho, dimensões, licença, provenance, status, variantes.
Limites de conteúdo: linguagem adulta, duplo sentido, sem sexualização explícita como mecânica; opção de texto suavizado pode ser iterada pós-slice. Todos os personagens românticos adultos e consentimento não é pontuado.

## 8. Arquitetura candidata
TypeScript + Vite + Phaser 2D (versões ainda não verificadas), UI HTML/CSS onde útil. Confirmar documentação/versões e teste touch antes de fixar. Separar /src/core (pure rules), /src/systems (orders/economy/narrative/save), /src/scenes e /src/ui (presentation), /src/data (catalog/chapter/loc), /public/assets, /tests, /scripts, /docs, /prompts. Não acoplar regras a Phaser. State central via reducer/commands e revision; efeitos visuais/áudio fora do reducer; transações de domínio.
Dados: catalogVersion, contentVersion, itemDefs, generatorDefs, orders, sceneGraph, locale pt-BR; IDs estáveis. Save DTO: saveVersion, revision, catalogVersion, contentVersion, board, inventory, currencies, discoveredItemIds, completedOrderIds, claimedRewardIds, unlockedScenes, unlockedGenerators, narrativeCursor, flags, avatarConfig, settings, clock, recoveryState. IndexedDB candidata; transação atômica current + lastKnownGood, schema validation antes de load; serial queue, debounce para settings, salvar cada transação crítica antes de reconhecer reward. Se persistência falhar, informar e manter última revisão válida, bloquear nova progressão até retry/export/reset explícito. Export/import JSON local com validação, migrations versionadas, não substituir save original antes de validar; future version não carregar nem apagar. Multi-tab: revisão CAS ou lock suportado; segunda aba read-only até assumir sessão explicitamente. Nada de secrets; save local editável pelo usuário, sem autoridade competitiva.
Build estático: paths relativos ao subpath /werk-it/, GitHub Actions CI/test/build/deploy Pages; README, AGENTS, CHANGELOG, ROADMAP, docs/DECISIONS.md. URL prevista https://paulociano.github.io/werk-it/ ainda não ativa.

## 9. Testes e critérios de aceite do slice
- Regras puras: merge válido resulta um item seguinte, origem vazia; merge inválido e max não mudam estado; geração full/sem energia não debita; move e inventário preservam unicidade; pedidos verificam multiset; rewards e unlocks idempotentes.
- Fixtures de progressão: novo save → o01..o10 → 15 estrelas ganhas/gastas nos gates; nenhum pedido exige gerador bloqueado; finalizar E02 sem romance/minigame obrigatório; não há softlock; validar catálogo e grafo sem IDs órfãos.
- Save: clean install, reload durante entrega, duplicação de clique, corrupt/future schema, lastKnownGood, quota/write failure, multi-tab, backup/export/import.
- Runtime browser: desktop e mobile portrait 360×800 e 390×844, touch/mouse/keyboard, sem overflow, texto legível, foco, mute, reduced motion, console sem erros críticos, replay/skip; teste build no URL publicado. Alvo preliminar 60 fps em dispositivo representativo, tolerância 30 fps estáveis em mobile modesto; medir frame times, não afirmar antes de teste.
- Playtest humano: observar primeira ação sem explicação externa, tempo até primeira estrela, entendimento do próximo objetivo, travamentos, diversão/humor, vontade de ver próximo capítulo. Meta hipótese: primeira entrega em até 60–90s; registrar observações e ajustar. Não coletar dados pessoais sem decisão explícita.
- Stop condition: percurso completo observável com save/reload, sem erros críticos ou perda/duplicação, documentação do que passou/falhou, versão e build verificados; não escalar arte antes disso. Status atual: NOT ASSESSED, nenhum código/build/playtest.

## 10. Produção e dependências
G0: conceito aprovado (direção) e GDD/story baseline. G1: Character Bible + World Bible + Art Bible + UI wireframes, aprovação visual, contratos de asset e prompts individuais. G2: protótipo de regra com placeholders e testes, engine grounding; G3: slice com 2 episódios/arte final e minigame; G4: playtest/ajustes; G5: expandir S1 em fatias verticais, QA, release. Em cada gate registrar arquivos/decisões/verificação e riscos. Produção de personagens e ambientes em master→variações→atlas/export→manifest→QA; primeiro lote limitado ao slice. Não criar centenas de assets antes de validar o padrão.
Pendências: disponibilidade do nome/subtítulo, estilo visual final, versão das libs, classificação etária formal, balanceamento, métricas, licenciamento áudio/arte, tamanho inicial de assets e device baseline. Todos explicitamente não verificados.

## 11. Contrato de comicidade dos assets (refinamento aprovado)
O catálogo funcional da seção 4 mantém IDs, famílias, níveis e regras. A apresentação deve seguir [MERGE_COMEDY_CATALOG.md](MERGE_COMEDY_CATALOG.md): nomes cômicos localizáveis, gags de formas abstratas ambíguas, descrição de descoberta e feedback breve. Em pedidos, preservar subtítulo funcional; nenhum texto baked. A descoberta não bloqueia o loop nem altera economia. A direção oficial de render é Camp Pop 2.5D Cinematic CGI 3D conforme [ART_BIBLE.md](ART_BIBLE.md) v1.1; as alternativas permanecem históricas. Identidade/continuidade: CHARACTER_BIBLE.md e WORLD_BIBLE.md. Os valores e comportamento mecânico existentes não foram alterados por esta decisão.


## 12. Acabamento CGI 3D (camp_pop_1.1)
Assets raster com aparência tridimensional de animação cinematográfica: materiais estilizados, luz global simulada, volume esculpido, sem aparência de ilustração plana. Não altera regras, IDs, engine candidata ou arquitetura 2D. Validar lote 001 a 48/64px antes de expandir.
