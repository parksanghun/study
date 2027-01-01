import test from 'node:test';
import assert from 'node:assert/strict';
import {partyPreset,valid,spent,budget,encodePlan,decodePlan,bowPreset,hybridPreset} from '../src/skill-model.js';
import {triplePlans,tripleRoles} from '../src/triple-guide.js';
import {skillClasses} from '../src/skill-data.js';
import {builds} from '../src/data.js';
import {buildSkillSummary,pointGroups,articlePage,bowDetails,hybridDetails} from '../src/portal-ui.js';
import {buildSkillGroups} from '../src/build-skill-groups.js';
import {imgs} from '../src/icons.js';
const count=(html,token)=>html.split(token).length-1;
test('all three party builds are exact valid 90-level 101P plans, and round trip',()=>{
 for(const id of Object.keys(triplePlans)){const p=partyPreset(id);assert.ok(valid(p));assert.equal(spent(p),101);assert.equal(budget(p),101);assert.deepEqual(decodePlan('#skills/'+encodePlan(p)),p)}
 assert.equal(partyPreset('missing'),null); assert.equal(partyPreset('triple-war').points[382],20); assert.equal(partyPreset('triple-war').points[381],16);
});
test('all existing builds have their three actual game tab headers, not a flat list',()=>{
 for(const b of builds){
  const cls=Object.keys(skillClasses).find(k=>skillClasses[k].name===b.cls);assert.ok(cls,b.id);assert.ok(buildSkillGroups[b.id],b.id);
  const html=buildSkillSummary(b);assert.equal(count(html,'data-guide-skill-tab='),3,b.id);
  for(const t of skillClasses[cls].tabs)assert.ok(html.includes('<h3>'+t+'</h3>'),b.id+' / '+t)
 }
});
test('exact plans show correct tab totals and each invested skill once',()=>{
 for(const p of [bowPreset(),bowPreset(true),hybridPreset(),...Object.keys(triplePlans).map(partyPreset)]){
  const html=pointGroups(p.cls,p.points);const c=skillClasses[p.cls];
  for(let t=1;t<=3;t++){const total=c.skills.filter(s=>s.tab===t).reduce((a,k)=>a+(p.points[k.id]||0),0);assert.ok(html.includes('<h3>'+c.tabs[t-1]+'</h3><span>'+total+' P</span>'))}
  assert.equal(count(html,'class="hybrid-skill"'),Object.keys(p.points).length);
 }
 assert.equal(count(bowDetails(),'data-guide-skill-tab='),6);
 assert.equal(count(hybridDetails(),'data-guide-skill-tab='),3);
});
test('party guide is linked and each role has original image slots, grouped skills and a load control',()=>{
 const html=articlePage('bowlock-triple');assert.equal(count(html,'data-guide-skill-tab='),9);assert.equal(count(html,'data-party-jump='),3);assert.equal(count(html,'data-party-plan='),3);
 for(const r of tripleRoles){assert.ok(imgs[r.art]);assert.ok(r.gear.every(x=>imgs[x[3]]));assert.ok(html.includes('data-party-plan="'+r.id+'"'))}
 assert.ok(bowDetails().includes('data-article="bowlock-triple"')); assert.ok(html.includes('Ec3VG_zYVNY')); assert.ok(html.includes('1막 냉기')); assert.ok(html.includes('눈보라 포'));
});
