import test from 'node:test';
import assert from 'node:assert/strict';
import {levelingStages,stageForLevel} from '../src/leveling-guide.js';
import {levelingPage,levelingResults,resolvedLevelingGear} from '../src/leveling-ui.js';
import {imgs} from '../src/icons.js';
import {runewords} from '../src/data.js';
test('every level from 1–99 belongs to exactly one viable route',()=>{
 for(let lv=1;lv<=99;lv++){
  assert.equal(levelingStages.filter(s=>lv>=s.min&&lv<=s.max).length,1);
  assert.ok(stageForLevel(lv).path);
 }
 assert.equal(stageForLevel(17).zone,'탈 라샤의 무덤 (탈방)');
 assert.equal(stageForLevel(20).diff,'보통');assert.equal(stageForLevel(60).diff,'지옥');
 for(const lv of [0,100,-1,1.2,'NaN'])assert.equal(stageForLevel(lv),undefined);
});
test('gear references are unique, depicted, and unlock within their stages',()=>{
 const byId=new Map(resolvedLevelingGear.map(g=>[g.id,g]));
 assert.equal(byId.size,resolvedLevelingGear.length);
 for(const g of byId.values()){
  assert.ok(g.n&&g.en&&g.lv&&g.use&&imgs[g.art],g.id);
  if(g.extra)assert.ok(imgs[g.extra],g.id);
  if(g.type==='룬워드')assert.ok(runewords.some(w=>w.en===g.en&&w.r===g.runes),g.id);
 }
 for(const s of levelingStages)for(const id of s.gear){
  const g=byId.get(id);assert.ok(g,id);assert.ok(g.lv<=s.max,id+' in '+s.min+'–'+s.max);
 }
});
test('level 17 view includes all three categories and marks later gear, with workshop buttons',()=>{
 const html=levelingResults(17);
 assert.match(html,/탈 라샤의 무덤/);
 assert.match(html,/큰까마귀 발톱/);
 assert.match(html,/Lv\. 19 · 예정/);
 assert.match(html,/세트 추천/);assert.match(html,/유니크 추천/);assert.match(html,/룬워드 추천/);
 assert.ok(html.indexOf('룬워드 추천')<html.indexOf('세트 추천')&&html.indexOf('세트 추천')<html.indexOf('유니크 추천'));
 assert.match(html,/data-workshop-add="Stealth"/);
 assert.equal((html.match(/class="level-stage card"/g)||[]).length,1);
 assert.equal((levelingResults(0).match(/class="level-stage card"/g)||[]).length,levelingStages.length);
 assert.match(levelingPage(),/id="level-select"/);
});
