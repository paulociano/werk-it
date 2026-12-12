// Read-only, deterministic guidance. The player must perform every action.
export function nextHint(s,r,{includeEncore=false}={}){
 const item=v=>v?.kind==='item', board=s.board.flatMap((v,i)=>item(v)?[{v,i}]:[]),
 bag=s.inventory.flatMap((v,i)=>item(v)?[{v,i}]:[]), empty=s.board.indexOf(null), freeBag=s.inventory.indexOf(null);
 const b=i=>({zone:'board',index:i}), inv=i=>({zone:'inventory',index:i}), button=id=>({zone:'control',id});
 const hint=(kind,message,targets=[],action=null)=>({kind,message,targets,action});
 const scene=r.pendingScene(s), order=includeEncore?r.currentRequest(s):r.nextOrder(s);
 if(scene)return s.stars>=scene.cost?hint('scene','O babado está liberado! Toque em Ver o babado.',[button('deliver')],{type:'scene',id:scene.id}):hint('blocked','Ainda faltam estrelas para abrir esta cena.');
 if(order&&r.matches(s,order))return hint('deliver','Pedido completo! Toque em Entregar.',[button('deliver')],{type:'deliver',id:order.id});
 if(!order)return hint('complete','Você concluiu os pedidos disponíveis. Reveja as histórias ou continue descobrindo itens.',[button('openMenu')]);
 const all=[...board,...bag], allocated=new Set(), missing=[];
 for(const q of order.requirements){
  const match=all.find(p=>p.v.family===q.family&&p.v.level===q.level&&!allocated.has(p.v.id));
  if(match)allocated.add(match.v.id);else missing.push(q);
 }
 const q=missing[0];
 if(!q)return hint('blocked','Confira os itens do pedido.');
 const name=r.catalog[q.family][q.level-1].name;
 function pair(list,predicate){
  for(const a of list.filter(predicate).sort((a,c)=>c.v.level-a.v.level||a.i-c.i)){
   const other=list.find(p=>p.i!==a.i&&p.v.family===a.v.family&&p.v.level===a.v.level&&predicate(p));
   if(other)return [a,other];
  }
  return null;
 }
 const useful=p=>p.v.family===q.family&&p.v.level<q.level&&!allocated.has(p.v.id);
 const merge=(a,c,why)=>hint('merge',why,[b(a.i),b(c.i)],{type:'move',from:a.i,to:c.i});
 const targetPair=pair(board,useful);
 if(targetPair)return merge(...targetPair,'Toque nos dois itens destacados, um de cada vez, ou arraste um sobre o outro.');
 if(empty!==-1){
  const fromBag=bag.filter(useful).sort((a,c)=>c.v.level-a.v.level||a.i-c.i).find(p=>board.some(x=>useful(x)&&x.v.level===p.v.level)||bag.some(x=>x.i!==p.i&&useful(x)&&x.v.level===p.v.level));
  if(fromBag)return hint('retrieve','Retire o item destacado da bolsa para combinar no tabuleiro.',[inv(fromBag.i),b(empty)],{type:'retrieve',slot:fromBag.i,to:empty});
  if(!s.energy&&!s.free)return hint('rest','Energia zerada? Cochilo de diva: descanse para recuperar 20.',[button('rest')],{type:'rest'});
  const g=r.generators[q.family];
  if(r.generatorAvailable(s,q.family)){
   const target=g.after?button('generate-'+q.family):b(g.cell);
   const base = r.catalog[q.family][0].name;
   const again = all.some(p=>useful(p) && p.v.level===1);
   const prompt = again ? 'Toque de novo no gerador para formar um par.' : 'Toque no gerador destacado para criar '+base+'.';
   const cost = s.free ? (s.free===1 ? 'Último uso grátis.' : '2 usos grátis.') : 'Custa 1 de energia.';
   return hint('spawn',prompt+' '+cost,[target],{type:'spawn',family:q.family});
  }
  return hint('blocked','O gerador necessário ainda não está disponível.');
 }
 // Full board: protect items already reserved for delivery.
 const spare=p=>!allocated.has(p.v.id);
 const recoveryPair=pair(board,p=>spare(p)&&p.v.level<r.catalog[p.v.family].length);
 if(recoveryPair)return merge(...recoveryPair,'Tabuleiro cheio! Combine estes itens para liberar uma célula.');
 if(freeBag!==-1){
  const choice=board.find(p=>spare(p)&&!useful(p))??board.find(spare)??board[0];
  if(choice)return hint('store','Tabuleiro cheio! Selecione o item destacado e toque em Guardar.',[b(choice.i),button('store')],{type:'store',from:choice.i});
 }
 return hint('full','Tabuleiro e bolsa cheios. Escolha um item que não precisa e descarte com confirmação; nenhum item será removido pela dica.',[button('discard')]);
}
