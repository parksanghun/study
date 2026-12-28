import {imgs,skillArt} from "./icons.js";
import {skillClasses} from './skill-data.js';
import {blank,valid,spent,budget,cap,questPoints,questValue,reason,change,planInvestment,encodePlan,decodePlan,turretPreset} from './skill-model.js?v=skill-touch-20261228';
const storageKey='hell-archive-skill-plans-v1';
const esc=s=>String(s??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const colors={ama:'#8ebc73',sor:'#79b7df',nec:'#a98dbb',pal:'#e5cb87',bar:'#c78c65',dru:'#9ba977',ass:'#a9a2e2',war:'#ca7863'};
const classOrder=['war','ama','sor','nec','pal','bar','dru','ass'];
function glyph(s){
 const [cls,col,row]=skillArt[s.id];
 return '<span class="skill-art game-skill-art" aria-hidden="true" style="background-image:url(./src/art/skills-'+cls+'.webp);background-position:'+(col*20)+'% '+(row*25)+'%"></span>';
}
let p=blank(), selected=null, notice='', gearBonus=0, savedPlans={}, autoPrereqs=true, lastPointer='mouse';
let root=null;
function load(){
 try{const data=JSON.parse(localStorage.getItem(storageKey)||'{}');savedPlans=data&&typeof data==='object'&&!Array.isArray(data)?data:{}}catch{savedPlans={}}
 autoPrereqs=savedPlans.autoPrereqs!==false;
 const fromURL=decodePlan(location.hash);
 if(fromURL)p=fromURL;
 else if(savedPlans.active&&valid(savedPlans[savedPlans.active]))p={...savedPlans[savedPlans.active]};
 else p=blank();
 selected=skillClasses[p.cls].skills.find(s=>s.tab===p.tab)?.id;
}
function remember(){
 savedPlans[p.cls]=p;savedPlans.active=p.cls;savedPlans.autoPrereqs=autoPrereqs;
 try{localStorage.setItem(storageKey,JSON.stringify(savedPlans))}catch{}
 try{history.replaceState(null,'','#skills/'+encodePlan(p))}catch{}
}
const name=id=>skillClasses[p.cls].skills.find(x=>x.id===id)?.name||id;
function edges(skills){
 const m=new Map(skills.map(s=>[s.id,s])), coords=s=>[(s.col-.5)*100,s.row*100-50];
 return skills.flatMap(s=>s.pre.filter(id=>m.has(id)).map(id=>{
 const a=m.get(id),[ax,ay]=coords(a),[bx,by]=coords(s); const same=ay===by, on=Boolean(p.points[id]);
 let path=same?'M'+(ax+Math.sign(bx-ax)*32)+' '+ay+' L'+(bx-Math.sign(bx-ax)*33)+' '+by:
 'M'+ax+' '+(ay+29)+' L'+ax+' '+(ay+(by-ay)/2)+' L'+bx+' '+(ay+(by-ay)/2)+' L'+bx+' '+(by-31);
 return '<path d="'+path+'" class="skill-arrow '+(on?'skill-arrow-on':'')+'" marker-end="url(#'+(on?'arrow-lit':'arrow-dim')+')"/>';
 })).join('');
}
function grid(){
 let cls=skillClasses[p.cls],skills=cls.skills.filter(s=>s.tab===p.tab);
 let links='<svg class="skill-links" viewBox="0 0 300 600" preserveAspectRatio="none" aria-hidden="true"><defs><marker id="arrow-lit" markerWidth="5" markerHeight="5" refX="4" refY="2.5" orient="auto"><path d="M0 0L5 2.5L0 5z" fill="#d7ac6f"/></marker><marker id="arrow-dim" markerWidth="5" markerHeight="5" refX="4" refY="2.5" orient="auto"><path d="M0 0L5 2.5L0 5z" fill="#655b4e"/></marker></defs>'+edges(skills)+'</svg>';
 let rows=Array.from({length:6},(_,i)=>'<span class="tree-level" style="grid-row:'+(i+1)+'">Lv.<b>'+[1,6,12,18,24,30][i]+'</b></span>').join('');
 return '<div class="skill-board" style="--tree-hue:'+colors[p.cls]+'">'+links+'<div class="skill-levels">'+rows+'</div><div class="skill-grid">'+skills.map(s=>{
 const n=p.points[s.id]||0, attempt=planInvestment(p,s.id,autoPrereqs),block=attempt.message,locked=!!block&&!n, chosen=selected===s.id;
 const eligible=!block, needs=attempt.added.length>1;
 return '<div class="skill-cell '+(chosen?'selected':'')+' '+(locked?'locked':'')+' '+(n?'invested':'')+'" style="grid-column:'+s.col+';grid-row:'+s.row+'"><button type="button" class="skill-node" data-skill="'+s.id+'" title="'+esc(block||(needs?'선행 기술 포함 '+attempt.added.length+'포인트':'기술 +1'))+'" aria-label="'+esc(s.name)+' '+n+'포인트" aria-pressed="'+chosen+'" aria-describedby="skill-info"><span class="skill-icon">'+glyph(s)+'</span><span class="skill-rank">'+n+(gearBonus&&n?'+'+gearBonus:'')+'</span></button><span class="skill-label">'+esc(s.name)+'</span>'+(needs?'<small class="skill-cost">+'+attempt.added.length+'P</small>':'')+'<span class="skill-mini-controls"><button type="button" data-minus="'+s.id+'" aria-label="'+esc(s.name)+' 감소" '+(!n||(n===1&&cls.skills.some(x=>x.pre.includes(s.id)&&p.points[x.id]))?'disabled':'')+'>−</button><button type="button" data-plus="'+s.id+'" aria-label="'+esc(s.name)+' 증가" '+(!eligible?'disabled':'')+'>+</button></span></div>';
 }).join('')+'</div></div>';
}
function detail(){
 const cls=skillClasses[p.cls], s=cls.skills.find(x=>x.id===selected);
 if(!s)return '<div id="skill-info" class="skill-info">기술을 선택하세요.</div>';
 const n=p.points[s.id]||0, attempt=planInvestment(p,s.id,autoPrereqs), msg=attempt.message, dependent=cls.skills.filter(x=>x.pre.includes(s.id)&&p.points[x.id]);
 return '<div id="skill-info" class="skill-info"><div class="skill-inspect-head"><span class="skill-inspect-icon">'+glyph(s)+'</span><div><h3>'+esc(s.name)+'</h3><span>'+esc(s.en)+' · Lv.'+s.level+'</span></div></div><div class="skill-statline"><span>투자한 포인트</span><strong>'+n+' / 20</strong></div><div class="skill-statline"><span>장비 보너스 포함</span><strong>'+(n?n+gearBonus:0)+'</strong></div><div class="skill-statline"><span>현재 레벨 최대</span><strong>'+cap(p,s)+'</strong></div><div class="skill-req"><small>선행 기술</small><p>'+(s.pre.length?s.pre.map(id=>'<span class="req-label '+(p.points[id]?'met':'')+'">'+(p.points[id]?'✓ ':'○ ')+esc(name(id))+'</span>').join(' '):'없음')+'</p></div><div class="skill-btns"><button class="action" data-minus="'+s.id+'" '+(!n||(n===1&&dependent.length)?'disabled':'')+'>− 1</button><button class="action primary" data-plus="'+s.id+'" '+(msg?'disabled':'')+'>+ 1</button><button class="action" data-max="'+s.id+'" '+(msg?'disabled':'')+'>최대</button></div><p class="skill-state-note">'+esc(msg||(attempt.added.length>1?'선행 기술 포함 '+attempt.added.length+'포인트 사용':'투자 가능'))+'</p><a href="'+esc(s.source)+'" target="_blank" rel="noopener noreferrer">게임 기술 데이터 보기 ↗</a></div>';
}
function render(){
 if(!root)return;let cls=skillClasses[p.cls],left=budget(p)-spent(p),classScroll=root.querySelector('.class-chooser')?.scrollLeft||0;
 root.innerHTML='<div class="heading"><h1>스킬 트리 시뮬레이터</h1><p>8개 직업 · 240개 기술 · 선행 기술과 레벨 제한을 적용한 포인트 설계</p></div><div class="class-chooser" role="group" aria-label="직업 선택">'+classOrder.map(k=>[k,skillClasses[k]]).map(([k,v])=>'<button class="class-choice '+(p.cls===k?'active':'')+'" data-skill-class="'+k+'" aria-pressed="'+(p.cls===k)+'"><img class="class-portrait" src="'+imgs['class:'+k]+'" alt=""><b>'+v.name+'</b><small>'+v.en+'</small></button>').join('')+'</div><div class="skill-toolbar"><label>캐릭터 레벨 <input id="skill-char-level" type="number" min="1" max="99" value="'+p.level+'"></label><label>장비 모든 기술 + <input id="skill-gear-bonus" type="number" min="0" max="40" value="'+gearBonus+'"></label><div class="skill-points"><span>총 포인트 <b>'+budget(p)+'</b></span><span>사용 <b>'+spent(p)+'</b></span><span>남은 기술 포인트 <b class="point-left">'+left+'</b></span></div></div><div class="planner-options"><label class="planner-auto"><input type="checkbox" data-skill-auto '+(autoPrereqs?'checked':'')+'> 선행 기술 자동 투자</label><span class="planner-help">기술 아이콘을 누르면 +1 · − 버튼으로 회수</span><button type="button" class="action planner-reset" data-skill-reset>초기화</button></div><div class="skill-layout"><section class="diablo-frame"><header class="diablo-frame-title"><span>✦</span> '+esc(cls.name)+' 기술 <span>✦</span></header><div class="skill-feedback" role="status" aria-live="polite"><div><strong>'+esc(name(selected)||cls.name)+'</strong><span class="feedback-points">남은 '+left+'P</span></div><p>'+esc(notice||(left===0?'포인트를 모두 사용했어요. − 버튼으로 회수하거나 초기화하세요.':autoPrereqs?'원하는 기술을 선택하세요. 필요한 선행도 자동 투자됩니다.':'게임처럼 선행 기술부터 투자하세요.'))+'</p></div><div class="diablo-tree"><div class="diablo-tab-column" role="tablist" aria-label="기술 계열">'+cls.tabs.map((n,i)=>'<button role="tab" aria-selected="'+(p.tab===i+1)+'" class="diablo-tab '+(p.tab===i+1?'active':'')+'" data-skill-tab="'+(i+1)+'"><span>'+esc(n)+'</span><b>'+cls.skills.filter(s=>s.tab===i+1).reduce((a,s)=>a+(p.points[s.id]||0),0)+'</b></button>').join('')+'</div><div class="diablo-board-panel">'+grid()+'</div></div><div class="diablo-footer"><span>사용 가능 기술 포인트</span> <strong>'+left+'</strong><span>클릭/터치 +1 · − 버튼 또는 우클릭으로 회수</span></div></section><aside class="skill-sidebar">'+detail()+'<section class="skill-info"><h3>퀘스트 보너스</h3><small>악의 소굴 1 · 라다먼트 1 · 이주알 2</small><div class="quest-grid"><span></span><small>소굴</small><small>라다먼트</small><small>이주알</small>'+['보통','악몽','지옥'].map((x,d)=>'<strong>'+x+'</strong>'+[0,1,2].map(q=>'<label><input type="checkbox" data-quest="'+(3*d+q)+'" '+(p.quests&(1<<(3*d+q))?'checked':'')+' aria-label="'+x+' '+['악의 소굴','라다먼트','이주알'][q]+'"></label>').join('')).join('')+'</div><p class="gold">퀘스트 기술 포인트 +'+questPoints(p.quests)+'</p></section><div class="skill-info"><h3>빌드 관리</h3><div class="skill-btns"><button class="action" data-skill-reset>초기화</button><button class="action" data-skill-share>링크 복사</button></div><input class="skill-share-url" aria-label="공유용 링크" readonly value="'+esc(location.origin+location.pathname+'#skills/'+encodePlan(p))+'"><button class="action" data-skill-preset>극오염 포탑 예시 불러오기</button><p class="footnote">이 브라우저에 직업별로 저장됩니다. 예시 불러오기는 해당 직업의 계획을 교체합니다.</p></div></aside></div><div role="status" class="skill-notice '+(notice?'active':'')+'">'+esc(notice||'아이콘을 클릭하거나 터치해 포인트를 투자해 보세요.')+'</div><p class="footnote">배치는 게임 skilldesc, 요구 레벨과 선행은 skills 원본 데이터 기준. 240개 기술 아이콘은 실제 게임 그래픽입니다. Blizzard Entertainment 소유 · D2RDrops 출처. <a href="'+esc(cls.source)+'" target="_blank" rel="noopener noreferrer">직업별 데이터</a> · <a href="https://github.com/blizzhackers/d2data/tree/51e7826e67515f4a84583ebaa882339aeeb99758" target="_blank" rel="noopener noreferrer">원본 게임 테이블</a></p>';
 root.querySelector('.class-chooser').scrollLeft=classScroll;
}
function mutate(next,msg=''){
 if(next===p){notice=msg;render();return}
 p=next;notice=msg;remember();render();
}
function handleClick(e){
 let b=e.target.closest('button');if(!b)return;
 let ds=b.dataset;let id=Number(ds.skill??ds.plus??ds.minus??ds.max);
 if(ds.skillClass){remember();p=valid(savedPlans[ds.skillClass])?{...savedPlans[ds.skillClass]}:blank(ds.skillClass);selected=skillClasses[p.cls].skills.find(s=>s.tab===p.tab)?.id;notice='';remember();render();return}
 if(ds.skillTab){p={...p,tab:Number(ds.skillTab)};selected=skillClasses[p.cls].skills.find(s=>s.tab===p.tab)?.id;notice='';remember();render();return}
 if(Number.isFinite(id)&&id){
  selected=id;
  if(ds.minus!==undefined){const next=change(p,id,-1);mutate(next,next===p?'회수할 포인트가 없거나 먼저 후속 기술 포인트를 회수해야 합니다.':name(id)+' −1 · 현재 '+(next.points[id]||0)+'P');return}
  let next=p,added=[],failure='';
  for(let i=0;i<(ds.max!==undefined?20:1);i++){
   const attempt=planInvestment(next,id,autoPrereqs);
   if(attempt.message){failure=attempt.message;break}
   next=attempt.plan;added.push(...attempt.added)
  }
  if(next===p){mutate(p,failure||'투자할 수 없습니다.');return}
  const prereqs=added.filter(k=>k!==id),increment=(next.points[id]||0)-(p.points[id]||0);
  const message=name(id)+' +'+increment+' · 현재 '+next.points[id]+'P'+(prereqs.length?' · 선행 자동: '+prereqs.map(name).join(', '):'')+' · '+added.length+'P 사용';
  mutate(next,message);return;
 }
 if(ds.skillReset!==undefined){if(spent(p)>0&&!window.confirm('현재 직업의 투자한 포인트를 모두 초기화할까요?'))return;mutate({...p,points:{}},'초기화 완료');return}
 if(ds.skillPreset!==undefined){if(savedPlans.war&&spent(savedPlans.war)>0&&!window.confirm('악마술사의 저장된 계획을 포탑 예시로 교체할까요?'))return;remember();p=turretPreset();selected=376;notice='97레벨 포탑 예시를 불러왔습니다.';remember();render();return}
 if(ds.skillShare!==undefined){let input=root.querySelector('.skill-share-url');input.focus();input.select();if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(input.value).then(()=>{notice='링크 복사 완료';root.querySelector('.skill-notice').textContent=notice}).catch(()=>{notice='복사할 링크를 선택했습니다.';root.querySelector('.skill-notice').textContent=notice});else {notice='복사할 링크를 선택했습니다.';root.querySelector('.skill-notice').textContent=notice}}
}
function handleChange(e){
 const el=e.target, q=el.dataset.quest;
 if(el.dataset.skillAuto!==undefined){autoPrereqs=el.checked;notice=autoPrereqs?'필요한 선행 기술을 자동 투자합니다.':'게임처럼 선행 기술부터 투자합니다.';remember();render();return}
 if(el.id==='skill-char-level'){let n=Math.min(99,Math.max(1,Math.trunc(Number(el.value)||1))),next={...p,level:n};if(!valid(next)){notice='현재 투자한 기술을 유지하려면 더 높은 레벨이 필요합니다. 먼저 포인트를 회수하세요.';render();return}mutate(next);}
 if(el.id==='skill-gear-bonus'){gearBonus=Math.min(40,Math.max(0,Math.trunc(Number(el.value)||0)));render()}
 if(q!==undefined){let n=Number(q),next={...p,quests:el.checked?p.quests|(1<<n):p.quests&~(1<<n)};if(!valid(next)){notice='이미 사용한 포인트보다 퀘스트 보너스를 줄일 수 없습니다.';render();return}mutate(next);}
}
export function mountSkillPlanner(container){
 root=container;load();notice='';remember();render();
 root.addEventListener('click',handleClick);root.addEventListener('change',handleChange);
 root.addEventListener('pointerdown',e=>{lastPointer=e.pointerType||'mouse'});
 root.addEventListener('contextmenu',e=>{let b=e.target.closest('[data-skill]');if(b){e.preventDefault();if(lastPointer==='touch')return;selected=Number(b.dataset.skill);const n=change(p,selected,-1);mutate(n,n===p?'회수할 포인트가 없거나 후속 기술이 투자되어 있습니다.':'')}});
}
