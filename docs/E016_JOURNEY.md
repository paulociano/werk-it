# 0.16 — Jornada da Temporada

Base: main f5b0352fc4ec42f3c4f7747273355e7c63061bd5, README 0.15, episódios em season-one.mjs, B013-01 e relatório de intake B013–020.

- Atalho Jornada no dock, diálogo responsivo com foco devolvido ao atalho.
- Projeção de somente leitura: dez episódios, estado concluído/em andamento/bloqueado, contagem de pedidos, duas reformas, cinco atividades opcionais. Conclusão depende do gate da cena final. Não altera inventário, economia, flags narrativas nem save v7.
- Títulos de capítulos futuros são visíveis; locais/objetivos aparecem quando alcançados. Decisão reversível de UI: rota esquemática textual, sem imagem não aprovada, sem teleporte ou desbloqueio de capítulos.
- B013-01 recebido; RGB header pass não equivale a decode/QA visual. Não usar master como runtime e não promover status de arte. Integrar WebP após revisão e normalização.

## QA
- Cinco verificações da projeção com fixtures sintéticas executadas no ambiente de edição: inicial, último pedido sem cena final, meio de rota, final com atividade opcional, ausência de mutação.
- Testes do repositório adicionados em tests/journey.test.mjs (campanha real, todas as transições, independência das atividades); execução completa ainda pendente.
- Smoke manual: abrir Jornada no início; entregar último pedido antes da cena final; avançar cena; conferir reforma, atividade e final; fechar via botão/Escape e verificar foco; recarregar/importar save; testar largura 360px e desktop. Nenhum playtest/browser executado nesta entrega.
- Método Arsenal: game-development-cycle, game-development-engineering, game-testing-quality-engineering.
