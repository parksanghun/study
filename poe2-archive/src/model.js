const clamp=(n,min,max,fallback)=>Number.isFinite(Number(n))?Math.max(min,Math.min(max,Math.trunc(Number(n)))):fallback;
export const DEFAULT_BUDGET=120;
export function blank(cls='Warrior'){return {cls,asc:'',budget:DEFAULT_BUDGET,ascBudget:8,allocated:[],choices:{}}}
export class Planner {
 constructor(data){
  this.d=data;this.nodes=data.nodes;this.classes=new Map(data.classes.map(c=>[c.id,c]));this.adj=new Map(Object.keys(this.nodes).map(id=>[+id,[]]));
  for(const [a,b] of data.edges){this.adj.get(a)?.push(b);this.adj.get(b)?.push(a)}
 }
 cls(p){return this.classes.get(p.cls)}
 asc(p){return this.cls(p)?.asc.find(a=>a.id===p.asc)}
 root(p,scope='main'){return scope==='asc'?this.asc(p)?.start:this.cls(p)?.start}
 scope(n){return n?.asc?'asc':'main'}
 roots(p){return [this.root(p),this.root(p,'asc')].filter(Boolean)}
 effective(p,id){
  const n=this.nodes[id];if(!n)return null;
  const cls=this.cls(p),a=this.asc(p),over=a?.overrides?.[id]??cls?.overrides?.[id];
  let result=over?{...n,...this.d.overrides[over]}:n;
  const choice=p.choices?.[id];
  if(n.attribute&&['str','dex','int'].includes(choice))result={...result,name:{str:'Strength',dex:'Dexterity',int:'Intelligence'}[choice],stats:['+5 to '+{str:'Strength',dex:'Dexterity',int:'Intelligence'}[choice]],koName:{str:'힘',dex:'민첩',int:'지능'}[choice],koStats:[{str:'힘',dex:'민첩',int:'지능'}[choice]+' +5']};
  if(result.variants&&choice){let v=result.variants.find(x=>x.id===choice);if(v)result={...result,stats:v.stats,koStats:v.koStats||v.stats}}
  return result;
 }
 unlocked(p,n,set=new Set(p.allocated)){
  if(!n)return false;
  if(n.asc&&this.asc(p)?.tree!==n.asc)return false;
  if(n.unlock?.ascendancy&&this.asc(p)?.tree!==n.unlock.ascendancy&&p.asc!==n.unlock.ascendancy)return false;
  return !n.unlock?.nodes||n.unlock.nodes.every(id=>set.has(id)||this.roots(p).includes(id));
 }
 visible(p,n,scope){return !!n&&this.scope(n)===scope&&n.kind!=='quest'&&n.kind!=='blighted'&&(scope==='main'||this.asc(p)?.tree===n.asc)&&(!n.unlock||this.unlocked(p,n))}
 cost(n){return n.free||n.kind==='choice'?0:1}
 passable(p,id,set){
  const n=this.nodes[id];return !!n&&this.unlocked(p,n,set)&&!n.weaponOnly&&!['mastery','quest','blighted','start','ascStart','choice'].includes(n.kind);
 }
 counts(p){
  let main=0,asc=0,grant=0;for(const id of p.allocated){const n=this.nodes[id];if(!n)continue;const cost=this.cost(n);if(n.asc)asc+=cost;else main+=cost;grant+=n.grant||0}
  return {main,asc,grant,total:p.budget+grant,left:p.budget+grant-main,ascLeft:p.ascBudget-asc};
 }
 path(p,target){
  target=Number(target);const n=this.nodes[target],set=new Set(p.allocated);
  if(!n)return {error:'기술을 찾을 수 없습니다.',path:[]};
  if(set.has(target))return {error:'이미 투자한 기술입니다.',path:[]};
  if(n.weaponOnly)return {error:'무기 세트 포인트 전환은 이번 버전에서 계산하지 않습니다.',path:[]};
  if(n.kind==='mastery')return {error:'그룹 숙련 아이콘입니다. 포인트 투자 대상이 아닙니다.',path:[]};
  if(n.kind==='quest'||n.kind==='blighted')return {error:'퀘스트 보상 또는 주입 전용입니다.',path:[]};
  if(n.kind==='choice'){
   if(!set.has(n.parent))return {error:'상위 전직 기술을 먼저 투자하세요.',path:[]};
   return {path:[target],cost:0,scope:'asc',error:''};
  }
  if(!this.passable(p,target,set))return {error:n.unlock?'선행 특수 기술의 잠금 해제가 필요합니다.':'현재 직업·전직으로 투자할 수 없습니다.',path:[]};
  const scope=this.scope(n),root=this.root(p,scope);
  if(!root)return {error:'전직을 먼저 선택하세요.',path:[]};
  const starts=[root,...p.allocated.filter(id=>this.scope(this.nodes[id])===scope&&this.nodes[id].kind!=='choice')];
  // Multi-source 0/1 traversal: actual exported graph and unlocked nodes only.
  const prev=new Map(),dist=new Map(),queue=[];
  for(const id of starts){dist.set(id,0);prev.set(id,null);queue.push(id)}
  for(let at=0;at<queue.length;at++){
   const id=queue[at],d=dist.get(id);
   for(const other of this.adj.get(id)||[]){
    const o=this.nodes[other];if(this.scope(o)!==scope||!this.passable(p,other,set))continue;
    const w=set.has(other)?0:this.cost(o),nd=d+w;
    if(nd>=(dist.get(other)??Infinity))continue;
    dist.set(other,nd);prev.set(other,id);if(w===0)queue.splice(at+1,0,other);else queue.push(other);
   }
  }
  if(!prev.has(target))return {error:'연결 경로를 찾지 못했습니다.',path:[]};
  const path=[];let a=target;while(a!==null&&!set.has(a)&&a!==root){path.unshift(a);a=prev.get(a)??null}
  const cost=path.reduce((s,id)=>s+this.cost(this.nodes[id]),0),counts=this.counts(p),left=scope==='asc'?counts.ascLeft:counts.left;
  return {path,cost,scope,error:cost>left?'남은 포인트가 부족합니다. ('+cost+'P 필요)':''};
 }
 connected(p,set,scope){
  const start=this.root(p,scope);if(!start)return new Set();
  const seen=new Set([start]),q=[start];for(let i=0;i<q.length;i++)for(const id of this.adj.get(q[i])||[]){if(seen.has(id)||!set.has(id))continue;const n=this.nodes[id];if(this.scope(n)!==scope||!this.unlocked(p,n,set))continue;if(n.kind==='choice'){if(set.has(n.parent))seen.add(id);continue}if(!this.passable(p,id,set))continue;seen.add(id);q.push(id)}
  return seen;
 }
 valid(p){
  if(!this.cls(p)||p.asc&&!this.asc(p)||!Number.isInteger(p.budget)||p.budget<0||p.budget>180||!Number.isInteger(p.ascBudget)||p.ascBudget<0||p.ascBudget>12||!Array.isArray(p.allocated)||!p.choices||typeof p.choices!=='object'||Array.isArray(p.choices))return false;
  const set=new Set(p.allocated);if(set.size!==p.allocated.length)return false;
  const chosenParents=new Set();
  for(const id of set){const n=this.nodes[id];if(!Number.isInteger(id)||!n||!this.unlocked(p,n,set))return false;
   if(n.kind==='choice'){if(!set.has(n.parent)||chosenParents.has(n.parent))return false;chosenParents.add(n.parent)}
   else if(!this.passable(p,id,set))return false;
  }
  const main=this.connected(p,set,'main'),asc=this.connected(p,set,'asc');
  if([...set].some(id=>!(this.nodes[id].asc?asc:main).has(id)))return false;
  for(const [id,v] of Object.entries(p.choices)){if(!set.has(+id))return false;const n=this.effective(p,+id);if(!(n.attribute&&['str','dex','int'].includes(v))&&!(n.variants?.some(x=>x.id===v)))return false}
  const counts=this.counts(p);return counts.left>=0&&counts.ascLeft>=0;
 }
 allocate(p,target){
  const res=this.path(p,target);if(res.error)return {plan:p,...res};
  const set=new Set(p.allocated),choices={...p.choices};
  if(this.nodes[target].kind==='choice'){for(const id of set)if(this.nodes[id].parent===this.nodes[target].parent&&id!==+target){set.delete(id);delete choices[id]}}
  for(const id of res.path){set.add(id);const n=this.effective(p,id);if(n.attribute&&!choices[id])choices[id]='str';if(n.variants?.length&&!choices[id])choices[id]=n.variants[0].id}
  const plan={...p,allocated:[...set],choices};
  return this.valid(plan)?{plan,...res}:{plan:p,...res,error:'경로 또는 포인트 규칙을 만족하지 않습니다.'}
 }
 refund(p,id){
  id=+id;if(!p.allocated.includes(id))return {plan:p,error:'회수할 포인트가 없습니다.'};
  const choices={...p.choices};delete choices[id];
  const plan={...p,allocated:p.allocated.filter(x=>x!==id),choices};
  return this.valid(plan)?{plan,error:''}:{plan:p,error:'연결된 이후 기술 또는 잠금 해제 기술을 먼저 회수하세요.'};
 }
 changeAsc(p,asc){
  if(asc&&!this.cls(p).asc.some(a=>a.id===asc))return {plan:p,error:'해당 전직이 없습니다.'};
  if(asc===p.asc)return {plan:p,error:''};
  let set=new Set(p.allocated.filter(id=>!this.nodes[id].asc)),next={...p,asc,allocated:[...set],choices:{...p.choices}};
  // Removing an ascendancy can disable special normal-tree branches; keep reachable nodes only.
  for(let i=0;i<4;i++){const good=this.connected(next,set,'main');set=new Set([...set].filter(id=>good.has(id)));next={...next,allocated:[...set]}}
  next.choices=Object.fromEntries(Object.entries(next.choices).filter(([id])=>set.has(+id)));
  return this.valid(next)?{plan:next,error:'',removed:p.allocated.length-next.allocated.length}:{plan:p,error:'추가 패시브 포인트를 먼저 회수해야 전직을 바꿀 수 있습니다.'};
 }
 setChoice(p,id,v){
  id=+id;if(!p.allocated.includes(id))return p;
  const next={...p,choices:{...p.choices,[id]:v}};return this.valid(next)?next:p;
 }
 sanitize(raw){
  if(!raw||!this.classes.has(raw.cls))return null;
  const p={cls:raw.cls,asc:typeof raw.asc==='string'?raw.asc:'',budget:clamp(raw.budget,0,180,DEFAULT_BUDGET),ascBudget:clamp(raw.ascBudget,0,12,8),allocated:Array.isArray(raw.allocated)?raw.allocated.map(Number):[],choices:raw.choices&&typeof raw.choices==='object'?raw.choices:{}};
  return this.valid(p)?p:null;
 }
}
export const encode=p=>btoa(JSON.stringify(p)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
export function decode(s,planner){try{return planner.sanitize(JSON.parse(atob(s.replace(/-/g,'+').replace(/_/g,'/'))))}catch{return null}}
