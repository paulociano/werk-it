import {apartmentAssets, dialogue} from './e01-story.mjs';

const places = {
 'apartment-before':{
  name:'Apartamento de Davi', music:'apartment', source:apartmentAssets.A0.replace('.png','.webp'),
  description:'A sala ainda tem caixas da mudança e o sofá está coberto.'
 },
 'apartment-after':{
  name:'Apartamento de Davi', music:'apartment', source:apartmentAssets.A1.replace('.png','.webp'),
  description:'O sofá arrumado, o piso livre e a planta de pé no apartamento.'
 },
 'club-entry':{
  name:'Entrada do Último Salto', source:'environments/club_entry_c0_wide.webp',
  description:'A fachada do Último Salto com o letreiro aceso.'
 },
 'club-stage':{
  name:'Palco do Último Salto', source:'environments/club_stage_c0_wide.webp',
  description:'A pista e o palco antes da festa de reabertura.'
 },
 'club-dark':{
  name:'Palco do Último Salto', source:'environments/club_stage_c0_wide.webp', lighting:'dark',
  description:'O palco e a pista em meia-luz.'
 },
 'club-rehearsal':{
  name:'Palco do Último Salto', source:'environments/club_stage_c0_wide.webp', lighting:'rehearsal',
  description:'Uma luz de ensaio ilumina o centro do palco.'
 },
 'organized':{
  name:'Camarim do Último Salto',source:'environments/club_dressing_c1_wide.webp',
  description:'O camarim organizado com os figurinos prontos para a abertura.'
 },
 'club-dressing':{
  name:'Camarim do Último Salto', source:'environments/club_dressing_c0_wide.webp',
  description:'Espelhos com lâmpadas, bancada de maquiagem e arara de figurinos.'
 },
 'club-search':{
  name:'Camarim do Último Salto', source:'environments/club_dressing_search_wide.webp',
  description:'O camarim visto por inteiro, com as araras e as penteadeiras.'
 },
 cafe:{
  name:'Café de Vila Jasmim', music:'cafe', source:'environments/cafe_jasmim_wide.webp',
  description:'A varanda do café, com mesinhas, plantas e toldo coral.'
 },
 bar:{
  name:'Bar do Último Salto', source:'environments/club_bar_c1_wide.webp',
  description:'O balcão verde-petróleo e os bancos do bar perto da pista.'
 },
 reopening:{
  name:'Palco do Último Salto', source:'environments/club_stage_c3_wide.webp',
  description:'O palco na reabertura, com luz dourada e enfeites do mutirão.'
 }
};

const establishingPlaces = {
 's01e01.s03':'apartment-before', 's01e01.reforma':'apartment-before', 's01e01.s05':'apartment-after',
 's01e02.fashion':'club-entry', 's01e02.caio':'club-dressing', 's01e02.final':'club-stage',
 's01e03.clue':'club-search', 's01e03.final':'club-dressing',
 's01e04.cafe':'cafe', 's01e04.final':'cafe',
 's01e05.leak':'bar', 's01e05.final':'bar',
 's01e06.credit':'club-dressing', 's01e06.final':'club-dressing',
 's01e07.print':'club-entry', 's01e07.final':'bar',
 's01e08.ensaio':'club-dark', 's01e08.final':'club-dressing',
 's01e09.mutirao':'club-stage', 's01e09.final':'bar',
 's01e10.abertura':'organized', 's01e10.final':'club-stage'
};

// A cut is inserted after the specified line. Following lines inherit its setting.
const cuts = {
 's01e01.reforma':{
  after:1, to:'apartment-after', motion:'reveal', title:'Depois da faxina',
  caption:'O sofá foi limpo, a passagem ficou livre e a planta ganhou seu canto.'
 },
 's01e01.s05':{
  after:3, to:'club-entry', title:'Às oito, no Último Salto',
  caption:'O letreiro da boate já está aceso quando Davi chega.'
 },
 's01e02.fashion':{
  after:1, to:'club-stage', title:'Por dentro do Último Salto',
  caption:'A cortina vinho esconde o palco. Dália aponta para onde guardaram os figurinos.'
 },
 's01e04.final':{
  after:4, to:'bar', title:'Do café pro bar',
  caption:'Caio já separou os limões. Davi chega para ajudar no balcão.'
 },
 's01e05.leak':{
  after:4, to:'club-dark', motion:'fade', title:'O palco fica às escuras',
  caption:'A equipe desliga o palco e leva o atendimento pro lado seco.'
 },
 's01e05.final':{
  after:2, to:'club-dressing', title:'Ensaio no camarim',
  caption:'O espaço entre a penteadeira e as araras vira sala de ensaio.'
 },
 's01e07.final':{
  after:4, to:'club-dressing', title:'Depois do expediente',
  caption:'No camarim, César guarda a peruca de Dália. Miguel abre a planilha ao lado do espelho.'
 },
 's01e08.ensaio':{
  after:1, to:'club-rehearsal', motion:'light', title:'Um refletor emprestado',
  caption:'Uma luz de ensaio alcança o centro do palco. O resto da pista segue na penumbra.'
 },
 's01e10.final':{
  after:1, to:'reopening', motion:'reveal', title:'A reabertura',
  caption:'As luzes douradas acendem e os enfeites do mutirão aparecem sobre a pista.'
 }
};

export function sceneSequence(scene) {
 let place = scene.place ?? places[establishingPlaces[scene.id] ?? 'apartment-before'];
 const cut = cuts[scene.id];
 const steps = [];
 if(scene.opening)steps.push({kind:'shot',id:scene.id+'.opening',place,cut:scene.opening});
 dialogue(scene).forEach((line,index) => {
  if(scene.lines[index].listener)line.listener=scene.lines[index].listener;
  steps.push({kind:'line',id:line.id,line,place});
  if (cut && line.id === scene.id + '.line' + cut.after) {
   const previous = place;
   place = places[cut.to];
   steps.push({kind:'shot',id:scene.id + '.shot.' + cut.to,place,previous,cut});
  }
 });
 return steps;
}
