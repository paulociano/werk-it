// These activities use their scene gates. The main story can be finished without any of them.
const lead = (id, gate, title, description, results) => ({id, gate, title, description, results});

export const activities = [
 lead('camarim', 's01e03.clue', 'CSI Paetê', 'Encontre três pistas no camarim de Dália.', ['found']),
 lead('date', 's01e04.cafe', 'Café com Caio', 'Decida como Davi quer passar o resto do dia.', ['cafe', 'friendship', 'solo']),
 lead('bar', 's01e05.leak', 'Bar Disaster', 'Sirva três pedidos pela ficha do Caio.', ['served']),
 lead('show', 's01e10.abertura', 'Abre a cortina', 'Dê as deixas da abertura no seu tempo.', ['ready'])
];

export const searchProps = [
 {family:'beauty', level:1, name:'Batom de tampa vermelha', x:21, y:63},
 {family:'fashion', level:2, name:'Kit de costura', x:57, y:74},
 {family:'cleaning', level:1, name:'Esponja', x:81, y:79},
 {family:'coffee', level:2, name:'Xícara', x:39, y:48},
 {family:'beauty', level:3, name:'Paleta de maquiagem', x:66, y:40},
 {family:'fashion', level:1, name:'Retalho brilhante', x:83, y:47},
 {family:'beauty', level:2, name:'Duo de maquiagem', x:31, y:80}
];

export const searchGoals = [
 {index:5, clue:'Primeira pista. Procure um pedaço de tecido com brilho.', response:'O retalho tem o mesmo tecido do figurino. É material da costura.'},
 {index:1, clue:'Segunda pista. Onde guardaram a agulha? Procure o estojo de costura.', response:'No estojo, tem um bilhete que diz “arara da retirada”.'},
 {index:4, clue:'Última pista. Onde cabem várias cores de sombra juntas?', response:'Debaixo da paleta tem uma cópia da etiqueta de entrega. Leve a pista à Bia.'}
];

export const dateReplies = [
 {result:'cafe', choice:'Tomar café e ver no que dá', response:'Caio: Combinado. Uma mesa lá fora e uma hora livre. O resto a gente descobre.'},
 {result:'friendship', choice:'Propor um café de amizade', response:'Caio: Fechado. Amigos também passam meia hora julgando o cardápio.'},
 {result:'solo', choice:'Guardar a tarde pra mim', response:'Caio: Justo. Aproveita a folga. Se sobrar bolo, eu te guardo um pedaço.'}
];

export const roundsById = {
 bar: [
  {cue:'Caio: A primeira comanda pede uma limonada, sem gás e sem álcool.', choices:['Água tônica', 'Limão e água', 'Café duplo'], answer:1, response:'Limonada pronta. Caio coloca o gelo e entrega.'},
  {cue:'Caio: Mesa dois pediu uma tônica com limão e bastante gelo.', choices:['Tônica, limão e gelo', 'Limonada sem gelo', 'Café com limão'], answer:0, response:'A tônica saiu com gelo suficiente pra esfriar o climão.'},
  {cue:'Caio: A equipe do palco pediu água sem gás, sem gelo e sem limão.', choices:['Tônica no copo', 'Água com limão', 'Água sem gás'], answer:2, response:'Equipe hidratada. A operação sobreviveu a mais uma rodada.'}
 ],
 show: [
  {cue:'Bia: A casa está escura. A Dália precisa aparecer antes da primeira fala.', choices:['Abrir o microfone', 'Acender a luz de frente', 'Disparar confete'], answer:1, response:'Dália à vista. Ela faz sinal de que está pronta.'},
  {cue:'Dália leva o microfone à boca. Agora a plateia precisa ouvir.', choices:['Abrir o microfone', 'Apagar a luz', 'Aumentar a música'], answer:0, response:'“Boa noite, Nova Aurora!” A casa responde.'},
  {cue:'Depois da fala, Dália olha para a cabine e conta até três com os dedos.', choices:['Cortar o microfone de novo', 'Fechar a cortina', 'Soltar a trilha de abertura'], answer:2, response:'A trilha entra e a Dália começa o número. O Último Salto voltou.'}
 ]
};

function validResult(state, activity, result) {
 return activity && state.unlockedScenes.includes(activity.gate) && activity.results.includes(result);
}

export function claimActivity(state, id, result) {
 const activity = activities.find(activity => activity.id === id);
 if (!validResult(state, activity, result) || Object.hasOwn(state.activities ?? {}, id)) return null;
 return {...state, activities:{...state.activities, [id]:result}};
}

export function validActivities(state) {
 const saved = state.activities;
 if (saved === undefined) return true;
 if (saved === null || typeof saved !== 'object' || Array.isArray(saved)) return false;
 return Object.entries(saved).every(([id, result]) => validResult(state, activities.find(activity => activity.id === id), result));
}
