import test from 'node:test';
import assert from 'node:assert/strict';
import {bowPreset,valid,spent,budget,encodePlan,decodePlan} from '../src/skill-model.js';
import {bowGear,bowPoints,bowBindPoints} from '../src/bow-guide.js';
import {builds,items} from '../src/data.js';
import {articles} from '../src/guide-content.js';
import {imgs} from '../src/icons.js';
test('90-level Bowlock presets allocate exactly 101 legal hard points',()=>{
 for (const bind of [false,true]){
  const P=bowPreset(bind);assert.equal(P.level,90);assert.equal(budget(P),101);assert.equal(spent(P),101);assert.ok(valid(P));assert.deepEqual(decodePlan('#skills/'+encodePlan(P)),P);
  assert.equal(P.points[385],20);assert.equal(P.points[392],20);assert.equal(P.points[381],20);
 }assert.equal(bowBindPoints[382],10);assert.equal(bowPoints[389],20);
});
test('updated Bowlock ID, real item artwork and all gear links resolve',()=>{
 const b=builds.find(x=>x.id==='warlock-bane');assert.match(b.n,/8인방/);assert.ok(b.gear.every(id=>items.some(x=>x.id===id)));
 assert.ok(articles.some(x=>x.id==='bowlock-p8'));assert.ok(bowGear.every(x=>imgs[x[3]]));
});
