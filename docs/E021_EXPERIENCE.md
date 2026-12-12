# Werk It! 0.21 · Auditoria da experiência

**Base** · main em cf9cac3. A revisão preserva a arte Camp Pop, os preços, as receitas, a energia e os saves v7. O objetivo é ajudar quem está jogando a identificar a próxima ação e prever seu resultado.

## O que foi observado

No Chrome, a página pública mostrou o protótipo e o teste de funcionamento ao lado da entrada. No episódio 1, o primeiro toque na caixa criou uma esponja e manteve a mesma instrução. O segundo toque destacou o par. Selecionar as células 2 e 8 produziu o Kit Passa Pano e habilitou Entregar. A árvore de acessibilidade anunciou os geradores como controles marcáveis. Na janela de 1349 × 926, a barra de ações apareceu parcialmente cortada no limite inferior. A página pública serviu de referência visual e pode divergir da main.

## Diagnóstico e intervenção

| Prioridade | Área | Problema e efeito | Alteração na revisão | Evidência |
|---|---|---|---|---|
| Alta | Primeira partida | A dica repetida deixa incerto se o primeiro toque funcionou | Nome do item base, usos gratuitos, segundo toque, custo e instrução de combinação por toque ou arraste | Chrome antes, teste de regras depois |
| Alta | Jogabilidade | A dica do pedido podia apontar para uma ação incompatível com a peça selecionada | Seleção tem precedência, mostra um par válido, orienta retirada da bolsa e explica como cancelar | Teste de seleção, bolsa e entrega |
| Alta | Prevenção de perda | Confirmação de descarte não distinguia peças valiosas | Nome, nível, irreversibilidade e aviso se a receita pede o item | Inspeção de código |
| Alta | Acessibilidade | Geradores e espaços vazios anunciavam estado de seleção | Só itens recebem aria-pressed. Contornos diferentes para foco, seleção e alvo | Árvore pública e testes de DOM simulado |
| Média | Design e UI | Pouca área vertical, textos pequenos e salto de posição da grade ao trocar dicas | Grade ajustada à altura em desktop, área mínima para dica, pedidos e controles maiores em telas estreitas | CSS revisado, falta inspeção visual da nova versão |
| Média | Navegação | Atalhos técnicos competiam com o início, bolsa mostrava capacidade fixa e o telefone dependia de hover para explicar o bloqueio | Entrada com objetivo e detalhes recolhidos, contador de vagas e requisito visível do Bateu! | HTML e integração |
| Média | Preferências | Reabrir o jogo perdia a escolha de dicas e ativá-las limpava a seleção | Preferência local independente da campanha, com fallback de sessão | Inspeção de código |
| Média | Motion | Todos os geradores pulsavam indefinidamente e cada repetição de efeito forçava leitura de largura | Dois pulsos no alvo da dica, geração em 160 ms, combinação em 230 ms, repetição pela animação em curso | Teste de repetição e movimento reduzido |
| Média | Front-end | Cada movimento do ponteiro reescrevia a posição e recriava o destaque mesmo dentro da mesma célula | Translação com alternativa por posição, troca de classe só ao cruzar células | Testes de regras de arraste, falta gesto real |

A sequência visual prioriza o item criado, depois o par e por fim o pedido pronto. Foram descartados novos loops, tremor de tela e transições que atrasam o próximo toque. O contorno e as instruções permanecem com movimento reduzido. A duração declarada em CSS não mede a latência percebida.

## Ritmo e persistência

Percurso determinístico com nextHint, includeEncore ativo, transição seguida de encode e decode em cada ação. Sem passagem de tempo, compras, erros, atividades ou pausas de leitura.

| Marco | Gerações | Combinações | Entregas | Cenas | Descansos | Ações acumuladas | Energia |
|---|---:|---:|---:|---:|---:|---:|---:|
| Final | 140 | 96 | 27 | 22 | 2 | 287 | 2 |
| Bis completo | 156 | 104 | 31 | 22 | 3 | 316 | 6 |

O descanso imediato impediu bloqueio nesse percurso. O total de ações não estima duração de uma partida humana. Antes de mudar a economia, medir tempo até a primeira entrega, tentativas inválidas e intervalo entre cenas com jogadores novos.

## Verificação e limites

- 34 testes Node aprovados com `node --test tests/*.test.mjs`. Cobrem campanha, pedidos extras, energia, inventário, arraste lógico, cenas, Jornada, compras, atividades, Bateu!, recuperação e migrações. Os testes de componentes utilizam objetos simulados.
- Sintaxe verificada nos módulos de campanha, regras e interface. Conferidos 123 IDs únicos no episódio, referências ARIA estáticas e consultas literais por ID.
- A revisão visual do Chrome cobriu a página pública até a primeira combinação. A nova revisão não foi executada em navegador local. O Chromium estava sem binário e o servidor gráfico para WebKit não iniciou. Sem medição de FPS ou latência, leitor de tela real ou avaliação humana de ritmo.

## Critérios antes de publicar

1. Em 320 × 568, 360 × 800, 390 × 844 e paisagem, verificar que pedido, custo, indicador de energia e mapa não se sobrepõem. Conferir o contador da bolsa cheia e a legibilidade de nomes longos.
2. Em 1280 × 720 e 1349 × 926, repetir dois toques na mesma posição. Confirmar que o gerador não se desloca e que as ações continuam alcançáveis. Repetir em zoom de 200%.
3. Arrastar para par válido, célula incompatível e bolsa. Cancelar com Escape, sair da janela e voltar. Cada gesto deve confirmar no máximo uma operação, sem item fantasma.
4. Navegar por setas, Enter e Escape. Confirmar foco ao fechar Jornada, Closet, diálogos, telefone e atividades. Verificar com leitor de tela que a seleção muda apenas em itens e que o contador não interrompe falas.
5. Repetir com áudio desligado e movimento reduzido. Abrir o jogo em duas abas, confirmar que gravação concorrente é bloqueada e que recarregar recupera a partida. Validar importação, preferência de dicas e retomada de cena.
