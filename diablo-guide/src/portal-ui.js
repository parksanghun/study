import {barbLevelingStages,barbLevelingGear} from './barb-leveling.js?v=barb-leveling-20270101';
import {tripleRoles,triplePlans} from './triple-guide.js?v=waterbear-20270102';
import {buildSkillGroups} from './build-skill-groups.js?v=waterbear-20270102';
import {turretPreset,hybridPreset,bowPreset} from './skill-model.js?v=waterbear-20270102';
import {bowPoints,bowBindPoints,bowGear,bowSections} from './bow-guide.js?v=waterbear-20270102';
import {hybridGear,hybridSections,hybridPoints,obsessionFcr,obsessionGear,obsessionNotes} from './hybrid-guide.js?v=full-runes-20270101';
import {skillClasses} from './skill-data.js?v=waterbear-20270102';
import {skillArt} from './icons.js?v=leveling-20270101';
import {items,builds,runewords,runeN,runeK} from './data.js?v=waterbear-20270102';
import {imgs} from './icons.js?v=leveling-20270101';
import {articles,farmRoutes,upgradePaths,seasonURL} from './guide-content.js?v=waterbear-20270102';
import {runeRequirements,cleanWorkshop,countValue,stepCount,enoughStock} from './workshop.js?v=full-runes-20270101';
export const esc=s=>String(s??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const pic=(k,cl='')=>imgs[k]?'<img src="'+imgs[k]+'" class="'+cl+'" alt="" loading="lazy">':'';
const link=(url,label)=>'<a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(label)+' ↗</a>';
const section=(t,desc)=>'<div class="heading"><h1>'+esc(t)+'</h1><p>'+esc(desc)+'</p></div>';
const mini=(i,type)=>'<button class="related-mini" data-open-button="'+type+'|'+i.id+'">'+pic(i.img)+'<span><b>'+esc(i.n)+'</b><small>'+esc(i.en)+'</small></span><span aria-hidden="true">›</span></button>';
export const guideCard=a=>'<article class="card guide-card" tabindex="0" data-article-open="'+a.id+'"><div class="cardhead"><span class="badge gray">'+esc(a.category)+'</span>'+pic(a.art)+'</div><h3>'+esc(a.title)+'</h3><div class="sub">'+esc(a.en)+'</div><p>'+esc(a.summary)+'</p><div class="cardfoot">'+esc(a.tag)+'</div><button class="action mini" data-article="'+a.id+'">가이드 읽기 ›</button></article>';
export function hubHome(){
 const tiles=[['builds','class:war','직업별 빌드',builds.length+'개 세팅과 장비별 성장 단계'],['items','item:griffon','아이템 도감',items.length+'개 아이템 · 핵심 가변 옵션'],['runewords','rw:Grief','룬워드 도감',runewords.length+'개 제작법 · 베이스'],['workshop','rune:Jah','제작 재료 계산기','여러 룬워드의 필요·부족 룬 계산'],['bosses','item:torch','보스·파밍','목표별 '+farmRoutes.length+'개 사냥 동선'],['leveling','class:bar','레벨별 사냥터','1~99레벨 사냥터 · 추천 장비'],['guides','rw:Eternity','실전 가이드',articles.length+'개 주제 · 패치·거래·용병']];
 return '<section class="portal-dash"><div class="portal-section-head"><h2>무엇을 준비할까요?</h2><small>주요 콘텐츠 바로가기</small></div><div class="portal-tiles">'+tiles.map(([r,art,t,s])=>'<button class="portal-tile" data-route="'+r+'">'+pic(art)+'<span><strong>'+esc(t)+'</strong><small>'+esc(s)+'</small></span><i>›</i></button>').join('')+'</div></section><section class="season-strip">'+pic('rw:Eternity')+'<div><span class="badge">3.4 · 래더 16시즌</span><h3>신규 영원 활 제작 및 래더 변경 사항</h3><p>RotW 래더/오프라인 변경과 스탠 기존 아이템을 구별하세요.</p></div><button class="action" data-article="season34">패치 핵심 보기</button></section>';
}
export function guidePage(query='',category='전체'){
 const categories=['전체',...new Set(articles.map(a=>a.category))];
 const q=query.toLowerCase().trim(), matching=articles.filter(a=>(category==='전체'||a.category===category)&&(!q||[a.title,a.en,a.category,a.summary,...a.sections.flat()].join(' ').toLowerCase().includes(q)));
 return section('실전 가이드','게임 원리를 파밍·거래·세팅에 연결합니다. 출처와 적용 모드를 확인하세요.')+'<div class="filter portal-filter"><input id="guidequery" placeholder="가이드 검색" aria-label="가이드 검색" value="'+esc(query)+'">'+categories.map(c=>'<button class="chip '+(category===c?'active':'')+'" data-guide-cat="'+esc(c)+'">'+esc(c)+'</button>').join('')+'</div><p class="result-count">'+matching.length+'개 가이드</p><div class="grid">'+matching.map(guideCard).join('')+'</div>'+(matching.length?'':'<div class="empty">검색 결과가 없습니다.</div>');
}
// Exact hard-point plans render all three actual game tabs, including an empty category.
const groupSkillIcon=s=>{const a=skillArt[s.id];return a?'<span class="hybrid-skill-icon" aria-hidden="true" style="background-image:url(./src/art/skills-'+a[0]+'.webp);background-position:'+(a[1]*20)+'% '+(a[2]*25)+'%"></span>':''};
export function pointGroups(cls,pts){
 const c=skillClasses[cls];
 return '<div class="skill-tab-groups">'+c.tabs.map((tab,j)=>{
  const list=c.skills.filter(s=>s.tab===j+1&&pts[s.id]),total=list.reduce((n,s)=>n+pts[s.id],0);
  return '<section class="skill-tab-group" data-guide-skill-tab="'+(j+1)+'"><div class="guide-tab-head"><h3>'+esc(tab)+'</h3><span>'+total+' P</span></div>'+(list.length?'<div class="hybrid-skill-grid">'+list.map(s=>'<div class="hybrid-skill">'+groupSkillIcon(s)+'<div><b>'+esc(s.name)+'</b><small>'+esc(s.en)+'</small></div><strong>'+pts[s.id]+'</strong></div>').join('')+'</div>':'<p class="muted skill-tab-empty">투자 없음</p>')+'</section>';
 }).join('')+'</div>';
}
export function buildSkillSummary(b){
 const cls=Object.keys(skillClasses).find(k=>skillClasses[k].name===b.cls);
 const exact={ 'warlock-tainted':()=>turretPreset(), 'warlock-tainted-abyss':()=>hybridPreset(), 'warlock-bane':()=>bowPreset() }[b.id];
 if(exact)return '<div class="card">'+pointGroups(cls,exact().points)+'<p class="footnote">'+(b.id==='warlock-bane'?'악마 속박 20 기본형 · 15 비교형은 위 상세 카드 참조.':b.id==='warlock-tainted-abyss'?'97레벨 108P · 98~99레벨 2P는 피의 맹세 또는 독기 볼트 선택.':'97레벨 108P 예시.')+'</p></div>';
 const groups=buildSkillGroups[b.id];
 if(!cls||!groups)return '<div class="card">'+b.skills.map(s=>'<div class="listline">'+esc(s)+'</div>').join('')+'</div>';
 return '<div class="card skill-tab-groups">'+skillClasses[cls].tabs.map((tab,j)=>'<section class="skill-tab-group" data-guide-skill-tab="'+(j+1)+'"><div class="guide-tab-head"><h3>'+esc(tab)+'</h3><span>투자 방향</span></div>'+((groups[j+1]||[]).length?groups[j+1].map(t=>'<div class="listline">'+esc(t)+'</div>').join(''):'<p class="muted skill-tab-empty">별도 추천 없음 · 필요 선행은 시뮬레이터 확인</p>')+'</section>').join('')+'<p class="footnote">표기된 수치는 기존 가이드의 추천 투자량입니다. 미지정 포인트 및 선행은 시뮬레이터에서 확인하세요.</p></div>';
}
const tripleGearRows=rows=>'<div class="hybrid-gear">'+rows.map(([slot,n,desc,art])=>'<article class="card hybrid-gear-row">'+pic(art)+'<div><small>'+esc(slot)+'</small><h3>'+esc(n)+'</h3><p>'+esc(desc)+'</p></div></article>').join('')+'</div>';
export function tripleDetails(){
 return '<section class="card"><div class="metrics"><div class="metric"><span>폭활 관통</span><strong>99%</strong></div><div class="metric"><span>본체 패캐</span><strong>75%</strong></div><div class="metric"><span>포인트</span><strong>101P × 3</strong></div></div><div class="triple-jump">'+tripleRoles.map(r=>'<button type="button" class="action" data-party-jump="'+r.id+'">'+pic(r.art)+'<span>'+esc(r.label)+'</span></button>').join('')+'</div></section>'+tripleRoles.map(r=>{const p=triplePlans[r.id];return '<section class="party-role" id="'+r.id+'"><div class="detailhero">'+pic(r.art)+'<div><span class="badge">3클라 파티</span><h2>'+esc(r.label)+'</h2><p>'+esc(r.role)+'</p></div></div><div class="portal-section-head"><h2>장비 세팅</h2><small>실제 게임 대표 이미지</small></div>'+tripleGearRows(r.gear)+'<div class="portal-section-head"><h2>스킬 트리 · 계열별</h2><small>90레벨 · 101P · 퀘스트 +12</small></div><div class="card">'+pointGroups(p.cls,p.points)+'<div class="actions"><button class="action primary" data-party-plan="'+r.id+'">'+esc(p.label)+' 101P 불러오기</button></div><p class="footnote">해당 직업의 저장 계획만 확인 후 교체됩니다.</p></div><p class="callout">'+esc(r.notes)+'</p></section>'}).join('');
}
export function barbLevelingDetails(){
 const sum=p=>Object.values(p.points).reduce((a,b)=>a+b,0);
 const budget=p=>p.lv-1+(p.q===511?12:p.q===7?4:0);
 const share=p=>'#skills/bar/3/'+p.lv+'/'+p.q+'/'+Object.entries(p.points).map(([id,n])=>id+':'+n).join(',');
 return '<div class="actions"><button class="action" data-route="leveling">전체 레벨별 사냥터 보기</button><button class="action" data-article="bowlock-triple">3클라 파티 세팅</button></div><div class="portal-section-head"><h2>레벨별 육성 순서</h2><small>인챈 지원 · 실제 스킬 아이콘 · 투자 예시</small></div><div class="article-content">'+barbLevelingStages.map(p=>'<section class="card"><div class="detailhero">'+pic(p.art)+'<div><span class="badge">Lv. '+p.lv+' · '+sum(p)+'/'+budget(p)+'P</span><h2>'+esc(p.title)+'</h2><p>'+esc(p.zone)+'</p></div></div><div class="level-route"><div><b>장비</b><p>'+esc(p.gear)+'</p></div><div><b>스킬 투자</b><p>'+esc(p.skills)+'</p></div><div><b>스킬 포인트 기준</b><p>직접 투자 '+sum(p)+'P · 퀘스트 '+(p.q===511?'+12':p.q===7?'+4':'+0')+' 기준. 남은 '+(budget(p)-sum(p))+'P는 보관 가능.</p></div></div><details '+(p.lv===21?'open':'')+'><summary class="action">계열별 스킬 투자량 보기 · '+sum(p)+'P</summary><div class="card">'+pointGroups('bar',p.points)+'</div></details><div class="actions"><a class="action primary" href="'+esc(share(p))+'">Lv. '+p.lv+' 스킬 시뮬레이터 열기</a></div></section>').join('')+'</div><div class="portal-section-head"><h2>최종 함성바바 장비</h2><small>동일 슬롯은 대안 · 가성비 우선</small></div>'+tripleGearRows(barbLevelingGear);
}

export function articlePage(id){
 const a=articles.find(a=>a.id===id);
 if(!a)return section('가이드 없음','요청한 가이드를 찾지 못했습니다.')+'<button class="action" data-route="guides">가이드 목록</button>';
 return '<div class="actions"><button class="action" data-return="guides">‹ 이전 가이드</button></div><div class="detailhero">'+pic(a.art)+'<div><span class="badge">'+esc(a.category)+'</span><h1>'+esc(a.title)+'</h1><p>'+esc(a.en)+'</p></div></div><p class="callout">'+esc(a.summary)+'</p>'+(a.id==='barb-leveling'?barbLevelingDetails():a.id==='leveling'?'<div class="actions"><button class="action primary" data-route="leveling">레벨 선택 · 사냥터 및 추천 장비 보기</button></div>':a.id==='bowlock-triple'?tripleDetails():a.id==='bowlock-p8'?'<div class="actions"><button class="action primary" data-article="bowlock-triple">3클라 폭활 + 인챈소서 + 함성바바 세팅 보기</button><button class="action" data-open-button="build|warlock-bane">계열별 스킬트리 보기</button></div>':'')+'<div class="article-content">'+a.sections.map(([t,b],i)=>'<section class="card article-block"><span class="article-number">0'+(i+1)+'</span><div><h2>'+esc(t)+'</h2><p>'+esc(b)+'</p></div></section>').join('')+'</div>'+(a.related.length?'<h2 class="portal-subhead">관련 세팅·아이템</h2><div class="related-grid">'+a.related.map(([type,id])=>{const it=(type==='item'?items:builds).find(x=>x.id===id);return it?mini(it,type):''}).join('')+'</div>':'')+'<section class="card article-sources"><h3>검증 자료</h3>'+a.links.map(([u,n])=>'<p>'+link(u,n)+'</p>').join('')+'<small>내용 점검: '+esc(['bowlock-p8','bowlock-triple','leveling','barb-leveling'].includes(a.id)?'2027-01-01':'2026-12-28')+' · 사이트의 정리/권장 방향이며 실제 플레이 결과를 보장하지 않습니다.</small></section>';
}
export function farmExplorer(goal='전체'){
 const goals=['전체',...new Set(farmRoutes.flatMap(f=>f.goals))],list=farmRoutes.filter(f=>goal==='전체'||f.goals.includes(goal));
 return '<div class="portal-section-head"><h2>목표별 파밍 동선</h2><small>확률 미표기 · 조건별 비교</small></div><div class="filter">'+goals.map(g=>'<button class="chip '+(goal===g?'active':'')+'" data-farm-goal="'+esc(g)+'">'+esc(g)+'</button>').join('')+'</div><div class="farm-grid">'+list.map(f=>'<article class="card farm-card"><div class="farm-head">'+pic(f.art)+'<div><span class="badge gray">'+esc(f.act)+'</span><h3>'+esc(f.n)+'</h3><small>'+esc(f.en)+'</small></div></div><div class="farm-goals">'+f.goals.map(g=>'<span class="pill">'+esc(g)+'</span>').join('')+'</div><dl><dt>이동 경로</dt><dd>'+esc(f.route)+'</dd><dt>추천</dt><dd>'+esc(f.recommend)+'</dd></dl><p>'+esc(f.notes)+'</p>'+link(f.url,'참고 자료')+'</article>').join('')+'</div>';
}
export function buildPath(b){
 const path=upgradePaths[b.id];
 return path?'<div class="portal-section-head"><h2>성장 단계별 장비 방향</h2><small>동일 부위 장비는 대안</small></div><div class="build-path">'+path.map(([tag,note,why],i)=>'<article class="card"><span class="badge">'+(i+1)+'단계 · '+esc(tag)+'</span><h3>'+esc(note)+'</h3><p>'+esc(why)+'</p></article>').join('')+'</div>':'';
}
const CHECKS='hell-archive-build-check-v1';
function checks(){try{return JSON.parse(localStorage.getItem(CHECKS)||'{}')||{}}catch{return {}}}
export function checklist(b){
 if(!b.gear.length)return '';
 const state=checks(), selected=Array.isArray(state[b.id])?state[b.id]:[];
 return '<section class="card build-check"><div class="portal-section-head"><h2>내 장비 체크리스트</h2><small>'+b.gear.filter(k=>selected.includes(k)).length+'/'+b.gear.length+'개 확인</small></div><p>구매 후보와 대체 장비 중 확인한 항목을 체크하세요. 필수 동시 장착 목록이 아닙니다.</p><div class="checklist-grid">'+b.gear.map(k=>{const i=items.find(x=>x.id===k);return '<label class="check-row"><input type="checkbox" data-gear-build="'+b.id+'" data-gear-item="'+k+'" '+(selected.includes(k)?'checked':'')+'>'+pic(i.img)+'<span>'+esc(i.n)+'<small>'+esc(i.en)+'</small></span></label>'}).join('')+'</div></section>';
}
export function toggleCheck(build,id,checked){const current=checks(),b=builds.find(x=>x.id===build);if(!b?.gear.includes(id))return;const s=new Set(Array.isArray(current[build])?current[build]:[]);if(checked)s.add(id);else s.delete(id);current[build]=[...s];try{localStorage.setItem(CHECKS,JSON.stringify(current))}catch{}}
const WORK='hell-archive-workshop-v1';
let workshop=(()=>{try{return cleanWorkshop(JSON.parse(localStorage.getItem(WORK)||'{}'))}catch{return cleanWorkshop({})}})();
export function rememberWorkshop(){try{localStorage.setItem(WORK,JSON.stringify(workshop))}catch{}}
export function setRecipe(en,n){if(!runewords.some(w=>w.en===en))return;const k=countValue(n);if(k)workshop.picks[en]=k;else delete workshop.picks[en];rememberWorkshop()}
export function setStock(r,n){if(!runeN.includes(r))return;const k=countValue(n);if(k)workshop.stock[r]=k;else delete workshop.stock[r];rememberWorkshop()}
export function addRecipe(en){setRecipe(en,stepCount(workshop.picks[en],1))}
export function changeRecipe(en,d){setRecipe(en,stepCount(workshop.picks[en],d))}
export function changeStock(r,d){setStock(r,stepCount(workshop.stock[r],d))}
export function fillRune(r){const row=runeRequirements(workshop.picks,workshop.stock).rows.find(x=>x.r===r);if(row)setStock(r,enoughStock(row.owned,row.need))}
export function recipeCount(en){return countValue(workshop.picks[en])}
export function workshopCount(){return Object.values(workshop.picks).reduce((a,b)=>a+b,0)}
export function workshopReset(){workshop.picks={};rememberWorkshop()}
const stepper=(type,key,n,label,min=0)=>'<div class="quantity-stepper"><button type="button" data-'+type+'-step="'+esc(key)+'" data-delta="-1" aria-label="'+esc(label)+' 감소" '+(n<=min?'disabled':'')+'>−</button><input type="number" min="'+min+'" max="999" inputmode="numeric" data-'+type+'="'+esc(key)+'" aria-label="'+esc(label)+'" value="'+n+'"><button type="button" data-'+type+'-step="'+esc(key)+'" data-delta="1" aria-label="'+esc(label)+' 증가" '+(n>=999?'disabled':'')+'>+</button></div>';
let missingOnly=false;
export function toggleMissingOnly(){missingOnly=!missingOnly}
export function missingRuneText(){const r=runeRequirements(workshop.picks,workshop.stock);return r.rows.filter(x=>x.missing>0).map(x=>runeK[runeN.indexOf(x.r)]+' ('+x.r+') × '+x.missing).join('\n')}
export function workshopResults(){
 const r=runeRequirements(workshop.picks,workshop.stock);
 const visible=r.rows.filter(x=>!missingOnly||x.missing>0);
 return '<div class="metrics"><div class="metric"><span>제작 개수</span><strong>'+workshopCount()+'</strong></div><div class="metric"><span>총 필요 룬</span><strong>'+r.total+'개</strong></div><div class="metric"><span>부족 룬</span><strong>'+r.missing+'개</strong></div><div class="metric"><span>부족 룬 HRV 환산</span><strong>'+r.missingValue.toFixed(2)+' Ist</strong></div></div>'+(r.rows.length?'<div class="workshop-help"><span>− / +로 조절하고, 보유한 수량이 충분하면 <b>필요량</b>을 눌러 입력하세요.</span><div class="workshop-filters"><button type="button" class="action mini" data-missing-only aria-pressed="'+missingOnly+'">'+(missingOnly?'✓ 부족한 룬만':'부족한 룬만 보기')+'</button><button type="button" class="action mini" data-copy-missing '+(r.missing?'':'disabled')+'>부족 룬 목록 복사</button></div></div><div class="tablewrap workshop-table"><table><thead><tr><th>룬</th><th>필요</th><th>보유 수량</th><th>부족</th></tr></thead><tbody>'+visible.map(x=>'<tr class="'+(!x.missing?'rune-ready':'')+'"><td class="stock-name">'+pic('rune:'+x.r,'runeimg')+' <span>'+runeK[runeN.indexOf(x.r)]+' <small>'+x.r+'</small></span></td><td class="stock-need"><span class="mobile-value-label">필요</span><b>'+x.need+'</b></td><td class="stock-controls">'+stepper('stock',x.r,x.owned,x.r+' 보유 수량')+'<button type="button" class="action mini stock-fill" data-fill-rune="'+x.r+'" '+(!x.missing||x.owned>=999?'disabled':'')+'>'+(!x.missing?'✓ 충족':'필요량')+'</button></td><td class="stock-missing '+(x.missing?'shortfall':'gold')+'"><span class="mobile-value-label">부족</span><b>'+x.missing+'</b></td></tr>').join('')+'</tbody></table>'+(visible.length?'':'<div class="empty">필요한 룬을 모두 확보했어요.</div>')+'</div>':'<div class="empty">위에서 만들 룬워드를 추가하면 필요한 룬이 계산됩니다.</div>')+'<p class="footnote">HRV는 12/27 저장된 상대 지표이며 실거래가가 아닙니다. 보유 룬은 수동 입력이고 상위 룬 조합·보석 비용은 계산하지 않습니다.</p>';
}
const rwNorm=s=>String(s).normalize('NFKC').toLowerCase().replace(/\s/g,'');
export function recipeChoices(q=''){
 const term=rwNorm(q);
 return runewords.filter(w=>!term||rwNorm(w.n+' '+w.en+' '+w.alias+' '+w.r+' '+w.k+' '+w.allowedBase).includes(term)).map(w=>'<option value="'+esc(w.en)+'">'+esc(w.n+' · '+w.en)+'</option>').join('');
}
let recipeQuery='', selectedRecipe='';
export function updateRecipeQuery(q){recipeQuery=String(q);const select=document.querySelector('#recipe-picker');if(select){select.innerHTML=recipeChoices(recipeQuery);if([...select.options].some(o=>o.value===selectedRecipe))select.value=selectedRecipe;else selectedRecipe=select.value;document.querySelector('[data-add-recipe]').disabled=!select.value}}
export function selectRecipe(en){selectedRecipe=en}
export function workshopPage(){
 const choices=recipeChoices(recipeQuery);
 const list=Object.entries(workshop.picks).map(([en,n])=>{const w=runewords.find(x=>x.en===en);return '<article class="recipe-row">'+pic(w.img)+'<div class="recipe-info"><strong>'+esc(w.n)+' <small>'+esc(w.en)+'</small></strong><p>'+esc(w.r)+' · '+esc(w.base)+'</p></div>'+stepper('recipe',en,n,w.n+' 제작 수량',1)+'<button class="action mini" data-remove-recipe="'+esc(en)+'">삭제</button></article>'}).join('');
 const quick=['Obsession','Infinity','Enigma','Call to Arms','Spirit','Cure','Grief','Insight'];
 return section('룬워드 제작 재료 계산기','장비를 추가하고 +/− 또는 필요량 버튼으로 빠르게 재료를 맞추세요.')+'<div class="card workshop-picker"><div class="workshop-popular"><strong>자주 만드는 룬워드</strong><div class="quick-recipes">'+quick.map(en=>{const w=runewords.find(w=>w.en===en);return '<button type="button" class="chip quick-recipe" data-quick-recipe="'+esc(en)+'">'+pic(w.img)+'<span>'+esc(w.n)+'</span><b>+'+ (recipeCount(en)?' · '+recipeCount(en):'')+'</b></button>'}).join('')+'</div></div><label>이름 검색 <input id="recipe-query" placeholder="예: 무한, Spirit, Ber" aria-label="룬워드 이름 검색" value="'+esc(recipeQuery)+'"></label><label>제작할 룬워드<select id="recipe-picker" aria-label="룬워드 선택">'+choices.replace('value="'+esc(selectedRecipe)+'"','value="'+esc(selectedRecipe)+'" selected')+'</select></label><button class="action primary" data-add-recipe '+(!choices?'disabled':'')+'>추가 +</button><button class="action" data-reset-recipes>제작 목록 비우기</button></div><div class="recipe-list">'+(list||'<p class="muted">예: 무한 1개, 소집 1개, 영혼 2개</p>')+'</div><div id="workshop-results">'+workshopResults()+'</div><p class="callout warning">3.4에서 신규 업데이트된 룬워드는 RotW 래더·오프라인 등 모드 조건 확인 후 제작하세요. '+link(seasonURL,'공식 패치')+'</p>';
}

function obsessionDetails(){
 const min=obsessionFcr.reduce((n,r)=>n+r[1],0),max=obsessionFcr.reduce((n,r)=>n+r[2],0);
 return '<section id="obsession-hybrid" class="obsession-variant"><div class="portal-section-head"><h2>세팅 B · 집착 + 샤코 하이브리드</h2><small>125패캐 · 기존 무한은 2막 용병</small></div><div class="card"><span class="badge">샤코 사용 · 레어 투구 구매 불필요</span><div class="metrics"><div class="metric"><span>본체 패캐</span><strong>'+min+'~'+max+'%</strong></div><div class="metric"><span>오염된 자 / 심연 예시</span><strong>45 / 45</strong></div><div class="metric"><span>시전 구간</span><strong>9프레임</strong></div></div><div class="obsession-fcr">'+obsessionFcr.map(([n,a,b,art])=>'<div class="obsession-fcr-row">'+pic(art)+'<span>'+esc(n)+'</span><strong>'+a+(a!==b?'~'+b:'')+'%</strong></div>').join('')+'</div><p>고서 최저 20패캐도 125 달성. 투구·목걸이·반지에 패캐를 챙길 필요가 없습니다.</p></div><div class="portal-section-head"><h2>집착 세팅 · 부위별 장비</h2><small>세팅 A와 서로 다른 조합</small></div><div class="hybrid-gear">'+obsessionGear.map(([slot,n,desc,art])=>'<article class="card hybrid-gear-row">'+pic(art)+'<div><small>'+esc(slot)+'</small><h3>'+esc(n)+'</h3><p>'+esc(desc)+'</p></div></article>').join('')+'</div><div class="card obsession-recipe"><h3>집착 제작 · 6소켓 지팡이</h3><div class="rune-row">'+['Zod','Ist','Lem','Lum','Io','Nef'].map(r=>'<span class="rune-tile">'+pic('rune:'+r,'runeimg')+'<small>'+r+'</small></span>').join('')+'</div><p>조드 → 이스트 → 렘 → 룸 → 이오 → 네프 (순서 고정). 워 스태프 / 룬 스태프 / 아콘 스태프의 정확한 6소켓 확인.</p><button class="action mini" data-workshop-add="Obsession">제작 재료 계산기에 추가 +</button></div><div class="article-content">'+obsessionNotes.map(([t,b],i)=>'<section class="card article-block"><span class="article-number">B'+(i+1)+'</span><div><h2>'+esc(t)+'</h2><p>'+esc(b)+'</p></div></section>').join('')+'</div></section>';
}
export function hybridDetails(){
 return '<div class="portal-section-head"><h2>세팅 A · 본체 무한 / 기존 투자 재사용</h2><small>3.4 · P8 설계 예시</small></div><div class="hybrid-gear">'+hybridGear.map(([slot,n,desc,art])=>'<article class="card hybrid-gear-row">'+pic(art)+'<div><small>'+esc(slot)+'</small><h3>'+esc(n)+'</h3><p>'+esc(desc)+'</p></div></article>').join('')+'</div>'+obsessionDetails()+'<div class="portal-section-head"><h2>97레벨 스킬 배분</h2><small>직접 투자 108P · 퀘스트 +12</small></div><div class="card">'+pointGroups('war',hybridPoints)+'<div class="actions"><button class="action primary" data-hybrid-plan>108P 스킬트리 불러오기</button></div><p class="footnote">기존 투자 계획은 확인 후 교체됩니다. 기술별 시너지 수치는 시뮬레이터에서 확인할 수 있습니다.</p></div><div class="portal-section-head"><h2>5단계 전령 실전 운용</h2></div><div class="article-content">'+hybridSections.map(([t,b],i)=>'<section class="card article-block"><span class="article-number">'+String(i+1).padStart(2,'0')+'</span><div><h2>'+esc(t)+'</h2><p>'+esc(b)+'</p></div></section>').join('')+'</div>';
}

export function bowDetails(){
 const plan=(pts,heading,btn,label)=>'<div class="portal-section-head"><h2>'+esc(heading)+'</h2><small>90레벨 · 101P · 퀘스트 +12</small></div><div class="card">'+pointGroups('war',pts)+'<div class="actions"><button class="action primary" data-bow-plan="'+btn+'">'+esc(label)+'</button></div><p class="footnote">기존 계획을 교체하기 전 확인합니다.</p></div>';
 return '<div class="actions"><button class="action primary" data-article="bowlock-triple">3클라 인챈 폭활 · 함성바바 · 인챈소서 가이드</button><button class="action" data-article="bowlock-p8">공략 및 활아마 비교 읽기</button><button class="action" data-workshop-add="Mist">안개 제작 목록에 추가</button></div><div class="portal-section-head"><h2>장비 · 추천 / 대안</h2><small>실제 게임 대표 이미지 · 동일 슬롯은 대안</small></div><div class="hybrid-gear">'+bowGear.map(([slot,n,desc,art])=>'<article class="card hybrid-gear-row">'+pic(art)+'<div><small>'+esc(slot)+'</small><h3>'+esc(n)+'</h3><p>'+esc(desc)+'</p></div></article>').join('')+'</div>'+plan(bowPoints,'세팅 A · 악마 속박 20 올라운더 (영상 기준)','bow','101P 속박 20 불러오기')+plan(bowBindPoints,'세팅 B · 속박 15 비교형','bow-bind','101P 속박 15 불러오기')+'<div class="portal-section-head"><h2>운용 · 전령과 비교</h2></div><div class="article-content">'+bowSections.filter((a,i)=>![1,2].includes(i)).map(([t,b],i)=>'<section class="card article-block"><span class="article-number">'+String(i+1).padStart(2,'0')+'</span><div><h2>'+esc(t)+'</h2><p>'+esc(b)+'</p></div></section>').join('')+'</div>';
}
