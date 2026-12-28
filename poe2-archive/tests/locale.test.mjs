import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {Planner,blank} from '../src/model.js';
const d=JSON.parse(fs.readFileSync('dist/tree.json','utf8')),m=new Planner(d);
const hasKo=s=>/[가-힣]/.test(s);
test('all original node and override records have localized names and all effects',()=>{
 const rows=[...Object.values(d.nodes),...Object.values(d.overrides)];
 assert.equal(d.locale.count,rows.length);
 for(const n of rows){
  assert.ok(hasKo(n.koName)||(/^\d+$/.test(n.koName)&&n.stats.length===0),n.name);
  assert.equal(n.stats.length,n.koStats.length,n.name);
  assert.ok(n.koStats.every(hasKo),n.name);
  for(const v of n.variants||[]){assert.equal(v.stats.length,v.koStats.length);assert.ok(v.koStats.every(hasKo))}
 }
 assert.ok(d.classes.every(c=>c.asc.every(a=>hasKo(a.ko))));
});
test('stat translations for normal/override and generic attribute choice preserve English and Korean',()=>{
 const w=blank('Witch'),v=m.effective(w,4739);
 assert.equal(v.name,'Spell and Minion Damage');assert.ok(hasKo(v.koName));assert.ok(v.koStats.every(hasKo));
 const id=Number(Object.keys(d.nodes).find(i=>d.nodes[i].attribute));
 for(const [choice,name] of [['str','힘'],['dex','민첩'],['int','지능']]){
  const x=m.effective({...w,choices:{[id]:choice}},id);assert.equal(x.koName,name);assert.deepEqual(x.koStats,[name+' +5']);
 }
 const [key,node]=Object.entries(d.nodes).find(([_,n])=>n.variants?.length);
 const choice=node.variants[1],x=m.effective({...w,choices:{[key]:choice.id}},Number(key));
 assert.deepEqual(x.koStats,choice.koStats);assert.deepEqual(x.stats,choice.stats);
});
