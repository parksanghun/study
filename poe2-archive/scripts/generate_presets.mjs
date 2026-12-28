import fs from 'node:fs';
import {Planner,blank} from '../src/model.js';
import {presets,stages} from '../src/preset-recipes.js';
import {extraPresets} from '../src/extra-preset-recipes.js';
import {bonusPresets} from '../src/bonus-preset-recipes.js';
const data=JSON.parse(fs.readFileSync('dist/tree.json','utf8')),model=new Planner(data);
const generated=[];
for(const spec of [...presets,...extraPresets,...bonusPresets]){
 const cls=model.classes.get(spec.cls);if(!cls||!cls.asc.some(a=>a.id===spec.asc))throw Error('Invalid class/asc '+spec.id);
 for(const i of spec.targets){if(!data.nodes[i]||data.nodes[i].asc)throw Error('Unknown main target '+spec.id+' '+i);}
 for(const i of spec.ascTargets){if(!data.nodes[i]||data.nodes[i].asc!==cls.asc.find(a=>a.id===spec.asc).tree)throw Error('Unknown ascendancy target '+spec.id+' '+i);}
 let p={...blank(spec.cls),asc:spec.asc},snapshots=[];
 for(const stage of stages){
  p={...p,budget:stage.budget,ascBudget:stage.asc};
  // Iterate a hand-picked notable priority list; skip targets currently unaffordable.
  // Never fill spare points with irrelevant nodes just to hit a round number.
  for(const id of spec.targets){
   if(p.allocated.includes(id))continue;const r=model.allocate(p,id);if(r.plan!==p)p=r.plan;
  }
  for(const id of spec.ascTargets){
   if(p.allocated.includes(id))continue;const r=model.allocate(p,id);if(r.plan!==p)p=r.plan;
  }
  let attrIndex=0;const attrPattern=Array.isArray(spec.attrs)?spec.attrs:[spec.attrs];for(const id of p.allocated){const n=model.effective(p,id);if(n.attribute)p=model.setChoice(p,id,attrPattern[attrIndex++%attrPattern.length]);if(spec.variant?.[id])p=model.setChoice(p,id,spec.variant[id]);}
  if(!model.valid(p))throw Error('Invalid plan '+spec.id+' '+stage.id);
  const c=model.counts(p);let notable=p.allocated.filter(i=>!data.nodes[i].asc&&['notable','keystone'].includes(data.nodes[i].kind));
  snapshots.push({...stage,plan:JSON.parse(JSON.stringify(p)),normal:c.main,ascUsed:c.asc,notableCount:notable.length,highlights:spec.targets.filter(i=>p.allocated.includes(i)).slice(-10),ascHighlights:spec.ascTargets.filter(i=>p.allocated.includes(i))});
  console.log(spec.id,stage.id,c.main+'/'+stage.budget,c.asc+'/'+stage.asc,'notables',notable.length);
 }
 generated.push({...spec,stages:snapshots});
}
fs.writeFileSync('dist/presets.json',JSON.stringify({version:data.version,generated},null,0));
