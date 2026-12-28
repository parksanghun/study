import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {Planner,blank,encode,decode} from '../src/model.js';
const d=JSON.parse(fs.readFileSync('dist/tree.json','utf8')), model=new Planner(d);
test('official 1.0.1 export includes ten distinct playable classes and 27 selectable ascendancies',()=>{
 assert.equal(d.version,'1.0.1');assert.equal(d.classes.length,10);assert.equal(d.classes.reduce((s,c)=>s+c.asc.length,0),27);assert.equal(Object.keys(d.nodes).length,5458);
 for(const c of d.classes){const p=blank(c.id);assert.ok(model.valid(p));assert.ok(d.nodes[c.start].kind==='start');for(const a of c.asc)assert.equal(d.nodes[a.start].asc,a.tree)}
});
test('all ten class roots have legal adjacent allocation and distant shortest paths',()=>{
 for(const c of d.classes){
  let p=blank(c.id),neighbor=model.adj.get(c.start).find(i=>model.passable(p,i,new Set()));
  assert.ok(neighbor,c.id);let r=model.allocate(p,neighbor);assert.ok(model.valid(r.plan),c.id);assert.equal(r.cost,1);
  const target=Object.keys(d.nodes).map(Number).find(i=>{const n=d.nodes[i];if(n.asc||n.kind!=='notable'||n.unlock)return false;const path=model.path(r.plan,i);return !path.error&&path.path.length>=3&&path.path.length<25});
  assert.ok(target,c.id);const planned=model.allocate(r.plan,target);assert.ok(model.valid(planned.plan),c.id);assert.ok(planned.plan.allocated.includes(target));
  assert.ok(model.counts(planned.plan).main>=4);assert.equal(decode(encode(planned.plan),model).cls,c.id)
 }
});
test('all ascendancy variants use actual underlying tree root and valid allocation',()=>{
 for(const c of d.classes)for(const a of c.asc){
  const p={...blank(c.id),asc:a.id};
  let n=model.adj.get(a.start).find(i=>d.nodes[i].asc===a.tree&&model.passable(p,i,new Set()));
  assert.ok(n,a.id);const r=model.allocate(p,n);assert.ok(model.valid(r.plan),a.id);assert.equal(model.counts(r.plan).main,0);
 }
});
test('Witch override, attr choices, atomic point limits, refund restrictions, invalid imports',()=>{
 const w=blank('Witch');assert.equal(model.effective(w,4739).name,'Spell and Minion Damage');
 const next=model.allocate(w,4739);assert.equal(next.plan.allocated.length,1);
 const restricted={...w,budget:0};assert.equal(model.allocate(restricted,4739).plan,restricted);
 const attr=Object.keys(d.nodes).map(Number).find(i=>d.nodes[i].attribute&&!model.path(next.plan,i).error&&model.path(next.plan,i).path.length>1);assert.ok(attr);
 const r=model.allocate(next.plan,attr);assert.ok(model.valid(r.plan));const changed=model.setChoice(r.plan,attr,'dex');assert.equal(model.effective(changed,attr).name,'Dexterity');
 assert.equal(model.refund(r.plan,r.path[0]).plan,r.plan);
 assert.equal(model.sanitize({...w,allocated:[999999]}),null);
 assert.equal(model.sanitize({...w,allocated:[d.classes.find(c=>c.id==='Ranger').start]}),null);
});
test('weapon set conversion not simulated, locked Oracle nodes respect prerequisites',()=>{
 let p={...blank('Mercenary'),asc:'Mercenary2'};assert.match(model.path(p,8272).error,/무기 세트/);
 p={...blank('Druid'),asc:'Druid1'};assert.equal(model.passable(p,21218,new Set()),false);
 const a=model.allocate(p,5571);assert.ok(model.valid(a.plan));assert.ok(model.passable(a.plan,21218,new Set(a.plan.allocated)));
});
