// Bateu! fictional local minigame. No network, timer or compulsory romance.
export const gate='s01e02.caio',claimId='minigame.bateu.first',reward=5;
export const routes=['humor','interest','friendship','end'];
export const turns=[
 {from:'Caio',text:'Oi, fotógrafo! Meu perfil tá com uma foto de 2019. Você aceita esse tipo de emergência?',choices:[['humor','Aceito, mas vou precisar de um padre e um ring light.','HAHA. Tenho ring light. O padre eu vejo.'],['interest','Aceito. O fotógrafo também está disponível pra um café.','Isso eu gostei de ouvir.'],['friendship','Bora atualizar! Faço preço de amigo.','Fechadíssimo. Amizade com foto boa é luxo.'],['end','Valeu, mas hoje não tô a fim de conversar.','Tranquilo, Davi. Boa noite e boa montação!']]},
 {from:'Caio',text:'Qual é o seu talento oculto além de fotografia?',choices:[['humor','Cancelar planos e depois reclamar que tô sozinho.','Finalmente alguém com currículo honesto.'],['interest','Encontrar desculpas pra conhecer gente interessante.','Então espero ser uma ótima desculpa.'],['friendship','Indicar lugares bons pra comer e rir.','Isso é serviço de utilidade pública.'],['end','Vou voltar pro camarim. A gente se fala.','Claro! Que a cola de cílios esteja com você.']]},
 {from:'Caio',text:'Se sobrar tempo, te pago um café. Prometo que não é de cápsula vencida.',choices:[['humor','Só se vier com fofoca e pão de queijo.','Combinado! O cardápio inclui fofoca sem procedência.'],['interest','Fechado. Um café e a gente vê no que dá.','Perfeito. Sem pressão, só café e boa conversa.'],['friendship','Café de amizade? Tô dentro.','Café de amizade, confirmado!'],['end','Obrigadão, mas vou passar.','Sem problemas. Valeu pelo papo!']]}
];
export function chooseReply(turn,choice,script=turns){const t=script[turn],c=t?.choices.find(x=>x[0]===choice);if(!c)return null;return {answer:c[1],response:c[2],route:c[0],done:c[0]==='end'||turn===script.length-1,next:turn+1};}
export function claimBateu(state,route){if(!state.unlockedScenes.includes(gate)||!routes.includes(route)||state.bateu)return null;return {...state,bateu:{claimId,route},coins:state.coins+reward};}
export function validBateu(state){return state.bateu===undefined||!!state.bateu&&state.unlockedScenes.includes(gate)&&state.bateu.claimId===claimId&&routes.includes(state.bateu.route);}

// Each local conversation shares the existing one-time Bateu! reward.
export const profiles={
 caio:{name:'Caio, 31',bio:'Bartender · café e conversa boa',turns},
 nando:{name:'Nando, 34',bio:'Personal · treino e pão de queijo',turns:[
  {text:'Minha turma quer treinar na Orla às seis. Seis da manhã, Davi. Eu mesmo me denunciei.',choices:[
   ['humor','Isso é treino ou penitência?','Depende de quantos agachamentos.'],
   ['interest','Por você eu até ponho o despertador.','Vamos negociar um horário civilizado?'],
   ['friendship','Topo fotografar a turma como amigo.','Vou avisar o pessoal e pedir autorização.'],
   ['end','Vou ficar com meu travesseiro.','Justíssimo. Bom descanso!']]},
  {text:'Depois tem café na praça. Quer aparecer?',choices:[
   ['humor','O pão de queijo conta como halter?','Só se vier em dupla.'],
   ['interest','Que tal um café só nós dois?','Bora! Depois do treino.'],
   ['friendship','Junto com a turma, sim!','Vou guardar uma cadeira.'],
   ['end','Hoje eu passo.','Tudo bem. Até outra hora!']]}
 ]},
 igor:{name:'Igor, 28',bio:'DJ · colecionador de refrões',turns:[
  {text:'Preciso de um som de abertura. Gravei o portão da boate e agora ele tá em dó maior.',choices:[
   ['humor','Já pagou o cachê do portão?','Uma lata de óleo e dois ingressos.'],
   ['interest','Posso ouvir contigo no estúdio?','Pode! Tem um fone sobrando.'],
   ['friendship','Manda pro grupo da equipe.','Vou mandar uma prévia.'],
   ['end','Hoje eu preciso de silêncio.','Respeito total. Boa noite!']]},
  {text:'O ensaio acabou cedo. Vai ficar pra ouvir o resto?',choices:[
   ['humor','Só se a janela fizer o backing vocal.','Ela tá rouca, mas vem.'],
   ['interest','Fico. Depois a gente sai pra conversar?','Fechado. Sem som alto dessa vez.'],
   ['friendship','Sim, como amigo e fã do portão.','Primeiro membro do fã-clube!'],
   ['end','Vou pra casa. Até a próxima!','Boa volta, Davi!']]}
 ]}
};
