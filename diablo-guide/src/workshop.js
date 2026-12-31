import {runewords,runeN,runeK,hrv} from './data.js?v=party-tabs-20270101';
export const countValue=n=>Math.max(0,Math.min(999,Math.trunc(Number(n)||0)));
export function runeRequirements(recipes, stock={}){
 const need={};
 for(const word of runewords){
  const n=countValue(recipes[word.en]);
  if(n)for(const r of word.r.split(' '))need[r]=(need[r]||0)+n;
 }
 const rows=runeN.filter(r=>need[r]).map(r=>({r,need:need[r],owned:countValue(stock[r]),missing:Math.max(0,need[r]-countValue(stock[r]))}));
 const total=rows.reduce((s,x)=>s+x.need,0),missing=rows.reduce((s,x)=>s+x.missing,0);
 return {rows,total,missing,value:rows.reduce((s,x)=>s+x.need*hrv[runeN.indexOf(x.r)]/.16,0),missingValue:rows.reduce((s,x)=>s+x.missing*hrv[runeN.indexOf(x.r)]/.16,0)};
}
export function cleanWorkshop(raw){
 const picks={},stock={};
 for(const w of runewords){const n=countValue(raw?.picks?.[w.en]);if(n)picks[w.en]=n}
 for(const r of runeN){const n=countValue(raw?.stock?.[r]);if(n)stock[r]=n}
 return {picks,stock};
}
export function stepCount(value,delta){return countValue(countValue(value)+Math.trunc(Number(delta)||0))}
export function enoughStock(owned,need){return countValue(Math.max(countValue(owned),Number(need)||0))}
