import test from 'node:test';
import assert from 'node:assert/strict';
import {blank,turretPreset,valid,planInvestment,spent} from '../src/skill-model.js';
import {clonePlan,minimumLevel,breakdown,makeRecord,cleanLibrary,comparePlans,formatPlan,MAX_BUILDS} from '../src/skill-library.js';
test('saved build is a deep copy, validates before restore, and limits duplicates',()=>{
 const p=planInvestment(blank('war'),374).plan;
 const b=makeRecord('build-1','  포탑 빌드  ',p,5);
 assert.equal(b.name,'포탑 빌드');assert.equal(b.gear,5);assert.ok(valid(b.plan));
 p.points[374]=3;assert.equal(b.plan.points[374],1);
 const bad={...b,id:'bad',plan:{...b.plan,points:{374:1}}};
 const cleaned=cleanLibrary([b,bad,b,null]);assert.equal(cleaned.length,1);assert.notEqual(cleaned[0].plan,b.plan);
 assert.equal(cleanLibrary(Array.from({length:MAX_BUILDS+5},(_,i)=>({...b,id:'b-'+i}))).length,MAX_BUILDS);
 assert.equal(makeRecord('x','',p,0),null);
});
test('comparison covers all skill tabs and never conflates different classes',()=>{
 const p=turretPreset(), empty=blank('war'), rows=comparePlans(p,empty);
 assert.equal(rows.length,Object.keys(p.points).length);
 assert.equal(rows.reduce((n,r)=>n+r.current-r.saved,0),spent(p));
 assert.equal(comparePlans(p,blank('ama')).length,0);
 assert.equal(breakdown(p).reduce((n,t)=>n+t.spent,0),108);
 assert.equal(minimumLevel(p),97);
 const report=formatPlan(p,7);assert.match(report,/108P 투자/);assert.match(report,/모든 기술 \+7/);assert.match(report,/Tainted/);
 assert.notEqual(clonePlan(p).points,p.points);
});
