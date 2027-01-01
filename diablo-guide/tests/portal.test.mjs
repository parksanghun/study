import test from 'node:test';
import assert from 'node:assert/strict';
import {items,builds,runewords,runeN} from '../src/data.js';
import {runeRequirements,cleanWorkshop} from '../src/workshop.js';
import {articles,farmRoutes,upgradePaths} from '../src/guide-content.js';
import {imgs} from '../src/icons.js';
test('expanded catalog has unique recipes, valid runes, all paths and artwork',()=>{
 assert.equal(items.length,69);assert.equal(builds.length,19);assert.equal(runewords.length,99);
 assert.equal(new Set(runewords.map(w=>w.en)).size,99);
 assert.ok(runewords.every(w=>w.r.split(' ').every(r=>runeN.includes(r))));
 assert.ok(builds.every(b=>upgradePaths[b.id]?.length===3));
 assert.ok(articles.every(a=>imgs[a.art]&&a.related.every(([t,id])=>(t==='item'?items:builds).some(x=>x.id===id))));
 assert.ok(farmRoutes.every(f=>imgs[f.art]));
});
test('workshop totals repeated runes and multiple copies without counting excess stock',()=>{
 const r=runeRequirements({Infinity:1,Spirit:2,'Call to Arms':1},{Ber:1,Tal:5,Mal:0});
 assert.equal(r.total,17);assert.equal(r.rows.find(x=>x.r==='Ber').need,2);
 assert.equal(r.rows.find(x=>x.r==='Ber').missing,1);
 assert.equal(r.rows.find(x=>x.r==='Tal').missing,0);
 assert.equal(r.rows.find(x=>x.r==='Mal').need,2);
 assert.equal(r.missing,14);
 assert.deepEqual(cleanWorkshop({picks:{Unknown:5,Spirit:2},stock:{Ber:12,Unknown:4}}),{picks:{Spirit:2},stock:{Ber:12}});
});
import {stepCount,enoughStock} from '../src/workshop.js';
test('fast quantity controls clamp boundaries and never overwrite excess stock',()=>{
 assert.equal(stepCount(0,-1),0);assert.equal(stepCount(2,1),3);
 assert.equal(stepCount(999,1),999);assert.equal(stepCount(12,-1),11);
 assert.equal(enoughStock(1,4),4);assert.equal(enoughStock(8,4),8);
 assert.equal(enoughStock(0,2000),999);
});

test('full season 16 catalogue, correct Flickering Flame and multi-base filtering',()=>{
 const byName=en=>runewords.find(w=>w.en===en);
 const f=byName('Flickering Flame');
 assert.equal(f.r,'Nef Pul Vex');
 assert.equal(f.n,'꺼져가는 불길');
 assert.ok(f.cats.includes('투구'));
 assert.ok(f.note.includes('화염 기술 +3'));
 assert.ok(byName('Spirit').cats.includes('무기')&&byName('Spirit').cats.includes('방패'));
 assert.ok(byName('Fortitude').cats.includes('무기')&&byName('Fortitude').cats.includes('갑옷'));
 assert.ok(byName('Dream').cats.includes('투구')&&byName('Dream').cats.includes('방패'));
 assert.ok(byName('Mosaic').mode.includes('래더 제작 불가'));
 assert.ok(byName('Eternity').mode.includes('3.4'));
 for(const en of ['Authority','Coven','Vigilance','Ritual','Void','Hysteria','Mania']) assert.ok(byName(en),en);
 for(const w of runewords){
  assert.ok(w.n&&w.alias&&w.note&&w.mode&&w.allowedBase&&w.runeLevel,w.en);
  const expected=Number(w.allowedBase.match(/^\d+/)[0]);
  assert.equal(w.r.split(' ').length,expected,w.en);
  assert.equal(runeRequirements({[w.en]:1}).total,expected,w.en);
 }
 assert.equal(runeRequirements({'Flickering Flame':2},{Vex:1}).total,6);
 assert.equal(runeRequirements({'Flickering Flame':2},{Vex:1}).missing,5);
});
