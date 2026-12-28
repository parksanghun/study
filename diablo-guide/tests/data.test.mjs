import test from 'node:test';
import assert from 'node:assert/strict';
import {items,builds,runewords,runeN,runeK,hrv,faq} from '../src/data.js';
test('All item and build IDs are unique and linked',()=>{
  assert.equal(new Set(items.map(x=>x.id)).size,items.length);
  assert.equal(new Set(builds.map(x=>x.id)).size,builds.length);
  for(const b of builds)for(const k of b.gear)assert.ok(items.some(i=>i.id===k),k);
});
test('Rune table has 33 valid values and Jah converts to 18.75 Ist',()=>{
  assert.equal(runeN.length,33); assert.equal(runeK.length,33);assert.equal(hrv.length,33);
  assert.equal(hrv[runeN.indexOf('Jah')]/hrv[runeN.indexOf('Ist')],18.75);
});
test('Latest turret guide and spirit threshold included',()=>{
  assert.equal(builds[0].id,'warlock-tainted');
  assert.ok(items.find(i=>i.id==='spirit-monarch').rolls.some(x=>x.includes('33~35')));
  assert.ok(runewords.some(x=>x.en==='Infinity'&&x.r==='Ber Mal Ber Ist'));
  assert.ok(faq.some(x=>x.en==='Spirit Monarch FCR'));
});
test('Legacy index content preserved in redesigned guide',()=>{
 for(const id of ['hammerdin','blizzard-sorc','lightning-sorc','javazon','fohdin','poison-nec','trapsin','whirlwind-barb','fury-druid'])assert.ok(builds.some(b=>b.id===id),id);
 for(const en of ['Spirit','Insight','Lore','Smoke','Crescent Moon','Enigma','Fortitude'])assert.ok(runewords.some(r=>r.en===en),en);
 for(const id of ['monarch-base','crystal-sword-4','shako','arachnid','soj','skiller','anni','res-sc','life-res-sc','ias-ed-jewel','armor-4'])assert.ok(items.some(i=>i.id===id),id);
});
