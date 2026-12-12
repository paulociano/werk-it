import {stories} from '../core/life.mjs';

// Each exchange alternates speakers. The last field directs the silent reaction.
const scripts={
 pet:[
  ['Entrevista de adoção','A gatinha laranja dorme em cima da ficha. Falta preencher o campo “responsável”.',
   ['Bia','smile','Olha quem acordou quando você mandou aquele áudio de oito minutos.','surprise'],
   ['Davi','embarrassment','Ela ouviu até o fim?','skeptic'],
   ['Bia','laugh','Ouviu. Aí deitou em cima do celular e desligou com a bunda.','laugh'],
   ['Davi','determination','Gostei dela. Segura minha bolsa que eu vou pegar um pote de ração.','smile']],
  ['Plantão de sábado','A voluntária pergunta quem fica com a gata nas noites de show.',
   ['Davi','sadness','Quando eu voltar do clube já vai ser de manhã. E se ela ficar me esperando na porta?','concern'],
   ['Bia','smile','Eu moro do lado, criatura. Me dá uma chave. Sábado é meu plantão.','surprise'],
   ['Davi','laugh','Fechado. Agora me ajuda a escolher uma cama que combine com o sofá que ela vai destruir.','laugh']],
  ['Nome de família','No último campo da ficha, Davi para com a caneta no ar.',
   ['Bia','skeptic','Você escreveu “senhora” no campo do nome?','embarrassment'],
   ['Davi','laugh','Minha mãe chama de Paçoca tudo que esfarela no sofá.','smile'],
   ['Bia','laugh','Então tá decidido. Vamos levar a Paçoca pra casa?','determination']]
 ],
 skincare:[
  ['Três da manhã','A câmera frontal abre. Entre as duas sobrancelhas de Davi, uma estrela pisca.',
   ['Davi','surprise','Bia, eu saí do clube com essa estrela na testa?','skeptic'],
   ['Bia','laugh','Não. Na saída ela tava no seu queixo.','embarrassment'],
   ['Davi','shade','Se ela subir mais um pouquinho, eu viro árvore de Natal.','laugh'],
   ['Bia','smile','Pega a toalhinha e o gel de limpeza. Vou ficar na chamada até você achar os dois.','laugh']],
  ['Dois potes cor-de-rosa','Bia pede que Davi vire a câmera para a bancada.',
   ['Bia','skeptic','Qual desses dois você trouxe do camarim?','embarrassment'],
   ['Davi','surprise','O do adesivo de boca. Ou o outro. Por que a gente tem a mesma letra?','surprise'],
   ['Bia','determination','Procura o creme do camarim. Eu deixei meu nome embaixo.','determination']],
  ['Sem filtro','O celular avisa que falta espaço para salvar outra foto.',
   ['Davi','embarrassment','Quarenta e duas tentativas de selfie. Eu só queria uma em que eu gostasse da minha cara.','concern'],
   ['Bia','smile','Eu gostei daquela em que você riu e apareceu o dentinho torto.','laugh'],
   ['Davi','laugh','Vou guardar tudo na nécessaire e tentar mais uma. Fica aí me fazendo rir.','smile']]
 ],
 banho:[
  ['Sessão das oito','Dois ingressos na bancada. Davi já trocou de roupa três vezes.',
   ['Davi','embarrassment','Caio, pergunta rápida. Dá tempo de fazer a chuca e chegar antes dos trailers?','surprise'],
   ['Caio','gentle-irony','Depende. O que vocês combinaram depois do filme?','surprise'],
   ['Davi','shade','Nada. Mas ele mandou uma berinjela.','laugh'],
   ['Caio','laugh','E você já separou toalha de visita pra um emoji?','embarrassment']],
  ['O convite','A tela acende. É uma foto da fila da pipoca.',
   ['Davi','embarrassment','Queria beijar ele. Também queria voltar pra casa sozinho e dormir atravessado.','shy-smile'],
   ['Caio','gentle-irony','Tá. Qual dessas duas vontades você contou pra ele?','surprise'],
   ['Davi','shade','Por enquanto só contei pra ducha. A acústica aqui é ótima.','laugh']],
  ['Digitando…','Davi apaga a mensagem pela quinta vez.',
   ['Caio','concern','O que você escreveu dessa vez?','embarrassment'],
   ['Davi','embarrassment','“Desculpa, é que amanhã eu acordo cedo.” Amanhã é minha folga.','gentle-irony'],
   ['Caio','shy-smile','Veste teu roupão, respira e manda a parte que você me contou. Pode tirar o “desculpa”.','determination']]
 ],
 brunch:[
  ['Mesa pra dois','Primeiro aniversário no apê. Oito confirmações, duas cadeiras.',
   ['Davi','embarrassment','Mãe, se eu falar que é piquenique, você senta no tapete?','surprise'],
   ['Lúcia','shade','Sento. Pra levantar você chama dois dos seus amigos da academia.','laugh'],
   ['Davi','laugh','Eu achei que no domingo todo mundo ia dar perdido.','emotion'],
   ['Lúcia','emotion','Filho, eu já tô no ônibus. Passa um café pra mim?','surprise']],
  ['Mais um prato','O celular toca. Nando manda um vídeo da vitrine da padaria.',
   ['Nando','laugh','Tô na padaria aqui embaixo. Quer que eu leve alguma coisa?','determination'],
   ['Davi','surprise','Cadeiras. E se tiver panqueca, traz uma pilha.','surprise'],
   ['Nando','shade','Panqueca eu faço. Vou negociar as cadeiras com o gerente.','laugh']],
  ['Um pedido','A turma se aperta na sala. Lúcia chama Davi de canto.',
   ['Lúcia','concern','Ano passado você pediu pra eu não cantar parabéns. E este ano?','sadness'],
   ['Davi','embarrassment','Ano passado eu tava com medo de cantar sozinho, mãe.','emotion'],
   ['Lúcia','emotion','Então pega o bolo. Hoje eu começo e você entra quando quiser.','laugh']]
 ],
 gym:[
  ['Puxa ou empurra?','A chave gira. O armário continua fechado.',
   ['Nando','shade','Você tá tentando abrir o armário ou ganhar tempo pra ir embora?','embarrassment'],
   ['Davi','embarrassment','Da última vez tiraram uma foto minha treinando e mandaram no grupo pra rir.','concern'],
   ['Nando','concern','Quer que eu fique aqui com você?','determination'],
   ['Davi','determination','Quero. E puxa essa porta que a minha garrafinha tá lá dentro.','laugh']],
  ['O homem de óculos','Um professor acena do outro lado do espelho.',
   ['Davi','surprise','Ele tá olhando pra cá de novo. Tô fazendo errado?','shade'],
   ['Nando','laugh','Você tá sentado, Davi.','embarrassment'],
   ['Davi','determination','Vou pegar o halter lilás e perguntar se ele lembra de mim.','surprise']],
  ['Dois pra lá','Começam os primeiros acordes de uma música que Davi conhece de cor.',
   ['Nando','surprise','Ué, cadê a vergonha do professor?','laugh'],
   ['Davi','laugh','Ele acabou de me perguntar se eu ainda sei a coreografia do nosso segundo encontro.','shade'],
   ['Nando','determination','Calça o tênis. Eu preciso ver como foi esse encontro.','laugh']]
 ],
 pride:[
  ['O ponto de encontro','A avenida ainda está vazia. Três trios aguardam a saída.',
   ['Bia','skeptic','Você tá perto do trio com arco-íris? Excelente, eliminamos o caminhão de gelo.','laugh'],
   ['Davi','embarrassment','Eu sempre via a Parada da janela do ônibus. Agora tô aqui e não acho ninguém.','concern'],
   ['Bia','smile','Fica na sombra. Trouxe alguma coisa que eu reconheça de longe?','surprise'],
   ['Davi','laugh','Um par de óculos que você tá procurando desde o carnaval.','skeptic']],
  ['Sem sinal','O mapa do grupo congelou. O último pontinho de Nando está no meio da pista.',
   ['Bia','determination','Se eu subir nesse banco, você me segura?','surprise'],
   ['Davi','shade','Bia, esse banco é de papelão. É cenário do trio.','surprise'],
   ['Bia','laugh','Então abre aquele leque. No clube eu escuto ele até da cozinha.','laugh']],
  ['A costura','Uma mensagem de Lúcia chega com a foto de uma bainha recém-feita.',
   ['Davi','surprise','Mãe? Você tá aqui? Você disse que ia ficar em casa costurando.','laugh'],
   ['Lúcia','laugh','E fiquei. Até acabar a linha. Tô na esquina da farmácia.','surprise'],
   ['Davi','embarrassment','Você veio mesmo. Eu nem sabia como te convidar.','emotion'],
   ['Lúcia','emotion','Vem cá pegar a outra ponta da bandeira, filho. Sozinha eu não dou conta.','laugh']]
 ]
};
const places={
 gym:['Academia do bairro','Halteres coloridos e uma mala de treino junto à janela.'],
 pride:['Avenida da Parada','Um trio com arco-íris e bandeiras na avenida coberta de confetes.'],
 pet:['Feira de adoção','Gatinha laranja sobre uma ficha, ao lado da caixa de transporte.'],
 skincare:['Penteadeira de Davi','Espelho iluminado e potes de creme sobre uma bancada cheia de glitter.'],
 banho:['Banheiro de Davi','Roupão amarelo e ingressos ao lado da banheira azul.'],
 brunch:['Apartamento de Davi','Balões coloridos e uma mesa de café com duas cadeiras.']
};
export function lifeScene(family,step){
 const [title,caption,...dialogue]=scripts[family][step];
 const [name,description]=places[family];
 return {
  id:'life.'+family+'.'+step,title:stories[family].title+' · '+(step+1)+'/3',
  place:{name,description,music:'apartment',source:'life/'+family+'_wide.webp'},
  opening:{title,caption},
  lines:dialogue.map(([speaker,expression,text,mood],i)=>({
   key:'line'+(i+1),speaker,expression,text,listener:[dialogue[i?i-1:1][0],mood]
  }))
 };
}

export function lifeOutcome(family,step){
 const scene=lifeScene(family,step);
 const lines=stories[family].chapters[step];
 return {...scene,id:scene.id+'.outcome',opening:null,
  lines:lines.map(([speaker,expression,text],index)=>({
   key:'line'+(index+1),speaker,expression,text,
   listener:lines[1-index].slice(0,2)
  }))};
}
