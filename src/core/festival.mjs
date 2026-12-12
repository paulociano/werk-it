const setup='orla_festival_f0_wide', live='orla_festival_f1_wide', studio='atelier_jade_wide';
const theater='theater_centro_wide', roof='rooftop_mirante_wide';
export const partners={jade:'Jade',venus:'Vênus'};
export const festival=[
 ['O envelope amassado',setup,'coffee2 cruising2',
  'Dália — O convite ficou na gaveta. O prazo, infelizmente, saiu andando. Leva café e as pulseiras pra credenciar a equipe.',
  'Davi — Inscrevi todo mundo. A moça perguntou qual era o conceito e eu disse “em montagem”. Ela anotou.'],
 ['Quem assina?',roof,'fashion3 beauty2',
  'Jade — Quero a roupa falando. Vênus — E eu quero um microfone. Davi, já contou pra equipe quem dirige essa abertura contigo?',
  'Davi — Fechamos a dupla. A primeira ideia é mostrar a costura pelo avesso. Inclusive a nossa.'],
 ['Do avesso',studio,'fashion4 wigs2',
  'Jade — Minha primeira máquina só costurava em linha reta. Olha o tanto de curva que saiu dela. Traz o figurino pra prova.',
  'Jade — Essa bainha tem assinatura de seis pessoas. Quero os seis nomes no cartaz.'],
 ['Recorte infeliz',roof,'coffee3 beauty3',
  'Bia — Cortaram o vídeo antes da parte em que você agradece à equipe. Davi — Maravilha. Virei um babaca em alta definição.',
  'Davi — A gente abriu a câmera no ateliê. Cada pessoa contou o que fez. O vídeo da bainha bateu o meu recorde.'],
 ['Primeira chamada',theater,'wigs4 drinks2',
  'Vênus — A primeira fila tá vazia. Dália — Porque você tá olhando o espelho, meu amor. Vira e entra.',
  'Vênus — Esqueci a letra. A plateia cantou. Davi — Então agora o coral tá contratado.'],
 ['O ex e o contrato',roof,'drinks3 coffee3',
  'Bruno — Tenho uma marca querendo bancar a final. Só pediram pra tirar os nomes da equipe da abertura.',
  'Davi — Te ofereço o bar, a mesa e até o meu café. Os créditos ficam. Bruno — Vou levar a contraproposta.'],
 ['Duelo de camarim',theater,'beauty4 wigs3',
  'Vênus — Me deram quarenta segundos de solo. Eu levo cinquenta só pra tirar a capa.',
  'Jade — Costurei uma segunda entrada na capa. Vênus — Mulher, isso é uma cortina! Davi — E agora o palco é de vocês duas.'],
 ['Choveu no close','orla_festival_f2_rain_wide','cleaning4 fashion2',
  'Caio — A passarela virou piscina e o tecido pesa uma tonelada. O teatro liberou a sala coberta. Vamos levar o ensaio pra lá.',
  'Dália — Ninguém perdeu a diária. A chuva levou a tinta do cartaz e revelou o desenho antigo da praça.'],
 ['A rua veste a cidade',setup,'cruising3 fashion4',
  'Davi — E se a gente bordasse aquele mapa nas capas? Cada oficina sai de um bairro e todo mundo se encontra na Orla.',
  'Bia — Os bairros chegaram. E trouxeram cadeira, bolo e uma tia que tomou a direção de palco.'],
 ['A cidade é uma passarela',live,'wigs4 beauty3 drinks3',
  'Caio — A marca aceitou o bar. Dália — Então abre a cortina. E lê os nomes devagar, que hoje minha mãe veio filmar.',
  'Davi — O último nome foi o da minha mãe. Ela nem costurou. Foi quem segurou o espelho. Dália — Guarda esse mapa. Chegaram três convites pra viajar.']
].map(([title,art,recipe,intro,outro],i)=>({
 id:'s02e'+String(i+1).padStart(2,'0'),title,art,intro,outro,festival:true,
 coins:20+i*2,xp:0,stars:0,
 requirements:recipe.split(' ').map(token=>({family:token.slice(0,-1),level:Number(token.at(-1))}))
}));

const venusOrders=festival.map((order,i)=>[1,9].includes(i) ? {
 ...order,requirements:[{family:i===1?'wigs':'fashion',level:i===1?3:4},...order.requirements.slice(1)]
} : order);

export function festivalOrder(f) {
 if (!f?.active) return null;
 return (f.partner==='venus'?venusOrders:festival)[f.count];
}

export function festivalBonus(state) {
 const f=state.festival;
 if (f===undefined) return 0;
 if (!f || !state.unlockedScenes.includes('s01e10.final') || typeof f.active!=='boolean' ||
     !Number.isInteger(f.count) || f.count<0 || f.count>festival.length ||
     (f.count===festival.length && f.active) || typeof f.partner!=='string' || !Object.hasOwn(partners,f.partner)) return null;
 return festival.slice(0,f.count).reduce((sum,o)=>sum+o.coins,0);
}

export function switchFestival(state,action) {
 if (!state.unlockedScenes.includes('s01e10.final')) return false;
 const f=state.festival;
 if (f) {
  if (f.count===festival.length || action.active===f.active || typeof action.active!=='boolean') return false;
  state.festival={...f,active:action.active};
 } else {
  if (action.active!==true || typeof action.partner!=='string' || !Object.hasOwn(partners,action.partner)) return false;
  state.festival={count:0,active:true,partner:action.partner};
 }
 return true;
}
