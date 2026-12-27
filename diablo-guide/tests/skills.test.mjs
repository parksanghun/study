import test from 'node:test';
import assert from 'node:assert/strict';
import {skillClasses} from '../src/skill-data.js';
import {blank,valid,spent,budget,change,cap,reason,encodePlan,decodePlan,turretPreset} from '../src/skill-model.js';
test('8 complete, nonoverlapping game skill trees and prerequisites',()=>{
 assert.equal(Object.keys(skillClasses).length,8);
 for(const c of Object.values(skillClasses)){
  assert.equal(c.skills.length,30);
  for(const tab of [1,2,3])assert.equal(c.skills.filter(s=>s.tab===tab).length,10);
  for(const s of c.skills){assert.ok(s.row>=1&&s.row<=6&&s.col>=1&&s.col<=3);assert.ok(s.pre.every(id=>c.skills.some(k=>k.id===id)));assert.equal(s.max,20)}
 }
});
test('110 budget and prerequisite constraints, cannot remove required skill',()=>{
 let p=blank('war');assert.equal(budget(p),110);
 assert.equal(change(p,376,1),p);
 p=change(p,373,1);p=change(p,376,1);assert.equal(spent(p),2);assert.equal(change(p,373,-1),p);
 p=change(p,376,-1);p=change(p,373,-1);assert.equal(spent(p),0);
});
test('level cap, point exhaustion and malformed shared plan rejected',()=>{
 let p={...blank('war'),level:12,quests:0};
 assert.equal(cap(p,skillClasses.war.skills.find(s=>s.id===376)),1);
 p=change(p,373,1);p=change(p,376,1);assert.ok(reason(p,376).includes('레벨'));assert.equal(change(p,376,1),p);
 assert.equal(decodePlan('#skills/war/1/99/511/376:20'),null);
 let t=turretPreset();assert.ok(valid(t));assert.equal(spent(t),108);assert.equal(budget(t),108);
 assert.deepEqual(decodePlan('#skills/'+encodePlan(t)),t);
});
