import {skillClasses} from './skill-data.js';
export const maxLevel=99;
export const allQuests=511;
export const questValue=[1,1,2,1,1,2,1,1,2];
export function questPoints(mask){return questValue.reduce((s,v,i)=>s+((mask & (1<<i))?v:0),0)}
export function spent(p){return Object.values(p.points).reduce((s,v)=>s+v,0)}
export function budget(p){return p.level-1+questPoints(p.quests)}
export function skillFor(p,id){return skillClasses[p.cls]?.skills.find(s=>s.id===Number(id))}
export function cap(p,s){return Math.max(0,Math.min(s.max,p.level-s.level+1))}
export function valid(p){
 if(!p||!skillClasses[p.cls]||!Number.isInteger(p.level)||p.level<1||p.level>99||!Number.isInteger(p.quests)||p.quests<0||p.quests>511||!p.points||typeof p.points!=='object'||Array.isArray(p.points))return false;
 if(spent(p)>budget(p))return false;
 for(const [id,n] of Object.entries(p.points)){const sk=skillFor(p,id);if(!sk||!Number.isInteger(n)||n<1||n>cap(p,sk)||sk.pre.some(k=>!p.points[k]))return false}
 return true;
}
export function reason(p,id){
 const s=skillFor(p,id);if(!s)return '존재하지 않는 기술';
 if(p.level<s.level)return '요구 레벨 '+s.level;
 const lacking=s.pre.filter(k=>!p.points[k]);if(lacking.length)return '선행: '+lacking.map(k=>skillFor(p,k).name).join(', ');
 if((p.points[id]||0)>=cap(p,s))return (p.points[id]||0)>=20?'최대 20포인트':'현재 레벨 한도';
 if(spent(p)>=budget(p))return '남은 스킬 포인트 없음';
 return '';
}
export function change(p,id,delta){
 const s=skillFor(p,id), n=p.points[id]||0;
 if(!s||![1,-1].includes(delta))return p;
 if(delta===1&&reason(p,id))return p;
 if(delta===-1&&(!n||(n===1&&skillClasses[p.cls].skills.some(k=>k.pre.includes(Number(id))&&p.points[k.id]))))return p;
 let pts={...p.points},next=n+delta;
 if(next)pts[id]=next;else delete pts[id];
 return {...p,points:pts};
}
export const blank=(cls='war')=>({cls,level:99,quests:allQuests,tab:1,points:{}});
export function encodePlan(p){return [p.cls,p.tab,p.level,p.quests,Object.entries(p.points).map(([k,v])=>k+':'+v).join(',')].join('/')}
export function decodePlan(hash){
 const h=hash.replace(/^#?skills\/?/,'').split('/');if(h.length!==5)return null;
 const [cls,tab,level,quests,points]=h;const p={cls,tab:Number(tab),level:Number(level),quests:Number(quests),points:{}};
 if(![1,2,3].includes(p.tab))return null;
 if(points)for(const pair of points.split(',')){if(!/^\d+:\d+$/.test(pair))return null;const [k,v]=pair.split(':');if(Object.hasOwn(p.points,k))return null;p.points[k]=Number(v)}
 return valid(p)?p:null;
}
export function turretPreset(){const points={373:1,374:20,375:1,376:20,377:3,378:20,379:1,380:20,393:11,396:1,400:10};const p={...blank('war'),level:97,points};return valid(p)?p:blank('war')}
