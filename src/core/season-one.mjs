function order(number, title, requirements, {coins, xp, stars}) {
 return {id: 'o' + number, title, requirements: requirements.map(([family, level]) => ({family, level})), coins, xp, stars};
}

function scene(id, after, cost, title, lines) {
 return {id: 's01e' + id, after: 'o' + after, cost, title, lines};
}

// Register reviewed B012 runtime paths here after technical and artistic QA.
export const seasonArt = new Set();
export const seasonCatalog = {};
export const seasonGenerators = {};
const supplies = {
 drinks: {
  abbreviation: 'BAR', familyName: 'Bar', anchor: 14, after: 's01e04.final', generator: 'Estação do Bar',
  items: [
   ['Limão Espremido da Vida', 'Azeda só depois que vê a conta.'],
   ['Tônica de Baixa Tolerância', 'Bolhas finas. Paciência, nenhuma.'],
   ['Coqueteleira Sem Freio', 'Agite antes de falar o que pensa.'],
   ['Drink Sem Arrependimento', 'Com gelo. O que aconteceu ontem já foi embora.'],
   ['Bandeja Última Rodada', 'A última, segundo o garçom desde as nove.'],
   ['Bar de Utilidade Noturna', 'Tem água, gelo e uma escuta quase profissional.']
  ]
 },
 wigs: {
  abbreviation: 'PER', familyName: 'Perucas', anchor: 27, after: 's01e05.final', generator: 'Caixa de Lace',
  items: [
   ['Mecha de Cabelo Solta', 'Um fio condutor para o próximo escândalo.'],
   ['Touca Segura a Onda', 'Pode perder a linha. O cabelo fica.'],
   ['Lace de Testemunha', 'Viu tudo e está disposta a balançar.'],
   ['Peruca de Ré Primária', 'Volume suficiente para uma defesa oral.'],
   ['Suporte Apaga Esse Áudio', 'Mantém a cabeça erguida na pior hora.'],
   ['Escultura Capilar de Recurso', 'Já pode entrar com pedido de tombamento.']
  ]
 },
 tech: {
  abbreviation: 'TEC', familyName: 'Tecnologia', anchor: 42, after: 's01e06.final', generator: 'Gaveta dos Cabos',
  items: [
   ['Cabo Contato Intermitente', 'Só funciona quando você ameaça ir embora.'],
   ['Carregador Sem Apego', 'Entrega energia e pede espaço.'],
   ['Celular Modo Aviãozinho', 'Recebe print até em turbulência.'],
   ['Tablet do Exposed', 'A tela é grande. O contexto é opcional.'],
   ['Mesa de Controle Eita', 'Agora o erro tem saída estéreo.'],
   ['Servidor de Fofoca Local', 'Sem nuvem. O climão é todo nosso.']
  ]
 },
 stage: {
  abbreviation: 'PAL', familyName: 'Palco', anchor: 48, after: 's01e05.leak', generator: 'Case de Palco',
  items: [
   ['Fita Marca Presença', 'Finalmente alguém sabe onde tem que ficar.'],
   ['Lâmpada Ponto de Luz', 'Ilumina até promessa vazia.'],
   ['Refletor Bota na Minha Conta', 'Aquece rosto, palco e fatura.'],
   ['Tripé Fica de Pé', 'Mais estável que a programação do clube.'],
   ['Ribalta Sem Meio-Termo', 'Ou brilha ou vira incidente elétrico.'],
   ['Palco Memória Coletiva', 'Ainda dá para ver onde a Dália fez o primeiro número.']
  ]
 }
};

for (const [family, supply] of Object.entries(supplies)) {
 seasonCatalog[family] = supply.items.map(([name, description], index) => ({
  id: 'item.' + family + '.' + String(index + 1).padStart(2, '0'),
  family, level: index + 1, name, description,
  sprite: 'items/' + family + '/' + family + '_0' + (index + 1) + '.png',
  preview: true
 }));
 seasonGenerators[family] = {
  name: supply.generator, familyName: supply.familyName, abbreviation: supply.abbreviation,
  anchor: supply.anchor, after: supply.after, sprite: 'generators/gen_' + family + '.png', preview: true
 };
}

export const seasonOrders = [
 order(14, 'Café com hora marcada', [['coffee', 3]], {coins: 18, xp: 10, stars: 1}),
 order(15, 'Look pra sair no próprio horário', [['fashion', 2], ['coffee', 2]], {coins: 24, xp: 12, stars: 2}),
 order(16, 'A primeira rodada', [['drinks', 3], ['cleaning', 2]], {coins: 28, xp: 14, stars: 2}),
 order(17, 'Baldes e luz de serviço', [['stage', 2], ['cleaning', 3]], {coins: 30, xp: 15, stars: 2}),
 order(18, 'Quem fez essa cabeça?', [['wigs', 3]], {coins: 23, xp: 11, stars: 1}),
 order(19, 'Ficha técnica, amor', [['wigs', 2], ['beauty', 3]], {coins: 31, xp: 14, stars: 2}),
 order(20, 'Print completo, por favor', [['tech', 3]], {coins: 25, xp: 12, stars: 1}),
 order(21, 'Café sem recorte', [['tech', 2], ['coffee', 3]], {coins: 32, xp: 16, stars: 2}),
 order(22, 'Ensaio com luz emprestada', [['stage', 3], ['fashion', 3]], {coins: 38, xp: 19, stars: 2}),
 order(23, 'Plano B de bolso', [['tech', 2], ['stage', 2]], {coins: 26, xp: 13, stars: 2}),
 order(24, 'Oficina de domingo', [['cleaning', 3], ['stage', 2]], {coins: 33, xp: 16, stars: 2}),
 order(25, 'Recibo e água pra equipe', [['tech', 3], ['drinks', 2]], {coins: 35, xp: 17, stars: 2}),
 order(26, 'Passagem de som e batom', [['stage', 3], ['beauty', 2]], {coins: 36, xp: 18, stars: 2}),
 order(27, 'Entrada triunfal', [['fashion', 3], ['stage', 3], ['drinks', 2]], {coins: 48, xp: 24, stars: 3})
];

export const seasonScenes = [
 scene('04.cafe', 14, 1, 'Duas mesas, um horário', [
  'Bruno: Trouxe o recibo. Quer conversar depois?',
  'Davi: Do recibo, agora. Da gente, não hoje.',
  'Bruno: Justo. Assina aqui e tá resolvido.',
  'Caio: E o meu convite pro café? Vale sem segunda intenção. Eu tenho até mesa do lado de fora.',
  'Davi: Vou terminar meu turno primeiro. Esse horário eu não negocio nem com doce.'
 ]),
 scene('04.final', 15, 2, 'O date do boleto', [
  'Bia: Sobrou um horário pra você?',
  'Davi: Domingo de manhã é meu. Vou tomar café de pijama e ignorar o relógio.',
  'Caio: Vou precisar adiar a conversa. O fornecedor do bar trouxe dez caixas de limão e esqueceu o resto.',
  'Davi: Se o clube fechar, abre uma limonada. Tô indo.'
 ]),
 scene('05.leak', 16, 2, 'Tem gelo no teto?', [
  'Caio: A fila tá andando! Pedi ajuda e ninguém morreu.',
  'Davi: Nem avisa. Se a Dália descobre, vai inventar reunião.',
  'Bia: Parem de comemorar. Tá pingando no cabo do palco.',
  'Dália: Desliga o palco. A gente atende do lado seco até a manutenção chegar.'
 ]),
 scene('05.final', 17, 2, 'Fecha a cortina, abre a agenda', [
  'Bia: A manutenção isolou o trecho, mas a gente perdeu dois dias de palco.',
  'Dália: Ensaio no camarim. A equipe merece saber a verdade antes da plateia.',
  'Davi: E merece caber lá. Alguém tira as quatro perucas que estão ocupando a pia?',
  'Dália: Tira com cuidado. Uma delas tem assessoria jurídica.'
 ]),
 scene('06.credit', 18, 1, 'Crédito na primeira linha', [
  'Dália: A Vênus emprestou essa lace. A legenda do show deu o crédito pra mim.',
  'Davi: A internet já depôs ou ainda dá pra corrigir sem advogado?',
  'Bia: Já combinei com a Vênus. Ela quer o nome dela no programa e revisar o post.',
  'Dália: Ela tem razão. E o nome vai antes do meu.'
 ]),
 scene('06.final', 19, 2, 'Todo mundo no cartaz', [
  'Bia: Programa revisado e aprovado pela Vênus. Ela topou voltar pro ensaio.',
  'Davi: Olha só. Uma crise resolvida com conversa e arquivo editável.',
  'Dália: O Toni anunciou a festa dele pro mesmo sábado.',
  'Bia: E alguém postou metade de uma conversa dizendo que a gente vai cancelar.'
 ]),
 scene('07.print', 20, 1, 'Lê até o fim', [
  'Davi: No print inteiro, eu falei que a gente tinha uma semana pra decidir sobre a abertura.',
  'Caio: Cortaram logo depois de “não vai dar”.',
  'Bia: Responde com a data da próxima atualização. Promete o que a gente sabe.'
 ]),
 scene('07.final', 21, 2, 'O rombo tem CPF?', [
  'Dália: Eu tirei do meu cachê pra cobrir a última parcela. Achei que ia ganhar tempo.',
  'Bia: A planilha do mês tem aluguel e luz. Não tem manutenção nem cachês.',
  'Davi: Se abre do jeito antigo, fecha do jeito antigo.',
  'Dália: Então me ajuda a pensar um jeito diferente. Começando pelo ensaio de amanhã.'
 ]),
 scene('08.ensaio', 22, 2, 'Todo mundo pra frente', [
  'Dália: Esse refletor emprestado dá conta da frente. O resto do palco fica apagado.',
  'Davi: Menos luz, mais intenção. Eu já falei isso pra cliente bem pior.',
  'Caio: Acabei de receber a notícia: o equipamento alugado não chega antes de domingo.',
  'Bia: A gente pode mudar o show. Quem vai conversar com a equipe?'
 ]),
 scene('08.final', 23, 2, 'Alguém me ajuda?', [
  'Davi: Eu ia dizer que tinha um plano. Tenho uma lista de pessoas pra quem ainda não pedi ajuda.',
  'Caio: Começa comigo. Cuido do bar e chamo quem já fez evento de rua.',
  'Bia: Eu monto um turno de manutenção com gente qualificada. Você fica com o show.',
  'Davi: Com a minha parte do show. A lista já começou a encolher.'
 ]),
 scene('09.mutirao', 24, 2, 'Domingo de mutirão', [
  'Bia: O palco foi liberado. Dois técnicos, um eletricista e uma vizinha que trouxe bolo.',
  'Dália: Credita a vizinha. O bolo fez mais pela produção que o Toni.',
  'Davi: Achamos um formato: duas sessões pequenas, cachê definido e o bar operando junto.'
 ]),
 scene('09.final', 25, 2, 'Todo mundo assina', [
  'Bia: A manutenção entrou no orçamento, os artistas fecharam o acordo e a primeira sessão tá cheia.',
  'Caio: E o bar vai fechar depois da segunda sessão. A gente também pega ônibus.',
  'Dália: Temos acordo? Então abre a casa. Só tem um detalhe.',
  'Davi: Já sei. O pedestal do microfone tá baixando sozinho. Vou trazer outro.'
 ]),
 scene('10.abertura', 26, 2, 'Cinco minutos', [
  'Davi: Pedestal trocado, som passado, todo mundo pago pelo primeiro turno.',
  'Dália: E se eu travar?',
  'Caio: A gente espera. O público veio ver você, tem tempo.',
  'Bia: Abre a cortina quando estiver pronta.'
 ]),
 scene('10.final', 27, 3, 'A noite é nossa', [
  'Dália: Bem-vindos de volta ao Último Salto. Hoje, confinamos a dívida na planilha e trouxemos as divas pro palco.',
  'Caio: Duas sessões, dois turnos pagos e sobrou limão. Eu considero vitória.',
  'Bia: O acordo cobre os próximos meses se a gente cumprir o calendário. Segunda-feira eu mando a escala.',
  'Davi: Bota meu nome em uma coluna só. Sábado que vem eu tenho uma vida.',
  'Dália: Combinado. E olha o convite que deixaram no bar: querem a gente no Festival da Orla.',
  'Davi: Guarda na gaveta. Amanhã a gente olha junto. Hoje eu quero ver o número.'
 ])
];

export const episodes = [
 {number: 1, title: 'A mudança foi um erro', until: 's01e01.s05', location: 'apartment', objective: 'Da mudança ao primeiro convite.'},
 {number: 2, title: 'O último salto', until: 's01e02.final', location: 'club-stage', objective: 'Monte o figurino e conheça a equipe.'},
 {number: 3, title: 'A santa do camarim', until: 's01e03.final', location: 'club-dressing', objective: 'O figurino sumiu. Bia tem uma pista.'},
 {number: 4, title: 'Dois dates e um boleto', until: 's01e04.final', location: 'cafe', objective: 'Organize o café e o trabalho sem atropelar seus planos.'},
 {number: 5, title: 'Bar aberto, juízo fechado', until: 's01e05.final', location: 'bar', objective: 'Abra o bar e prepare a equipe para o imprevisto.'},
 {number: 6, title: 'A peruca tem advogado', until: 's01e06.final', location: 'club-dressing', objective: 'Prepare a lace e dê crédito a quem fez o look.'},
 {number: 7, title: 'O print não perdoa', until: 's01e07.final', location: 'club-entry', objective: 'Recupere a conversa inteira antes de responder.'},
 {number: 8, title: 'Ensaio geral do apocalipse', until: 's01e08.final', location: 'club-stage', objective: 'Prepare um ensaio que caiba no orçamento.'},
 {number: 9, title: 'A comunidade faz barulho', until: 's01e09.final', location: 'club-entry', objective: 'Organize o mutirão e acerte o pagamento da equipe.'},
 {number: 10, title: 'A noite é nossa', until: 's01e10.final', location: 'reopening', objective: 'Deixe o Último Salto pronto para abrir as cortinas.'}
];
