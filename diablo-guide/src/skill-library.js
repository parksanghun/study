import {valid,spent,questPoints,cap} from './skill-model.js?v=waterbear-20270102';
import {skillClasses} from './skill-data.js?v=waterbear-20270102';
export const MAX_BUILDS=50;
export const normalizeBonus=n=>Math.min(40,Math.max(0,Math.trunc(Number(n)||0)));
export function clonePlan(p){return {...p,points:{...p.points}}}
export function validRecord(b){
 return !!b&&typeof b.id==='string'&&/^[a-zA-Z0-9_-]{1,80}$/.test(b.id)&&typeof b.name==='string'&&b.name.trim().length>0&&b.name.length<=60&&valid(b.plan)&&Number.isInteger(b.gear)&&b.gear>=0&&b.gear<=40;
}
export function cleanLibrary(raw){
 const ids=new Set();
 return (Array.isArray(raw)?raw:[]).filter(b=>validRecord(b)&&!ids.has(b.id)&&ids.add(b.id)).slice(0,MAX_BUILDS).map(b=>({...b,plan:clonePlan(b.plan)}));
}
export function makeRecord(id,name,p,gear){
 const b={id,name:String(name).trim().slice(0,60),plan:clonePlan(p),gear:normalizeBonus(gear)};
 return validRecord(b)?b:null;
}
export function minimumLevel(p){
 const c=skillClasses[p.cls];
 return Math.max(1,spent(p)-questPoints(p.quests)+1,...c.skills.filter(s=>p.points[s.id]).map(s=>s.level+p.points[s.id]-1));
}
export function breakdown(p){
 return skillClasses[p.cls].tabs.map((name,i)=>({name,tab:i+1,spent:skillClasses[p.cls].skills.filter(s=>s.tab===i+1).reduce((n,s)=>n+(p.points[s.id]||0),0)}))
}
export function comparePlans(p,other){
 if(p.cls!==other.cls)return [];
 return skillClasses[p.cls].skills.map(s=>({skill:s,current:p.points[s.id]||0,saved:other.points[s.id]||0})).filter(r=>r.current!==r.saved).sort((a,b)=>a.skill.tab-b.skill.tab||a.skill.row-b.skill.row||a.skill.col-b.skill.col);
}
export function formatPlan(p,gear=0){
 const c=skillClasses[p.cls];
 return [c.name+' ('+c.en+') · Lv.'+p.level+' · '+spent(p)+'P 투자 · 모든 기술 +'+normalizeBonus(gear),
 ...breakdown(p).filter(t=>t.spent).flatMap(t=>['['+t.name+' '+t.spent+'P]',...c.skills.filter(s=>s.tab===t.tab&&p.points[s.id]).sort((a,b)=>a.row-b.row||a.col-b.col).map(s=>s.name+' ('+s.en+') '+p.points[s.id]+'P')])].join('\n');
}
