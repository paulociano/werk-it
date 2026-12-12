// Allocate each copy once, in the same order used when delivering an order.
export function orderTargets(state,requirements,generators){
 const slots=[...state.board,...state.inventory];
 return requirements.map(({family,level})=>{
  const index=slots.findIndex(v=>v?.kind==='item'&&v.family===family&&v.level===level);
  if(index<0)return {zone:'board',index:generators[family].cell,ready:false};
  slots[index]=null;
  return index<state.board.length
   ?{zone:'board',index,ready:true}
   :{zone:'inventory',index:index-state.board.length,ready:true};
 });
}
