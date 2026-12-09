// Milestones are presentation only: never modify state or award currency.
export const milestones=Object.freeze({
 's01e01.s05':Object.freeze({title:'Mudança, meu amor!',detail:'Apartamento renovado e convite para o Último Salto. Agora a noite é nossa.',chapter:1}),
 's01e02.final':Object.freeze({title:'A noite foi um babado!',detail:'Você salvou a montação. O figurino sumiu, mas o glamour continua.',chapter:2}),
 's01e03.final':Object.freeze({title:'Detetive de paetê!',detail:'O mistério do figurino foi resolvido. O passado de Davi acaba de entrar em cena.',chapter:3})
});
export function newMilestone(before,after,action){
 if(action?.type!=='scene'||!Object.hasOwn(milestones,action.id))return null;
 return !before.unlockedScenes.includes(action.id)&&after.unlockedScenes.includes(action.id)?action.id:null;
}
export function latestMilestone(state){
 return ['s01e03.final','s01e02.final','s01e01.s05'].find(id=>state.unlockedScenes.includes(id))??null;
}
