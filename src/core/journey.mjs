// Read-only projection of campaign state; no new save fields.
export function journeyProgress(state, {episodes, orders, scenes, activities, bateuGate}) {
 const opened = new Set(state.unlockedScenes);
 const delivered = new Set(state.completed);
 let previousEnd = 0;
 const route = episodes.map(episode => {
  const finale = scenes.find(scene => scene.id === episode.until);
  const end = orders.findIndex(order => order.id === finale?.after) + 1;
  if (end <= previousEnd) throw new Error('Intervalo inválido no episódio ' + episode.number);
  const range = orders.slice(previousEnd,end);
  previousEnd = end;
  return {...episode, done:opened.has(episode.until), delivered:range.filter(order => delivered.has(order.id)).length, total:range.length};
 });
 const current = route.findIndex(episode => !episode.done);
 const chapters = route.map((episode,index) => ({...episode,status:episode.done?'complete':index===current?'current':'locked'}));
 const extras = [
  {id:'bateu',title:'Bateu!',gate:bateuGate,done:!!state.bateu},
  ...activities.map(activity=>({id:activity.id,title:activity.title,gate:activity.gate,done:Object.hasOwn(state.activities ?? {},activity.id)}))
 ].map(({gate,done,...activity})=>({...activity,status:done?'complete':opened.has(gate)?'available':'locked'}));
 const renovations = [
  {title:'Apartamento arrumado',gate:'s01e01.reforma'},
  {title:'Último Salto reaberto',gate:'s01e10.final'}
 ].map(({title,gate})=>({title,done:opened.has(gate)}));
 return {chapters,extras,renovations,completed:chapters.filter(e=>e.done).length,total:chapters.length,delivered:orders.filter(o=>delivered.has(o.id)).length,orders:orders.length,finished:current===-1};
}
