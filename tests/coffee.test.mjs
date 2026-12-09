import {rules} from '../src/core/coffee.mjs';
function runTests(R){
 const {initial,transition}=R;let passed=0;const log=[];
 function test(name,fn){fn();passed++;log.push(name);}
 function eq(a,b){if(JSON.stringify(a)!==JSON.stringify(b))throw Error("Esperado "+JSON.stringify(b)+", obtido "+JSON.stringify(a));}
 function ok(s,a){const r=transition(s,a);if(!r.ok)throw Error(r.message);return r.state;}
 function no(s,a){const before=JSON.stringify(s),r=transition(s,a);eq(r.ok,false);if(r.state!==s)throw Error("Falha alterou referência");eq(JSON.stringify(s),before);}
 function create(level,s){if(level===1)return ok(s,{type:"spawn"});s=create(level-1,s);s=create(level-1,s);const ids=s.board.map((x,i)=>x?.kind==="item"&&x.level===level-1?i:-1).filter(i=>i>=0);return ok(s,{type:"move",from:ids[0],to:ids[1]});}
 test("63 células, 4 reservas, inventário 8",()=>{const s=initial();eq(s.board.length,63);eq(s.board.filter(Boolean).length,4);eq(s.inventory.length,8);});
 test("spawn determinístico e 2 grátis",()=>{let s=initial();s=ok(s,{type:"spawn"});eq(s.board[2].level,1);s=ok(s,{type:"spawn"});eq(s.board[4].level,1);eq(s.energy,100);s=ok(s,{type:"spawn"});eq(s.energy,99);});
 test("merge L2 e IDs novos, origem limpa, descoberta única",()=>{let s=create(2,initial());eq(s.board[2],null);eq(s.board[4].id,3);eq(s.board[4].level,2);eq(s.xp,1);s=create(2,s);eq(s.xp,1);});
 test("movimento preserva ID e não muta origem",()=>{let s=create(1,initial());const before=JSON.stringify(s);const n=ok(s,{type:"move",from:2,to:10});eq(n.board[10].id,s.board[2].id);eq(n.board[2],null);eq(JSON.stringify(s),before);});
 test("incompatível, mesma célula e gerador bloqueados",()=>{let s=create(2,initial());s=create(1,s);no(s,{type:"move",from:2,to:4});no(s,{type:"move",from:2,to:2});no(s,{type:"move",from:2,to:3});no(s,{type:"move",from:2,to:0});});
 test("L6 não combina",()=>{let s=initial();s.board[10]={kind:"item",id:9,level:6};s.board[11]={kind:"item",id:10,level:6};no(s,{type:"move",from:10,to:11});});
 test("board cheio não cobra",()=>{let s=initial();for(let i=0;i<63;i++)if(!s.board[i])s.board[i]={kind:"item",id:100+i,level:1};no(s,{type:"spawn"});});
 test("energia zero não cobra; descanso recupera",()=>{let s={...initial(),energy:0,free:0};no(s,{type:"spawn"});s=ok(s,{type:"rest"});eq(s.energy,20);no(s,{type:"rest"});});
 test("inventário atômico e descarte confirmado",()=>{let s=create(1,initial());s=ok(s,{type:"store",from:2});eq(s.inventory[0].id,1);no(s,{type:"retrieve",slot:0,to:3});s=ok(s,{type:"retrieve",slot:0,to:12});eq(s.board[12].id,1);no(s,{type:"discard",from:12});s=ok(s,{type:"discard",from:12,confirmed:true});eq(s.board[12],null);});
 test("inventário cheio não perde item",()=>{let s=create(1,initial());s.inventory=s.inventory.map((_,i)=>({kind:"item",id:100+i,level:1}));no(s,{type:"store",from:2});});
 test("rota o02/o04, recompensa única e entrega de inventário",()=>{let s=initial();no(s,{type:"deliver",id:"o04"});no(s,{type:"deliver",id:"o02"});s=create(2,s);s=ok(s,{type:"deliver",id:"o02"});no(s,{type:"deliver",id:"o02"});s=create(3,s);const i=s.board.findIndex(x=>x?.level===3);s=ok(s,{type:"store",from:i});s=ok(s,{type:"deliver",id:"o04"});eq([s.coins,s.stars,s.xp,s.energy],[25,2,15,96]);eq(s.completed,["o02","o04"]);no(s,{type:"deliver",id:"o04"});});
 test("cadeia inteira L6 com 32 bases",()=>{const s=create(6,initial());eq(s.board.filter(x=>x?.kind==="item").map(x=>x.level),[6]);eq(s.energy,70);eq(s.discovered,[1,2,3,4,5,6]);eq(s.nextId,64);});
 return {passed,log};
}
const result=runTests(rules); for(const name of result.log) console.log('PASS '+name); console.log(result.passed+' testes passaram.');
