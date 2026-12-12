import {partners} from '../core/festival.mjs';

const reactions={
 's02e02.intro':{jade:'determination',venus:'shade'},
 's02e03.intro':{jade:'emotion'},
 's02e03.outro':{jade:'determination'},
 's02e05.intro':{venus:'concern'},
 's02e05.outro':{venus:'laugh'},
 's02e07.intro':{venus:'determination'},
 's02e07.outro':{jade:'shade',venus:'surprise'},
 's02e10.outro':{jade:'emotion',venus:'emotion'}
};

export function festivalLines(text,id,part){
 return text.split(/ (?=[A-ZÀ-Ú][a-zà-ú]+ — )/u).map(line=>{
  const partner=Object.keys(partners).find(key=>line.startsWith(partners[key]+' — '));
  return {line,partner,expression:reactions[id+'.'+part]?.[partner]};
 });
}

export function portrait(parent,key,expression){
 const img=new Image();
 const base='../public/assets/characters/'+key;
 const neutral=base+'_portrait_neutral.webp';
 img.className='director-face';
 img.alt='';
 img.loading='lazy';
 img.width=img.height=76;
 img.onerror=()=>{
  if(img.src.endsWith(key+'_portrait_neutral.webp'))img.remove();
  else img.src=neutral;
 };
 img.src=expression?base+'_expressions/'+expression+'.webp':neutral;
 parent.prepend(img);
}
