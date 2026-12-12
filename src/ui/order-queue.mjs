export function renderQueue(root,state,rules,titles,blocked,commit){
 const entries=rules.queue(state);
 root.hidden=entries.length<2;
 if(root.hidden)return;
 const missing=entries.findIndex(entry=>!entry.slots);
 const ready=missing<0?entries:entries.slice(0,missing);
 const list=root.querySelector('ol');
 const button=root.querySelector('button');
 const summary=root.querySelector('summary');
 const totals=ready.reduce((v,{order})=>({
  coins:v.coins+order.coins,stars:v.stars+order.stars,xp:v.xp+order.xp
 }),{coins:0,stars:0,xp:0});
 summary.textContent='Fila de pedidos · '+ready.length+'/'+entries.length+' em sequência';
 list.replaceChildren(...entries.map(({order,slots},i)=>{
  const li=document.createElement('li');
  const title=document.createElement('strong');
  title.textContent=(order.title??titles[state.completed.length+i])+' · '+(slots?(i<ready.length?'Pronto':'Na fila'):'Faltam itens');
  const items=document.createElement('span');
  items.textContent=order.requirements.map(q=>rules.catalog[q.family][q.level-1].name).join(' + ');
  li.append(title,items);
  return li;
 }));
 button.hidden=ready.length<2;
 button.disabled=blocked||button.hidden;
 const ids=ready.map(({order})=>order.id);
 button.textContent='Entregar '+ids.length+' juntos · +'+totals.coins+' moedas'+
  (totals.stars?' · +'+totals.stars+' ★ · +'+totals.xp+' XP':'');
 button.onclick=()=>commit({type:'deliver',id:ids[0],ids});
}
