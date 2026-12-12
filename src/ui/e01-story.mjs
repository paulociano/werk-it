// Presentation only: all durable facts derive from the existing E01 save.
export const apartmentAssets={A0:'environments/apartment_a0_wide.png',A1:'environments/apartment_a1_wide.png'};
export const portraits={Davi:'characters/davi_portrait_neutral.png',Dália:'characters/dalia_portrait_neutral.png',Caio:'characters/caio_portrait_neutral.png',Bia:'characters/bia_portrait_neutral.png',Bruno:'characters/bruno_portrait_neutral.png'};
export const availableArt=new Set([...Object.values(apartmentAssets),...Object.values(portraits)]); // BATCH 003 runtime previews, visual approval pending.
export function apartment(s){const clean=s.unlockedScenes.includes('s01e01.reforma'),invited=s.unlockedScenes.includes('s01e01.s05');return {id:clean?'A1':'A0',title:clean?'Faxina feita, dignidade recuperada':'A mudança em estado de calamidade',description:clean?'Caixas organizadas, sofá limpo, planta de pé.':'Caixas, sofá coberto e uma planta pedindo socorro.',invited,steps:[{title:'Chegada',done:true},{title:'Visita de Dália',done:s.unlockedScenes.includes('s01e01.s03')},{title:'Primeira faxina',done:clean},{title:'Convite à boate',done:invited}]};}

// B007 expression atlas contract: row-major, 3 columns x 2 rows.
// Only independently exported and registered frames may be loaded at runtime.
export const expressionFrames=Object.freeze({
 Bia:Object.freeze(['smile','skeptic','surprise','concern','determination','laugh']),
 Bruno:Object.freeze(['smile','awkward','surprise','defensive','concern','relief']),
 Davi:Object.freeze(['laugh','surprise','shade','embarrassment','determination','sadness']),
 'Dália':Object.freeze(['laugh','surprise','shade','indignation','determination','emotion']),
 Caio:Object.freeze(['shy-smile','laugh','surprise','gentle-irony','concern','determination'])
});
const characterSlugs=Object.freeze({Bia:'bia',Bruno:'bruno',Davi:'davi','Dália':'dalia',Caio:'caio'});
const sceneExpressions=Object.freeze({
 's01e01.s03':['shade','embarrassment','determination'],
 's01e01.reforma':['surprise','shade','shade'],
 's01e01.s05':['determination','embarrassment','indignation'],
 's01e02.fashion':['determination','surprise','shade'],
 's01e02.caio':['embarrassment','shy-smile','shade','gentle-irony','laugh'],
 's01e02.final':['emotion','determination','determination','surprise','indignation'],
 's01e03.clue':['indignation','skeptic','embarrassment','determination'],
 's01e03.final':['smile','laugh','determination','awkward','surprise','skeptic'],
 's01e04.cafe':['smile','determination','relief','concern','shade'],
 's01e04.final':['concern'], 's01e05.leak':[null,null,'surprise'],
 's01e05.final':['concern'], 's01e06.credit':[null,null,'determination'],
 's01e06.final':['smile',null,null,'surprise'], 's01e07.print':[null,null,'determination'],
 's01e07.final':[null,'concern'], 's01e08.ensaio':[null,null,null,'skeptic'],
 's01e08.final':[null,null,'smile'], 's01e09.mutirao':['determination'],
 's01e09.final':['laugh'], 's01e10.abertura':[null,null,null,'determination'],
 's01e10.final':[null,null,'smile']
});
const daviExpressionDirectories=Object.freeze({'preset-a':'davi_expressions',work:'davi_work_expressions',party:'davi_party_expressions',gym:'davi_gym_expressions',brunch:'davi_brunch_expressions',gala:'davi_gala_expressions'});
export function expressionPath(speaker,expression,look='preset-a'){
 const frames=Object.hasOwn(expressionFrames,speaker)?expressionFrames[speaker]:null;
 if(!frames?.includes(expression))return null;
 const directory=speaker==='Davi'?(Object.hasOwn(daviExpressionDirectories,look)?daviExpressionDirectories[look]:null):characterSlugs[speaker]+'_expressions';
 const webp=speaker==='Bia'||speaker==='Bruno'||(speaker==='Davi'&&['gym','brunch','gala'].includes(look));
 return directory?'characters/'+directory+'/'+expression+(webp?'.webp':'.png'):null;
}
export function portraitCandidates(line,art=availableArt){
 return [...new Set([line.expressionPortrait,line.portrait].filter(path=>path&&art.has(path)))];
}
// Add frame paths here only after upload, crop/alpha QA and explicit integration.
export const availableExpressionArt=new Set(["characters/dalia_expressions/laugh.png","characters/dalia_expressions/surprise.png","characters/dalia_expressions/shade.png","characters/dalia_expressions/indignation.png","characters/dalia_expressions/determination.png","characters/dalia_expressions/emotion.png","characters/caio_expressions/shy-smile.png","characters/caio_expressions/laugh.png","characters/caio_expressions/surprise.png","characters/caio_expressions/gentle-irony.png","characters/caio_expressions/concern.png","characters/caio_expressions/determination.png","characters/davi_work_expressions/laugh.png","characters/davi_work_expressions/surprise.png","characters/davi_work_expressions/shade.png","characters/davi_work_expressions/embarrassment.png","characters/davi_work_expressions/determination.png","characters/davi_work_expressions/sadness.png","characters/davi_party_expressions/laugh.png","characters/davi_party_expressions/surprise.png","characters/davi_party_expressions/shade.png","characters/davi_party_expressions/embarrassment.png","characters/davi_party_expressions/determination.png","characters/davi_party_expressions/sadness.png"]);
for(const expression of expressionFrames.Davi)availableExpressionArt.add(expressionPath('Davi',expression,'preset-a')); // B010 v04 normalized, agent preview; human review pending.
for(const speaker of ['Bia','Bruno'])for(const frame of expressionFrames[speaker])availableExpressionArt.add(expressionPath(speaker,frame));
for(const look of ['gym','brunch','gala'])for(const frame of expressionFrames.Davi)availableExpressionArt.add(expressionPath('Davi',frame,look));
for(const path of availableExpressionArt)availableArt.add(path);

export function dialogue(c){return c.lines.map((line,i)=>{const split=line.indexOf(': '),speaker=split<0?'Narrador':line.slice(0,split);const requested=Object.hasOwn(sceneExpressions,c.id)?sceneExpressions[c.id][i]:null;const expressionPortrait=expressionPath(speaker,requested);return {id:c.id+'.line'+(i+1),speaker,text:split<0?line:line.slice(split+2),portrait:Object.hasOwn(portraits,speaker)?portraits[speaker]:null,expression:expressionPortrait?requested:null,expressionPortrait};});}
