import {orderQueue} from './order-queue.mjs';
import {rules as coffee} from './coffee.mjs';
export function campaign(coffee,extension=null){
 const cleaningNames=["Esponja de Baixa Autoestima","Kit Passa Pano","Balde do Babado","Carrinho da Faxina Moral","Turbo Suga Drama","Central da Purificação"];
 const descriptions=["Absorve água. Críticas, não.","Ideal para sujeira e ex que não presta.","Cabe água, detergente e meia fofoca.","Limpa tudo, menos o histórico do grupo.","Sucção profissional. Julgamento incluso.","Até a consciência sai perfumada."];
 const catalog={coffee:coffee.catalog.map(d=>({...d,family:"coffee",placeholder:false})),cleaning:cleaningNames.map((name,i)=>({id:"item.cleaning."+String(i+1).padStart(2,"0"),family:"cleaning",level:i+1,name,description:descriptions[i],sprite:"items/cleaning/cleaning_"+String(i+1).padStart(2,"0")+".png",placeholder:false}))};
 const generators={cleaning:{cell:0,name:"Caixa da Mudança do Caralho",sprite:"generators/gen_cleaning.png",placeholder:false},coffee:{cell:3,name:"Cafeteira de Segundas Intenções",sprite:"generators/gen_coffee.png",placeholder:false}};
 const req=(family,level)=>({family,level});
 const orders=[{id:"o01",requirements:[req("cleaning",2)],coins:10,xp:5,stars:1},{id:"o02",requirements:[req("coffee",2)],coins:10,xp:5,stars:1},{id:"o03",requirements:[req("cleaning",3)],coins:15,xp:8,stars:1},{id:"o04",requirements:[req("coffee",3)],coins:15,xp:8,stars:1},{id:"o05",requirements:[req("cleaning",2),req("coffee",2)],coins:20,xp:10,stars:2}];
 const scenes=[{id:"s01e01.s03",after:"o01",cost:1,title:"Uma visita inesperada",lines:["Dália: Davi, por que tem uma caixa de taças em cima do fogão?","Davi: Pra eu lembrar de não ligar.","Dália: Me arruma um café. Hoje eu vim te oferecer trabalho."]},{id:"s01e01.reforma",after:"o03",cost:2,title:"Uma faxina e meia dignidade",lines:["Davi: Achei o sofá!","Dália: E essa marca de salto?","Davi: Sua. Carnaval de 2019. Quer ver o vídeo?"]},{id:"s01e01.s05",after:"o05",cost:3,title:"O convite",lines:["Dália: Meu fotógrafo furou. Você ainda tem a câmera?","Davi: Tenho. Você ainda paga em drinque?","Dália: Metade agora, metade depois do show. Em dinheiro. Às oito."]}];
 if(extension){Object.assign(catalog,extension.catalog);Object.assign(generators,extension.generators);orders.push(...extension.orders);scenes.push(...extension.scenes);}
 const item=x=>x?.kind==="item", valid=(i,n)=>Number.isInteger(i)&&i>=0&&i<n, def=x=>catalog[x.family][x.level-1];
 const columns=extension?.columns??7,boardSize=extension?.boardSize??63;
 function initial(){const board=Array(boardSize).fill(null);for(const [family,g] of Object.entries(generators))if(g.cell!==undefined&&!g.after)board[g.cell]={kind:"generator",family};board[5]={kind:"locked"};board[6]={kind:"locked"};const state={revision:0,board,inventory:Array(8).fill(null),nextId:1,energy:100,free:2,coins:0,xp:0,stars:0,discovered:[],completed:[],unlockedScenes:[]};return extension?extension.activate(state):state;}
 function generatorAvailable(s,family){
  if(!Object.hasOwn(generators,family))return false;
  const g=generators[family];
  return s.board[g.cell]?.kind==="generator" && s.board[g.cell].family===family;
 }
 // Keep the original row-major tie-break without sorting on each tap.
 const spawnOrder=Object.fromEntries(Object.entries(generators).map(([family,g])=>{
  const anchor=g.cell;
  const distance=i=>Math.abs(Math.floor(i/columns)-Math.floor(anchor/columns))+Math.abs(i%columns-anchor%columns);
  const cells=Array.from({length:boardSize},(_,i)=>i).sort((a,b)=>distance(a)-distance(b)||a-b);
  return [family,cells];
 }));
 const pendingScene=s=>scenes.find(c=>s.completed.includes(c.after)&&!s.unlockedScenes.includes(c.id));
 const nextOrder=s=>pendingScene(s)?null:orders[s.completed.length];
 const currentRequest=s=>nextOrder(s) ?? extension?.festivalOrder?.(s.festival) ?? extension?.nextEncore?.(s);
 function matches(s,o){if(!o)return null;const slots=[...s.board.map((v,i)=>({v,i,zone:"board"})),...s.inventory.map((v,i)=>({v,i,zone:"inventory"}))];const used=[];for(const q of o.requirements){const x=slots.find(p=>item(p.v)&&p.v.family===q.family&&p.v.level===q.level&&!used.includes(p));if(!x)return null;used.push(x);}return used;}
 const batch=extension?.episodes?orderQueue({orders,scenes,extension,generatorAvailable,matches,pendingScene}):null;
 function transition(s,a){const fail=message=>({ok:false,state:s,message});if(!a)return fail("Ação inválida.");let n={...s,board:s.board.slice(),inventory:s.inventory.slice(),completed:s.completed.slice(),discovered:s.discovered.slice(),unlockedScenes:s.unlockedScenes.slice(),revision:s.revision+1},message="";
 function make(family,level){const id=catalog[family][level-1].id;if(!n.discovered.includes(id)){n.discovered.push(id);if(level>1)n.xp++;}return {kind:"item",family,level,id:n.nextId++};}
 switch(a.type){
 case "spawn":{if(!generatorAvailable(s,a.family))return fail("Gerador indisponível.");const i=spawnOrder[a.family].find(i=>s.board[i]===null);if(i===undefined)return fail("Tá lotado, mona.");if(!s.free&&!s.energy)return fail("Sem energia. Descanse.");if(n.free)n.free--;else n.energy--;n.board[i]=make(a.family,1);message="Saiu mais um! A caixa tem mais conteúdo que meu ex.";break;}
 case "move":{if(!valid(a.from,boardSize)||!valid(a.to,boardSize)||a.from===a.to||!item(s.board[a.from]))return fail("Selecione um item e outro espaço.");const x=s.board[a.from],y=s.board[a.to];if(y===null){n.board[a.to]=x;n.board[a.from]=null;message="Mudou de lugar. De vida, ainda não.";}else if(item(y)&&x.id!==y.id&&x.family===y.family&&x.level===y.level&&x.level<catalog[x.family].length){n.board[a.from]=null;n.board[a.to]=make(x.family,x.level+1);message=def(n.board[a.to]).name+": "+def(n.board[a.to]).description;}else return fail("Esses dois não têm química. Combine itens iguais da mesma família.");break;}
 case "store":{const i=a.slot===undefined?s.inventory.indexOf(null):a.slot;if(!valid(i,8)||s.inventory[i]!==null||!valid(a.from,boardSize)||!item(s.board[a.from]))return fail("Não foi possível guardar.");n.inventory[i]=s.board[a.from];n.board[a.from]=null;message="Na bolsa. Ninguém viu nada.";break;}
 case "retrieve":{if(!valid(a.slot,8)||!item(s.inventory[a.slot])||!valid(a.to,boardSize)||s.board[a.to]!==null)return fail("Escolha uma célula vazia.");n.board[a.to]=s.inventory[a.slot];n.inventory[a.slot]=null;message="De volta à cena do crime.";break;}
 case "discard":{if(a.confirmed!==true||!valid(a.from,boardSize)||!item(s.board[a.from]))return fail("Descarte não confirmado.");n.board[a.from]=null;message="Foi de base.";break;}
 case "rest":{if(s.energy!==0)return fail("Descanso disponível com energia zerada.");n.energy=20;message="+20 energia. Cochilo de diva.";break;}
 case "festival":{
  if(!extension?.switchFestival?.(n,a))return fail("Festival indisponível.");
  message=a.active?"Festival da Orla":"De volta ao Último Salto.";
  break;
 }
 case "deliver":{
  const first=currentRequest(s);
  if(!first||first.id!==a.id)return fail("Pedido indisponível.");
  const ids=a.ids===undefined?[a.id]:a.ids;
  if(!Array.isArray(ids)||!ids.length||(!batch&&ids.length>1))return fail("Lista de pedidos inválida.");
  const entries=ids.length===1?[{order:first,slots:matches(s,first)}]:batch.queue(s);
  if(ids.length>entries.length)return fail("Pedidos indisponíveis.");
  for(let i=0;i<ids.length;i++){
   const {order,slots}=entries[i];
   if(order.id!==ids[i])return fail("Confira a ordem dos pedidos.");
   if(!slots)return fail("Faltam itens para a entrega.");
   for(const {zone,i} of slots)n[zone][i]=null;
   n.coins+=order.coins;
   n.stars+=order.stars;
   n.xp+=order.xp;
   if(order.festival){
    const count=n.festival.count+1;
    n.festival={...n.festival,count,active:count<extension.festival.length};
   }else if(order.optional)n.encoreCount=(n.encoreCount??0)+1;
   else n.completed.push(order.id);
  }
  message=ids.length>1?ids.length+" pedidos entregues!":"ENTREGOU TUDO! Pedido entregue.";
  break;
 }
 case "scene":{const c=pendingScene(s);if(!c||c.id!==a.id||s.stars<c.cost)return fail("Cena indisponível.");n.stars-=c.cost;n.unlockedScenes.push(c.id);message=c.title;break;}
 case "bateu":{const claimed=extension?.claimBateu?.(n,a.route);if(!claimed)return fail("Bateu! indisponível ou recompensa já recebida.");n=claimed;message="Deu papo! +5 moedas.";break;}
 case "lifeIntro":{
  if(!extension?.beginLife?.(n,a))return fail("Cena indisponível.");
  message="Tarefa liberada!";
  break;
 }
 case "lifeBatch":{
  if(!extension?.advanceLifeBatch?.(n,a.entries,matches))return fail("Confira as entregas prontas em Vida do Davi.");
  message=a.entries.length+" entregas feitas!"+(n.coins>s.coins?" +"+(n.coins-s.coins)+" moedas.":"");
  break;
 }
 case "life":{
  if(!extension?.advanceLife?.(n,a,matches))return fail("Confira o item e o capítulo da história.");
  message=n.coins>s.coins?"História concluída! +"+(n.coins-s.coins)+" moedas.":"Novo capítulo liberado!";
  break;
 }
 case "activity":{
  const claimed=extension?.claimActivity?.(n,a.id,a.result);
  if(!claimed)return fail("Atividade indisponível ou já concluída.");
  n=claimed;message="Atividade concluída.";break;
 }
 case "buyBackdrop":{
  const purchase=extension?.buyBackdrop?.(n,a.id);
  if(!purchase?.state)return fail(purchase?.message??"Compra indisponível.");
  n=purchase.state;message=purchase.message;break;
 }
 default:return fail("Ação desconhecida.");}
 return {ok:true,state:extension?extension.activate(n):n,message};
 }
 return {...batch,columns,boardSize,catalog,generators,orders,scenes,initial,transition,pendingScene,nextOrder,currentRequest,matches,def,generatorAvailable};
}
export const rules=campaign(coffee);
