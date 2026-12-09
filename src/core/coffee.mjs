function createCoffeeRules(){
 const names=["Café de Emergência Emocional","Caneca de Intenções Duvidosas","CapuChino Safado","Brunch dos Expostos","Estação do Bico Quente","Barista Sem Vergonha"];
 const descriptions=["Acorda até a vontade de responder o ex.","Segure pela alça. Pelo amor de Deus.","Quente, cremoso e cheio de segundas intenções.","O café esfriou. A fofoca, não.","Pressão alta e excelente desempenho.","Faz espuma melhor que muita promessa."];
 const catalog=names.map((name,i)=>Object.freeze({id:"item.coffee."+String(i+1).padStart(2,"0"),level:i+1,name,description:descriptions[i],sprite:"items/coffee/coffee_"+String(i+1).padStart(2,"0")+".png"}));
 const orders=[{id:"o02",level:2,coins:10,xp:5,stars:1},{id:"o04",level:3,coins:15,xp:8,stars:1}].map(Object.freeze);
 const gen=3, locked=[0,5,6], size=63, cap=100;
 function initial(){const board=Array(size).fill(null);board[gen]={kind:"generator",id:"gen.coffee"};for(const i of locked)board[i]={kind:"locked"};return {revision:0,board,inventory:Array(8).fill(null),nextId:1,energy:cap,free:2,coins:0,xp:0,stars:0,discovered:[],completed:[]};}
 const fail=(state,message)=>({state,ok:false,message});
 const item=x=>x?.kind==="item";
 const index=(i,n)=>Number.isInteger(i)&&i>=0&&i<n;
 function transition(s,a){
   if(!a||typeof a.type!=="string")return fail(s,"Ação inválida.");
   let n={...s,board:s.board.slice(),inventory:s.inventory.slice(),discovered:s.discovered.slice(),completed:s.completed.slice(),revision:s.revision+1};
   let message="";
   function make(level){if(!n.discovered.includes(level)){n.discovered.push(level);if(level>1)n.xp++;}return {kind:"item",id:n.nextId++,level};}
   function distance(i){return Math.abs(Math.floor(i/7)-Math.floor(gen/7))+Math.abs(i%7-gen%7);}
   switch(a.type){
    case "spawn": {
      const free=s.board.map((v,i)=>v===null?i:-1).filter(i=>i>=0).sort((a,b)=>distance(a)-distance(b)||a-b);
      if(!free.length)return fail(s,"Tá lotado, mona. Combine ou guarde um item.");
      if(!s.free&&!s.energy)return fail(s,"Sem energia. Use o descanso de teste.");
      if(n.free)n.free--;else n.energy--;
      n.board[free[0]]=make(1);message="Café para sobreviver ao babado.";break;
    }
    case "move":{
      if(!index(a.from,size)||!index(a.to,size)||a.from===a.to||!item(s.board[a.from]))return fail(s,"Selecione dois espaços diferentes.");
      const x=s.board[a.from],y=s.board[a.to];
      if(y===null){n.board[a.to]=x;n.board[a.from]=null;message="Item movido.";}
      else if(item(y)&&x.id!==y.id&&x.level===y.level&&x.level<6){const first=!s.discovered.includes(x.level+1);n.board[a.from]=null;n.board[a.to]=make(x.level+1);message=first?catalog[x.level].name+": "+catalog[x.level].description:"Subiu de nível. A dignidade, nem tanto.";}
      else return fail(s,"Esses dois não têm química. Combine apenas iguais abaixo do nível 6.");
      break;
    }
    case "store":{
      const slot=a.slot===undefined?s.inventory.indexOf(null):a.slot;if(!index(a.from,size)||!item(s.board[a.from])||!index(slot,8)||s.inventory[slot]!==null)return fail(s,"Não foi possível guardar: selecione um item e confira o espaço.");
      n.inventory[slot]=s.board[a.from];n.board[a.from]=null;message="Guardado para o próximo babado.";break;
    }
    case "retrieve":{
      if(!index(a.slot,8)||!item(s.inventory[a.slot])||!index(a.to,size)||s.board[a.to]!==null)return fail(s,"Escolha um item guardado e uma célula vazia.");
      n.board[a.to]=s.inventory[a.slot];n.inventory[a.slot]=null;message="De volta ao tabuleiro.";break;
    }
    case "discard":{
      if(a.confirmed!==true||!index(a.from,size)||!item(s.board[a.from]))return fail(s,"Descarte não confirmado.");
      n.board[a.from]=null;message="Foi de base.";break;
    }
    case "rest":{
      if(s.energy!==0)return fail(s,"Descanso disponível quando a energia acabar.");
      n.energy=20;message="Pausa para o café. +20 energia de teste.";break;
    }
    case "deliver":{
      const o=orders[s.completed.length];if(!o||a.id!==o.id)return fail(s,"Pedido indisponível ou já entregue.");
      const b=s.board.findIndex(v=>item(v)&&v.level===o.level), inv=s.inventory.findIndex(v=>item(v)&&v.level===o.level);
      if(b<0&&inv<0)return fail(s,"Ainda falta o item do pedido.");
      if(b>=0)n.board[b]=null;else n.inventory[inv]=null;
      n.coins+=o.coins;n.xp+=o.xp;n.stars+=o.stars;n.completed.push(o.id);message=n.completed.length===orders.length?"Pedidos concluídos! Continue descobrindo os níveis até L6.":"Pedido entregue. O babado continua!";break;
    }
    default:return fail(s,"Ação desconhecida.");
   }
   return {state:n,ok:true,message};
 }
 return {catalog,orders,initial,transition};
}
export const rules = createCoffeeRules();
