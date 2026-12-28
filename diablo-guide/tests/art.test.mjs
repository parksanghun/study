import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import {items,builds,runewords,bosses,runeN} from "../src/data.js";
import {skillClasses} from "../src/skill-data.js";
import {imgs,skillArt} from "../src/icons.js";
import {blank} from "../src/skill-model.js";
test("Every image slot uses a valid local WebP; all 240 icons occupy distinct atlas cells",async()=>{
 const keys=[...items.map(x=>x.img),...builds.map(x=>x.img),...runewords.map(x=>x.img),...bosses.map(x=>x.img),...runeN.map(n=>"rune:"+n),...Object.keys(skillClasses).map(n=>"class:"+n),"hero"];
 assert.ok(keys.every(k=>imgs[k]));
 for (const file of new Set(Object.values(imgs))){
  const b=await readFile(new URL("../"+file.replace(/^\.\//,""),import.meta.url));
  assert.equal(b.subarray(0,4).toString(),"RIFF");assert.equal(b.subarray(8,12).toString(),"WEBP");
 }
 const all=Object.values(skillClasses).flatMap(c=>c.skills);
 assert.equal(Object.keys(skillArt).length,240);
 assert.equal(new Set(all.map(s=>skillArt[s.id].join("/"))).size,240);
 for (const c of Object.keys(skillClasses)){
  const b=await readFile(new URL("../src/art/skills-"+c+".webp",import.meta.url));
  assert.equal(b.subarray(8,12).toString(),"WEBP");
 }
 assert.equal(blank().cls,"war");
 const planner=await readFile(new URL("../src/skill-planner.js",import.meta.url),"utf8");
 assert.ok(planner.includes("const classOrder=['war'"));
});
