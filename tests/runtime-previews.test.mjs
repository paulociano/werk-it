import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {availableExpressionArt,dialogue} from '../src/ui/e01-story.mjs';
import {rules} from '../src/core/campaign.mjs';
import {profiles,chooseReply,routes} from '../src/core/bateu.mjs';
import {loadRuntimeImage} from '../src/ui/runtime-image.mjs';
import {renderCollections,renderAlbum,trophy} from '../src/ui/collections.mjs';
import {milestones} from '../src/ui/achievements.mjs';
import {installPhone} from '../src/ui/bateu-phone.mjs';
const read=path=>readFileSync(new URL('../'+path,import.meta.url));
const files=JSON.parse(read('docs/runtime-previews.json')).files;
test('each of 39 originals has a verified runtime export',()=>{
 assert.equal(new Set(files.map(f=>f.source)).size,39);
 assert.equal(new Set(files.map(f=>f.path)).size,64);
 for(const file of files){
  const bytes=read(file.path);
  assert.equal(bytes.toString('ascii',8,12),'WEBP');
  assert.equal(createHash('sha256').update(bytes).digest('hex'),file.sha256);
  if(file.path.includes('/sheets/'))assert.deepEqual(file.size,[576,384]);
 }
 for(const path of availableExpressionArt)assert.ok(read('public/assets/'+path).length);
 const lines=rules.scenes.flatMap(dialogue).filter(l=>['Bia','Bruno'].includes(l.speaker));
 assert.ok(lines.length>10);
 for(const line of lines)assert.ok(availableExpressionArt.has(line.expressionPortrait),line.id);
});
test('WebP-only errors immediately advance to neutral fallback',()=>{
 const img={};let failed=0;
 loadRuntimeImage(img,'new.webp',{onfailure:()=>failed++});
 img.onerror();
 assert.equal(failed,1);
 loadRuntimeImage(img,'old.png',{onfailure:()=>failed++});
 assert.equal(img.src,'old.webp');
 img.onerror();
 assert.equal(img.src,'old.png');
 img.onerror();
 assert.equal(failed,2);
});
test('each profile can end immediately or complete any route',()=>{
 for(const profile of Object.values(profiles)){
  for(const route of routes){
   let i=0,answer;
   do{
    answer=chooseReply(i,route,profile.turns);
    assert.ok(answer?.answer&&answer.response);
    i=answer.next;
   }while(!answer.done);
   assert.equal(i,route==='end'?1:profile.turns.length);
   assert.equal(answer.route,route);
  }
 }
});
function mock(t){
 const original=[globalThis.document,globalThis.Image];
 const nodes=new Map();
 function get(id){if(!nodes.has(id))nodes.set(id,new Element());return nodes.get(id);}
 class Element{
  children=[];dataset={};style={};classList={add(){}};
  get childElementCount(){return this.children.length;}
  append(...items){this.children.push(...items);}
  replaceChildren(...items){this.children=items;}
  setAttribute(k,v){this[k]=v;}
  focus(){} scrollIntoView(){} showModal(){} addEventListener(){}
  querySelector(id){return get(id);}
 }
 globalThis.document={getElementById:get,createElement:()=>new Element()};
 globalThis.Image=Element;
 t.after(()=>{[globalThis.document,globalThis.Image]=original;});
 return get;
}
test('gallery gates and ten distinct trophy tiles, cast loaded only on demand',t=>{
 const get=mock(t),root=get('root');
 renderCollections(root,{unlockedScenes:Object.keys(milestones).slice(0,2)});
 const [heading,shelf,cast]=root.children;
 assert.match(heading.textContent,/2\/10/);
 assert.equal(shelf.childElementCount,10);
 assert.equal(cast.childElementCount,1);
 cast.open=true;cast.ontoggle();cast.ontoggle();
 assert.equal(cast.childElementCount,11);
 renderAlbum(get('album'));
 assert.equal(get('album').childElementCount,4);
 const tiles=new Set();
 for(let i=1;i<=10;i++){
  trophy(root,i);
  tiles.add(JSON.stringify(root.style));
 }
 assert.equal(tiles.size,10);
});
test('switch profile, claim once, reject a match and replay',async t=>{
 const get=mock(t),state={};let writes=0;
 get('phoneFace').previousElementSibling={};
 installPhone({getState:()=>state,commit:async action=>{writes++;state.bateu=action;return true;}});
 get('openPhone').onclick();
 const people=get('phonePeople').children;
 assert.equal(people.length,3);
 people[1].onclick();
 await get('phoneChoices').children[1].onclick();
 await get('phoneChoices').children[1].onclick();
 assert.equal(get('phoneChat').children.at(-1).alt,'Deu Bateu!');
 people[2].onclick();
 await get('phoneChoices').children[3].onclick();
 assert.equal(get('phoneChat').children.at(-1).alt,'Conversa encerrada');
 get('phoneReplay').onclick();
 assert.equal(get('phoneChoices').childElementCount,4);
 assert.equal(writes,1);
});
test('all ten cast pickers load eight views and recover from missing art',t=>{
 const get=mock(t),root=get('root');
 renderCollections(root,{unlockedScenes:[]});
 const gallery=root.children[2];
 gallery.open=true;
 gallery.ontoggle();
 const paths=new Set();
 for(const figure of gallery.children.slice(1)){
  const [img,caption]=figure.children;
  const picker=caption.children[0];
  assert.ok(picker,caption.textContent);
  const original=img.src;
  assert.equal(picker.children.length,8);
  for(const option of picker.children){
   picker.value=option.value;
   picker.onchange();
   assert.equal(img.alt,caption.textContent+' · '+option.textContent);
   paths.add(img.src);
   assert.equal(read(img.src.slice(3)).toString('ascii',8,12),'WEBP');
  }
  img.onerror();
  assert.equal(img.src,original);
  assert.equal(picker.value,'cast');
  img.onerror();
  assert.equal(img.hidden,true);
  picker.value='neutral';
  picker.onchange();
  assert.equal(img.hidden,false);
  assert.ok(img.src.endsWith('_portrait_neutral.webp'));
 }
 assert.equal(paths.size,80);
});
test('Nando and Igor react to jokes and recover neutral profile art',async t=>{
 const get=mock(t),face=get('phoneFace');
 face.previousElementSibling={};
 installPhone({getState:()=>({}),commit:async()=>true});
 get('openPhone').onclick();
 for(const person of get('phonePeople').children.slice(1)){
  person.onclick();
  face.onerror();
  const key=person.dataset.key;
  assert.ok(face.src.endsWith(key+'_portrait_neutral.webp'));
  await get('phoneChoices').children[0].onclick();
  const reaction=get('phoneChat').children[2].children[0];
  assert.ok(reaction.src.endsWith(key+'_expressions/laugh.webp'));
  let fallback;
  reaction.replaceWith=node=>{fallback=node;};
  reaction.onerror();
  assert.match(fallback.style.backgroundImage,/bateu_reactions/);
 }
});
