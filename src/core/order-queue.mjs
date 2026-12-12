// Only consecutive requests can be committed. Scenes stay in their original order.
export function orderQueue({orders,scenes,extension,generatorAvailable,matches,pendingScene}){
 const ends=extension.episodes.map(({until})=>{
  const finale=scenes.find(scene=>scene.id===until);
  return {until,end:orders.findIndex(order=>order.id===finale.after)+1};
 });
 function episodeEnd(state){
  return ends.find(({until})=>!state.unlockedScenes.includes(until))?.end??orders.length;
 }
 function queue(state){
  if(pendingScene(state))return [];
  const list=[];
  if(state.festival?.active){
   for(let count=state.festival.count;count<extension.festival.length;count++)
    list.push(extension.festivalOrder({...state.festival,count}));
  }else if(state.completed.length===orders.length){
   for(let encoreCount=state.encoreCount??0;encoreCount<extension.encore.length;encoreCount++)
    list.push(extension.encore[encoreCount]);
  }else{
   for(const order of orders.slice(state.completed.length,episodeEnd(state))){
    if(!order.requirements.every(q=>generatorAvailable(state,q.family)))break;
    list.push(order);
   }
  }
  const remaining={board:state.board.slice(),inventory:state.inventory.slice()};
  return list.map(order=>{
   const slots=matches(remaining,order);
   if(slots)for(const {zone,i} of slots)remaining[zone][i]=null;
   return {order,slots};
  });
 }
 return {episodeEnd,queue};
}
