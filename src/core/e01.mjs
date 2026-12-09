import {rules as coffee} from './coffee.mjs';
function campaign(coffee){
 const cleaningNames=["Esponja de Baixa Autoestima","Kit Passa Pano","Balde do Babado","Carrinho da Faxina Moral","Turbo Suga Drama","Central da Purificação"];
 const descriptions=["Absorve água. Críticas, não.","Ideal para sujeira e ex que não presta.","Cabe água, detergente e meia fofoca.","Limpa tudo, menos o histórico do grupo.","Sucção profissional. Julgamento incluso.","Até a consciência sai perfumada."];
 const catalog={coffee:coffee.catalog.map(d=>({...d,family:"coffee",placeholder:false})),cleaning:cleaningNames.map((name,i)=>({id:"item.cleaning."+String(i+1).padStart(2,"0"),family:"cleaning",level:i+1,name,description:descriptions[i],sprite:"items/cleaning/cleaning_"+String(i+1).padStart(2,"0")+".png",placeholder:true}))};
 const generators={cleaning:{cell:0,name:"Caixa da Mudança do Caralho",sprite:"generators/gen_cleaning.png",placeholder:true},coffee:{cell:3,name:"Cafeteira de Segundas Intenções",sprite:"generators/gen_coffee.png",placeholder:false}};
 const req=(family,level)=>({family,level});
 const orders=[{id:"o01",requirements:[req("cleaning",2)],coins:10,xp:5,stars:1},{id:"o02",requirements:[req("coffee",2)],coins:10,xp:5,stars:1},{id:"o03",requirements:[req("cleaning",3)],coins:15,xp:8,stars:1},{id:"o04",requirements:[req("coffee",3)],coins:15,xp:8,stars:1},{id:"o05",requirements:[req("cleaning",2),req("coffee",2)],coins:20,xp:10,stars:2}];
 const scenes=[{id:"s01e01.s03",after:"o01",cost:1,title:"Uma visita inesperada",lines:["Dália: Meu amor, você trouxe a mudança ou desmontou uma loja de móveis no grito?","Dália: Relaxa. Eu vim pedir três cabides e oferecer um problema. Os cabides são opcionais."]},{id:"s01e01.reforma",after:"o03",cost:2,title:"Uma faxina e meia dignidade",lines:["Davi: Meu apartamento tem dois cômodos e sete formas diferentes de me decepcionar.","Davi: Pelo menos agora já dá para ver o piso."]},{id:"s01e01.s05",after:"o05",cost:3,title:"O convite",lines:["Dália: Apareça na boate. Preciso de uma opinião e talvez de um milagre.","Davi: Vou. Mas se tiver planilha, eu finjo que perdi o sinal."]}];
 const item=x=>x?.kind==="item", valid=(i,n)=>Number.isInteger(i)&&i>=0&&i<n, def=x=>catalog[x.family][x.level-1];
 function initial(){const board=Array(63).fill(null);for(const [family,g] of Object.entries(generators))board[g.cell]={kind:"generator",family};board[5]={kind:"locked"};board[6]={kind:"locked"};return {revision:0,board,inventory:Array(8).fill(null),nextId:1,energy:100,free:2,coins:0,xp:0,stars:0,discovered:[],completed:[],unlockedScenes:[]};}
 const pendingScene=s=>scenes.find(c=>s.completed.includes(c.after)&&!s.unlockedScenes.includes(c.id));
 const nextOrder=s=>pendingScene(s)?null:orders[s.completed.length];
 function matches(s,o){if(!o)return null;const slots=[...s.board.map((v,i)=>({v,i,zone:"board"})),...s.inventory.map((v,i)=>({v,i,zone:"inventory"}))];const used=[];for(const q of o.requirements){const x=slots.find(p=>item(p.v)&&p.v.family===q.family&&p.v.level===q.level&&!used.includes(p));if(!x)return null;used.push(x);}return used;}
 function transition(s,a){const fail=message=>({ok:false,state:s,message});if(!a)return fail("Ação inválida.");let n={...s,board:s.board.slice(),inventory:s.inventory.slice(),completed:s.completed.slice(),discovered:s.discovered.slice(),unlockedScenes:s.unlockedScenes.slice(),revision:s.revision+1},message="";
 function make(family,level){const id=catalog[family][level-1].id;if(!n.discovered.includes(id)){n.discovered.push(id);if(level>1)n.xp++;}return {kind:"item",family,level,id:n.nextId++};}
 switch(a.type){
 case "spawn":{if(!Object.hasOwn(generators,a.family))return fail("Gerador indisponível.");const g=generators[a.family].cell,dist=i=>Math.abs(Math.floor(i/7)-Math.floor(g/7))+Math.abs(i%7-g%7);const i=s.board.map((v,i)=>v===null?i:-1).filter(i=>i>=0).sort((a,b)=>dist(a)-dist(b)||a-b)[0];if(i===undefined)return fail("Tá lotado, mona.");if(!s.free&&!s.energy)return fail("Sem energia. Descanse.");if(n.free)n.free--;else n.energy--;n.board[i]=make(a.family,1);message="Mais um item para o babado.";break;}
 case "move":{if(!valid(a.from,63)||!valid(a.to,63)||a.from===a.to||!item(s.board[a.from]))return fail("Selecione um item e outro espaço.");const x=s.board[a.from],y=s.board[a.to];if(y===null){n.board[a.to]=x;n.board[a.from]=null;message="Item movido.";}else if(item(y)&&x.id!==y.id&&x.family===y.family&&x.level===y.level&&x.level<6){n.board[a.from]=null;n.board[a.to]=make(x.family,x.level+1);message=def(n.board[a.to]).name+": "+def(n.board[a.to]).description;}else return fail("Esses dois não têm química. Combine itens iguais da mesma família.");break;}
 case "store":{const i=s.inventory.indexOf(null);if(i<0||!valid(a.from,63)||!item(s.board[a.from]))return fail("Não foi possível guardar.");n.inventory[i]=s.board[a.from];n.board[a.from]=null;message="Guardado.";break;}
 case "retrieve":{if(!valid(a.slot,8)||!item(s.inventory[a.slot])||!valid(a.to,63)||s.board[a.to]!==null)return fail("Escolha uma célula vazia.");n.board[a.to]=s.inventory[a.slot];n.inventory[a.slot]=null;message="De volta ao tabuleiro.";break;}
 case "discard":{if(a.confirmed!==true||!valid(a.from,63)||!item(s.board[a.from]))return fail("Descarte não confirmado.");n.board[a.from]=null;message="Foi de base.";break;}
 case "rest":{if(s.energy!==0)return fail("Descanso disponível com energia zerada.");n.energy=20;message="+20 energia de teste.";break;}
 case "deliver":{const o=nextOrder(s);if(!o||o.id!==a.id)return fail("Pedido indisponível.");const slots=matches(s,o);if(!slots)return fail("Faltam itens.");for(const p of slots)n[p.zone][p.i]=null;n.coins+=o.coins;n.stars+=o.stars;n.xp+=o.xp;n.completed.push(o.id);message="Pedido entregue!";break;}
 case "scene":{const c=pendingScene(s);if(!c||c.id!==a.id||s.stars<c.cost)return fail("Cena indisponível.");n.stars-=c.cost;n.unlockedScenes.push(c.id);message=c.title;break;}
 default:return fail("Ação desconhecida.");}
 return {ok:true,state:n,message};
 }
 return {catalog,generators,orders,scenes,initial,transition,pendingScene,nextOrder,matches,def};
}
export const rules=campaign(coffee);
