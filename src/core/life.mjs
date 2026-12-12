// The eighth column is new, so no existing item is displaced by an unlock.
export const columns=8, boardSize=columns*12;
export const stories={
 pet:{
  title:'A dona do apartamento',label:'Adoção',code:'PET',cell:39,generator:'Caixa de transporte',
  items:['Novelo da discórdia','Pote de ração','Cama de princesa','Paçoca'],
  intro:'Bia manda uma foto da feira de adoção. Uma gatinha laranja está dormindo em cima da ficha de Davi.',
  chapters:[
   [['Bia','laugh','Ela ignorou seis brinquedos e escolheu o cordão do seu crachá. Acho que a entrevista foi bem.'], ['Davi','laugh','Ela já sabe o que eu faço da vida. Eu também passo o dia pendurado nesse crachá.']],
   [['Davi','surprise','Telei as janelas, comprei a cama e combinei os plantões com a Bia. A bonita dormiu dentro da caixa da cama.'], ['Bia','smile','Perfeito. Você fica com a cama, ela fica com a caixa. Finalmente um acordo de convivência justo.']],
   [['Davi','laugh','Assinei a adoção! A Paçoca já mora comigo. No contrato do sofá eu entrei como dependente.'], ['Lúcia','emotion','Vou aí conhecer minha neta. Ela pode aparecer na chamada de vídeo ou também só responde por mensagem?']],
  ]
 },
 skincare:{
  title:'Skincare de madrugada',label:'Skincare',code:'SPA',cell:47,generator:'Penteadeira',after:'s01e01.s03',unlock:'Depois da visita de Dália',
  items:['Toalhinha de rosto','Gel de limpeza','Creme do camarim','Nécessaire da vitória'],
  intro:'Davi chega do clube com glitter até na sobrancelha. A câmera frontal abre sem querer. Começa uma negociação.',
  chapters:[
   [['Davi','embarrassment','Bia, eu tirei a maquiagem faz uma hora. Por que meu nariz ainda tá patrocinando o carnaval?'], ['Bia','surprise','Me mostra o que você passou por último. Aproxima o rótulo. Mais. Ai, Davi.']],
   [['Bia','skeptic','Você pegou meu iluminador achando que era hidratante. Lê o pote, meu amor.'], ['Davi','shade','Em minha defesa, o pote dizia “brilho natural”. Naturalmente eu acreditei.']],
   [['Davi','laugh','Agora cada coisa tem seu lugar. E tirei uma selfie sem filtro. Só eu, minhas olheiras e uma luz de banheiro surpreendentemente honesta.'], ['Bia','laugh','Manda a foto. Tô montando o álbum de gente bonita que sobreviveu ao turno da noite.']],
  ]
 },
 banho:{
  title:'Chuca ou cinema?',label:'Intimidade',code:'BAN',cell:55,generator:'Banheira',after:'s01e02.caio',unlock:'Depois de conhecer Caio',
  items:['Sabonete de novela','Toalhas de visita','Ducha de camarim','Roupão do sossego'],
  intro:'O date confirmou o cinema. Davi já separou a roupa, pensou na chuca e esqueceu de perguntar a si mesmo o que quer fazer.',
  chapters:[
   [['Davi','embarrassment','Tô há vinte minutos no banheiro planejando o depois. Nem sei se tô a fim de um depois.'], ['Caio','concern','Você quer ir ao cinema ou tá tentando adivinhar o que ele espera de você?']],
   [['Caio','gentle-irony','Amigo, manda a real. Se o convite foi pra ver um filme, a única coisa que precisa estar combinada é a sessão.'], ['Davi','determination','Então vou perguntar em vez de ensaiar uma conversa inteira com o espelho.']],
   [['Davi','laugh','Mandei “hoje quero só cinema e beijo”. Ele respondeu “legendado ou dublado?”. Espero que a pergunta seja sobre o filme.'], ['Caio','laugh','Depois me conta se o filme era bom. Dessa vez eu quero a crítica de cinema mesmo.']],
  ]
 },
 brunch:{
  title:'Domingo em família',label:'Família escolhida',code:'SOL',cell:63,generator:'Cesta de piquenique',after:'s01e03.final',unlock:'Ao terminar o episódio 3',
  items:['Pão quentinho','Cafezinho de domingo','Torre de panquecas','Bolo da turma'],
  intro:'É o primeiro aniversário de Davi no apê novo. Ele marcou um almoço com a família escolhida e descobriu que só tem duas cadeiras.',
  chapters:[
   [['Lúcia','surprise','Filho, a Bia pediu minha receita de bolo. Eu mandei três áudios e ela respondeu com um pedido de localização.'], ['Davi','laugh','Mãe, traz você também. E a forma. A gente só tem uma frigideira.']],
   [['Nando','laugh','Trouxe as cadeiras. E um amigo. E o namorado do amigo. Vou buscar mais duas cadeiras.'], ['Davi','surprise','Nando, espera! Se vier mais alguém, traz a mesa também.']],
   [['Davi','laugh','Na hora do parabéns, minha mãe puxou a segunda voz e o Igor fez o remix. Fazia tempo que eu não queria que um domingo durasse mais.'], ['Lúcia','emotion','Leva um pedaço do bolo pra amanhã. Segunda-feira também merece um pouco dessa turma.']],
  ]
 },
 gym:{
  title:'Aula experimental',label:'Academia',code:'FIT',cell:88,generator:'Mala de treino',after:'s01e04.final',unlock:'Ao terminar o episódio 4',
  items:['Munhequeira','Garrafinha','Halter lilás','Tênis de dança'],
  intro:'Davi topou ir à academia com Nando. Agora os dois estão há dez minutos fingindo que sabem abrir o armário.',
  chapters:[
   [['Nando','laugh','Era só puxar. E essa garrafinha com a sua foto de sunga?'],['Davi','shade','Brinde do meu aniversário de trinta. Se eu perder, sabem exatamente de quem é.']],
   [['Davi','surprise','Nando, o professor me chamou pelo nome. Como ele sabe?'],['Nando','shade','Vocês saíram três vezes. Ele tá de óculos hoje.']],
   [['Davi','laugh','Dancei uma hora inteira. Errei tudo pra esquerda e ainda puxei metade da sala comigo.'],['Nando','emotion','Quinta eu passo na sua casa às seis. E já avisei o professor que a gente é um bloco independente.']]
  ]
 },
 pride:{
  title:'Debaixo da bandeira',label:'Parada',code:'LGB',cell:95,generator:'Maleta de adereços',after:'s01e06.final',unlock:'Ao terminar o episódio 6',
  items:['Laço arco-íris','Óculos de coração','Leque da turma','Bandeira do orgulho'],
  intro:'Na primeira Parada de Davi com a turma, todo mundo combinou de se encontrar ao lado do trio. Só esqueceram de dizer qual.',
  chapters:[
   [['Bia','laugh','Achei você! Reconheci os óculos de coração que você jurou que ia me devolver.'],['Davi','shade','Devolvo no fim do dia. Hoje eles são equipamento de localização.']],
   [['Bia','surprise','O Nando ouviu o leque lá da outra calçada. Disse que reconheceu seu sotaque.'],['Davi','laugh','Eu abro em duas sílabas. DA-VI!']],
   [['Davi','surprise','Mãe, na foto dá pra ver você segurando a bandeira. Posso postar?'],['Lúcia','emotion','Pode. E me marca, filho. Quero que as meninas do trabalho vejam como ficou bonita a barra que eu fiz.']]
  ]
 }
};
export const lifeCatalog={},lifeGenerators={};
for(const [family,s] of Object.entries(stories)){
 lifeGenerators[family]={family,name:s.generator,cell:s.cell,after:s.after,sprite:'life/'+family+'_0.webp'};
 lifeCatalog[family]=s.items.map((name,i)=>({
  family,name,level:i+1,id:'item.'+family+'.0'+(i+1),sprite:'life/'+family+'_'+(i+1)+'.webp',
  description:i===3?'Último nível de '+s.title+'.':'Combine dois para criar '+s.items[i+1]+'.'
 }));
}
export const progress=(state,family)=>state.life?.[family]??0;
export function lifeRequest(state,family){
 if(!Object.hasOwn(stories,family))return null;
 const s=stories[family],step=progress(state,family);
 if(step>=s.chapters.length||(s.after&&!state.unlockedScenes.includes(s.after)))return null;
 return {step,requirements:[{family,level:step+2}]};
}
// Two equal pieces make one of the next tier. Higher tiers cannot be split.
export function lifeGoal(state,family){
 const order=lifeRequest(state,family);
 if(!order)return null;
 const {level}=order.requirements[0];
 const total=2**(level-1);
 let units=0,ready=false;
 for(const item of [...state.board,...state.inventory]){
  if(item?.kind!=='item'||item.family!==family||item.level>level)continue;
  if(item.level===level)ready=true;
  units+=2**(item.level-1);
 }
 const remaining=Math.max(0,total-units);
 return {order,target:lifeCatalog[family][level-1],ready,total,remaining,
  energy:Math.max(0,remaining-state.free)};
}

export const lifeReward=25;
export function advanceLife(state,action,matches){
 const {family,step}=action;
 const order=lifeRequest(state,family);
 if(!order||order.step!==step)return false;
 const slot=matches(state,order)?.[0];
 if(!slot)return false;
 state[slot.zone][slot.i]=null;
 state.life={...state.life,[family]:step+1};
 if(!lifeRequest(state,family)){
  for(const zone of ['board','inventory'])
   state[zone]=state[zone].map(v=>v?.family===family?null:v);
  state.coins+=lifeReward;
 }
 return true;
}
export function lifeBonus(state){
 const map=state.life;
 if(map===undefined)return 0;
 if(!map||typeof map!=='object'||Array.isArray(map))return null;
 let coins=0;
 for(const [family,step] of Object.entries(map)){
  if(!Object.hasOwn(stories,family)||!Number.isInteger(step)||step<1||step>3)return null;
  const s=stories[family];
  if(s.after&&!state.unlockedScenes.includes(s.after))return null;
  if(!lifeCatalog[family].slice(0,step+1).every(d=>state.discovered.includes(d.id)))return null;
  if(step===3)coins+=lifeReward;
 }
 return coins;
}

export function needsIntro(state,family){
 const order=lifeRequest(state,family);
 return !!order && state.lifeIntros?.[family]!==order.step+1;
}
export function beginLife(state,{family,step}){
 if(!needsIntro(state,family)||progress(state,family)!==step)return false;
 state.lifeIntros={...state.lifeIntros,[family]:step+1};
 return true;
}

// Each story owns its own pieces. Validate every chapter before consuming any.
export function advanceLifeBatch(state,entries,matches){
 if(!Array.isArray(entries)||entries.length<2||entries.length>Object.keys(stories).length)return false;
 const seen=new Set();
 for(const entry of entries){
  if(typeof entry?.family!=='string'||seen.has(entry.family))return false;
  const {family,step}=entry;
  const order=lifeRequest(state,family);
  if(!order||order.step!==step||needsIntro(state,family)||!matches(state,order))return false;
  seen.add(family);
 }
 return entries.every(entry=>advanceLife(state,entry,matches));
}
