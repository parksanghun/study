import {items,builds,runewords,runeN,runeK} from './data.js?v=archive-20261228';
import {imgs} from './icons.js?v=archive-20261228';
import {articles,farmRoutes,upgradePaths,seasonURL} from './guide-content.js?v=archive-20261228';
import {runeRequirements,cleanWorkshop,countValue} from './workshop.js?v=archive-20261228';
export const esc=s=>String(s??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const pic=(k,cl='')=>imgs[k]?'<img src="'+imgs[k]+'" class="'+cl+'" alt="" loading="lazy">':'';
const link=(url,label)=>'<a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(label)+' ↗</a>';
const section=(t,desc)=>'<div class="heading"><h1>'+esc(t)+'</h1><p>'+esc(desc)+'</p></div>';
const mini=(i,type)=>'<button class="related-mini" data-open-button="'+type+'|'+i.id+'">'+pic(i.img)+'<span><b>'+esc(i.n)+'</b><small>'+esc(i.en)+'</small></span><span aria-hidden="true">›</span></button>';
export const guideCard=a=>'<article class="card guide-card" tabindex="0" data-article-open="'+a.id+'"><div class="cardhead"><span class="badge gray">'+esc(a.category)+'</span>'+pic(a.art)+'</div><h3>'+esc(a.title)+'</h3><div class="sub">'+esc(a.en)+'</div><p>'+esc(a.summary)+'</p><div class="cardfoot">'+esc(a.tag)+'</div><button class="action mini" data-article="'+a.id+'">가이드 읽기 ›</button></article>';
export function hubHome(){
 const tiles=[['builds','class:war','직업별 빌드',builds.length+'개 세팅과 장비별 성장 단계'],['items','item:griffon','아이템 도감',items.length+'개 아이템 · 핵심 가변 옵션'],['runewords','rw:Grief','룬워드 도감',runewords.length+'개 제작법 · 베이스'],['workshop','rune:Jah','제작 재료 계산기','여러 룬워드의 필요·부족 룬 계산'],['bosses','item:torch','보스·파밍','목표별 '+farmRoutes.length+'개 사냥 동선'],['guides','rw:Eternity','실전 가이드',articles.length+'개 주제 · 패치·거래·용병']];
 return '<section class="portal-dash"><div class="portal-section-head"><h2>무엇을 준비할까요?</h2><small>주요 콘텐츠 바로가기</small></div><div class="portal-tiles">'+tiles.map(([r,art,t,s])=>'<button class="portal-tile" data-route="'+r+'">'+pic(art)+'<span><strong>'+esc(t)+'</strong><small>'+esc(s)+'</small></span><i>›</i></button>').join('')+'</div></section><section class="season-strip">'+pic('rw:Eternity')+'<div><span class="badge">3.4 · 래더 16시즌</span><h3>신규 영원 활 제작 및 래더 변경 사항</h3><p>RotW 래더/오프라인 변경과 스탠 기존 아이템을 구별하세요.</p></div><button class="action" data-article="season34">패치 핵심 보기</button></section>';
}
export function guidePage(query='',category='전체'){
 const categories=['전체',...new Set(articles.map(a=>a.category))];
 const q=query.toLowerCase().trim(), matching=articles.filter(a=>(category==='전체'||a.category===category)&&(!q||[a.title,a.en,a.category,a.summary,...a.sections.flat()].join(' ').toLowerCase().includes(q)));
 return section('실전 가이드','게임 원리를 파밍·거래·세팅에 연결합니다. 출처와 적용 모드를 확인하세요.')+'<div class="filter portal-filter"><input id="guidequery" placeholder="가이드 검색" aria-label="가이드 검색" value="'+esc(query)+'">'+categories.map(c=>'<button class="chip '+(category===c?'active':'')+'" data-guide-cat="'+esc(c)+'">'+esc(c)+'</button>').join('')+'</div><p class="result-count">'+matching.length+'개 가이드</p><div class="grid">'+matching.map(guideCard).join('')+'</div>'+(matching.length?'':'<div class="empty">검색 결과가 없습니다.</div>');
}
export function articlePage(id){
 const a=articles.find(a=>a.id===id);
 if(!a)return section('가이드 없음','요청한 가이드를 찾지 못했습니다.')+'<button class="action" data-route="guides">가이드 목록</button>';
 return '<div class="actions"><button class="action" data-route="guides">‹ 실전 가이드</button></div><div class="detailhero">'+pic(a.art)+'<div><span class="badge">'+esc(a.category)+'</span><h1>'+esc(a.title)+'</h1><p>'+esc(a.en)+'</p></div></div><p class="callout">'+esc(a.summary)+'</p><div class="article-content">'+a.sections.map(([t,b],i)=>'<section class="card article-block"><span class="article-number">0'+(i+1)+'</span><div><h2>'+esc(t)+'</h2><p>'+esc(b)+'</p></div></section>').join('')+'</div>'+(a.related.length?'<h2 class="portal-subhead">관련 세팅·아이템</h2><div class="related-grid">'+a.related.map(([type,id])=>{const it=(type==='item'?items:builds).find(x=>x.id===id);return it?mini(it,type):''}).join('')+'</div>':'')+'<section class="card article-sources"><h3>검증 자료</h3>'+a.links.map(([u,n])=>'<p>'+link(u,n)+'</p>').join('')+'<small>내용 점검: 2026-12-28 · 사이트의 정리/권장 방향이며 실제 플레이 결과를 보장하지 않습니다.</small></section>';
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
export function addRecipe(en){setRecipe(en,(workshop.picks[en]||0)+1)}
export function workshopReset(){workshop.picks={};rememberWorkshop()}
export function workshopResults(){
 const r=runeRequirements(workshop.picks,workshop.stock);
 return '<div class="metrics"><div class="metric"><span>제작 개수</span><strong>'+Object.values(workshop.picks).reduce((a,b)=>a+b,0)+'</strong></div><div class="metric"><span>총 필요 룬</span><strong>'+r.total+'개</strong></div><div class="metric"><span>부족 룬</span><strong>'+r.missing+'개</strong></div><div class="metric"><span>부족 룬 HRV 환산</span><strong>'+r.missingValue.toFixed(2)+' Ist</strong></div></div>'+(r.rows.length?'<div class="tablewrap workshop-table"><table><thead><tr><th>룬</th><th>필요</th><th>보유 입력</th><th>부족</th></tr></thead><tbody>'+r.rows.map(x=>'<tr><td>'+pic('rune:'+x.r,'runeimg')+' '+runeK[runeN.indexOf(x.r)]+' '+x.r+'</td><td>'+x.need+'</td><td><input type="number" min="0" max="999" inputmode="numeric" data-stock="'+x.r+'" aria-label="'+x.r+' 보유 수량" value="'+x.owned+'"></td><td class="'+(x.missing?'shortfall':'gold')+'">'+x.missing+'</td></tr>').join('')+'</tbody></table></div>':'<div class="empty">위에서 만들 룬워드를 추가하면 필요한 룬이 계산됩니다.</div>')+'<p class="footnote">HRV는 12/27 저장된 상대 지표이며 실거래가가 아닙니다. 보유 룬은 수동 입력이고 상위 룬 조합·보석 비용은 계산하지 않습니다.</p>';
}
export function workshopPage(){
 const choices=runewords.map(w=>'<option value="'+esc(w.en)+'">'+esc(w.n+' · '+w.en)+'</option>').join('');
 const list=Object.entries(workshop.picks).map(([en,n])=>{const w=runewords.find(x=>x.en===en);return '<article class="recipe-row">'+pic(w.img)+'<div><strong>'+esc(w.n)+' <small>'+esc(w.en)+'</small></strong><p>'+esc(w.r)+' · '+esc(w.base)+'</p></div><input type="number" min="1" max="999" inputmode="numeric" data-recipe="'+esc(en)+'" aria-label="'+esc(w.n)+' 제작 수량" value="'+n+'"><button class="action mini" data-remove-recipe="'+esc(en)+'">삭제</button></article>'}).join('');
 return section('룬워드 제작 재료 계산기','본체·용병·스왑 장비를 함께 계획하고, 보유 수량을 입력해 부족한 룬을 확인하세요.')+'<div class="card workshop-picker"><label>제작할 룬워드<select id="recipe-picker" aria-label="룬워드 선택">'+choices+'</select></label><button class="action primary" data-add-recipe>추가 +</button><button class="action" data-reset-recipes>제작 목록 비우기</button></div><div class="recipe-list">'+(list||'<p class="muted">예: 무한 1개, 소집 1개, 영혼 2개</p>')+'</div><div id="workshop-results">'+workshopResults()+'</div><p class="callout warning">3.4에서 신규 업데이트된 룬워드는 RotW 래더·오프라인 등 모드 조건 확인 후 제작하세요. '+link(seasonURL,'공식 패치')+'</p>';
}
