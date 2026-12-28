import test from 'node:test';
import assert from 'node:assert/strict';
import {skillClasses} from '../src/skill-data.js';
import {blank,spent,valid,planInvestment,change,budget} from '../src/skill-model.js';
test('one click automatically invests exact missing prerequisites and target',()=>{
 const p=blank('war');
 const a=planInvestment(p,374);
 assert.deepEqual(a.added,[373,374]);
 assert.deepEqual(a.plan.points,{373:1,374:1});
 assert.equal(spent(a.plan),2);assert.ok(valid(a.plan));assert.equal(spent(p),0);
 const b=planInvestment(a.plan,374);assert.deepEqual(b.added,[374]);assert.equal(b.plan.points[374],2);
 assert.equal(change(b.plan,373,-1),b.plan);
});
test('strict mode and atomic failure preserve points',()=>{
 const p=blank('war');
 assert.equal(planInvestment(p,374,false).plan,p);
 const low={...p,level:1,quests:0};assert.equal(planInvestment(low,374).plan,low);
 const one={...p,level:2,quests:0};assert.equal(budget(one),1);
 const failed=planInvestment(one,374);assert.equal(failed.plan,one);assert.equal(spent(one),0);assert.match(failed.message,/부족/);
 const level={...p,level:11};assert.equal(planInvestment(level,376).plan,level);
});
test('every skill can be planned from empty at level 99 without invalid prerequisite allocations',()=>{
 for(const [cls,c] of Object.entries(skillClasses)){
  for(const s of c.skills){
   const p=blank(cls),a=planInvestment(p,s.id);
   assert.equal(a.message,'',s.en);assert.ok(valid(a.plan));assert.equal(a.plan.points[s.id],1);
   assert.equal(a.added.length,spent(a.plan));
   assert.equal(new Set(a.added).size,a.added.length);
  }
 }
});
