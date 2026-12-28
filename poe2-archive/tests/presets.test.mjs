import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {Planner,encode,decode} from '../src/model.js';
const data=JSON.parse(fs.readFileSync('dist/tree.json')),m=new Planner(data),j=JSON.parse(fs.readFileSync('dist/presets.json'));
test('every selectable ascendancy has a source-linked preset and valid progressive 30/60/100 point targets',()=>{
 assert.equal(j.version,data.version);assert.ok(j.generated.length>=27);assert.equal(new Set(j.generated.map(x=>x.id)).size,j.generated.length);
 assert.equal(new Set(j.generated.map(x=>x.asc)).size,27);
 for(const c of data.classes){assert.equal(new Set(j.generated.filter(x=>x.cls===c.id).map(x=>x.asc)).size,c.asc.length);assert.ok(j.generated.filter(x=>x.cls===c.id).length>=2);}
 assert.equal(new Set(j.generated.map(x=>x.cls)).size,10);
 for(const spec of j.generated){assert.ok(spec.source.url.startsWith('https://mobalytics.gg/poe-2/'));assert.deepEqual(spec.stages.map(s=>s.budget),[30,60,100]);assert.deepEqual(spec.stages.map(s=>s.asc),[2,4,8]);let prev=[];
  for(const st of spec.stages){assert.ok(m.valid(st.plan),spec.id+' '+st.id);assert.ok(m.valid(decode(encode(st.plan),m)));assert.ok(prev.every(id=>st.plan.allocated.includes(id)));prev=st.plan.allocated;
   assert.equal(st.plan.cls,spec.cls);assert.equal(st.plan.asc,spec.asc);assert.equal(st.normal,m.counts(st.plan).main);assert.ok(st.normal>=st.budget-4);assert.equal(m.counts(st.plan).asc,st.asc);
   assert.ok(st.highlights.every(id=>st.plan.allocated.includes(id)&&spec.targets.includes(id)));
   assert.ok(st.plan.allocated.filter(i=>data.nodes[i].kind==='keystone').every(i=>spec.targets.includes(i)));
  }
 }
});
