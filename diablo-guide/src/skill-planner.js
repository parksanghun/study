import {skillClasses} from './skill-data.js';
import {blank,valid,spent,budget,cap,questPoints,questValue,reason,change,encodePlan,decodePlan,turretPreset} from './skill-model.js';
const storageKey='hell-archive-skill-plans-v1';
const esc=s=>String(s??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const colors={ama:'#8ebc73',sor:'#79b7df',nec:'#a98dbb',pal:'#e5cb87',bar:'#c78c65',dru:'#9ba977',ass:'#a9a2e2',war:'#ca7863'};
const glyphs={
  arrow:'<path d="M13 52L51 15m-18 3 18-3-3 18M19 39l7 7m-14-1 10 10"/>',
  bolt:'<path d="M37 7L15 35h16l-4 22 23-29H34z"/>',
  fire:'<path d="M35 6c1 14 16 19 16 31a19 19 0 0 1-38 0c0-10 9-16 9-24 5 7 6 10 7 14zM32 38c-3 6-8 11-2 16 9 1 12-9 2-16z"/>',
  ice:'<path d="M32 7v50M10 19l44 26M10 45l44-26M27 13l5 5 5-5M27 51l5-5 5 5M11 25l8-1-2-7M47 47l-2-7 8-1M17 47l2-7-8-1M53 25l-8-1 2-7"/>',
  skull:'<path d="M15 37C1 5 63 5 49 37l-8 7v10H23V44zM22 28h5v5h-5zM37 28h5v5h-5zM32 36l-3 4h6zM27 48h10"/>',
  sword:'<path d="M16 49l7 7m-1-15 9 9m-5-4L52 12l-3 13-25 25"/>',
  shield:'<path d="M12 14l20-6 20 6v19c0 11-9 20-20 25-11-5-20-14-20-25zM32 17v30M20 31h24"/>',
  horn:'<path d="M11 34L8 10l15 15 9-5 9 5 15-15-3 24-12 19H23zM21 35l8 3m6 0 8-3M28 47h8"/>',
  eye:'<path d="M7 32c15-21 35-21 50 0-15 21-35 21-50 0z"/><circle cx="32" cy="32" r="8"/>',
  spiral:'<path d="M54 34c4-21-33-31-42-9S34 55 47 37c8-11-16-21-21-9-4 9 8 12 12 7"/>',
  claws:'<path d="M10 48C11 26 20 13 24 10l-4 32M29 50c-1-19 4-32 9-41l1 30M45 48c-1-15 4-27 10-32l-3 27"/>',
  aura:'<circle cx="32" cy="32" r="14"/><circle cx="32" cy="32" r="24"/><path d="M32 5v11M32 48v11M5 32h11M48 32h11"/>',
  book:'<path d="M7 14h21l4 6 4-6h21v37H36l-4 4-4-4H7zM32 20v35M14 25h10m-10 10h10m16-10h10m-10 10h10"/>',
  blood:'<path d="M32 7c0 12 16 25 16 36a16 16 0 1 1-32 0c0-11 16-24 16-36zM26 43c0 4 2 7 5 8"/>',
  step:'<path d="M13 53c4-17 17-26 33-35m-13-4 18-2-4 18M7 33h15M11 20h12M22 47h11"/>',
  leaf:'<path d="M11 52C10 21 19 9 53 8c1 34-11 45-36 44M15 49L46 15m-25 28-1-15m12 4 15-3"/>',
  wave:'<path d="M6 36c9 0 8-15 18-15s8 19 18 19 9-11 16-11M6 48c9 0 8-15 18-15s8 19 18 19 9-11 16-11"/>',
  hand:'<path d="M18 50V30l-7-10 5-5 12 12V7h5v20h4V9h5v18h4V13h5v22l4-9 4 4-6 21-13 8H29z"/>'
};
function glyph(s){
 let n=s.key.toLowerCase();
 let type=/lightning|charged|thunder|electric|static|shock/.test(n)?'bolt':/fire|flame|meteor|blaze|hydra|inferno|apocalypse/.test(n)?'fire':/ice|frost|cold|blizzard|freezing|frozen|chill|shiver|glacial/.test(n)?'ice':/arrow|shot|strafe|javelin|throw|pierce/.test(n)?'arrow':/skel|bone|golem|corpse|revive|death|terror/.test(n)?'skull':/goatman|tainted|defiler|demon|wolf|bear|valkyrie|shadow/.test(n)?'horn':/blood|poison|venom|life tap|consume|engorge/.test(n)?'blood':/armor|shield|resist|ward|defiance|block|skin/.test(n)?'shield':/strike|slash|cleave|blade|sword|axe|mace|jab|bash|smite|zeal|sacrifice|attack|impale/.test(n)?'sword':/claw|tiger|dragon|fury/.test(n)?'claws':/mastery|master|telekinesis|siphon|purge|hex/.test(n)?'book':/sight|vision|penetrate|cloak|confuse/.test(n)?'eye':/aura|holy|conviction|fanatic|salvation|meditation|sigil|prayer/.test(n)?'aura':/teleport|warp|leap|speed|dodge|evade|avoid|charge/.test(n)?'step':/vine|leaf|oak|raven|poppy/.test(n)?'leaf':/wave|cry|shout|howl|orders|command/.test(n)?'wave':/vigor|warmth|blessed|find|sanctuary|cleansing/.test(n)?'hand':'spiral';
 return '<svg class="skill-art" viewBox="0 0 64 64" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">'+glyphs[type]+'</g></svg>';
}
let p=blank(), selected=null, notice='', gearBonus=0, savedPlans={};
let root=null;
function load(){
 try{savedPlans=JSON.parse(localStorage.getItem(storageKey)||'{}')||{}}catch{savedPlans={}}
 const fromURL=decodePlan(location.hash);
 if(fromURL)p=fromURL;
 else if(savedPlans.active&&valid(savedPlans[savedPlans.active]))p={...savedPlans[savedPlans.active]};
 else p=blank();
 selected=skillClasses[p.cls].skills.find(s=>s.tab===p.tab)?.id;
}
function remember(){
 savedPlans[p.cls]=p;savedPlans.active=p.cls;
 try{localStorage.setItem(storageKey,JSON.stringify(savedPlans))}catch{}
 history.replaceState(null,'','#skills/'+encodePlan(p));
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
 const n=p.points[s.id]||0,block=reason(p,s.id),locked=!!block&&!n, chosen=selected===s.id;
 const eligible=!block;
 return '<div class="skill-cell '+(chosen?'selected':'')+' '+(locked?'locked':'')+' '+(n?'invested':'')+'" style="grid-column:'+s.col+';grid-row:'+s.row+'"><button type="button" class="skill-node" data-skill="'+s.id+'" aria-label="'+esc(s.name)+' '+n+'포인트" aria-pressed="'+chosen+'" aria-describedby="skill-info"><span class="skill-icon">'+glyph(s)+'</span><span class="skill-rank">'+n+(gearBonus&&n?'+'+gearBonus:'')+'</span></button><span class="skill-label">'+esc(s.name)+'</span><span class="skill-mini-controls"><button type="button" data-minus="'+s.id+'" aria-label="'+esc(s.name)+' 감소" '+(!n?'disabled':'')+'>−</button><button type="button" data-plus="'+s.id+'" aria-label="'+esc(s.name)+' 증가" '+(!eligible?'disabled':'')+'>+</button></span></div>';
 }).join('')+'</div></div>';
}
function detail(){
 const cls=skillClasses[p.cls], s=cls.skills.find(x=>x.id===selected);
 if(!s)return '<div id="skill-info" class="skill-info">기술을 선택하세요.</div>';
 const n=p.points[s.id]||0, msg=reason(p,s.id), dependent=cls.skills.filter(x=>x.pre.includes(s.id)&&p.points[x.id]);
 return '<div id="skill-info" class="skill-info"><div class="skill-inspect-head"><span class="skill-inspect-icon">'+glyph(s)+'</span><div><h3>'+esc(s.name)+'</h3><span>'+esc(s.en)+' · Lv.'+s.level+'</span></div></div><div class="skill-statline"><span>투자한 포인트</span><strong>'+n+' / 20</strong></div><div class="skill-statline"><span>장비 보너스 포함</span><strong>'+(n?n+gearBonus:0)+'</strong></div><div class="skill-statline"><span>현재 레벨 최대</span><strong>'+cap(p,s)+'</strong></div><div class="skill-req"><small>선행 기술</small><p>'+(s.pre.length?s.pre.map(id=>'<span class="req-label '+(p.points[id]?'met':'')+'">'+(p.points[id]?'✓ ':'○ ')+esc(name(id))+'</span>').join(' '):'없음')+'</p></div><div class="skill-btns"><button class="action" data-minus="'+s.id+'" '+(!n||(n===1&&dependent.length)?'disabled':'')+'>− 1</button><button class="action primary" data-plus="'+s.id+'" '+(msg?'disabled':'')+'>+ 1</button><button class="action" data-max="'+s.id+'" '+(msg?'disabled':'')+'>최대</button></div><p class="skill-state-note">'+esc(msg||'투자 가능')+'</p><a href="'+esc(s.source)+'" target="_blank" rel="noopener noreferrer">게임 기술 데이터 보기 ↗</a></div>';
}
function render(){
 if(!root)return;let cls=skillClasses[p.cls],left=budget(p)-spent(p);
 root.innerHTML='<div class="heading"><h1>스킬 트리 시뮬레이터</h1><p>8개 직업 · 240개 기술 · 선행 기술과 레벨 제한을 적용한 포인트 설계</p></div><div class="class-chooser" role="group" aria-label="직업 선택">'+Object.entries(skillClasses).map(([k,v])=>'<button class="class-choice '+(p.cls===k?'active':'')+'" data-skill-class="'+k+'" aria-pressed="'+(p.cls===k)+'"><span style="--class-color:'+colors[k]+'">'+['⚔','✦','☠','♜','◆','❧','◈','☽'][Object.keys(skillClasses).indexOf(k)]+'</span><b>'+v.name+'</b><small>'+v.en+'</small></button>').join('')+'</div><div class="skill-toolbar"><label>캐릭터 레벨 <input id="skill-char-level" type="number" min="1" max="99" value="'+p.level+'"></label><label>장비 모든 기술 + <input id="skill-gear-bonus" type="number" min="0" max="40" value="'+gearBonus+'"></label><div class="skill-points"><span>총 포인트 <b>'+budget(p)+'</b></span><span>사용 <b>'+spent(p)+'</b></span><span>남은 기술 포인트 <b class="point-left">'+left+'</b></span></div></div><div class="skill-layout"><section class="diablo-frame"><header class="diablo-frame-title"><span>✦</span> '+esc(cls.name)+' 기술 <span>✦</span></header><div class="diablo-tree"><div class="diablo-tab-column" role="tablist" aria-label="기술 계열">'+cls.tabs.map((n,i)=>'<button role="tab" aria-selected="'+(p.tab===i+1)+'" class="diablo-tab '+(p.tab===i+1?'active':'')+'" data-skill-tab="'+(i+1)+'"><span>'+esc(n)+'</span><b>'+cls.skills.filter(s=>s.tab===i+1).reduce((a,s)=>a+(p.points[s.id]||0),0)+'</b></button>').join('')+'</div><div class="diablo-board-panel">'+grid()+'</div></div><div class="diablo-footer"><span>사용 가능 기술 포인트</span> <strong>'+left+'</strong><span>좌클릭 +1 · 우클릭 −1</span></div></section><aside class="skill-sidebar">'+detail()+'<section class="skill-info"><h3>퀘스트 보너스</h3><small>악의 소굴 1 · 라다먼트 1 · 이주알 2</small><div class="quest-grid"><span></span><small>소굴</small><small>라다먼트</small><small>이주알</small>'+['보통','악몽','지옥'].map((x,d)=>'<strong>'+x+'</strong>'+[0,1,2].map(q=>'<label><input type="checkbox" data-quest="'+(3*d+q)+'" '+(p.quests&(1<<(3*d+q))?'checked':'')+' aria-label="'+x+' '+['악의 소굴','라다먼트','이주알'][q]+'"></label>').join('')).join('')+'</div><p class="gold">퀘스트 기술 포인트 +'+questPoints(p.quests)+'</p></section><div class="skill-info"><h3>빌드 관리</h3><div class="skill-btns"><button class="action" data-skill-reset>초기화</button><button class="action" data-skill-share>링크 복사</button></div><input class="skill-share-url" aria-label="공유용 링크" readonly value="'+esc(location.origin+location.pathname+'#skills/'+encodePlan(p))+'"><button class="action" data-skill-preset>극오염 포탑 예시 불러오기</button><p class="footnote">이 브라우저에 직업별로 저장됩니다. 예시 불러오기는 해당 직업의 계획을 교체합니다.</p></div></aside></div><div role="status" class="skill-notice '+(notice?'active':'')+'">'+esc(notice||'기술을 클릭해 포인트를 직접 투자해 보세요.')+'</div><p class="footnote">배치는 게임 skilldesc, 요구 레벨과 선행은 skills 원본 데이터 기준. 그래픽은 웹용 자체 제작 아이콘입니다. <a href="'+esc(cls.source)+'" target="_blank" rel="noopener noreferrer">직업별 데이터</a> · <a href="https://github.com/blizzhackers/d2data/tree/51e7826e67515f4a84583ebaa882339aeeb99758" target="_blank" rel="noopener noreferrer">원본 게임 테이블</a></p>';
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
 if(Number.isFinite(id)&&id){selected=id;if(ds.minus!==undefined)mutate(change(p,id,-1),(p.points[id]||0)===1&&skillClasses[p.cls].skills.some(s=>s.pre.includes(id)&&p.points[s.id])?'먼저 후속 기술 포인트를 회수하세요.':'');else if(ds.max!==undefined){let next=p;for(let i=0;i<20;i++){const n=change(next,id,1);if(n===next)break;next=n}mutate(next);}else mutate(change(p,id,1),reason(p,id)||'');return}
 if(ds.skillReset!==undefined){if(spent(p)>0&&!window.confirm('현재 직업의 투자한 포인트를 모두 초기화할까요?'))return;mutate({...p,points:{}},'초기화 완료');return}
 if(ds.skillPreset!==undefined){if(savedPlans.war&&spent(savedPlans.war)>0&&!window.confirm('악마술사의 저장된 계획을 포탑 예시로 교체할까요?'))return;remember();p=turretPreset();selected=376;notice='97레벨 포탑 예시를 불러왔습니다.';remember();render();return}
 if(ds.skillShare!==undefined){let input=root.querySelector('.skill-share-url');input.focus();input.select();if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(input.value).then(()=>{notice='링크 복사 완료';root.querySelector('.skill-notice').textContent=notice}).catch(()=>{notice='복사할 링크를 선택했습니다.';root.querySelector('.skill-notice').textContent=notice});else {notice='복사할 링크를 선택했습니다.';root.querySelector('.skill-notice').textContent=notice}}
}
function handleChange(e){
 const el=e.target, q=el.dataset.quest;
 if(el.id==='skill-char-level'){let n=Math.min(99,Math.max(1,Math.trunc(Number(el.value)||1))),next={...p,level:n};if(!valid(next)){notice='현재 투자한 기술을 유지하려면 더 높은 레벨이 필요합니다. 먼저 포인트를 회수하세요.';render();return}mutate(next);}
 if(el.id==='skill-gear-bonus'){gearBonus=Math.min(40,Math.max(0,Math.trunc(Number(el.value)||0)));render()}
 if(q!==undefined){let n=Number(q),next={...p,quests:el.checked?p.quests|(1<<n):p.quests&~(1<<n)};if(!valid(next)){notice='이미 사용한 포인트보다 퀘스트 보너스를 줄일 수 없습니다.';render();return}mutate(next);}
}
export function mountSkillPlanner(container){
 root=container;load();notice='';remember();render();
 root.addEventListener('click',handleClick);root.addEventListener('change',handleChange);
 root.addEventListener('contextmenu',e=>{let b=e.target.closest('[data-skill]');if(b){e.preventDefault();selected=Number(b.dataset.skill);const n=change(p,selected,-1);mutate(n,n===p?'회수할 포인트가 없거나 후속 기술이 투자되어 있습니다.':'')}});
}
