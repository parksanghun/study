import {triplePlans} from './triple-guide.js?v=waterbear-20270102';
import {bowPoints,bowBindPoints} from './bow-guide.js?v=waterbear-20270102';
import {hybridPoints} from './hybrid-guide.js?v=full-runes-20270101';
import {skillClasses} from './skill-data.js?v=waterbear-20270102';
export const maxLevel=99;
export const allQuests=511;
export const questValue=[1,1,2,1,1,2,1,1,2];
export function questPoints(mask){return questValue.reduce((s,v,i)=>s+((mask & (1<<i))?v:0),0)}
export function spent(p){return Object.values(p.points).reduce((s,v)=>s+v,0)}
export function budget(p){return p.level-1+questPoints(p.quests)}
export function skillFor(p,id){return skillClasses[p.cls]?.skills.find(s=>s.id===Number(id))}
export function cap(p,s){return Math.max(0,Math.min(s.max,p.level-s.level+1))}
export function valid(p){
 if(!p||!Object.prototype.hasOwnProperty.call(skillClasses,p.cls)||![1,2,3].includes(p.tab)||!Number.isInteger(p.level)||p.level<1||p.level>99||!Number.isInteger(p.quests)||p.quests<0||p.quests>511||!p.points||typeof p.points!=='object'||Array.isArray(p.points))return false;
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
// Preview one investment as an atomic operation. Auto mode adds missing
// prerequisite skills (one hard point apiece), never exceeds level/point caps.
export function planInvestment(p,id,auto=true){
 const target=skillFor(p,id);
 if(!target)return {plan:p,added:[],message:'존재하지 않는 기술'};
 if(!auto){const message=reason(p,id);return message?{plan:p,added:[],message}:{plan:change(p,id,1),added:[Number(id)],message:''}}
 if(p.level<target.level)return {plan:p,added:[],message:'요구 레벨 '+target.level};
 if((p.points[id]||0)>=cap(p,target))return {plan:p,added:[],message:reason(p,id)};
 let next=p, added=[], visiting=new Set(), failure='';
 function add(key,isTarget=false){
  key=Number(key);if(!isTarget&&next.points[key])return true;
  const sk=skillFor(next,key);
  if(!sk||visiting.has(key)){failure='선행 기술 데이터 오류';return false}
  if(next.level<sk.level){failure=sk.name+' 요구 레벨 '+sk.level;return false}
  visiting.add(key);
  for(const pre of sk.pre)if(!add(pre)){visiting.delete(key);return false}
  visiting.delete(key);
  const blocked=reason(next,key);
  if(blocked){failure=blocked;return false}
  next=change(next,key,1);added.push(key);return true;
 }
 if(!add(id,true))return {plan:p,added:[],message:failure==='남은 스킬 포인트 없음'?'선행 기술까지 투자할 포인트가 부족합니다.':failure};
 return {plan:next,added,message:''};
}
export const blank=(cls='war')=>({cls,level:99,quests:allQuests,tab:1,points:{}});
export function encodePlan(p){return [p.cls,p.tab,p.level,p.quests,Object.entries(p.points).map(([k,v])=>k+':'+v).join(',')].join('/')}
export function decodePlan(hash){
 const h=hash.replace(/^#?skills\/?/,'').split('/');if(h.length!==5)return null;
 const [cls,tab,level,quests,points]=h;const p={cls,tab:Number(tab),level:Number(level),quests:Number(quests),points:{}};
 if(![1,2,3].includes(p.tab))return null;
 if(points)for(const pair of points.split(',')){if(!/^\d+:\d+$/.test(pair))return null;const [k,v]=pair.split(':');if(Object.prototype.hasOwnProperty.call(p.points,k))return null;p.points[k]=Number(v)}
 return valid(p)?p:null;
}
export function turretPreset(){const points={373:1,374:20,375:1,376:20,377:3,378:20,379:1,380:20,393:11,396:1,400:10};const p={...blank('war'),level:97,points};return valid(p)?p:blank('war')}

export function hybridPreset(){const p={...blank('war'),level:97,points:{...hybridPoints}};return valid(p)?p:blank('war')}

export function bowPreset(bind=false){const p={...blank('war'),tab:2,level:90,points:{...(bind?bowBindPoints:bowPoints)}};return valid(p)?p:blank('war')}

export function partyPreset(id){const t=triplePlans[id];if(!t)return null;const p={...blank(t.cls),tab:t.tab,level:t.level,points:{...t.points}};return valid(p)?p:null}
