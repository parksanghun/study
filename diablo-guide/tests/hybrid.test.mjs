import test from 'node:test';
import assert from 'node:assert/strict';
import {hybridPreset,valid,spent,budget} from '../src/skill-model.js';
import {synergyRows} from '../src/skill-synergy.js';
import {hybridBuild,hybridGear,hybridSections,obsessionGear,obsessionFcr,obsessionNotes} from '../src/hybrid-guide.js';
import {imgs} from '../src/icons.js';
test('97-level P8 hybrid uses exact 108 points and valid prerequisites',()=>{
 const p=hybridPreset();assert.ok(valid(p));assert.equal(p.level,97);
 assert.equal(spent(p),108);assert.equal(budget(p),108);
 for(const id of [374,376,380,399,402])assert.equal(p.points[id],20);
 assert.equal(p.points[378],1);assert.ok(imgs[hybridBuild.img]);assert.ok(hybridGear.every(r=>r[3]===null||imgs[r[3]]));assert.ok(hybridSections.length>=8);
});
test('synergy contribution follows hard points and updates dynamically',()=>{
 const p=hybridPreset();
 assert.equal(synergyRows(376,p.points).incoming[0].bonus,400);
 assert.equal(synergyRows(399,p.points).incoming.filter(x=>x.label==='연결 마법 피해').reduce((s,x)=>s+x.bonus,0),210);
 assert.equal(synergyRows(399,p.points).incoming.filter(x=>x.label==='구름 초당 피해').reduce((s,x)=>s+x.bonus,0),420);
 assert.equal(synergyRows(402,p.points).incoming.filter(x=>x.label==='마법 피해').reduce((s,x)=>s+x.bonus,0),210);
 assert.equal(synergyRows(376,{380:19}).incoming[0].bonus,380);
 assert.equal(synergyRows(386,{379:1}).incoming[0].bonus,1);
});

test('Obsession alternative has 125–135 FCR with Shako and genuine gear icons',()=>{
 assert.equal(obsessionFcr.reduce((a,r)=>a+r[1],0),125);
 assert.equal(obsessionFcr.reduce((a,r)=>a+r[2],0),135);
 assert.ok(obsessionGear.every(r=>imgs[r[3]]));
 assert.ok(obsessionGear.some(r=>r[3]==='item:shako'));
 assert.ok(obsessionGear.some(r=>r[3]==='rw:Obsession'));
 assert.ok(obsessionNotes.length>=4);
});
