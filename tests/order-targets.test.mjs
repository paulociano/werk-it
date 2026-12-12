import test from 'node:test';
import assert from 'node:assert/strict';
import {rules} from '../src/core/campaign.mjs';
import {orderTargets} from '../src/ui/order-targets.mjs';

test('order icons locate unique copies on the table and in the bag before pointing to a generator',()=>{
 const state=rules.initial();
 const q={family:'coffee',level:2};
 state.board[25]={...q,id:1,kind:'item'};
 state.inventory[3]={...q,id:2,kind:'item'};
 const before=structuredClone(state);
 assert.deepEqual(orderTargets(state,[q,q,q],rules.generators),[
  {zone:'board',index:25,ready:true},
  {zone:'inventory',index:3,ready:true},
  {zone:'board',index:rules.generators.coffee.cell,ready:false}
 ]);
 assert.deepEqual(state,before);
});

test('every missing campaign item points to a generator cell on the board',()=>{
 const state=rules.initial();
 for(const order of rules.orders){
  const targets=orderTargets(state,order.requirements,rules.generators);
  targets.forEach(({zone,index,ready},i)=>{
   assert.equal(zone,'board');
   assert.equal(ready,false);
   assert.ok(Number.isInteger(index)&&index>=0&&index<rules.boardSize);
   assert.equal(index,rules.generators[order.requirements[i].family].cell);
  });
 }
});
