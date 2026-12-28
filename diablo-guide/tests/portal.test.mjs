import test from 'node:test';
import assert from 'node:assert/strict';
import {items,builds,runewords,runeN} from '../src/data.js';
import {runeRequirements,cleanWorkshop} from '../src/workshop.js';
import {articles,farmRoutes,upgradePaths} from '../src/guide-content.js';
import {imgs} from '../src/icons.js';
test('expanded catalog has unique recipes, valid runes, all paths and artwork',()=>{
 assert.equal(items.length,64);assert.equal(builds.length,18);assert.equal(runewords.length,34);
 assert.equal(new Set(runewords.map(w=>w.en)).size,34);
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
