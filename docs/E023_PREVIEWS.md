# Acervo jogável · 0.23

Integração cumulativa sobre 0.21 e 0.22. Nenhum master alterado. Os 39 arquivos de B013–019 geraram 64 exportações WebP. As sete artes B020 já são usadas pelo festival. A planilha de entrada histórica BATCH_013_020_INTAKE_QA.json descreve os originais. O manifesto runtime-previews.json identifica os derivados e seus hashes SHA-256.

| Lote | Uso | Limite |
|---|---|---|
| 013 | Mapa, três atividades, retratos de Bia e Bruno, palco no álbum | O palco festivo não substitui o ensaio em penumbra |
| 014 | Sequências 3 × 2 para geração, combinação, nível máximo e moedas | Animação após gravação e desativada com movimento reduzido |
| 015 | Três looks, cada um com neutro e seis expressões | Perfil local, sem cobrança |
| 016 | Três conversas, reações, encerramento e interesse | Uma recompensa compartilhada. As conversas reiniciam ao trocar de perfil |
| 017 | Dez troféus, cadeado e leque de atividade concluída | Progresso derivado dos dados existentes |
| 018 | Camarim no episódio 10, álbum em Casa e símbolos do bis | Pedidos e preços preservados |
| 019 | Dez referências de elenco reunidas em Jornada | Turnarounds para consulta, sem substituir os retratos finais |
| 020 | Roteiro da Orla, mapa e seis ambientes | Mantido o conteúdo da 0.22 |

## Reproduzir

Na raiz, com Python 3, Pillow e ImageMagick 6, executar `python tools/export-previews.py`. O script decodifica os 46 originais e compara seus hashes Git. B020 é conferido sem reexportação. Nos atlas, o recorte interrompe se houver alpha acima de 4/255 nas divisões centrais. Cada célula recebe borda transparente antes da redução. A margem final mínima é 24 px nos retratos de 384 px e 8 px nas células de 192 px. As imagens quadradas são reduzidas proporcionalmente. Mudanças de versão do codificador podem alterar o hash dos derivados.

Executar `node --test tests/*.test.mjs`. Há testes de integridade dos arquivos, fallback, troca de perfil e repetição de recompensa, galeria em DOM simulado, campanha, bis e ambas as rotas da T02. Não há alteração do formato de save.

## Revisão pendente

Conferir em navegador de celular e desktop a navegação do Bateu! com teclado e toque, a rolagem do Closet e do álbum, enquadramento das expressões e legibilidade dos efeitos em sequência. Em movimento reduzido, confirmar que nenhum sprite cobre o alvo. Revisão de identidade e aprovação artística continuam pendentes. A triagem técnica não representa aprovação final.
