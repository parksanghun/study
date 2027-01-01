import {levelingGear,levelingStages,stageForLevel,levelingArticle} from './leveling-guide.js?v=leveling-20270101';
import {runewords} from './data.js?v=full-runes-20270101';
import {imgs} from './icons.js?v=leveling-20270101';
const esc=s=>String(s??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const kinds=['룬워드','세트','유니크'];
const resolve=g=>g.type==='룬워드'?{...g,...((w)=>({n:w.n,lv:w.runeLevel,runes:w.r,base:w.allowedBase,mode:w.mode,url:w.url,art:g.art||w.img}))(runewords.find(w=>w.en===g.en))}:g;
const gearById=new Map(levelingGear.map(g=>[g.id,resolve(g)]));
export const resolvedLevelingGear=[...gearById.values()];
const pic=k=>imgs[k]?'<img src="'+esc(imgs[k])+'" alt="" loading="lazy">':'';
let level=0;
function gearRow(g,lv){
 const locked=lv>0&&g.lv>lv;
 return '<article class="level-gear '+(locked?'level-locked':'')+'"><div class="level-art">'+pic(g.art)+(g.extra?pic(g.extra):'')+'</div><div class="level-gearbody"><div class="level-itemhead"><strong>'+esc(g.n)+'</strong><span class="badge '+(locked?'gray':'green')+'">Lv. '+g.lv+(locked?' · 예정':'')+'</span></div><small>'+esc(g.en)+'</small><p>'+esc(g.use)+'</p>'+(g.runes?'<div class="level-recipe">'+esc(g.runes)+'<small>'+esc(g.base)+' · '+esc(g.mode)+'</small></div>':'')+'<div class="level-buttons">'+(g.runes?'<button class="action mini" data-workshop-add="'+esc(g.en)+'">제작 목록 +</button>':'')+g.en.split(' / ').map(n=>'<button class="action mini" data-copy-name="'+esc(n)+'">영문 복사'+(g.en.includes(' / ')?' · '+esc(n):'')+'</button>').join('')+'</div></div></article>';
}
function stageCard(s,lv){
 const gears=s.gear.map(id=>gearById.get(id));
 return '<section class="level-stage card" id="level-stage-'+s.min+'"><div class="level-stagehead"><div class="level-num"><small>LEVEL</small><strong>'+s.min+'–'+s.max+'</strong></div><div><span class="badge '+(s.diff==='지옥'?'':'gray')+'">'+s.diff+' · '+s.act+'</span><h2>'+esc(s.zone)+'</h2><small>'+esc(s.en)+'</small></div></div><div class="level-route"><div><b>가는 길</b><p>'+esc(s.path)+'</p></div><div><b>사냥 팁</b><p>'+esc(s.why)+'</p></div><div><b>다음 단계</b><p>'+esc(s.next)+'</p></div></div><div class="level-columns">'+kinds.map(k=>'<section class="level-kind"><h3>'+k+' 추천 <small>'+gears.filter(g=>g.type===k).length+'</small></h3>'+ (gears.filter(g=>g.type===k).map(g=>gearRow(g,lv)).join('')||'<p class="muted">이 구간에는 별도 추천 없음. 일반 장비를 활용하세요.</p>')+'</section>').join('')+'</div></section>';
}
export function levelingResults(value=0){
 const lv=Number(value),stage=stageForLevel(lv);
 return (stage?'<div class="level-summary callout" role="status"><strong>Lv. '+lv+' · '+esc(stage.zone)+'</strong><div>지금 착용할 수 없는 장비는 예정으로 표시됩니다.</div></div>':'<p class="result-count">전체 '+levelingStages.length+'개 육성 구간 · 1~99레벨</p>')+(stage?[stage]:levelingStages).map(s=>stageCard(s,lv)).join('');
}
export function levelingPage(){
 return '<div class="heading"><h1>레벨별 사냥터 · 추천 장비</h1><p>시즌 16 · 보통부터 지옥까지, 현재 레벨에 맞는 사냥터와 세트·유니크·룬워드를 함께 확인하세요.</p></div><div class="card level-filter"><div><label for="level-select"><b>현재 캐릭터 레벨</b></label><select id="level-select" aria-label="현재 캐릭터 레벨"><option value="0">전체 구간 (1~99)</option>'+Array.from({length:99},(_,i)=>'<option value="'+(i+1)+'" '+(level===i+1?'selected':'')+'>Lv. '+(i+1)+'</option>').join('')+'</select></div><button class="action" data-level-all>전체 구간 보기</button><div class="level-shortcuts">'+[17,20,25,40,60,75,90].map(n=>'<button class="chip" data-level-pick="'+n+'">Lv. '+n+'</button>').join('')+'</div></div><div class="level-tips card"><h3>육성 기준</h3><div class="level-route"><div><b>고대인 레벨 제한</b><p>보통 20 · 악몽 40 · 지옥 60. 경험치 효율을 위해 보통 고대인은 24레벨에 완료하면 좋습니다.</p></div><div><b>인챈 + 함성바바</b><p>큰까마귀 발톱(15) → 쿠코(33) → 악마의 기계(49). 함성 전용 장비는 25 쌍영혼·신화, 27 전승, 45 함성 +3 무기·목걸이로 교체.</p><button class="action primary mini" data-article="barb-leveling">함성바바 육성법</button><button class="action mini" data-article="bowlock-triple">3클라 세팅 가이드</button></div><div><b>장비 주의사항</b><p>장비는 대안입니다. 레벨뿐 아니라 힘·민첩, 직업 전용 조건, 룬워드 제작 모드를 확인하세요. 인챈용 활은 함성 버프용 무기와 교체해 사용.</p></div></div></div><div id="leveling-results">'+levelingResults(level)+'</div><section class="card article-sources"><h3>검증 자료</h3>'+levelingArticle.links.map(([url,n])=>'<p><a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(n)+' ↗</a></p>').join('')+'<p class="footnote">2027.01.01 기준 권장 경로입니다. 경험치/시간은 빌드, 몬스터 레벨, 파티 분배, 사망 여부에 따라 달라집니다. 이미지는 실제 게임 대표 외형입니다.</p></section>';
}
export function mountLevelingPage(){
 const select=document.querySelector('#level-select'),results=document.querySelector('#leveling-results');
 if(!select||!results)return;
 const update=n=>{level=stageForLevel(n)?Number(n):0;select.value=String(level);results.innerHTML=levelingResults(level);for(const b of document.querySelectorAll('[data-level-pick]'))b.classList.toggle('active',Number(b.dataset.levelPick)===level)};
 select.addEventListener('change',()=>update(select.value));
 document.querySelector('[data-level-all]').addEventListener('click',()=>update(0));
 document.querySelectorAll('[data-level-pick]').forEach(b=>b.addEventListener('click',()=>update(b.dataset.levelPick)));
 update(level);
}
