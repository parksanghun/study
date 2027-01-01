import test from 'node:test';
import assert from 'node:assert/strict';
import {barbLevelingStages,barbLevelingGear,barbLevelingArticle} from '../src/barb-leveling.js';
import {blank,valid,spent,budget,decodePlan} from '../src/skill-model.js';
import {barbLevelingDetails} from '../src/portal-ui.js';
import {imgs} from '../src/icons.js';
import {articles} from '../src/guide-content.js';
test('all BO Barbarian leveling stages are legal and linked to the simulator',()=>{
 let prev={};
 for(const s of barbLevelingStages){
  const p={...blank('bar'),level:s.lv,quests:s.q,tab:3,points:s.points};
  assert.ok(valid(p),'Lv. '+s.lv+' invalid');
  assert.ok(spent(p)<=budget(p));
  for(const [id,n] of Object.entries(prev))assert.ok(s.points[id]>=n,'Nonmonotonic '+id);
  prev=s.points;
  assert.ok(imgs[s.art]);
 }
 const last=barbLevelingStages.at(-1);assert.equal(last.points[149],20);assert.equal(last.points[138],20);assert.equal(Object.values(last.points).reduce((a,b)=>a+b,0),101);
 const html=barbLevelingDetails();
 for(const s of barbLevelingStages){const hash='#skills/bar/3/'+s.lv+'/'+s.q+'/'+Object.entries(s.points).map(([id,n])=>id+':'+n).join(',');assert.ok(html.includes(hash));assert.ok(decodePlan(hash))}
 assert.ok(html.includes('전투 기술')&&html.includes('전투 숙련')&&html.includes('함성'));
 assert.ok(barbLevelingGear.every(g=>imgs[g[3]]));assert.ok(articles.some(a=>a.id===barbLevelingArticle.id));
});
