import {Planner,blank,encode,decode} from './model.js?v=ko-1.0.1';
import {TreeMap} from './map.js?v=ko-1.0.1';
import {FORMATS,defaultBuildName,shareURL,fileName,gameBuild,backupBuild,restoreBackup,textBuild,csvBuild,imagePDF,downloadBlob} from './export-formats.js?v=export-1.0.1';
const $=s=>document.querySelector(s), esc=s=>String(s??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const kindLabels={start:'직업 시작점',ascStart:'전직 시작점',mastery:'숙련 그룹',notable:'주요 노드',normal:'일반 노드',socket:'주얼 소켓',keystone:'핵심 노드',choice:'전직 선택지'};
const ascKo={'Infernalist':'인퍼널리스트','Blood Mage':'블러드 메이지','Lich':'리치','Abyssal Lich':'어비설 리치','Deadeye':'데드아이','Pathfinder':'패스파인더','Master at Arms':'마스터 앳 암즈','Knight':'나이트','Assassin':'어쌔신','Infiltrator':'인필트레이터','Titan':'타이탄','Warbringer':'워브링어','Smith of Kitava':'키타바의 대장장이','Stormweaver':'스톰위버','Chronomancer':'크로노맨서','Disciple of Varashta':'바라슈타의 제자','Amazon':'아마존','Spirit Walker':'스피릿 워커','Ritualist':'리추얼리스트','Tactician':'택티션','Witchhunter':'위치헌터','Gemling Legionnaire':'젬링 리저네어','Martial Artist':'마셜 아티스트','Invoker':'인보커','Acolyte of Chayula':'차율라의 수행사제','Oracle':'오라클','Shaman':'샤먼'};
const korean={'생명력':'life','체력':'life','마나':'mana','힘':'strength','민첩':'dexterity','지능':'intelligence','번개':'lightning','화염':'fire','냉기':'cold','카오스':'chaos','독':'poison','출혈':'bleeding','치명타':'critical','치명':'critical','공격 속도':'attack speed','공속':'attack speed','시전 속도':'cast speed','시속':'cast speed','주문':'spell','공격':'attack','방어도':'armour','회피':'evasion','에너지 보호막':'energy shield','보호막':'energy shield','소환수':'minion','소환':'minion','정신력':'spirit','방패':'shield','막기':'block','저항':'resistance','투사체':'projectile','활':'bow','쇠뇌':'crossbow','지팡이':'staff','양손':'two handed','한손':'one handed','물리':'physical','주얼':'jewel','격노':'rage','점화':'ignite','감전':'shock','동결':'freeze','이동 속도':'movement speed','이동속도':'movement speed','토템':'totem','범위':'area','재사용':'cooldown','회복':'recovery','흡수':'leech','화상':'burning','소켓':'socket','핵심':'keystone','주요':'notable'};
const nameKo={Strength:'힘',Dexterity:'민첩',Intelligence:'지능',Attribute:'능력치',Life:'생명력',Mana:'마나',Armour:'방어도',Evasion:'회피','Energy Shield':'에너지 보호막','Lightning Damage':'번개 피해','Fire Damage':'화염 피해','Cold Damage':'냉기 피해','Physical Damage':'물리 피해','Spell Damage':'주문 피해','Attack Damage':'공격 피해','Attack Speed':'공격 속도','Cast Speed':'시전 속도','Minion Damage':'소환수 피해','Jewel Socket':'주얼 소켓','Critical Strike Chance':'치명타 확률','Critical Damage Bonus':'치명타 피해 보너스'};
const koName=n=>n?.koName||nameKo[n?.name]||n?.name||'',koStats=n=>n?.koStats||n?.stats||[],ascName=a=>a?.ko||ascKo[a?.name]||a?.name||'';
const normal=s=>String(s).normalize('NFKC').toLowerCase().replace(/[-_\s]/g,'');
const aliasQuery=q=>{let x=q.trim();for(const k of Object.keys(korean).sort((a,b)=>b.length-a.length))x=x.replaceAll(k,korean[k]);return normal(x)};
const storeKey='wraeclast-passive-1.0.1-v1';
let recommendations=[],preview=null,showAllPresets=false,exportContext=null,exportBusy=false;
const selectedPresets={};
const presetsFor=cls=>recommendations.filter(x=>x.cls===cls);
const chosenPreset=cls=>presetsFor(cls).find(x=>x.id===selectedPresets[cls])||presetsFor(cls)[0];
let data,planner,p,scope='main',selected=null,map,notice='공식 패시브 트리 1.0.1',saved={},vault=[],undo={},redo={},quick=true,searchList=[];
function readStore(){try{const x=JSON.parse(localStorage.getItem(storeKey)||'{}');saved=x.drafts&&typeof x.drafts==='object'?x.drafts:{};vault=Array.isArray(x.vault)?x.vault.filter(b=>typeof b.name==='string'&&typeof b.id==='string'&&planner.sanitize(b.plan)).slice(0,40):[];quick=x.quick!==false;return x.active}catch{return null}}
function persist(){if(preview)return;saved[p.cls]=p;try{localStorage.setItem(storeKey,JSON.stringify({drafts:saved,active:p.cls,vault,quick}))}catch{}}
function persistVault(){if(!preview){persist();return}try{const latest=JSON.parse(localStorage.getItem(storeKey)||'{}');localStorage.setItem(storeKey,JSON.stringify({...latest,drafts:latest.drafts||saved,active:latest.active||preview.original.cls,vault,quick:latest.quick??quick}))}catch{}}
function previewTitle(){return preview?.sharedHash?'공유 빌드 미리보기':'추천 미리보기'}
function clearSharedHash(){if(preview?.sharedHash&&location.hash===preview.sharedHash)history.replaceState(history.state,'',location.pathname+location.search)}
function readShared(){return location.hash.startsWith('#plan=')?decode(location.hash.slice(6),planner):null}
function openShared(plan){preview={original:p,scope,selected,sharedHash:location.hash};p=plan;scope='main';selected=planner.root(p)}
function refreshShared(){const plan=readShared();if(plan){stopPreview(false);openShared(plan);$('#node-search').value='';$('#node-filter').value='all';render('공유 빌드 · 적용 전까지 기존 초안은 유지됩니다.');centerClassStrip();map.fitAllocated()}else if(preview?.sharedHash)stopPreview();}
function hist(obj){return obj[p.cls]||(obj[p.cls]=[])}
function change(next,msg){if(preview){say('미리보기 중입니다. 내 빌드로 적용한 뒤 수정하세요.');return}if(next===p){say(msg);return}hist(undo).push(p);if(hist(undo).length>100)hist(undo).shift();redo[p.cls]=[];p=next;persist();render(msg)}
function say(s){notice=s||'';$('#notice').textContent=notice}
function restore(direction){if(preview)return;const src=direction==='undo'?undo:redo,dest=direction==='undo'?redo:undo,prev=hist(src).pop();if(!prev)return;hist(dest).push(p);p=prev;if(scope==='asc'&&!p.asc)scope='main';if(!selected||!planner.visible(p,data.nodes[selected],scope))selected=planner.root(p,scope);persist();render(direction==='undo'?'이전 상태로 돌아갔습니다.':'다시 적용했습니다.')}
function renderClass(){
 $('#class-select').innerHTML=data.classes.map(c=>'<button class="class-card '+(p.cls===c.id?'active':'')+'" data-class="'+c.id+'" aria-pressed="'+(p.cls===c.id)+'"><img src="./assets/'+c.art+'" alt=""><b>'+esc(c.ko)+'</b><small>'+esc(c.id)+'</small></button>').join('');
 const c=planner.cls(p),a=planner.asc(p);$('#ascendancy').innerHTML='<option value="">전직 선택 안 함</option>'+c.asc.map(a=>'<option value="'+a.id+'" '+(p.asc===a.id?'selected':'')+'>'+esc(ascName(a))+' · '+esc(a.name)+'</option>').join('');
 $('#asc-art').innerHTML=a?.art?'<img src="./assets/'+esc(a.art)+'" alt="'+esc(a.name)+'">':'';
 $('#budget').value=p.budget;$('#asc-budget').value=p.ascBudget;$('#quick-invest').checked=quick;for(const el of [$('#budget'),$('#asc-budget'),$('#ascendancy'),$('#quick-invest'),...document.querySelectorAll('[data-budget-step],[data-asc-step]')])el.disabled=!!preview;
}
function centerClassStrip(){const strip=$('#class-select'),b=strip.querySelector('.class-card.active');if(b&&strip.scrollWidth>strip.clientWidth)strip.scrollLeft=b.offsetLeft-strip.offsetLeft-strip.clientWidth/2+b.offsetWidth/2}
function renderSummary(){const c=planner.counts(p);$('#summary').innerHTML='<div class="stat"><span>사용한 패시브</span><strong>'+c.main+'<em> / '+c.total+' P</em></strong></div><div class="stat green"><span>남은 패시브</span><strong>'+c.left+'<em> P</em></strong></div><div class="stat"><span>전직 사용</span><strong>'+c.asc+'<em> / '+p.ascBudget+' P</em></strong></div><div class="stat green"><span>남은 전직</span><strong>'+c.ascLeft+'<em> P</em></strong></div>';$('#undo').disabled=!!preview||!hist(undo).length;$('#redo').disabled=!!preview||!hist(redo).length;$('#reset').disabled=!!preview;$('#save-build').disabled=false;$('#save-build').textContent=preview?'별도 저장':'저장';$('#export-current').textContent=preview?'미리보기 내보내기 ↓':'현재 트리 내보내기 ↓';
 const banner=$('#preview-banner');banner.hidden=!preview;banner.innerHTML=preview?'<div class="rec-preview-actions"><span><strong>'+previewTitle()+'</strong> 기존 초안은 그대로 유지됩니다.</span><button data-save-preview>별도 보관</button><button data-exit-preview>종료</button><button data-apply-preview class="primary">내 빌드로 적용</button></div>':''}
function search(){
 const q=$('#node-search').value.trim(),filter=$('#node-filter').value,active=q||filter!=='all',target=aliasQuery(q);
 searchList=[];
 if(active)for(const [id,n] of Object.entries(data.nodes)){
  if(!planner.visible(p,n,scope)||['start','ascStart','mastery'].includes(n.kind))continue;
  if(filter==='allocated'&&!p.allocated.includes(+id))continue;
  if(filter!=='all'&&filter!=='allocated'&&n.kind!==filter)continue;
  const v=planner.effective(p,+id),terms=normal([v.name,...v.stats,kindLabels[n.kind],koName(v),...koStats(v),...(v.variants||[]).flatMap(x=>[...x.stats,...koStats(x)])].join(' '));
  if(target&&!terms.includes(target)&&!terms.includes(normal(q)))continue;
  searchList.push(+id)
 }
 // Prefer notables/keystones for text search, keep proximity to the active start as tiebreak.
 const root=data.nodes[planner.root(p,scope)];
 if(root)searchList.sort((a,b)=>{const va=data.nodes[a],vb=data.nodes[b],priority=x=>x.kind==='keystone'?0:x.kind==='notable'?1:x.kind==='socket'?2:3;return priority(va)-priority(vb)||Math.hypot(va.x-root.x,va.y-root.y)-Math.hypot(vb.x-root.x,vb.y-root.y)});
 const box=$('#search-results');box.hidden=!active;box.innerHTML=active?'<div class="result-meta">'+searchList.length+'개 일치 · 최대 100개 표시 · 선택하면 지도로 이동</div>'+(searchList.length?searchList.slice(0,100).map(id=>{const v=planner.effective(p,id);return '<button class="result '+(selected===id?'hit':'')+'" data-focus="'+id+'"><span><b>'+esc(koName(v))+'</b><small>'+esc(koStats(v).join(' · '))+'</small></span><i>'+esc(kindLabels[v.kind]||v.kind)+' '+(p.allocated.includes(id)?'✓':'')+'</i></button>'}).join(''):'<p class="result-meta">검색 결과 없음 · 영문 키워드로도 찾아보세요.</p>'):'';
}
function selectedPath(){return selected?planner.path(p,selected):{path:[],error:'선택된 기술이 없습니다.'}}
function renderInspector(){
 const root=planner.root(p,scope),n=selected?planner.effective(p,selected):null,used=p.allocated.includes(selected);
 if(!n){$('#inspector').innerHTML='<h2>기술 정보</h2><p>지도에서 기술을 터치하거나 이름을 검색하세요.</p>';$('#map-selection').innerHTML='<span>기술 아이콘을 선택하세요.</span>';return}
 const path=selectedPath(),isRoot=selected===root,displayName=isRoot?(scope==='main'?planner.cls(p).ko:(ascName(planner.asc(p))||koName(n))):koName(n);
 let status=used?'✓ 투자 완료':isRoot?'시작점 · 0P':path.error?path.error:path.cost+'P 필요 · '+path.path.length+'개 연결';
 const canAdd=!preview&&!used&&!isRoot&&!path.error&&path.path.length>0;
 let choices='';
 if(used&&n.attribute)choices='<div class="choice-controls">'+[['str','힘'],['dex','민첩'],['int','지능']].map(([v,label])=>'<button data-choice="'+v+'" '+(preview?'disabled':'')+' aria-pressed="'+(p.choices[selected]===v)+'">'+label+' +5</button>').join('')+'</div>';
 if(used&&n.variants?.length)choices='<div class="choice-controls">'+n.variants.map((x,i)=>'<button data-variant="'+x.id+'" '+(preview?'disabled':'')+' aria-pressed="'+(p.choices[selected]===x.id)+'">선택 '+(i+1)+' · '+esc(koStats(x)[0])+'</button>').join('')+'</div>';
 $('#inspector').innerHTML='<h2>기술 정보</h2><div class="node-title">'+(isRoot?'<img class="node-root-art" src="./assets/'+esc(scope==='main'?planner.cls(p).art:(planner.asc(p)?.art||planner.cls(p).art))+'" alt="">':'<canvas id="node-icon" width="100" height="100"></canvas>')+'<div><h3>'+esc(displayName)+'</h3><small>'+esc(kindLabels[n.kind]||n.kind)+' · #'+selected+'</small></div></div><div class="node-stats">'+(koStats(n).length?koStats(n).map(t=>'<p>'+esc(t).replace(/\n/g,'<br>')+'</p>').join(''):'<p>'+(isRoot?'이 지점에서 트리가 시작됩니다.':'원본 데이터에 별도 능력치 설명이 없습니다.')+'</p>')+'</div>'+(!isRoot&&n.name!==displayName?'<details class="english-original"><summary>영문 원문 보기</summary><p>'+esc(n.name)+'</p>'+n.stats.map(t=>'<p>'+esc(t).replace(/\n/g,'<br>')+'</p>').join('')+'</details>':'')+choices+'<p class="node-path '+(path.error&&!used&&!isRoot?'warning':'')+'">'+esc(status)+'</p>'+(canAdd&&path.path.length>1?'<p class="node-path">경로: '+path.path.map(id=>esc(koName(planner.effective(p,id)))).join(' → ')+'</p>':'')+'<div class="node-actions"><button class="primary" data-invest '+(canAdd?'':'disabled')+'>'+(canAdd?path.cost+'P 투자':'투자')+'</button><button data-refund="'+selected+'" '+(used&&!preview?'':'disabled')+'>회수</button><button data-focus="'+selected+'">지도 이동</button></div>';
 $('#map-selection').innerHTML='<span><strong>'+esc(displayName)+'</strong><small>'+esc(status)+'</small></span>'+(canAdd?'<button class="primary" data-invest>'+path.cost+'P 투자</button>':used&&!preview?'<button data-refund="'+selected+'">회수</button>':'');
 const icon=$('#node-icon');if(icon&&map)map.drawIcon(icon.getContext('2d'),n,50,50,47,true);
}
function renderAlloc(){
 const list=p.allocated;
 $('#alloc-panel').innerHTML='<h2>투자한 기술 <span class="badge">'+list.length+'</span></h2><div class="alloc-list">'+(list.length?list.map(id=>{const v=planner.effective(p,id);return '<div class="alloc-row"><button data-focus="'+id+'">'+(v.asc?'✦ ':'')+esc(koName(v))+'</button><button data-refund="'+id+'" '+(preview?'disabled':'')+' aria-label="'+esc(koName(v))+' 회수">−</button></div>'}).join(''):'<p>아직 투자하지 않았습니다.</p>')+'</div>';
}
function renderVault(){
 $('#saved-list').innerHTML=vault.length?vault.map(b=>{const c=planner.counts(b.plan);return '<div class="saved-row"><span><b>'+esc(b.name)+'</b><small>'+esc(planner.cls(b.plan).ko)+' · '+c.main+'P / 전직 '+c.asc+'P</small></span><button data-load="'+esc(b.id)+'">불러오기</button><button data-export-saved="'+esc(b.id)+'" title="저장 빌드 내보내기">내보내기</button><button data-delete="'+esc(b.id)+'">삭제</button></div>'}).join(''):'<p>아직 저장한 빌드가 없습니다.</p>';
}
function renderRecommendations(){
 const box=$('#recommendations'),spec=chosenPreset(p.cls),available=presetsFor(p.cls);
 if(!spec){box.hidden=true;return}box.hidden=false;
 const c=planner.cls(p),a=c.asc.find(x=>x.id===spec.asc),active=preview?.spec===spec.id?spec.stages.find(x=>x.id===preview.stage):null;
 const shown=active||spec.stages[2];
 const cards=showAllPresets?'<div class="all-presets">'+data.classes.map(cl=>{const builds=presetsFor(cl.id);return '<button data-preset-class="'+cl.id+'" class="preset-class-card '+(cl.id===p.cls?'active':'')+'" aria-pressed="'+(cl.id===p.cls)+'"><img src="./assets/'+esc(cl.art)+'" alt=""><span><strong>'+esc(cl.ko)+'</strong><small>추천 빌드 '+builds.length+'개</small></span><i>›</i></button>'}).join('')+'</div>':'';
 const picks='<div class="recommend-picks"><div class="rec-pick-heading"><strong>'+esc(c.ko)+' 추천 빌드</strong><span>'+available.length+'개 · 전체 '+recommendations.length+'개</span></div><div class="rec-pick-list" role="group" aria-label="추천 빌드 선택">'+available.map(r=>{const option=c.asc.find(a=>a.id===r.asc);return '<button data-select-preset="'+esc(r.id)+'" class="rec-pick '+(r.id===spec.id?'active':'')+'" aria-pressed="'+(r.id===spec.id)+'"><img src="./assets/'+esc(option?.art||c.art)+'" alt=""><span><small>'+esc(ascName(option))+'</small><strong>'+esc(r.title)+'</strong><small>'+esc(r.tag)+'</small></span><i>'+(r.id===spec.id?'✓':'›')+'</i></button>'}).join('')+'</div></div>';

 box.innerHTML='<div class="recommend-head"><div><span class="rec-eyebrow">BUILD RECOMMENDATIONS · 1.0.1</span><h2>직업별 추천 테크트리</h2></div><button data-all-presets aria-expanded="'+showAllPresets+'">'+(showAllPresets?'전체 접기':'10개 직업 한눈에 보기')+'</button></div>'+cards+picks+'<div class="rec-overview"><img class="rec-portrait" src="./assets/'+esc(a?.art||c.art)+'" alt=""><div><span class="badge">'+esc(c.ko)+' · '+esc(ascName(a))+'</span><h3>'+esc(spec.title)+'</h3><p class="rec-skills">'+esc(spec.skills)+'</p><p>'+esc(spec.intro)+'</p></div></div><div class="rec-stages">'+spec.stages.map((st,i)=>'<button class="stage-card '+(active?.id===st.id?'active':'')+'" data-preview-stage="'+st.id+'" aria-pressed="'+(active?.id===st.id)+'"><span class="stage-number">0'+(i+1)+' · '+esc(st.label)+'</span><strong>'+st.normal+'<small> / '+st.budget+'P</small></strong><span>전직 '+st.ascUsed+'/'+st.asc+'P · 주요 '+st.notableCount+'개</span><p>'+esc(spec.priorities[i])+'</p><b>'+(active?.id===st.id?'✓ 미리보는 중':'트리 미리보기 →')+'</b></button>').join('')+'</div><div class="rec-export-row"><span>추천 단계 바로 내보내기</span>'+spec.stages.map(st=>'<button data-export-stage="'+st.id+'">'+esc(st.label)+' ↓</button>').join('')+'</div><details class="rec-details"><summary>'+esc(shown.label)+' 단계 주요 기술과 참고 자료</summary><div class="rec-targets">'+shown.highlights.map(i=>'<span title="'+esc(koStats(planner.effective(shown.plan,i)).join(' / '))+'">'+esc(koName(planner.effective(shown.plan,i)))+'</span>').join('')+'</div><p><strong>전직 :</strong> '+shown.ascHighlights.map(i=>esc(koName(planner.effective(shown.plan,i)))).join(' · ')+'</p><p>'+esc(spec.caution)+'</p><p><a href="'+esc(spec.source.url)+'" target="_blank" rel="noopener noreferrer">1.0 빌드 참고: '+esc(spec.source.name)+' ↗</a></p></details><div class="rec-note">공식 노드 효과와 공개 1.0 빌드의 방향을 참고한 자체 설계 예시. 실전 DPS·장비·무기 세트 검증은 하지 않았습니다. P는 보유 포인트 기준이며 캐릭터 레벨이 아닙니다.</div>'+(preview?'<div class="rec-preview-actions"><span><strong>미리보기 모드</strong> 기존 빌드는 보존됩니다.</span><button data-exit-preview>미리보기 종료</button><button class="primary" data-apply-preview>내 빌드로 적용</button></div>':'');
}
function stopPreview(shouldRender=true){if(!preview)return;clearSharedHash();p=preview.original;scope=preview.scope;selected=preview.selected;preview=null;if(shouldRender){render('기존 빌드로 돌아왔습니다.');centerClassStrip();map.centerStart()}}
function beginPreview(id){
 const spec=chosenPreset(p.cls),st=spec?.stages.find(x=>x.id===id);if(!st)return;
 if(!preview)preview={original:p,scope,selected,spec:spec.id,stage:id};else{clearSharedHash();delete preview.sharedHash;preview.stage=id;preview.spec=spec.id;}
 p=JSON.parse(JSON.stringify(st.plan));scope='main';selected=planner.root(p,scope);
 $('#node-search').value='';$('#node-filter').value='all';render('추천 '+st.label+' 단계 · 미리보기 중 (기존 빌드 보존)');map.fitAllocated();$('#map-label').textContent='추천 '+st.label+' · '+spec.title;
 $('#summary').scrollIntoView({behavior:'smooth',block:'start'});
}
function applyPreview(){
 if(!preview)return;const next=p,old=preview.original.cls===next.cls?preview.original:planner.sanitize(saved[next.cls])||blank(next.cls);if(old.allocated.length&&!confirm('이 직업의 기존 초안을 미리보기 빌드로 교체할까요? 실행 취소로 되돌릴 수 있습니다.'))return;
 clearSharedHash();p=old;preview=null;scope='main';selected=planner.root(next,'main');change(next,'빌드 적용 완료 · 자유롭게 수정할 수 있습니다.');map.fitAllocated()
}
function switchClass(id){
 if(id===p.cls)return;stopPreview(false);persist();p=planner.sanitize(saved[id])||blank(id);scope='main';selected=planner.root(p);
 $('#node-search').value='';$('#node-filter').value='all';persist();render(planner.cls(p).ko+' 시작 트리');centerClassStrip();map.centerStart()
}
function render(msg=''){
 if(msg)say(msg);renderClass();renderSummary();renderRecommendations();
 for(const b of document.querySelectorAll('[data-scope]')){b.setAttribute('aria-pressed',String(scope===b.dataset.scope));b.disabled=b.dataset.scope==='asc'&&!p.asc}
 $('#map-label').textContent=(preview?previewTitle()+' · ':'')+(scope==='asc'?(ascName(planner.asc(p))||'전직'):'공용 패시브 · '+planner.cls(p).ko);
 if(!selected||!planner.visible(p,data.nodes[selected],scope))selected=planner.root(p,scope);
 search();const res=selectedPath();map.setState(p,scope,selected,res.path,searchList);renderInspector();renderAlloc();renderVault();
}
function select(id,clicked=false){
 const n=data.nodes[id];if(!n)return;if(planner.scope(n)!==scope){scope=planner.scope(n);if(scope==='asc'&&!p.asc)return}
 selected=id;
 const res=planner.path(p,id);
 if(clicked&&quick&&!preview&&!res.error&&res.path.length===1&&res.cost<=1){const result=planner.allocate(p,id);if(result.plan!==p){change(result.plan,koName(planner.effective(result.plan,id))+' 투자 완료 · '+result.cost+'P');return}}
 render();
}
function focus(id){id=+id;select(id,false);map.focus(id);$('#canvas-shell').scrollIntoView({block:'nearest',behavior:'smooth'})}
function invest(){if(preview){say('내 빌드로 적용한 뒤 투자하세요.');return}if(!selected)return;const res=planner.allocate(p,selected);if(res.plan===p){say(res.error);renderInspector();return}change(res.plan,koName(planner.effective(res.plan,selected))+' · '+res.cost+'P 투자 완료')}
function refund(id){if(preview){say('내 빌드로 적용한 뒤 회수하세요.');return}const res=planner.refund(p,id);change(res.plan,res.error||koName(planner.effective(p,id))+' 회수 완료')}
function editBudget(key,n){if(preview)return;const value=Math.max(0,Math.min(key==='budget'?180:12,Math.trunc(Number(n)||0))),next={...p,[key]:value};if(!planner.valid(next)){say('이미 사용한 포인트보다 목표를 낮출 수 없습니다.');renderClass();return}change(next,'목표 포인트 변경')}
async function copy(text){try{await navigator.clipboard.writeText(text);say('복사 완료!')}catch{const t=$('#copy-fallback');t.hidden=false;t.value=text;t.focus();t.select();say('복사할 내용을 선택했습니다.')}}
function openExport(plan,name){
 if(exportBusy)return;const x=planner.sanitize(plan);if(!x){say('올바른 빌드가 아닙니다.');return}
 exportContext={plan:JSON.parse(JSON.stringify(x)),name:name||defaultBuildName(x,planner)};
 const c=planner.counts(x);$('#export-name').value=exportContext.name;
 $('#export-summary').textContent=planner.cls(x).ko+' · '+(ascName(planner.asc(x))||'전직 없음')+' · 공용 '+c.main+'P / 전직 '+c.asc+'P';
 $('#export-options').innerHTML=FORMATS.map(f=>'<button data-export-format="'+f.id+'" '+(f.id==='build'&&!x.allocated.length?'disabled':'')+'><span class="export-ext">'+esc(f.ext)+'</span><span><strong>'+esc(f.title)+'</strong><small>'+esc(f.note)+'</small></span><b>↓</b></button>').join('');
 $('#export-status').textContent=x.allocated.length?'원하는 형식을 선택하세요.':'게임용 파일은 기술을 한 개 이상 투자하면 활성화됩니다.';
 $('#export-copy').hidden=true;$('#export-copy').value='';$('#export-dialog').showModal();
}
function currentExportName(){if(preview){const spec=recommendations.find(x=>x.id===preview.spec),st=spec?.stages.find(x=>x.id===preview.stage);if(spec&&st)return spec.title+' · '+st.label+' '+st.normal+'P';}return defaultBuildName(p,planner)}
async function performExport(format){
 if(!exportContext||exportBusy)return;const name=$('#export-name').value.trim()||exportContext.name;
 const args={data,planner,plan:exportContext.plan,name,base:location.origin+location.pathname};const status=$('#export-status');$('#export-copy').hidden=true;
 if(format==='link'){
  const url=shareURL(args.plan,args.base);try{await navigator.clipboard.writeText(url);status.textContent='공유 링크 복사 완료.'}catch{const field=$('#export-copy');field.hidden=false;field.value=url;field.focus();field.select();status.textContent='공유 링크가 선택됐어요. 복사하세요.'}return;
 }
 exportBusy=true;const buttons=[...$('#export-options').querySelectorAll('button')];buttons.forEach(b=>b.disabled=true);status.textContent='파일 생성 중…';
 try{
  let blob;
  if(format==='build')blob=new Blob([JSON.stringify(gameBuild(args),null,2)+'\n'],{type:'application/json;charset=utf-8'});
  else if(format==='json')blob=new Blob([JSON.stringify(backupBuild(args),null,2)+'\n'],{type:'application/json;charset=utf-8'});
  else if(format==='csv')blob=new Blob([csvBuild(args)],{type:'text/csv;charset=utf-8'});
  else if(format==='txt')blob=new Blob([textBuild(args)],{type:'text/plain;charset=utf-8'});
  else if(format==='png'||format==='pdf'){const {buildPlanImage}=await import('./export-image.js?v=export-1.0.1');const image=await buildPlanImage(args);blob=format==='pdf'?await imagePDF(image):image;}
  else throw Error('지원되지 않는 형식입니다.');
  if(!(blob instanceof Blob)||!blob.size)throw Error('빈 파일이 생성됐습니다.');
  downloadBlob(blob,fileName(name,format));status.textContent='파일 생성 완료 · 브라우저 다운로드를 확인하세요.';say(fileName(name,format)+' 파일 생성 완료');
 }catch(e){console.error(e);status.textContent='내보내기 실패: '+(e.message||'파일 생성 오류')}
 finally{exportBusy=false;buttons.forEach(b=>b.disabled=b.dataset.exportFormat==='build'&&!args.plan.allocated.length)}
}
async function importJSON(file){
 if(!file)return;
 try{if(file.size>2*1024*1024)throw Error('2MB 이하의 사이트 백업 파일만 지원합니다.');
  const {name,plan}=restoreBackup(JSON.parse(await file.text()),data,planner);
  if(vault.length>=40)throw Error('보관함이 가득 찼습니다. 기존 빌드를 먼저 삭제하세요.');
  vault.unshift({id:crypto.randomUUID?.()||String(Date.now()),name,plan});
  // Importing a backup never overwrites the working draft, even during preview.
  persistVault();
  renderVault();say('“'+name+'” JSON 백업을 보관함에 추가했습니다. 불러오기로 열 수 있어요.');$('#saved-list').scrollIntoView({block:'nearest',behavior:'smooth'});
 }catch(e){say('JSON 가져오기 실패: '+(e.message||'잘못된 파일'))}
}
function bind(){
 $('#export-current').addEventListener('click',()=>openExport(p,currentExportName()));
 $('#export-close').addEventListener('click',()=>$('#export-dialog').close());
 $('#import-json').addEventListener('change',e=>{const file=e.target.files[0];e.target.value='';importJSON(file)});
 $('#import-trigger').addEventListener('click',()=>$('#import-json').click());
 $('#class-select').addEventListener('click',e=>{const b=e.target.closest('[data-class]');if(b)switchClass(b.dataset.class)});
 $('#ascendancy').addEventListener('change',e=>{if(preview)return;const res=planner.changeAsc(p,e.target.value);if(res.error){say(res.error);renderClass();return}if(res.removed&&!confirm('기존 전직과 의존 기술 '+res.removed+'개를 회수할까요?')){renderClass();return}scope=res.plan.asc?'asc':'main';selected=planner.root(res.plan,scope);change(res.plan,scope==='asc'?'전직 트리 선택':'전직 해제');map.centerStart()});
 $('#budget').addEventListener('change',e=>editBudget('budget',e.target.value));$('#asc-budget').addEventListener('change',e=>editBudget('ascBudget',e.target.value));
 $('#quick-invest').addEventListener('change',e=>{quick=e.target.checked;persist();say(quick?'인접 기술은 한 번 클릭하면 투자합니다.':'모든 기술을 먼저 선택하고 투자 버튼으로 확정합니다.')});
 for(const b of document.querySelectorAll('[data-scope]'))b.addEventListener('click',()=>{scope=b.dataset.scope;selected=planner.root(p,scope);$('#node-filter').value='all';render();map.centerStart()});
 $('#node-search').addEventListener('input',()=>{search();map.setState(p,scope,selected,selectedPath().path,searchList)});
 $('#node-filter').addEventListener('change',()=>{search();map.setState(p,scope,selected,selectedPath().path,searchList)});
 $('#clear-search').addEventListener('click',()=>{$('#node-search').value='';$('#node-filter').value='all';render();$('#node-search').focus()});
 $('#node-search').addEventListener('keydown',e=>{if(e.key==='Enter'&&searchList.length){e.preventDefault();focus(searchList[0])}});
 $('#zoom-in').addEventListener('click',()=>map.zoom(1.35));$('#zoom-out').addEventListener('click',()=>map.zoom(.74));$('#fit-map').addEventListener('click',()=>map.fit());$('#center-start').addEventListener('click',()=>map.centerStart());$('#fit-allocated').addEventListener('click',()=>map.fitAllocated());
 $('#undo').addEventListener('click',()=>restore('undo'));$('#redo').addEventListener('click',()=>restore('redo'));
 $('#reset').addEventListener('click',()=>{if(preview)return;if(!p.allocated.length||confirm('현재 직업의 투자만 초기화할까요? 보관한 빌드는 유지됩니다.')){change({...p,allocated:[],choices:{}},'초기화 완료');map.centerStart()}});
 $('#save-build').addEventListener('click',()=>{if(vault.length>=40){say('보관함이 가득 찼습니다. 기존 빌드 하나를 삭제하세요.');return}const name=$('#build-name').value.trim().slice(0,60)||currentExportName().slice(0,60)+' '+(vault.length+1);vault.unshift({id:crypto.randomUUID?.()||String(Date.now()),name,plan:JSON.parse(JSON.stringify(p))});$('#build-name').value='';persistVault();renderVault();say('“'+name+'” 저장 완료'+(preview?' · 기존 초안 유지':'') )});
 window.addEventListener('hashchange',refreshShared);
 $('#share-build').addEventListener('click',()=>copy(location.origin+location.pathname+'#plan='+encode(p)));
 $('#copy-list').addEventListener('click',()=>{const c=planner.counts(p);copy([planner.cls(p).ko+' · '+(ascName(planner.asc(p))||'전직 없음')+' · '+c.main+'P / 전직 '+c.asc+'P',...p.allocated.map(i=>{const n=planner.effective(p,i);return koName(n)+' ('+n.name+' · #'+i+') '+koStats(n).join(' / ')})].join('\n'))});
 document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.allPresets!==undefined){showAllPresets=!showAllPresets;renderRecommendations();return}if(d.presetClass){switchClass(d.presetClass);showAllPresets=false;renderRecommendations();return}
  if(d.selectPreset){const spec=presetsFor(p.cls).find(r=>r.id===d.selectPreset);if(!spec||chosenPreset(p.cls)?.id===spec.id)return;if(preview&&!preview.sharedHash&&preview.original.cls===p.cls)stopPreview(false);selectedPresets[p.cls]=spec.id;$('#node-search').value='';$('#node-filter').value='all';render('추천 빌드 선택 · '+spec.title);map.centerStart();return}
  if(d.exportFormat){performExport(d.exportFormat);return}
  if(d.exportStage){const spec=chosenPreset(p.cls),st=spec?.stages.find(x=>x.id===d.exportStage);if(st)openExport(st.plan,spec.title+' · '+st.label+' '+st.normal+'P');return}
  if(d.exportSaved){const item=vault.find(x=>x.id===d.exportSaved);if(item)openExport(item.plan,item.name);return}
  if(d.savePreview!==undefined){$('#save-build').click();return}if(d.previewStage){beginPreview(d.previewStage);return}if(d.exitPreview!==undefined){stopPreview();return}if(d.applyPreview!==undefined){applyPreview();return}
  if(d.focus){focus(d.focus);return}if(d.invest!==undefined){invest();return}if(d.refund){refund(+d.refund);return}
  if(d.budgetStep){editBudget('budget',p.budget+Number(d.budgetStep));return}if(d.ascStep){editBudget('ascBudget',p.ascBudget+Number(d.ascStep));return}
  if(d.choice){change(planner.setChoice(p,selected,d.choice),'능력치 선택 완료');return}if(d.variant){change(planner.setChoice(p,selected,+d.variant),'선택 효과 변경');return}
  if(d.load){stopPreview(false);const v=vault.find(b=>b.id===d.load),n=v&&planner.sanitize(v.plan);if(n){persist();p=n;scope='main';selected=planner.root(p);persist();render('“'+v.name+'” 불러오기 완료');map.centerStart()}return}
  if(d.delete){const v=vault.find(b=>b.id===d.delete);if(v&&confirm('“'+v.name+'” 삭제할까요?')){vault=vault.filter(x=>x.id!==d.delete);persistVault();renderVault();say('빌드 삭제 완료')}return}
 });
 document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'&&!['INPUT','TEXTAREA','SELECT'].includes(e.target.tagName)){e.preventDefault();restore(e.shiftKey?'redo':'undo')}if(e.key==='Enter'&&e.target.id==='build-name')$('#save-build').click()});
}
async function main(){
 try{const response=await fetch('./tree.json?v=export-1.0.1');if(!response.ok)throw Error('데이터 응답 '+response.status);data=await response.json();planner=new Planner(data);try{const r=await fetch('./presets.json?v=builds-1.0.1');if(r.ok){const j=await r.json();if(j.version===data.version)recommendations=j.generated.filter(x=>planner.classes.has(x.cls)&&x.stages.every(s=>planner.valid(s.plan)))}}catch{}const active=readStore();
  p=planner.sanitize(saved[active])||blank('Warrior');selected=planner.root(p);const incoming=readShared();if(incoming)openShared(incoming);else if(!location.hash.startsWith('#plan='))persist();
  $('#version').textContent='POE2 '+data.version+' · GGG 공식';$('#intro-count').innerHTML='<span><b>'+data.classes.length+'</b>직업</span><span><b>'+data.classes.reduce((s,c)=>s+c.asc.length,0)+'</b>전직</span><span><b>'+Object.keys(data.nodes).length.toLocaleString()+'</b>표시 데이터 노드</span>';$('#source-link').href=data.source;
  map=new TreeMap($('#tree-canvas'),data,planner,{select,refund});bind();$('#export-current').disabled=false;$('#import-trigger').disabled=false;render(incoming?'공유 빌드 · 적용 전까지 기존 초안은 유지됩니다.':location.hash.startsWith('#plan=')?'공유 링크가 올바르지 않습니다. 기존 초안을 표시합니다.':'공식 1.0.1 데이터 로드 완료 · 시작점 근처 기술을 선택하세요.');centerClassStrip();if(incoming)map.fitAllocated();else map.centerStart();
 }catch(e){say('데이터를 불러오지 못했습니다. 잠시 후 다시 열어 주세요.');$('#version').textContent='로드 실패';console.error(e)}
}
main();
