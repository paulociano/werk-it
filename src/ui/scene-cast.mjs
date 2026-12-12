import {availableArt,expressionPath,portraits,portraitCandidates} from './e01-story.mjs';
import {daviPortraitCandidates} from '../core/avatar-profile.mjs';
import {loadRuntimeImage} from './runtime-image.mjs';

// Listeners are directed per line, never inferred from the last person on screen.
// This keeps reactions identical on replay, back navigation and resume.
const reactions={
 's01e01.s03':{line1:['Davi','embarrassment'],line2:['Dália','surprise'],line3:['Davi','surprise']},
 's01e01.reforma':{line2:['Davi','shade'],line3:['Dália','laugh']},
 's01e01.s05':{line1:['Davi','surprise'],line2:['Dália','shade'],line3:['Davi','laugh']},
 's01e02.fashion':{line2:['Dália','shade'],line3:['Davi','surprise']},
 's01e02.final':{line1:['Davi','sadness'],line2:['Dália','emotion'],line5:['Davi','surprise']},
 's01e03.clue':{line1:['Bia','skeptic'],line2:['Dália','shade'],line3:['Bia','laugh']},
 's01e03.final':{line1:['Dália','emotion'],line2:['Bia','laugh'],line5:['Bia','concern'],line6:['Davi','embarrassment']},
 's01e04.cafe':{line1:['Davi','embarrassment'],line2:['Bruno','concern'],line3:['Davi','determination'],line5:['Caio','shy-smile']},
 's01e04.final':{line1:['Davi','determination'],line2:['Bia','smile']},
 's01e05.leak':{line1:['Davi','laugh'],line2:['Caio','gentle-irony'],line3:['Caio','surprise'],line4:['Bia','determination']},
 's01e05.final':{line3:['Dália','shade'],line4:['Davi','laugh'],pia:['Davi','surprise']},
 's01e06.credit':{autoria:['Jade','concern'],assinatura:['Vênus','emotion'],credito:['Jade','laugh'],line4:['Vênus','emotion']},
 's01e06.final':{line1:['Davi','laugh'],line3:['Bia','skeptic'],line4:['Dália','surprise']},
 's01e07.print':{line1:['Caio','concern'],line2:['Davi','surprise'],proposta:['Davi','shade'],resposta:['Toni','surprise']},
 's01e07.final':{line1:['Bia','concern'],line3:['Dália','emotion'],conta:['César','concern'],desabafo:['Miguel','concern']},
 's01e08.ensaio':{line3:['Bia','surprise'],som:['Vênus','surprise'],entrada:['Igor','laugh']},
 's01e08.final':{line1:['Caio','concern'],line2:['Davi','laugh'],espelho:['Davi','surprise'],revezamento:['Alex','determination'],ensaio:['Davi','laugh']},
 's01e09.mutirao':{turnos:['Davi','embarrassment'],line2:['Nando','laugh'],orcamento:['Bia','smile']},
 's01e09.final':{line2:['Nando','shade'],agua:['Caio','laugh'],line4:['Dália','surprise']},
 's01e10.abertura':{line2:['Caio','concern'],line3:['Dália','emotion'],portao:['Dália','emotion'],line4:['Dália','determination']},
 's01e10.final':{line3:['Davi','surprise'],line4:['Bia','laugh'],line5:['Davi','surprise'],line6:['Dália','emotion']}
};

function reactionFor(line){
 if(line.listener)return line.listener;
 const split=line.id.lastIndexOf('.');
 return reactions[line.id.slice(0,split)]?.[line.id.slice(split+1)];
}

export function castFor(steps,index){
 const line=steps[index]?.line;
 if(!line)return [];
 const pair=reactionFor(line);
 const cast=[line];
 if(pair){
  const [speaker,expression]=pair;
  cast.push({speaker,expression,portrait:portraits[speaker],expressionPortrait:expressionPath(speaker,expression)});
 }
 // Keep each returning actor on the same side when the conversation changes hands.
 let left=null,right=null;
 for(let i=0;i<=index;i++){
  const current=steps[i].line;
  if(!current){left=right=null;continue;}
  const other=reactionFor(current)?.[0];
  if(current.speaker===right||(other && other===left)){
   right=current.speaker;
   left=other;
  }else{
   left=current.speaker;
   right=other;
  }
 }
 return cast.map((actor,i)=>({...actor,active:i===0,side:actor.speaker===left?'left':'right'}));
}

export function createCast(root,asset){
 const slots=Array.from(root.children);
 function show(actors,profile){
  for(const slot of slots){
   const actor=actors.find(a=>a.side===slot.dataset.side);
   const previous=slot.dataset.name;
   const token=Symbol();
   slot.request=token;
   if(!actor){
    delete slot.dataset.name;
    slot.classList.remove('present');
    continue;
   }
   const {speaker,active}=actor;
   const paths=speaker==='Davi'?daviPortraitCandidates(profile,actor,availableArt):portraitCandidates(actor);
   slot.dataset.name=speaker;
   slot.classList.toggle('speaking',active);
   slot.querySelector('span').textContent=speaker;
   const old=slot.querySelector('img');
   if(previous===speaker && old?.getAttribute?.('src')===asset+paths[0])continue;
   const img=new Image();
   img.alt='';
   if(previous!==speaker){
    slot.classList.remove('present');
    old?.remove();
   }
   function attempt(i){
    if(slot.request!==token)return;
    if(!paths[i]){
     slot.classList.remove('present');
     old?.remove();
     return;
    }
    loadRuntimeImage(img,asset+paths[i],{
     onfailure:()=>attempt(i+1),
     onload:()=>{
      if(slot.request!==token)return;
      old?.remove();
      slot.prepend(img);
      slot.classList.add('present');
     }
    });
   }
   attempt(0);
  }
 }
 return {show,reset:()=>show([])};
}
