import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';
import {Planner,blank,decode} from '../src/model.js';
import {gameBuild,backupBuild,restoreBackup,textBuild,csvBuild,fileName,shareURL} from '../src/export-formats.js';
const data=JSON.parse(fs.readFileSync('dist/tree.json')),raw=JSON.parse(fs.readFileSync('.source-cache/data.json')),planner=new Planner(data),p=JSON.parse(fs.readFileSync('dist/presets.json'));
const input=(plan,name='테스트 빌드')=>({data,planner,plan,name});
test('each of 90 presets exports correct official positioned PassiveSkills string IDs and ascendancy',()=>{
 for(const spec of p.generated)for(const st of spec.stages){
  const before=JSON.stringify(st.plan),out=gameBuild(input(st.plan));assert.equal(out.ascendancy,st.plan.asc);assert.equal(out.passives.length,st.plan.allocated.length);
  assert.deepEqual(out.passives.map(n=>typeof n==='string'?n:n.id),st.plan.allocated.map(id=>raw.nodes[id].id));
  assert.equal(new Set(out.passives.map(x=>typeof x==='string'?x:x.id)).size,out.passives.length);
  assert.deepEqual(decode(new URL(out.link).hash.slice(6),planner),st.plan);
  assert.equal(JSON.stringify(st.plan),before);
  assert.deepEqual(restoreBackup(backupBuild(input(st.plan)),data,planner).plan,st.plan);
 }
});
test('attributes and variant choices produce Korean+English annotations; numeric graph hashes never exported',()=>{
 const spec=p.generated.find(x=>x.id==='deadeye-lightning'),plan=spec.stages[2].plan,b=gameBuild(input(plan));
 const generic=plan.allocated.find(i=>data.nodes[i].attribute);assert.ok(generic);
 const attr=b.passives.find(v=>v.id===data.nodes[generic].passiveId);assert.match(attr.additional_text,/능력치 선택/);
 const variant=b.passives.find(v=>v.id===data.nodes['42416'].passiveId);assert.match(variant.additional_text,/선택 효과/);
 const witch=p.generated.find(x=>x.cls==='Witch').stages[2].plan;
 const override=witch.allocated.find(id=>planner.cls(witch).overrides[id]);assert.ok(override);
 assert.ok(gameBuild(input(witch)).passives.some(v=>(typeof v==='string'?v:v.id)===raw.nodes[override].id));
});
test('empty/invalid plans and mismatched backup versions are rejected',()=>{
 assert.throws(()=>gameBuild(input(blank('Warrior'))),/한 개 이상/);assert.throws(()=>gameBuild(input({...blank('Warrior'),allocated:[-1]})),/유효하지/);
 const b=backupBuild(input(blank('Warrior')));assert.throws(()=>restoreBackup({...b,version:'0.5'},data,planner));assert.throws(()=>restoreBackup({...b,plan:{cls:'Warrior'}},data,planner));
});
test('Korean CSV and text exports, clean file names and share links',()=>{
 const plan=p.generated[0].stages[0].plan,args=input(plan);
 const csv=csvBuild(args),txt=textBuild(args);
 assert.equal(csv.charCodeAt(0),0xfeff);assert.match(csv,/한글 기술명/);assert.match(txt,/테스트 빌드/);
 assert.match(csv,new RegExp(data.nodes[plan.allocated[0]].passiveId));assert.match(txt,/워리어/);
 assert.equal(fileName('test:/\\?*','build'),'test_____.build');assert.equal(fileName('CON','json'),'POE2 CON.json');assert.match(shareURL(plan),/^https:\/\/poe2kr\.pages\.dev\/#plan=/);
});
