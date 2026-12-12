function order(number, title, requirements, {coins, xp, stars}) {
 return {id: 'o' + number, title, requirements: requirements.map(([family, level]) => ({family, level})), coins, xp, stars};
}

// Keys are stored in scene bookmarks. Keep them stable when editing the script.
function say(key, speaker, expression, text) {
 return {key, speaker, expression, text};
}

function scene(id, after, cost, title, lines) {
 return {id: 's01e' + id, after: 'o' + after, cost, title, lines};
}

// Register reviewed B012 runtime paths here after technical and artistic QA.
export const seasonArt = new Set(
 ['drinks','wigs','toys','cruising'].flatMap(family=>[
  'generators/gen_'+family+'.png',
  ...Array.from({length:6},(_,index)=>'items/'+family+'/'+family+'_0'+(index+1)+'.png')
 ])
);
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
 toys: {
  abbreviation: 'TOY', familyName: 'Sex Toys', anchor: 42, after: 's01e06.final', generator: 'Maleta da Voltagem Baixa',
  items: [
   ['Bullet de Bolso', 'Pequeno no tamanho. Metido no volume.'],
   ['Plug Joia de Família', 'Tem herança que a gente guarda na gaveta.'],
   ['Varinha do Vai Que Cola', 'Promete vibração. Compatibilidade é por sua conta.'],
   ['Ventosa da Discórdia', 'Grudou no azulejo e agora paga condomínio.'],
   ['Duo Reunião a Dois', 'Pauta curta. Intervalo pra recarregar.'],
   ['Vitrine do Prazer', 'Pode olhar. Pra pegar o seu, fala com a caixa.']
  ]
 },
 cruising: {
  abbreviation: 'CRU', familyName: 'Cruising', anchor: 48, after: 's01e05.leak', generator: 'Balcão do Olha de Novo',
  items: [
   ['Lenço da Segunda Olhada', 'Combina com o look e com aquela sobrancelha levantada.'],
   ['Pulseira Pisca Pra Mim', 'Acende na pista. O papo ainda depende de você.'],
   ['Mapa do After', 'Tem a rota do bar e um atalho pra ficar mais um pouco.'],
   ['Convite Bora Conversar', 'Vale um papo. O resto vocês combinam.'],
   ['Kit Depois das Duas', 'Leque, pulseira e um plano pra ir embora quando quiser.'],
   ['Totem da Última Piscada', 'No ponto de encontro do after. Foi ali que eles começaram a conversar.']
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
 order(17, 'Baldes e pulseiras', [['cruising', 2], ['cleaning', 3]], {coins: 30, xp: 15, stars: 2}),
 order(18, 'Quem fez essa cabeça?', [['wigs', 3]], {coins: 23, xp: 11, stars: 1}),
 order(19, 'Ficha técnica, amor', [['wigs', 2], ['beauty', 3]], {coins: 31, xp: 14, stars: 2}),
 order(20, 'Varinha da rifa', [['toys', 3]], {coins: 25, xp: 12, stars: 1}),
 order(21, 'Café e joia de vitrine', [['toys', 2], ['coffee', 3]], {coins: 32, xp: 16, stars: 2}),
 order(22, 'Figurino e mapa do after', [['cruising', 3], ['fashion', 3]], {coins: 38, xp: 19, stars: 2}),
 order(23, 'Rifa e pulseiras de bolso', [['toys', 2], ['cruising', 2]], {coins: 26, xp: 13, stars: 2}),
 order(24, 'Mutirão com pulseira', [['cleaning', 3], ['cruising', 2]], {coins: 33, xp: 16, stars: 2}),
 order(25, 'Brinde da rifa e água pra equipe', [['toys', 3], ['drinks', 2]], {coins: 35, xp: 17, stars: 2}),
 order(26, 'Mapa do rolê e batom', [['cruising', 3], ['beauty', 2]], {coins: 36, xp: 18, stars: 2}),
 order(27, 'Entrada triunfal, after garantido', [['fashion', 3], ['cruising', 3], ['drinks', 2]], {coins: 48, xp: 24, stars: 3})
];

export const seasonScenes = [
 scene('04.cafe', 14, 1, 'Duas mesas, um horário', [
  say('line1', 'Bruno', 'smile', 'Trouxe o recibo. Quer conversar depois?'),
  say('line2', 'Davi', 'determination', 'Do recibo, agora. Da gente, não hoje.'),
  say('line3', 'Bruno', 'relief', 'Justo. Assina aqui e tá resolvido.'),
  say('line4', 'Caio', 'concern', 'E o meu convite pro café? Vale sem segunda intenção. Eu tenho até mesa do lado de fora.'),
  say('line5', 'Davi', 'shade', 'Vou terminar meu turno primeiro. Esse horário eu não negocio nem com doce.'),
 ]),
 scene('04.final', 15, 2, 'O date do boleto', [
  say('line1', 'Bia', 'concern', 'Sobrou um horário pra você?'),
  say('line2', 'Davi', 'laugh', 'Domingo de manhã é meu. Vou tomar café de pijama e ignorar o relógio.'),
  say('audio', 'Lúcia', 'surprise', 'Filho, aqui é a mãe. Prometo que domingo eu não ligo. Só uma dúvida. Até que horas é de manhã?'),
  say('meio-dia', 'Davi', 'shade', 'Mãe, pra quem trabalha de madrugada, até umas três.'),
  say('line3', 'Caio', 'concern', 'Vou precisar adiar a conversa. O fornecedor do bar trouxe dez caixas de limão e esqueceu o resto.'),
  say('line4', 'Davi', 'shade', 'Se o clube fechar, abre uma limonada. Tô indo.'),
 ]),
 scene('05.leak', 16, 2, 'Tem gelo no teto?', [
  say('line1', 'Caio', 'laugh', 'A fila tá andando! Pedi ajuda e ninguém morreu.'),
  say('line2', 'Davi', 'shade', 'Nem avisa. Se a Dália descobre, vai inventar reunião.'),
  say('line3', 'Bia', 'surprise', 'Parem de comemorar. Tá pingando no cabo do palco.'),
  say('line4', 'Dália', 'determination', 'Desliga o palco. Caio, leva o bar pro lado seco. Vou abrir o balcão de pulseiras do after na entrada.'),
 ]),
 scene('05.final', 17, 2, 'Fecha a cortina, abre a agenda', [
  say('line1', 'Bia', 'concern', 'A manutenção isolou o trecho. As pulseiras ajudaram a organizar a entrada, mas a gente perdeu dois dias de palco.'),
  say('line2', 'Dália', 'determination', 'Ensaio no camarim. A equipe merece saber a verdade antes da plateia.'),
  say('line3', 'Davi', 'surprise', 'E merece caber lá. Alguém tira as quatro perucas que estão ocupando a pia?'),
  say('line4', 'Dália', 'shade', 'Tira com cuidado. Uma delas tem assessoria jurídica.'),
  say('pia', 'Jade', 'shade', 'A de franja é minha. Pode tirar. Se molhar a outra, vocês vão ter que explicar pra Vênus por que a lace encolheu.'),
 ]),
 scene('06.credit', 18, 1, 'Crédito na primeira linha', [
  say('line1', 'Dália', 'indignation', 'A Vênus emprestou essa lace. A legenda do show deu o crédito pra mim.'),
  say('line2', 'Davi', 'shade', 'A internet já depôs ou ainda dá pra corrigir sem advogado?'),
  say('line3', 'Bia', 'determination', 'Já combinei com a Vênus. Ela quer o nome dela no programa e revisar o post.'),
  say('autoria', 'Vênus', 'determination', 'Eu costurei cada fio dessa frente. Na foto dá pra ver até o nó. Só não dá pra ver quem fez.'),
  say('assinatura', 'Jade', 'determination', 'Abri a arte aqui. Vênus, dita pra mim como você quer assinar.'),
  say('credito', 'Vênus', 'shade', '“Criação e montagem da lace por Vênus Venenosa.” E aumenta a letra, que eu tô lendo pelo reflexo do espelho.'),
  say('line4', 'Dália', 'emotion', 'Ela tem razão. E o nome vai antes do meu.'),
 ]),
 scene('06.final', 19, 2, 'Todo mundo no cartaz', [
  say('line1', 'Bia', 'smile', 'Programa revisado e aprovado pela Vênus. Ela topou voltar pro ensaio.'),
  say('line2', 'Davi', 'surprise', 'E a Voltagem Baixa mandou uma maleta de sex toys. A loja vai bancar os brindes da rifa.'),
  say('line3', 'Dália', 'indignation', 'O Toni anunciou a festa dele pro mesmo sábado.'),
  say('line4', 'Bia', 'surprise', 'E alguém postou metade de uma conversa dizendo que a gente vai cancelar.'),
 ]),
 scene('07.print', 20, 1, 'Lê até o fim', [
  say('line1', 'Davi', 'determination', 'No print inteiro, eu falei que a gente tinha uma semana pra decidir sobre a abertura.'),
  say('line2', 'Caio', 'concern', 'Cortaram logo depois de “não vai dar”.'),
  say('proposta', 'Toni', 'shade', 'Se o sábado de vocês caiu, posso contratar metade do elenco. Minha bilheteria já abriu.'),
  say('resposta', 'Davi', 'shade', 'Toni, você leu meia frase e já cortou o elenco pela metade. Lê o resto antes de fechar a escala.'),
  say('line3', 'Bia', 'determination', 'Responde com a data da próxima atualização. E avisa que a varinha é brinde da rifa. A internet já inventou um número com ela.'),
 ]),
 scene('07.final', 21, 2, 'O rombo tem CPF?', [
  say('line1', 'Dália', 'emotion', 'Eu tirei do meu cachê pra cobrir a última parcela. Achei que ia ganhar tempo.'),
  say('line2', 'Bia', 'concern', 'A planilha do mês tem aluguel e luz. Não tem manutenção nem cachês.'),
  say('line3', 'Davi', 'determination', 'A rifa ajuda com uma parcela. Pra continuar aberto, a gente precisa mudar a conta.'),
  say('line4', 'Dália', 'determination', 'Então me ajuda a pensar um jeito diferente. Começando pelo ensaio de amanhã.'),
  say('conta', 'Miguel', 'concern', 'César, quando você paga a conta do clube do próprio bolso, a planilha fecha. A sua geladeira é que fica vazia.'),
  say('desabafo', 'César', 'emotion', 'Eu ensaiei esse papo até no banho. Aí botei a peruca e achei mais fácil fazer uma piada.'),
 ]),
 scene('08.ensaio', 22, 2, 'Todo mundo pra frente', [
  say('line1', 'Dália', 'determination', 'Esse refletor emprestado dá conta da frente. O resto do palco fica apagado.'),
  say('line2', 'Davi', 'determination', 'Então eu preparo um mapa pro after. Vai ter gente que só quer conversar longe da caixa de som.'),
  say('line3', 'Caio', 'concern', 'Acabei de receber a notícia: o equipamento alugado não chega antes de domingo.'),
  say('som', 'Igor', 'determination', 'Me dá oito tempos no escuro. Eu abro com o barulho do portão do clube. Quando entrar a batida, acende o refletor.'),
  say('entrada', 'Vênus', 'laugh', 'Adorei. Pela primeira vez esse portão vai abrir na hora certa.'),
  say('line4', 'Bia', 'skeptic', 'A gente pode mudar o show. Quem vai conversar com a equipe?'),
 ]),
 scene('08.final', 23, 2, 'Alguém me ajuda?', [
  say('line1', 'Davi', 'embarrassment', 'Eu ia dizer que tinha um plano. Tenho uma lista de pessoas pra quem ainda não pedi ajuda.'),
  say('line2', 'Caio', 'determination', 'Começa comigo. Cuido do bar. Posso montar com a Bia a mesa da rifa e das pulseiras.'),
  say('espelho', 'Alex', 'concern', 'Davi, acabei de tirar a maquiagem da Vênus e fiquei pensando em quem vai ficar lá atrás. Com uma luz só, metade do elenco some.'),
  say('revezamento', 'Davi', 'determination', 'E se a gente fizer duas sessões e trocar quem abre o show?'),
  say('ensaio', 'Alex', 'determination', 'Eu marco as duas entradas no chão. Amanhã a gente testa com o Igor.'),
  say('line3', 'Bia', 'smile', 'Eu monto um turno de manutenção com gente qualificada. Você fica com o show.'),
  say('line4', 'Davi', 'laugh', 'Com a minha parte do show. A lista já começou a encolher.'),
 ]),
 scene('09.mutirao', 24, 2, 'Domingo de mutirão', [
  say('line1', 'Bia', 'determination', 'O palco foi liberado. Quem tá de pulseira é do mutirão. A vizinha do bolo ganhou duas.'),
  say('turnos', 'Nando', 'laugh', 'Organizei a turma da academia em dois turnos. Quem carregou cadeira agora senta. Inclusive você, Davi.'),
  say('line2', 'Dália', 'shade', 'Credita a vizinha. O bolo fez mais pela produção que o Toni.'),
  say('line3', 'Davi', 'determination', 'Achamos um formato: duas sessões pequenas, cachê definido e o bar operando junto.'),
  say('orcamento', 'Miguel', 'determination', 'Fiz a conta das duas sessões com manutenção e cachê. Cabe. E o bolo entrou como doação, antes que alguém pergunte.'),
 ]),
 scene('09.final', 25, 2, 'Todo mundo assina', [
  say('line1', 'Bia', 'laugh', 'A manutenção entrou no orçamento, os artistas fecharam o acordo e a primeira sessão tá cheia.'),
  say('line2', 'Caio', 'gentle-irony', 'O bar fecha depois da segunda sessão. Já separei água pra equipe e a última varinha da rifa.'),
  say('agua', 'Nando', 'shade', 'A água eu distribuo. Pra anunciar esse último prêmio, você vai ter que pegar o microfone.'),
  say('line3', 'Dália', 'surprise', 'Temos acordo? Então abre a casa. Só tem um detalhe.'),
  say('line4', 'Davi', 'determination', 'Já sei. O pedestal do microfone tá baixando sozinho. Vou trazer outro.'),
 ]),
 scene('10.abertura', 26, 2, 'Cinco minutos', [
  say('line1', 'Davi', 'determination', 'Pedestal trocado, som passado, todo mundo pago pelo primeiro turno.'),
  say('line2', 'Dália', 'emotion', 'E se eu travar?'),
  say('line3', 'Caio', 'shy-smile', 'A gente espera. O público veio ver você, tem tempo.'),
  say('portao', 'Igor', 'emotion', 'Ouve só. Gravei o portão abrindo e a fila inteira começou a bater palma. Deixei as palmas na faixa.'),
  say('line4', 'Bia', 'determination', 'O mapa do after tá na entrada. Abre a cortina quando estiver pronta.'),
 ]),
 scene('10.final', 27, 3, 'A noite é nossa', [
  say('line1', 'Dália', 'emotion', 'Bem-vindos de volta ao Último Salto. Hoje, confinamos a dívida na planilha e trouxemos as divas pro palco.'),
  say('line2', 'Caio', 'laugh', 'Duas sessões, dois turnos pagos e gente marcando after pelo mapa. Ainda sobrou limão.'),
  say('recado', 'Lúcia', 'emotion', 'Filho, hoje o áudio é curtinho. Vi seu nome no programa. Tô na primeira fila.'),
  say('line3', 'Bia', 'smile', 'O acordo cobre os próximos meses se a gente cumprir o calendário. Segunda-feira eu mando a escala.'),
  say('line4', 'Davi', 'shade', 'Bota meu nome em uma coluna só. Sábado que vem eu tenho uma vida.'),
  say('line5', 'Dália', 'laugh', 'Combinado. E olha o convite que deixaram no bar: querem a gente no Festival da Orla.'),
  say('line6', 'Davi', 'determination', 'Guarda na gaveta. Amanhã a gente olha junto. Hoje eu quero ver o número.'),
 ])
];

export const episodes = [
 {number: 1, title: 'A mudança foi um erro', until: 's01e01.s05', location: 'apartment', objective: 'Da mudança ao primeiro convite.'},
 {number: 2, title: 'O último salto', until: 's01e02.final', location: 'club-stage', objective: 'Monte o figurino e conheça a equipe.'},
 {number: 3, title: 'A santa do camarim', until: 's01e03.final', location: 'club-dressing', objective: 'O figurino sumiu. Bia tem uma pista.'},
 {number: 4, title: 'Dois dates e um boleto', until: 's01e04.final', location: 'cafe', objective: 'Organize o café e o trabalho sem atropelar seus planos.'},
 {number: 5, title: 'Bar aberto, juízo fechado', until: 's01e05.final', location: 'bar', objective: 'Abra o bar e prepare as pulseiras do after.'},
 {number: 6, title: 'A peruca tem advogado', until: 's01e06.final', location: 'club-dressing', objective: 'Prepare a lace e dê crédito a quem fez o look.'},
 {number: 7, title: 'O print não perdoa', until: 's01e07.final', location: 'club-entry', objective: 'Confira o print inteiro e prepare os brindes da rifa.'},
 {number: 8, title: 'Ensaio geral do apocalipse', until: 's01e08.final', location: 'club-stage', objective: 'Prepare o ensaio e encontre espaço para o after.'},
 {number: 9, title: 'A comunidade faz barulho', until: 's01e09.final', location: 'club-entry', objective: 'Organize a rifa, o mutirão e o pagamento da equipe.'},
 {number: 10, title: 'A noite é nossa', until: 's01e10.final', location: 'reopening', objective: 'Deixe o Último Salto pronto para abrir as cortinas.'}
];
