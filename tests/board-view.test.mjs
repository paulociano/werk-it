import test from 'node:test';
import assert from 'node:assert/strict';
import {createBoardView} from '../src/ui/board-view.mjs';

test('selection updates only affected slots across board and bag', t => {
 const touched = new Set();
 const previous = globalThis.document;
 t.after(() => {
  if (previous === undefined) delete globalThis.document;
  else globalThis.document = previous;
 });
 globalThis.document = {createElement() {
  const attrs = new Map();
  const button = {
   className:'', disabled:false,
   setAttribute(key,value) { touched.add(button); attrs.set(key,value); },
   removeAttribute(key) { attrs.delete(key); },
   getAttribute(key) { return attrs.get(key); },
   replaceChildren() { touched.add(button); },
   classList:{toggle(key,on) {
    touched.add(button);
    const classes = new Set(button.className.split(' '));
    if (on) classes.add(key);
    else classes.delete(key);
    button.className = [...classes].join(' ');
   }}
  };
  return new Proxy(button,{
   get(target,key) {
    touched.add(button);
    if (key === 'dataset') return target.dataset ??= {};
    return target[key];
   },
   set(target,key,value) { touched.add(button); target[key]=value; return true; }
  });
 }};
 function setup(id,size) {
  const cells = [];
  const view = createBoardView({id,append:(...buttons)=>cells.push(...buttons),addEventListener(){}},
   size,{def:()=>({name:'Café'})},()=>({}),()=>{});
  const values = Array(size).fill(null);
  values[0] = {kind:'item',family:'coffee',level:1,id:1};
  view.render(values,null,false);
  return {cells,view,values};
 }
 const board = setup('board',63);
 const bag = setup('inventory',8);
 assert.equal(board.cells[1].getAttribute('aria-pressed'),undefined);
 function select(zone,count) {
  touched.clear();
  const selection = zone ? {zone,i:0} : null;
  board.view.select(selection);
  bag.view.select(selection);
  assert.equal(touched.size,count);
  for (const [id,grid] of [['board',board],['inventory',bag]]) {
   assert.equal(grid.cells[0].getAttribute('aria-pressed'),String(zone === id));
   assert.equal(grid.cells[0].className.includes('selected'),zone === id);
  }
 }
 select('board',1);
 select('board',0);
 select('inventory',2);
 bag.values[0].level++;
 bag.view.render(bag.values,{zone:'inventory',i:0},true);
 assert.ok(bag.cells.every(cell=>cell.disabled));
 select('inventory',0);
 bag.view.render(bag.values,null,false);
 assert.ok(bag.cells.every(cell=>!cell.disabled));
 select(null,0);
});
