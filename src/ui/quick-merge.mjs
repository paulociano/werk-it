// Prefer the closest pair, keeping the evolved item in the selected cell.
export function mergePartners(state,index,rules){
 const item=state.board[index];
 if(item?.kind!=='item'||item.level>=rules.catalog[item.family].length)return [];
 const {columns}=rules;
 const distance=i=>Math.abs(i%columns-index%columns)+Math.abs(Math.floor(i/columns)-Math.floor(index/columns));
 return state.board.flatMap((v,i)=>i!==index&&v?.kind==='item'&&v.family===item.family&&v.level===item.level?[i]:[])
  .sort((a,b)=>distance(a)-distance(b)||a-b);
}
