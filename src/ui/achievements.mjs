// Milestones are presentation only: never modify state or award currency.
export const milestones=Object.freeze({
 's01e01.s05':Object.freeze({title:'Mudança, meu amor!',detail:'Apartamento renovado e convite para o Último Salto. Agora a noite é nossa.',chapter:1}),
 's01e02.final':Object.freeze({title:'A noite foi um babado!',detail:'Você salvou a montação. O figurino sumiu, mas o glamour continua.',chapter:2}),
 's01e03.final':Object.freeze({title:'Detetive de paetê!',detail:'O mistério do figurino foi resolvido. O passado de Davi acaba de entrar em cena.',chapter:3}),
 's01e04.final':Object.freeze({title:'Meu horário, minhas regras',detail:'Davi fechou o assunto com Bruno e abriu espaço para si mesmo.',chapter:4}),
 's01e05.final':Object.freeze({title:'Última rodada?',detail:'O bar ficou aberto e a equipe encontrou uma saída para o vazamento.',chapter:5}),
 's01e06.final':Object.freeze({title:'Crédito até no cílio',detail:'Vênus volta ao ensaio com seu nome no programa.',chapter:6}),
 's01e07.final':Object.freeze({title:'Print com contexto',detail:'O boato perdeu força. Agora a equipe sabe quanto custa abrir as portas.',chapter:7}),
 's01e08.final':Object.freeze({title:'O caos foi delegado',detail:'Davi dividiu as tarefas e aceitou ajuda.',chapter:8}),
 's01e09.final':Object.freeze({title:'A casa é coletiva',detail:'A equipe liberou o palco e definiu os turnos e os cachês.',chapter:9}),
 's01e10.final':Object.freeze({title:'Último Salto, primeiro ato',detail:'Vocês reabriram o clube. A primeira temporada acabou e agora a Orla quer conversar.',chapter:10})
});
export function newMilestone(before,after,action){
 if(action?.type!=='scene'||!Object.hasOwn(milestones,action.id))return null;
 return !before.unlockedScenes.includes(action.id)&&after.unlockedScenes.includes(action.id)?action.id:null;
}
export function latestMilestone(state){
 return state.unlockedScenes.findLast(id=>Object.hasOwn(milestones,id))??null;
}
