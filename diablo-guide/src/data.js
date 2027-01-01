import {completeRunewords} from './runeword-catalog.js?v=full-runes-20270101';
import {bowItems,bowBuild} from './bow-guide.js?v=full-runes-20270101';
import {hybridBuild} from './hybrid-guide.js?v=full-runes-20270101';
const source='https://d2r.org/';
export const items=[
{id:'grief',n:'고뇌',en:'Grief',alias:'슬픔 페이즈 고뇌 슴딘',cat:'룬워드',slot:'무기',img:'grief',why:'슴딘의 직접 피해와 라탭 회복을 높이는 핵심 무기.',rolls:['피해 +340~400 (390~400 우선)','공격 속도 +30~40% (40 선호)'],use:'슴딘 · 질딘 · 야만용사',url:source+'runewords/grief'},
{id:'seta',n:'세이크리드 타아지',en:'Sacred Targe',alias:'세타 4다이아 4솟',cat:'룬워드 재료',slot:'방패',img:'seta',why:'45올레 4소켓에 다이아 4개를 넣으면 모든 저항 121.',rolls:['기본 모든 저항 +45','4소켓 · 비에테 일반 방패'],use:'슴딘 · 성기사',url:source+'data/items/sacred-targe'},
{id:'gface',n:'길리엄의 얼굴',en:"Guillaume’s Face",alias:'길뚜 길리엄 기욤',cat:'세트',slot:'투구',img:'helm',why:'강타 확률 35% · 패힛 30%를 한 부위에서 확보.',rolls:['강타 35%','타격 회복 속도 30%'],use:'슴딘 · 근접 캐릭터',url:source+'data/sets/orphans-call'},
{id:'guardian',n:'수호천사',en:'Guardian Angel',alias:'팔라교복 가디언 엔젤',cat:'유니크',slot:'갑옷',img:'guardian',why:'최대 모든 저항 +15%로 95저항 세팅의 핵심.',rolls:['최대 모든 저항 +15%','막기 확률 +20% · 막기 속도 30%'],use:'횃불 · 우버 3바바 슴딘',url:source+'data/uniques/guardian-angel'},
{id:'dracul',n:'드라쿨의 손아귀',en:"Dracul’s Grasp",alias:'뱀파장 드라큘 장갑',cat:'유니크',slot:'장갑',img:'dracul',why:'타격 시 라탭 및 상처 악화로 보스에서 회복·재생 억제.',rolls:['Life Tap 발동 5%','Open Wounds 25% · 힘 10~15'],use:'슴딘 · 근접 보스 세팅',url:source+'data/uniques/draculs-grasp'},
{id:'stone',n:'보호자의 돌',en:"Protector’s Stone",alias:'물깎 주얼 거대주얼',cat:'주얼',slot:'소켓',img:'stone',why:'적 물리 저항을 깎아 보스 직접 피해를 증가.',rolls:['적 물리 피해 저항 -5~-10%','피해 증가 30~50%'],use:'슴딘 · 물리 활아마',url:source+'data/uniques/protectors-stone'},
{id:'sunder',n:'새로워진 뼈의 분쇄',en:'Renewed Bone Break',alias:'물파참 뼈의분쇄 물깎참',cat:'참',slot:'인벤토리',img:'sunder',why:'물깎형은 피해 저항 감소가 핵심. 받는 물리 피해 10% 증가에 주의.',rolls:['적 물리 저항 -10% 우선','생명력 +50~65','FHR 18~24% 또는 모든 능력치 +7~8'],use:'슴딘 · 물리 빌드',url:source+'data/uniques/renewed-bone-break'},
{id:'thunder',n:'감시자의 천둥',en:"Guardian’s Thunder",alias:'라깎 번개깎 라이트닝 주얼',cat:'주얼',slot:'소켓',img:'thunder',why:'번개 계열 빌드의 속성 피해와 저항 감소.',rolls:['번개 기술 피해 +5~10%','적의 번개 저항 -5~-10%'],use:'자벨마 · 체라소서',url:source+'data/uniques/guardians-thunder'},
{id:'torch',n:'지옥불 횃불',en:'Hellfire Torch',alias:'팔라 횃불 성기사 횃불',cat:'참',slot:'인벤토리',img:null,why:'직업 기술 +3, 모든 능력치와 모든 저항. 우버 전용은 저항 우선.',rolls:['능력치 +10~20','모든 저항 +10~20','직업 기술 +3'],use:'전 직업',url:source+'data/uniques/hellfire-torch'},
{id:'opalvein',n:'오팔맥',en:'Opalvein',alias:'오팔 맥 번개 화염 마법 링',cat:'유니크',slot:'반지',img:null,why:'속성/마법 또는 물리 피해 옵션을 빌드에 맞춰 선택.',rolls:['속성·마법 기술 피해 +3~5% 또는 물리 피해 증가 20~40%','모든 저항 6~8','처치 시 생명력/마나 회복 각 1~3'],use:'속성 캐스터 · 물리 빌드',url:'https://m.inven.co.kr/diablo2/item/detail.php?code=3017104'}
];
export const builds=[
{id:'smite-p8',n:'8인방 횃불·우버 3바바 슴딘',en:'P8 Uber Smiter',alias:'풀방 팔라딘 성기사',cls:'성기사',type:'보스',img:'smite',patch:'시즌 16 · 3.4',state:'설계안 / P8 미실측',desc:'95 최대저항과 고뇌 직접 피해, 적 물리 저항 감소로 장기 보스전에 대응.',gear:['grief','seta','gface','guardian','dracul','stone','sunder'],stats:[['최대 원소 저항','95%'],['막기','75%'],['강타 확률','60%'],['누적 저항','320+']],skills:['강타(Smite) 20','신성한 방패(Holy Shield) 20','광신(Fanaticism) 20','화염·냉기·번개 저항 각각 10','95레벨 인내 9, 구원 1, 선행 6'],notes:'8인방 솔로 사례는 강화 이전 영상이며 현 시즌 동일 세팅은 미실측. 생명력 3,500+ 목표, 저인원부터 단계별 확인.',source:['https://www.youtube.com/watch?v=91cFbGfTw6o','https://news.blizzard.com/en-us/article/24261478/diablo-ii-resurrected-ladder-season-14-has-concluded']},
{id:'smite-p1',n:'횃불·우버 3바바 안정형 슴딘',en:'Uber Smiter P1',alias:'1인방 횃불 슴딘 가성비',cls:'성기사',type:'보스',img:'helm',patch:'시즌 16 · 3.4',state:'데이터 기반 추천',desc:'저항 중심 세타 다이아작과 뱀파장으로 안정적인 라탭 유지.',gear:['grief','seta','gface','guardian','dracul'],stats:[['최대 원소 저항','95%'],['막기','75%'],['강타 확률','60%'],['누적 저항','295/320']],skills:['강타 20','신성한 방패 20','광신 20','화염·냉기·번개 저항 10씩','구원 1, 나머지 인내'],notes:'1인방 기준. 보스별 실제 저항과 버프 유지 확인.',source:['https://d2r.org/mechanics/smite']},
{id:'warlock-bane',n:'재앙 활 악마술사',en:'Hex: Bane Warlock',alias:'데몬 크로스보우 안개 악술 워락',cls:'악마술사',type:'사냥',img:'fanat',patch:'시즌 16 · 3.4',state:'데이터 기반 추천',desc:'빠른 데몬 크로스보우 안개를 사용하는 마법 사냥형. 강력한 고급 물리 베이스와는 프레임을 비교.',gear:[],stats:[['무기','안개'],['베이스','Demon Crossbow'],['패캐','75 목표'],['관통','100%']],skills:['재앙(Hex: Bane) 20','거울상 칼날(Mirrored Blades) 20','Consume 20','세부 투자량은 레벨에 맞춰 조정'],notes:'일반 사냥 중심이며 모든 상황에서 콜로서스 크로스보우보다 강하다는 보장은 없음.',source:['https://d2r.org/data/skills/hex-bane','https://d2r.org/mechanics/mirrored-blades']},
{id:'bow-amazon',n:'물리 활아마 영원 세팅',en:'Eternity Bow Amazon',alias:'아마존 그랜드 메이트런 신뢰 용병',cls:'아마존',type:'사냥',img:null,patch:'시즌 16 · 3.4',state:'비교 후보',desc:'+3 그랜드 메이트런 보우 영원과 신뢰 용병 조합 후보. 신뢰·윈드포스 대비 실측 검증 필요.',gear:['stone'],stats:[['베이스','GMB'],['영원 소켓','5'],['용병','Faith'],['공속','95 목표']],skills:['다발 사격 · 속사 · 유도 화살','관통·치명타 보완'],notes:'영원은 시즌 16 신규 확장 래더/오프라인 활 제작 가능. 스탠 제작은 확인 후 진행.',source:['https://d2r.org/runewords/eternity']}
];
export const runewords=[
{n:'고뇌',en:'Grief',cat:'무기',r:'Eth Tir Lo Mal Ral',k:'에드 티르 로 말 랄',base:'5소켓 페이즈 블레이드(Phase Blade)',note:'추가 피해 +390~400 우선. 무기 기본 증뎀이 슴질에 적용되는 것으로 혼동 금지.',url:source+'runewords/grief',img:'grief'},
{n:'치료',en:'Cure',cat:'용병 투구',r:'Shael Io Tal',k:'샤엘 이오 탈',base:'3소켓 에테 본 비지즈(Bone Visage) / 데몬헤드(Demonhead)',note:'정화 오라는 베이스와 무관. 용병 힘 요구치 확인.',url:source+'runewords/cure'},
{n:'망명',en:'Exile',cat:'방패',r:'Vex Ohm Ist Dol',k:'벡스 오움 이스트 돌',base:'4소켓 에테 45올레 세이크리드 타아지',note:'15% 라탭과 방어력이 장점. 4다이아 세타 대비 저항 76 손실 보충.',url:source+'runewords/exile',img:'seta'},
{n:'안개',en:'Mist',cat:'무기',r:'Cham Shael Gul Thul Ith',k:'참 샤엘 굴 주울 아이드',base:'5소켓 데몬 크로스보우(Demon Crossbow)',note:'재앙 악마술사 사냥형. 빠른 프레임과 실제 피해 비교.',url:source+'runewords/mist'},
{n:'영원',en:'Eternity',cat:'무기',r:'Amn Ber Ist Sol Sur',k:'앰 베르 이스트 솔 수르',base:'5소켓 +3 그랜드 메이트런 보우(GMB)',note:'현재 래더/오프라인 활 허용. 모드별 제작 가능 여부 반드시 확인.',url:source+'runewords/eternity'},
{n:'배신',en:'Treachery',cat:'갑옷',r:'Shael Thul Lem',k:'샤엘 주울 렘',base:'3소켓 일반 갑옷',note:'15레벨 흐리기 사전 발동 (+60 저항, 15% DR).',url:source+'runewords/treachery',img:'guardian'}
];
export const faq=[
{q:'악의 소굴을 버스 받았는데 왜 퀘스트 완료가 안 될까?',en:'Den of Evil',tags:'퀘스트 악의 소굴 버스',a:'퀘스트 미완료 캐릭터가 소굴 안 몬스터를 최소 한 마리 처치해야 완료 조건이 충족될 수 있다. 내 캐릭터로 새 방을 만들고 한 마리 직접 처치 후 파티원이 나머지를 정리하게 한다.',url:'https://us.forums.blizzard.com/en/d2r/t/tips-sharingmostly-for-new-players/89988'},
{q:'횃불 19/20과 20/19 중 어떤 게 좋을까?',en:'Hellfire Torch',tags:'횃불 저항 능력치',a:'우버용 슴딘은 저항이 목표에 못 미치면 19/20, 선고 상태에서도 목표 저항이 충족되면 20/19. 차이는 매우 작아서 가격도 고려.',url:source+'data/uniques/hellfire-torch'},
{q:'물파참에서 가장 중요한 옵션 3개는?',en:'Renewed Bone Break',tags:'물파참 물깎 생명력 패힛',a:'슴딘은 물깎 -10%, 생명력 50+, FHR 18%+ (이미 패힛 목표를 달성했으면 모든 능력치). 받는 물리 피해 증가를 감수할 필요가 있는지 확인.',url:source+'data/uniques/renewed-bone-break'},
{q:'탄크레드 부츠는 어디에서 파밍할까?',en:"Tancred’s Hobnails",tags:'탄크 연대기 카우 도박',a:'일반 노멀 카우킹이 좋은 후보지만 공포화·이벤트 여부에 따라 드롭 테이블이 달라진다. 확률은 현행 조건 확인 후 표기. 저레벨 Boots 도박도 대안.',url:'https://d2rdrops.com/wiki/set-items/tancreds-hobnails/'},
{q:'안식에 접어듬 옵션은 무슨 의미일까?',en:'Slain Monsters Rest in Peace',tags:'안식 시체 폭발 니흘라탁',a:'해당 효과를 가진 캐릭터가 처치한 몬스터의 시체를 부활·시체폭발 등에 사용할 수 없게 한다. 죽일 때 적용되며 드롭은 그대로.',url:'https://www.theamazonbasin.com/wiki/index.php/Slain_Monsters_Rest_in_Peace'}
];
export const bosses=[
{n:'횃불 · 우버 트리스트럼',en:'Uber Tristram',img:'baal',res:'누적 원소 저항 320+',desc:'메피스토 먼저 유인·분리. 선고 -125 대응, 라탭과 상처 악화 유지. 8인방 추가 보상 근거 없음.',url:source+'data/areas/uber-tristram'},
{n:'탈릭',en:'Talic',img:'talic',res:'화염 저항 95% · 물리 50%',desc:'소용돌이·화염 공격. 기본 처치 순서 1순위. 왜성 등 보스별 생존 장비.',url:source+'data/monsters/talic-colossal1'},
{n:'마도크',en:'Madawc',img:'madawc',res:'번개 저항 95% · 물리 30%',desc:'원거리 투척·번개. 마지막이면 감시자의 천둥/빛 중 하나.',url:source+'data/monsters/madawc-colossal2'},
{n:'콜릭',en:'Korlic',img:'korlic',res:'냉기 저항 95% · 물리 66%',desc:'도약·눈보라. 마지막이면 보호자의 돌/서리 중 하나.',url:source+'data/monsters/korlic-colossal3'}
];
export const runeN='El Eld Tir Nef Eth Ith Tal Ral Ort Thul Amn Sol Shael Dol Hel Io Lum Ko Fal Lem Pul Um Mal Ist Gul Vex Ohm Lo Sur Ber Jah Cham Zod'.split(' ');
export const runeK='엘 엘드 티르 네프 에드 아이드 탈 랄 오르트 주울 앰 솔 샤엘 돌 헬 이오 룸 코 팔 렘 풀 우움 말 이스트 굴 벡스 오움 로 수르 베르 자 참 조드'.split(' ');
export const hrv=[...Array(14).fill(.0008),.0016,.0016,.01,.01,.01,.02,.04,.06,.1,.16,.25,.5,.75,1.25,1.75,3.5,3,.4,.9];
export const ladder={Ist:1,Jah:28,Ber:25,Zod:19,Sur:12,Cham:8,Lo:7,Ohm:4,Vex:2};export const standard={Ist:1,Jah:14,Ber:13,Sur:8,Cham:12,Lo:7,Ohm:4,Vex:2.7};

items.push(...[
  {
    "id": "infinity",
    "n": "무한",
    "en": "Infinity",
    "alias": "무공 무한 선고 포탑",
    "cat": "룬워드",
    "slot": "무기",
    "img": "spear",
    "why": "극오염 포탑 본체가 착용해 선고 오라로 적 화염·번개 저항을 낮춘다.",
    "rolls": [
      "12레벨 선고 오라 고정",
      "4소켓 베이스, 힘·민첩 요구치 우선",
      "본체의 적 번개 저항 감소는 용병에게 이전되지 않음"
    ],
    "use": "극오염 포탑 악마술사",
    "url": "https://d2r.org/runewords/infinity"
  },
  {
    "id": "measured-wrath",
    "n": "신중한 진노",
    "en": "Measured Wrath",
    "alias": "불탄 문헌 오염된 자 소환",
    "cat": "유니크",
    "slot": "마법서",
    "img": "book",
    "why": "오염된 자 소환과 본체 패캐·저항을 확보한다.",
    "rolls": [
      "오염된 자 소환 +3",
      "모든 저항 +27~30",
      "활력 +15~20",
      "25% FCR 고정"
    ],
    "use": "극오염 포탑 악마술사",
    "url": "https://diablo2.inven.co.kr/dataninfo/item/detail.php?code=1207201"
  },
  {
    "id": "griffon",
    "n": "그리폰의 눈",
    "en": "Griffon's Eye",
    "alias": "그리폰 다뎀 번개 용병",
    "cat": "유니크",
    "slot": "투구",
    "img": "crown",
    "why": "액트3 번개 용병의 번개 피해와 적 번개 저항 감소, 25패캐를 확보한다.",
    "rolls": [
      "적 번개 저항 -18~20%",
      "번개 기술 피해 +12~14% 가성비 후보",
      "25% FCR 고정"
    ],
    "use": "액트3 번개 용병 · 번개 캐스터",
    "url": "https://d2r.org/data/uniques/griffons-eye"
  },
  {
    "id": "lightning-facet",
    "n": "무지개 자락 (번개)",
    "en": "Rainbow Facet (Lightning)",
    "alias": "번깎 주얼 라깎 라이트닝 5 5",
    "cat": "주얼",
    "slot": "소켓",
    "img": "thunder",
    "why": "용병 검 6개, 갑옷 4개에 일반 번개 주얼을 장착한다.",
    "rolls": [
      "번개 기술 피해 +5%",
      "적 번개 저항 -5%",
      "일반 주얼 10개, 투구 거대주얼 1개 별도"
    ],
    "use": "번개 용병 · 번개 캐스터",
    "url": "https://d2r.org/data/uniques/rainbow-facet"
  },
  {
    "id": "archon",
    "n": "아콘 플레이트",
    "en": "Archon Plate",
    "alias": "아콘 4소켓 에테 노에테 용병 방어구",
    "cat": "룬워드 재료",
    "slot": "갑옷",
    "img": "guardian",
    "why": "번개 주얼 4개를 장착할 수 있는 경갑. 공유용은 내구도 때문에 노에테 추천.",
    "rolls": [
      "정확히 4소켓",
      "일반 최대 방어 524, 힘 103",
      "에테 최대 방어 786, 힘 93"
    ],
    "use": "액트3 번개 용병 · 번개 캐스터",
    "url": "https://d2r.org/data/items/archon-plate"
  },
  {
    "id": "spirit-monarch",
    "n": "영혼 모너크",
    "en": "Spirit Monarch",
    "alias": "스피릿 33 패캐 에테 모너크",
    "cat": "룬워드",
    "slot": "방패",
    "img": "seta",
    "why": "그리폰 25패캐에 영혼 33~35패캐면 액트3 용병 58% 구간을 충족.",
    "rolls": [
      "33~35% FCR",
      "에테리얼 힘 146 (일반 156)",
      "힘 부족 시 각성의 벽 사용"
    ],
    "use": "액트3 번개 용병 · 캐스터",
    "url": "https://d2r.org/tools/breakpoints/mercenary"
  },
  {
    "id": "lidless",
    "n": "각성의 벽",
    "en": "Lidless Wall",
    "alias": "리드리스 힘 낮은 패캐 방패",
    "cat": "유니크",
    "slot": "방패",
    "img": "seta",
    "why": "모너크 힘이 부족한 용병에게 저렴한 임시 대체 방패.",
    "rolls": [
      "힘 58, 모든 기술 +1",
      "20% FCR (그리폰 합계 45%)",
      "39% 패캐 구간"
    ],
    "use": "액트3 번개 용병 · 캐스터",
    "url": "https://d2r.org/data/uniques/lidless-wall"
  },
  {
    "id": "flame-rift",
    "n": "새로워진 불길의 균열",
    "en": "Renewed Flame Rift",
    "alias": "화염 파괴참 화파참",
    "cat": "참",
    "slot": "인벤토리",
    "img": "sunder",
    "why": "오염된 자의 화염 면역 파괴에 필요. 본체 피해 증가·화깎은 소환수에 직접 적용되지 않는다.",
    "rolls": [
      "화염 면역 파괴, 본체 화저 -70%",
      "생명력 +50~65",
      "매찬 20~25%",
      "모든 능력치 6~8 또는 패힛 18~24%"
    ],
    "use": "극오염 포탑 악마술사",
    "url": "https://d2r.org/data/uniques/renewed-flame-rift"
  },
  {
    "id": "metalgrid",
    "n": "금속 격자",
    "en": "Metalgrid",
    "alias": "금속격자 아이언 골렘 통찰",
    "cat": "유니크",
    "slot": "목걸이",
    "img": "amulet",
    "why": "강철 골렘 충전 기술을 이용해 통찰의 명상 오라를 확보하는 선택지.",
    "rolls": [
      "모든 저항 +25~35",
      "강철 골렘 충전 기술",
      "골렘 소환에 사용한 재료는 소모됨"
    ],
    "use": "극오염 포탑 악마술사",
    "url": "https://d2r.org/data/uniques/metalgrid"
  }
]);
builds.unshift({
  "id": "warlock-tainted",
  "n": "극오염 포탑 악마술사",
  "en": "Tainted Turret Warlock",
  "alias": "오염된 자 악마술사 소환 포탑 무한 번개 용병 플럭스",
  "cls": "악마술사",
  "type": "사냥",
  "img": "flame",
  "patch": "시즌 16 · 3.4",
  "state": "공개 가이드 참고 · P8 미실측",
  "desc": "오염된 자 3기와 본체 무한 선고, 액트3 번개 용병을 조합하는 소환 중심 빌드.",
  "gear": [
    "infinity",
    "measured-wrath",
    "metalgrid",
    "flame-rift",
    "griffon",
    "lightning-facet",
    "archon",
    "spirit-monarch",
    "lidless",
    "thunder"
  ],
  "stats": [
    [
      "오염된 자",
      "3기"
    ],
    [
      "본체 패캐",
      "75% 이상"
    ],
    [
      "용병 패캐",
      "58% 이상"
    ],
    [
      "용병 번개 주얼",
      "10+1개"
    ]
  ],
  "skills": [
    "악마 숙련(Demonic Mastery) 20",
    "피의 맹세(Blood Oath) 20",
    "오염된 자 소환(Summon Tainted) 20",
    "끓는 피(Blood Boil) 20",
    "염소인간 1, 죽음의 징표 1, 파멸자 3, 포식 1",
    "97레벨 예시: 무기력 11, 울분 1, 죽음 10"
  ],
  "notes": "원본 공개 빌드를 참고한 추천안이며 동일 세팅 풀방을 직접 검증하지 않았다. 본체 무한(Ber Mal Ber Ist), 수수께끼, 3악마 20패캐 투구, 신중한 진노, 금속격자, 마수, 거미 그물띠, 망령걸음, 악마 기술참. 용병은 6소켓 크리스탈 소드와 4소켓 아콘에 5/5 번개 주얼, 그리폰과 감시자의 천둥, 33~35패캐 에테 영혼 모너크. 용병 힘이 146 미만이면 각성의 벽. 화파참의 본체 화저 페널티를 보완하고 소환수를 순간이동으로 모은다.",
  "source": [
    "https://www.youtube.com/watch?v=dC87Z9zEhsY",
    "https://d2r.org/mechanics/summon-tainted",
    "https://d2r.org/tools/breakpoints/mercenary"
  ]
});
runewords.push({"n": "무한", "en": "Infinity", "cat": "무기", "r": "Ber Mal Ber Ist", "k": "베르 말 베르 이스트", "base": "4소켓 허용 미늘창/창; 본체 요구 힘·민첩 우선", "note": "극오염 빌드는 본체 착용. 선고 오라는 고정이고 적 번개 저항 감소는 착용자의 피해에 적용.", "url": "https://d2r.org/runewords/infinity", "img": "spear"});
faq.push({"q": "액트3 용병 영혼 모너크는 꼭 35패캐여야 할까?", "en": "Spirit Monarch FCR", "tags": "모너크 영혼 패캐 번개 용병 그리폰", "a": "그리폰의 25패캐와 영혼 33 이상이면 총 58 이상으로 같은 구간이다. 에테 모너크 힘 146 미만이면 각성의 벽으로 임시 운용한다.", "url": "https://d2r.org/tools/breakpoints/mercenary"});

// 기존 사용자 사이트의 공개 가이드에서 누락된 항목 이관 (원본 보존 링크 https://f6601d8a.diablo-guide.pages.dev/).
items.push(...[
  {
    "id": "monarch-base",
    "n": "모너크 4소켓",
    "en": "Monarch",
    "alias": "모너크 4소켓 Monarch",
    "cat": "룬워드 재료",
    "slot": "방패",
    "img": "seta",
    "why": "4소켓 영혼 또는 불사조 등에 쓰는 대표 방패.",
    "rolls": [
      "4소켓",
      "힘 156 (에테 146)"
    ],
    "use": "캐스터 · 자벨마",
    "url": "https://d2r.org/data/items/monarch"
  },
  {
    "id": "crystal-sword-4",
    "n": "크리스탈 소드 4소켓",
    "en": "Crystal Sword (4 sockets)",
    "alias": "크리스탈 소드 4소켓 Crystal Sword (4 sockets)",
    "cat": "룬워드 재료",
    "slot": "무기",
    "img": "grief",
    "why": "맨땅 영혼 검의 편한 베이스.",
    "rolls": [
      "4소켓",
      "낮은 힘 제한"
    ],
    "use": "캐스터",
    "url": "https://d2r.org/data/items/crystal-sword"
  },
  {
    "id": "polearm-4",
    "n": "통찰용 4소켓 미늘창",
    "en": "Insight Polearm",
    "alias": "통찰용 4소켓 미늘창 Insight Polearm",
    "cat": "룬워드 재료",
    "slot": "용병 무기",
    "img": "spear",
    "why": "명상 오라를 제공하는 통찰 제작용.",
    "rolls": [
      "4소켓",
      "용병용이면 에테리얼 우선",
      "베이스 힘·민첩 요구치 확인"
    ],
    "use": "액트2 용병",
    "url": "https://d2r.org/runewords/insight"
  },
  {
    "id": "eth-polearm",
    "n": "에테리얼 엘리트 4소켓 미늘창",
    "en": "Ethereal Elite Polearm",
    "alias": "에테리얼 엘리트 4소켓 미늘창 Ethereal Elite Polearm",
    "cat": "룬워드 재료",
    "slot": "용병 무기",
    "img": "spear",
    "why": "용병 통찰·무한 등 고가 룬워드 베이스.",
    "rolls": [
      "에테리얼 · 정확히 4소켓",
      "공속 및 힘·민첩 요구치",
      "용병 장착 가능 여부"
    ],
    "use": "액트2 용병",
    "url": "https://d2r.org/runewords/infinity"
  },
  {
    "id": "shako",
    "n": "할리퀸 관모",
    "en": "Harlequin Crest",
    "alias": "할리퀸 관모 Harlequin Crest",
    "cat": "유니크",
    "slot": "투구",
    "img": "helm",
    "why": "범용 +2 기술, 생명·마나, 피해 감소의 투구.",
    "rolls": [
      "모든 기술 +2",
      "피해 감소 10%",
      "매찬 50%"
    ],
    "use": "범용 캐스터",
    "url": "https://d2r.org/data/uniques/harlequin-crest"
  },
  {
    "id": "arachnid",
    "n": "거미 그물띠",
    "en": "Arachnid Mesh",
    "alias": "거미 그물띠 Arachnid Mesh",
    "cat": "유니크",
    "slot": "벨트",
    "img": null,
    "why": "캐스터 패캐와 스킬 확보.",
    "rolls": [
      "모든 기술 +1",
      "20% 시전 속도"
    ],
    "use": "모든 캐스터",
    "url": "https://d2r.org/data/uniques/arachnid-mesh"
  },
  {
    "id": "soj",
    "n": "요르단의 반지",
    "en": "Stone of Jordan",
    "alias": "요르단의 반지 Stone of Jordan",
    "cat": "유니크",
    "slot": "반지",
    "img": "amulet",
    "why": "스킬 및 최대 마나 증가로 주문 시전을 보완.",
    "rolls": [
      "모든 기술 +1",
      "최대 마나 25%"
    ],
    "use": "캐스터",
    "url": "https://d2r.org/data/uniques/the-stone-of-jordan"
  },
  {
    "id": "skiller",
    "n": "직업 기술 거대 부적",
    "en": "Skiller Grand Charm",
    "alias": "직업 기술 거대 부적 Skiller Grand Charm",
    "cat": "참",
    "slot": "인벤토리",
    "img": "sunder",
    "why": "필요한 스킬 계열에 맞춰 부가 옵션을 선택.",
    "rolls": [
      "직업 기술 계열 +1",
      "생명력 또는 패힛"
    ],
    "use": "전 직업",
    "url": "https://f6601d8a.diablo-guide.pages.dev/#items"
  },
  {
    "id": "anni",
    "n": "애니힐러스 작은 부적",
    "en": "Annihilus",
    "alias": "애니힐러스 작은 부적 Annihilus",
    "cat": "참",
    "slot": "인벤토리",
    "img": "sunder",
    "why": "모든 기술·능력치·저항·경험치 보너스.",
    "rolls": [
      "모든 기술 +1",
      "모든 능력치 10~20",
      "모든 저항 10~20",
      "경험치 획득 5~10%"
    ],
    "use": "전 직업",
    "url": "https://d2r.org/data/uniques/annihilus"
  },
  {
    "id": "res-sc",
    "n": "모든 저항 작은 부적",
    "en": "All Resistances Small Charm",
    "alias": "모든 저항 작은 부적 All Resistances Small Charm",
    "cat": "참",
    "slot": "인벤토리",
    "img": "sunder",
    "why": "부족한 원소 저항을 인벤토리로 보충.",
    "rolls": [
      "모든 저항 +5 으뜸",
      "생명력·패힛 등 부가 옵션"
    ],
    "use": "전 직업",
    "url": "https://f6601d8a.diablo-guide.pages.dev/#items"
  },
  {
    "id": "life-res-sc",
    "n": "생명력·저항 작은 부적",
    "en": "Life / Resistance Small Charm",
    "alias": "생명력·저항 작은 부적 Life / Resistance Small Charm",
    "cat": "참",
    "slot": "인벤토리",
    "img": "sunder",
    "why": "생존과 원소 저항을 동시에 보완.",
    "rolls": [
      "생명력 +20 우선",
      "캐릭터에 부족한 저항 선택"
    ],
    "use": "전 직업",
    "url": "https://f6601d8a.diablo-guide.pages.dev/#items"
  },
  {
    "id": "ias-ed-jewel",
    "n": "공속·피해 주얼",
    "en": "IAS / Enhanced Damage Jewel",
    "alias": "공속·피해 주얼 IAS / Enhanced Damage Jewel",
    "cat": "주얼",
    "slot": "소켓",
    "img": "stone",
    "why": "물리 공격의 공속 프레임과 피해 개선.",
    "rolls": [
      "15% 공격 속도",
      "최대 40% 피해 증가",
      "소켓 위치에 따른 적용 확인"
    ],
    "use": "활아마 · 근접",
    "url": "https://f6601d8a.diablo-guide.pages.dev/#items"
  },
  {
    "id": "eth-elite-weapon",
    "n": "에테리얼 엘리트 무기",
    "en": "Ethereal Elite Weapon",
    "alias": "에테리얼 엘리트 무기 Ethereal Elite Weapon",
    "cat": "룬워드 재료",
    "slot": "무기",
    "img": "spear",
    "why": "용병용 고급 룬워드, 일부 근접 무기 제작용.",
    "rolls": [
      "에테리얼",
      "원하는 룬워드 소켓 수",
      "공속·기본 피해·요구치"
    ],
    "use": "용병 · 근접",
    "url": "https://f6601d8a.diablo-guide.pages.dev/#items"
  },
  {
    "id": "magic-helm-3",
    "n": "3소켓 매직 투구",
    "en": "Jeweler’s Circlet / Tiara",
    "alias": "3소켓 매직 투구 Jeweler’s Circlet / Tiara",
    "cat": "룬워드 재료",
    "slot": "투구",
    "img": "crown",
    "why": "주얼 세 개를 이용한 특정 세팅에 쓰이는 매직 투구.",
    "rolls": [
      "정확히 3소켓",
      "시전 속도 또는 달리기/걷기",
      "매직 품질에는 룬워드 제작 불가"
    ],
    "use": "활아마 · 특화 빌드",
    "url": "https://f6601d8a.diablo-guide.pages.dev/#items"
  },
  {
    "id": "armor-4",
    "n": "4소켓 갑옷 베이스",
    "en": "4-socket Armor",
    "alias": "4소켓 갑옷 베이스 4-socket Armor",
    "cat": "룬워드 재료",
    "slot": "갑옷",
    "img": "guardian",
    "why": "인내 등의 4소켓 갑옷 룬워드와 주얼 작업에 사용. 수수께끼는 3소켓.",
    "rolls": [
      "정확히 4소켓",
      "방어력·힘 제한·에테 여부"
    ],
    "use": "전 직업 · 용병",
    "url": "https://f6601d8a.diablo-guide.pages.dev/#items"
  }
]);
builds.push(...[
  {
    "id": "hammerdin",
    "n": "해머딘",
    "en": "Hammerdin",
    "alias": "해머딘 Hammerdin",
    "cls": "성기사",
    "type": "사냥",
    "img": "fanat",
    "patch": "시즌 16 · 3.4",
    "state": "기존 가이드 이관 · 상세 수치 검토 중",
    "desc": "축복받은 망치와 집중 오라를 이용하는 범용 성기사 캐스터.",
    "gear": [
      "seta",
      "spirit-monarch",
      "arachnid"
    ],
    "stats": [
      [
        "목적",
        "일반 사냥"
      ],
      [
        "추천 지역",
        "혼돈의 성역"
      ],
      [
        "스킬",
        "입문 가이드"
      ],
      [
        "검증",
        "이관 자료"
      ]
    ],
    "skills": [
      "축복받은 망치 20",
      "집중 20",
      "축복받은 조준·원기 시너지",
      "신성한 방패 1 이상"
    ],
    "notes": "영혼 무기·방패로 시작하고 수수께끼, 마수, 거미 그물띠로 업그레이드. 추천 사냥터: 혼돈의 성역 · 바알 · 공포의 영역.",
    "source": [
      "https://f6601d8a.diablo-guide.pages.dev/#builds"
    ]
  },
  {
    "id": "blizzard-sorc",
    "n": "블리소서",
    "en": "Blizzard Sorceress",
    "alias": "블리소서 Blizzard Sorceress",
    "cls": "원소술사",
    "type": "사냥",
    "img": "fanat",
    "patch": "시즌 16 · 3.4",
    "state": "기존 가이드 이관 · 상세 수치 검토 중",
    "desc": "냉기 면역을 피하며 저예산 파밍을 시작하기 좋은 원소술사.",
    "gear": [
      "spirit-monarch",
      "shako",
      "arachnid"
    ],
    "stats": [
      [
        "목적",
        "일반 사냥"
      ],
      [
        "추천 지역",
        "고대 토굴"
      ],
      [
        "스킬",
        "입문 가이드"
      ],
      [
        "검증",
        "이관 자료"
      ]
    ],
    "skills": [
      "눈보라 20",
      "얼음살·얼음 작렬·빙하 가시 시너지",
      "냉기 숙련",
      "순간이동 1"
    ],
    "notes": "냉기 면역과 저항을 확인하고 영혼·망울·할리퀸 관모를 활용. 추천 사냥터: 고대 토굴 · 메피스토 · 핀들스킨.",
    "source": [
      "https://f6601d8a.diablo-guide.pages.dev/#builds"
    ]
  },
  {
    "id": "lightning-sorc",
    "n": "체라소서",
    "en": "Lightning Sorceress",
    "alias": "체라소서 Lightning Sorceress",
    "cls": "원소술사",
    "type": "사냥",
    "img": "fanat",
    "patch": "시즌 16 · 3.4",
    "state": "기존 가이드 이관 · 상세 수치 검토 중",
    "desc": "넓은 지역을 연쇄 번개로 정리하는 고급 원소술사.",
    "gear": [
      "griffon",
      "infinity",
      "spirit-monarch",
      "arachnid",
      "soj"
    ],
    "stats": [
      [
        "목적",
        "일반 사냥"
      ],
      [
        "추천 지역",
        "카우 레벨"
      ],
      [
        "스킬",
        "입문 가이드"
      ],
      [
        "검증",
        "이관 자료"
      ]
    ],
    "skills": [
      "연쇄 번개 20",
      "번개 20",
      "번개 숙련 20",
      "번개 계열 시너지"
    ],
    "notes": "적 번개 저항 감소와 시전 프레임을 확보. 번개·연쇄 번개 고유 패캐 구간도 별도 확인. 추천 사냥터: 카우 레벨 · 혼돈의 성역 · 공포의 영역.",
    "source": [
      "https://f6601d8a.diablo-guide.pages.dev/#builds"
    ]
  },
  {
    "id": "javazon",
    "n": "번개 자벨마",
    "en": "Lightning Javazon",
    "alias": "번개 자벨마 Lightning Javazon",
    "cls": "아마존",
    "type": "사냥",
    "img": "fanat",
    "patch": "시즌 16 · 3.4",
    "state": "기존 가이드 이관 · 상세 수치 검토 중",
    "desc": "번개의 격노로 밀집 무리를 빠르게 사냥.",
    "gear": [
      "griffon",
      "infinity",
      "spirit-monarch",
      "lightning-facet"
    ],
    "stats": [
      [
        "목적",
        "일반 사냥"
      ],
      [
        "추천 지역",
        "카우 레벨"
      ],
      [
        "스킬",
        "입문 가이드"
      ],
      [
        "검증",
        "이관 자료"
      ]
    ],
    "skills": [
      "번개의 격노 20",
      "전류의 일격 20",
      "관련 번개 시너지",
      "관통 보완"
    ],
    "notes": "타이탄의 복수, 관통, 투창 수급과 원소 면역 대응을 고려. 추천 사냥터: 카우 레벨 · 공포의 영역 · 세계석 성채.",
    "source": [
      "https://f6601d8a.diablo-guide.pages.dev/#builds"
    ]
  },
  {
    "id": "fohdin",
    "n": "피스트딘",
    "en": "Fist of the Heavens Paladin",
    "alias": "피스트딘 Fist of the Heavens Paladin",
    "cls": "성기사",
    "type": "사냥",
    "img": "fanat",
    "patch": "시즌 16 · 3.4",
    "state": "기존 가이드 이관 · 상세 수치 검토 중",
    "desc": "악마와 언데드 밀집 지역에 특화.",
    "gear": [
      "seta",
      "spirit-monarch",
      "arachnid"
    ],
    "stats": [
      [
        "목적",
        "일반 사냥"
      ],
      [
        "추천 지역",
        "혼돈의 성역"
      ],
      [
        "스킬",
        "입문 가이드"
      ],
      [
        "검증",
        "이관 자료"
      ]
    ],
    "skills": [
      "천상의 주먹 20",
      "신성한 빛줄기 20",
      "신성한 충격·오라 투자 방식 선택"
    ],
    "notes": "영혼과 캐스터 장비, 방패 기본 저항을 확보. 추천 사냥터: 혼돈의 성역 · 바알 · 피트.",
    "source": [
      "https://f6601d8a.diablo-guide.pages.dev/#builds"
    ]
  },
  {
    "id": "poison-nec",
    "n": "독네크",
    "en": "Poison Necromancer",
    "alias": "독네크 Poison Necromancer",
    "cls": "강령술사",
    "type": "사냥",
    "img": "fanat",
    "patch": "시즌 16 · 3.4",
    "state": "기존 가이드 이관 · 상세 수치 검토 중",
    "desc": "맹독 확산으로 첫 시체를 만든 뒤 시체 폭발을 활용.",
    "gear": [
      "arachnid",
      "soj",
      "spirit-monarch"
    ],
    "stats": [
      [
        "목적",
        "일반 사냥"
      ],
      [
        "추천 지역",
        "카우 레벨"
      ],
      [
        "스킬",
        "입문 가이드"
      ],
      [
        "검증",
        "이관 자료"
      ]
    ],
    "skills": [
      "맹독 확산 20",
      "맹독 단도·폭발 시너지",
      "저항 감소",
      "시체 폭발 및 소환 보조"
    ],
    "notes": "죽음의 거미줄, 독 주얼, 독 파괴참을 검토. 선고는 독 저항을 낮추지 않음. 추천 사냥터: 카우 레벨 · 혼돈의 성역 · 공포의 영역.",
    "source": [
      "https://f6601d8a.diablo-guide.pages.dev/#builds"
    ]
  },
  {
    "id": "trapsin",
    "n": "트랩씬",
    "en": "Trap Assassin",
    "alias": "트랩씬 Trap Assassin",
    "cls": "암살자",
    "type": "사냥",
    "img": "fanat",
    "patch": "시즌 16 · 3.4",
    "state": "기존 가이드 이관 · 상세 수치 검토 중",
    "desc": "덫을 설치하고 원거리에서 안정적으로 파밍.",
    "gear": [
      "spirit-monarch",
      "shako",
      "lightning-facet"
    ],
    "stats": [
      [
        "목적",
        "일반 사냥"
      ],
      [
        "추천 지역",
        "피트"
      ],
      [
        "스킬",
        "입문 가이드"
      ],
      [
        "검증",
        "이관 자료"
      ]
    ],
    "skills": [
      "번개 파수기 20",
      "번개 줄기 파수기·감전 그물 시너지",
      "죽음 파수기",
      "그림자 보조"
    ],
    "notes": "덫 설치는 공격 속도와 무기 속도, 순간이동은 시전 속도를 따로 비교. 추천 사냥터: 피트 · 혼돈의 성역 · 세계석 성채.",
    "source": [
      "https://f6601d8a.diablo-guide.pages.dev/#builds"
    ]
  },
  {
    "id": "whirlwind-barb",
    "n": "휠바바",
    "en": "Whirlwind Barbarian",
    "alias": "휠바바 Whirlwind Barbarian",
    "cls": "야만용사",
    "type": "사냥",
    "img": "fanat",
    "patch": "시즌 16 · 3.4",
    "state": "기존 가이드 이관 · 상세 수치 검토 중",
    "desc": "소용돌이로 근접 사냥하고 아이템 발견을 활용.",
    "gear": [
      "grief",
      "gface",
      "dracul"
    ],
    "stats": [
      [
        "목적",
        "일반 사냥"
      ],
      [
        "추천 지역",
        "트라빈컬"
      ],
      [
        "스킬",
        "입문 가이드"
      ],
      [
        "검증",
        "이관 자료"
      ]
    ],
    "skills": [
      "소용돌이 20",
      "무기 숙련 20",
      "전투 지시 20",
      "아이템 발견·광폭화 보조"
    ],
    "notes": "공속 프레임, 명중률, 흡수와 저항을 맞추고 두 무기 구성을 선택. 추천 사냥터: 트라빈컬 · 혼돈의 성역 · 바알.",
    "source": [
      "https://f6601d8a.diablo-guide.pages.dev/#builds"
    ]
  },
  {
    "id": "fury-druid",
    "n": "늑드루",
    "en": "Fury Druid",
    "alias": "늑드루 Fury Druid",
    "cls": "드루이드",
    "type": "사냥",
    "img": "fanat",
    "patch": "시즌 16 · 3.4",
    "state": "기존 가이드 이관 · 상세 수치 검토 중",
    "desc": "변신 상태에서 분노로 근접 사냥.",
    "gear": [
      "gface",
      "stone"
    ],
    "stats": [
      [
        "목적",
        "일반 사냥"
      ],
      [
        "추천 지역",
        "공포의 영역"
      ],
      [
        "스킬",
        "입문 가이드"
      ],
      [
        "검증",
        "이관 자료"
      ]
    ],
    "skills": [
      "늑대인간",
      "변신술",
      "분노 20",
      "참나무 현자 또는 울버린의 심장"
    ],
    "notes": "변신 공속 구간과 피해, 생존·저항·흡수 장비를 확인. 추천 사냥터: 공포의 영역 · 혼돈의 성역 · 바알.",
    "source": [
      "https://f6601d8a.diablo-guide.pages.dev/#builds"
    ]
  }
]);
runewords.push(...[
  {
    "n": "영혼",
    "en": "Spirit",
    "cat": "방패",
    "r": "Tal Thul Ort Amn",
    "k": "탈 주울 오르트 앰",
    "base": "4소켓 검 또는 4소켓 방패",
    "note": "크리스탈 소드·브로드 소드, 성기사 전용 방패·모너크.",
    "url": "https://d2r.org/runewords/spirit",
    "img": "seta"
  },
  {
    "n": "통찰",
    "en": "Insight",
    "cat": "용병 장비",
    "r": "Ral Tir Tal Sol",
    "k": "랄 티르 탈 솔",
    "base": "4소켓 허용 미늘창·지팡이·활/쇠뇌",
    "note": "액트2 용병용은 에테리얼 미늘창, 슬롯 호환 확인.",
    "url": "https://d2r.org/runewords/insight",
    "img": "spear"
  },
  {
    "n": "전승",
    "en": "Lore",
    "cat": "투구",
    "r": "Ort Sol",
    "k": "오르트 솔",
    "base": "2소켓 투구",
    "note": "맨땅 기술 +1, 번개 저항 확보.",
    "url": "https://d2r.org/runewords/lore",
    "img": "helm"
  },
  {
    "n": "연기",
    "en": "Smoke",
    "cat": "갑옷",
    "r": "Nef Lum",
    "k": "네프 룸",
    "base": "2소켓 갑옷",
    "note": "저항 부족한 맨땅 캐릭터 또는 용병.",
    "url": "https://d2r.org/runewords/smoke",
    "img": "guardian"
  },
  {
    "n": "초승달",
    "en": "Crescent Moon",
    "cat": "무기",
    "r": "Shael Um Tir",
    "k": "샤엘 우움 티르",
    "base": "3소켓 검·도끼·미늘창",
    "note": "착용자 적 번개 저항 감소. 용병 착용은 용병 피해에 적용.",
    "url": "https://d2r.org/runewords/crescent-moon",
    "img": "grief"
  },
  {
    "n": "수수께끼",
    "en": "Enigma",
    "cat": "갑옷",
    "r": "Jah Ith Ber",
    "k": "자 아이드 베르",
    "base": "3소켓 갑옷",
    "note": "본체용 일반 메이지 플레이트·아콘 플레이트 등.",
    "url": "https://d2r.org/runewords/enigma",
    "img": "guardian"
  },
  {
    "n": "인내",
    "en": "Fortitude",
    "cat": "갑옷",
    "r": "El Sol Dol Lo",
    "k": "엘 솔 돌 로",
    "base": "4소켓 갑옷",
    "note": "본체용 일반 갑옷, 용병용 에테리얼.",
    "url": "https://d2r.org/runewords/fortitude",
    "img": "guardian"
  },
  {
    "n": "잠행",
    "en": "Stealth",
    "cat": "갑옷",
    "r": "Tal Eth",
    "k": "탈 에드",
    "base": "2소켓 갑옷",
    "note": "초반 이동·패캐·패힛.",
    "url": "https://d2r.org/runewords/stealth",
    "img": "guardian"
  },
  {
    "n": "고대인의 서약",
    "en": "Ancient’s Pledge",
    "cat": "방패",
    "r": "Ral Ort Tal",
    "k": "랄 오르트 탈",
    "base": "3소켓 방패",
    "note": "초반 원소 저항.",
    "url": "https://d2r.org/runewords/ancient’s-pledge",
    "img": "seta"
  }
]);
export const areas=[
  [
    "고대 토굴",
    "Ancient Tunnels",
    "냉기 원소술사",
    "85레벨 지역에서 냉기 면역 여부를 확인하며 파밍.",
    "ancient-tunnels"
  ],
  [
    "혼돈의 성역",
    "Chaos Sanctuary",
    "해머딘 · 피스트딘",
    "고급 아이템과 보스 파밍, 면역·동선 고려.",
    "chaos-sanctuary"
  ],
  [
    "카우 레벨",
    "Secret Cow Level",
    "자벨마 · 독네크",
    "룬과 소켓 베이스 파밍. 공포화 이벤트에 따라 드롭 조건이 변함.",
    "moo-moo-farm"
  ],
  [
    "트라빈컬",
    "Travincal",
    "휠바바 · 삥바바",
    "의회원 골드·룬 파밍, 화염 저항과 흡수 확인.",
    "travincal"
  ],
  [
    "공포의 영역",
    "Terror Zones",
    "완성형 사냥 세팅",
    "실시간 지역과 몬스터 레벨에 따라 면역·동선을 비교.",
    "terror-zones"
  ]
];
export const lootGuide=[
  [
    "S",
    "무조건 확인",
    "고급 룬 · 횃불 · 애니힐러스 · 직업 기술참",
    "즉시 줍고 핵심 가변 옵션을 비교한다."
  ],
  [
    "A",
    "소켓과 베이스 확인",
    "에테리얼 엘리트 무기 · 4소켓 미늘창·방패 · 3소켓 갑옷",
    "품질·소켓 수·요구치·기본 옵션을 확인한다."
  ],
  [
    "B",
    "옵션 조합 확인",
    "거대 부적 · 작은 부적 · 주얼 · 직업 전용 투구",
    "스킬·생명력·저항·공속·피해의 조합을 확인한다."
  ],
  [
    "C",
    "용도 확인 후 판단",
    "일반 유니크 · 세트 · 저레벨 베이스",
    "현재 육성과 특정 빌드 사용 가능성을 보고 판단한다."
  ]
];
export const levelingGuide=[
  [
    "01",
    "보통: 스킬과 저항 확보",
    "전승 · 잠행 · 고대인의 서약",
    "2소켓 투구·갑옷, 3소켓 방패, 저항 참"
  ],
  [
    "02",
    "악몽: 영혼과 통찰",
    "영혼 검·방패, 통찰 용병",
    "4소켓 크리스탈 소드, 방패·미늘창"
  ],
  [
    "03",
    "지옥 초반: 생존과 파밍 동선",
    "원소 저항 75% 목표",
    "면역 대응 지역, 저주, 용병 생존"
  ],
  [
    "04",
    "중급: 주력 지역 특화",
    "카우·혼돈·트라빈컬 중 목적 선택",
    "브레이크포인트, 저항, 면역 처리"
  ],
  [
    "05",
    "엔드게임: 수치와 편의성",
    "수수께끼 · 무한 · 고급 부적",
    "사냥 시간과 사망률, 패캐·공속·패힛"
  ]
];
export const buildChecks=[
  [
    "원소술사",
    "캐스터 체크리스트",
    "순간이동 마나 · 패캐 프레임 · 원소 저항 · 용병 생존"
  ],
  [
    "성기사",
    "해머딘·피스트딘 분기",
    "집중 오라 · 망치 위치 · 방패 기본 저항"
  ],
  [
    "아마존",
    "자벨마 관통과 저항",
    "관통 · 투창 수급 · 번개 면역 · 용병 위치"
  ],
  [
    "강령술사",
    "첫 시체와 폭발",
    "첫 시체 · 저항 감소 · 폭발 범위 · 독 면역"
  ],
  [
    "근접",
    "공속 프레임부터",
    "공속 프레임 · 명중률 · 흡수 · 물리 면역"
  ]
];
export const lootRules=[
  "소켓·에테리얼·가변 수치·스킬 조합을 먼저 확인한다.",
  "래더와 스탠 거래 가치는 별도로 판단한다.",
  "가격 데이터가 없다면 임의 가격을 생성하지 않고 확인 대기한다.",
  "룬워드 베이스는 품질, 소켓 수, 요구치, 기본 옵션을 함께 판단한다.",
  "부적은 스킬·저항·생명력 등 옵션의 조합이 중요하다.",
  "룬 시세는 고정값이 아니므로 기준일과 실제 거래 기록을 확인한다."
];

// Catalog expansion · 2026-12-28: source-linked factual rolls and representative artwork.
items.push(...[
 {
  "id": "titans-revenge",
  "n": "거인의 복수",
  "en": "Titan's Revenge",
  "alias": "자벨마 타이탄",
  "cat": "유니크",
  "slot": "무기",
  "img": "item:titans-revenge",
  "why": "편의성과 투창 수급을 중시하는 자벨마의 대표 무기.",
  "rolls": [
   "피해 증가 150–200%",
   "생명력 흡수 5–9%",
   "투창 기술 +2 및 아마존 기술 +2"
  ],
  "use": "아마존",
  "url": "https://d2rdrops.com/ko/wiki/uniques/titans-revenge/"
 },
 {
  "id": "thunderstroke",
  "n": "천둥일격",
  "en": "Thunderstroke",
  "alias": "신타이탄",
  "cat": "유니크",
  "slot": "무기",
  "img": "item:thunderstroke",
  "why": "전류의 일격 및 번개 저항 감소를 활용하는 보스·고급 사냥용.",
  "rolls": [
   "투창 기술 +2–4",
   "적 번개 저항 -15%",
   "공속 15%"
  ],
  "use": "아마존",
  "url": "https://d2rdrops.com/ko/wiki/uniques/thunderstroke/"
 },
 {
  "id": "windforce",
  "n": "바람살",
  "en": "Windforce",
  "alias": "윈포",
  "cat": "유니크",
  "slot": "무기",
  "img": "item:windforce",
  "why": "높은 레벨 비례 최대 피해와 밀쳐내기가 있는 물리 활.",
  "rolls": [
   "마나 흡수 6–8%",
   "공속 20%",
   "레벨 비례 최대 피해"
  ],
  "use": "아마존",
  "url": "https://d2rdrops.com/ko/wiki/uniques/windforce/"
 },
 {
  "id": "deaths-web",
  "n": "죽음의 거미줄",
  "en": "Death's Web",
  "alias": "데쓰웹 독네크",
  "cat": "유니크",
  "slot": "무기",
  "img": "item:deaths-web",
  "why": "독 저항 감소가 핵심인 독 강령술사 무기.",
  "rolls": [
   "적 독 저항 -40~-50%",
   "독과 뼈 기술 +1–2",
   "모든 기술 +2"
  ],
  "use": "강령술사",
  "url": "https://d2rdrops.com/ko/wiki/uniques/deaths-web/"
 },
 {
  "id": "the-oculus",
  "n": "망울",
  "en": "The Oculus",
  "alias": "오큘러스",
  "cat": "유니크",
  "slot": "무기",
  "img": "item:the-oculus",
  "why": "패캐·저항·매찬을 동시에 확보하는 원소술사 파밍 장비. 피격 순간이동에 주의.",
  "rolls": [
   "원소술사 기술 +3",
   "패캐 30%",
   "매찬 50%"
  ],
  "use": "원소술사",
  "url": "https://d2rdrops.com/ko/wiki/uniques/the-oculus/"
 },
 {
  "id": "skin-of-the-vipermagi",
  "n": "독사마술사의 가죽",
  "en": "Skin of the Vipermagi",
  "alias": "소서 구교복",
  "cat": "유니크",
  "slot": "갑옷",
  "img": "item:skin-of-the-vipermagi",
  "why": "수수께끼 전 단계에서 패캐와 저항을 저렴하게 확보.",
  "rolls": [
   "모든 저항 20–35",
   "패캐 30%",
   "마법 피해 감소 9–13"
  ],
  "use": "캐스터",
  "url": "https://d2rdrops.com/ko/wiki/uniques/skin-of-the-vipermagi/"
 },
 {
  "id": "magefist",
  "n": "마수",
  "en": "Magefist",
  "alias": "메피장",
  "cat": "유니크",
  "slot": "장갑",
  "img": "item:magefist",
  "why": "캐스터의 패캐 장갑, 화염 빌드에 추가 이점.",
  "rolls": [
   "패캐 20%",
   "화염 기술 +1",
   "마나 재생 25%"
  ],
  "use": "캐스터 · 악마술사",
  "url": "https://d2rdrops.com/ko/wiki/uniques/magefist/"
 },
 {
  "id": "frostburn",
  "n": "서리불꽃",
  "en": "Frostburn",
  "alias": "프로스트번",
  "cat": "유니크",
  "slot": "장갑",
  "img": "item:frostburn",
  "why": "최대 마나가 필요한 세팅용. 패캐 장갑과 비교.",
  "rolls": [
   "최대 마나 +40%",
   "방어 증가 10–20%"
  ],
  "use": "마나 중심 빌드",
  "url": "https://d2rdrops.com/ko/wiki/uniques/frostburn/"
 },
 {
  "id": "raven-frost",
  "n": "칠흑 서리",
  "en": "Raven Frost",
  "alias": "레이븐링 레이븐",
  "cat": "유니크",
  "slot": "반지",
  "img": "item:raven-frost",
  "why": "빙결 방지와 민첩을 확보하는 근접·슴딘용.",
  "rolls": [
   "민첩 15–20",
   "명중률 150–250",
   "빙결 방지"
  ],
  "use": "근접 · 슴딘 · 활아마",
  "url": "https://d2rdrops.com/ko/wiki/uniques/raven-frost/"
 },
 {
  "id": "dwarf-star",
  "n": "왜성",
  "en": "Dwarf Star",
  "alias": "드워프링",
  "cat": "유니크",
  "slot": "반지",
  "img": "item:dwarf-star",
  "why": "화염 흡수와 금화 수급. 횃불·트라빈컬에서 검토.",
  "rolls": [
   "화염 흡수 15%",
   "마법 피해 감소 12–15",
   "생명력 +40"
  ],
  "use": "슴딘 · 삥바바",
  "url": "https://d2rdrops.com/ko/wiki/uniques/dwarf-star/"
 },
 {
  "id": "gore-rider",
  "n": "선혈 기수",
  "en": "Gore Rider",
  "alias": "고어라이더",
  "cat": "유니크",
  "slot": "장화",
  "img": "item:gore-rider",
  "why": "강타·치명적 공격·상처 악화를 함께 제공.",
  "rolls": [
   "강타 15%",
   "치명적 공격 15%",
   "상처 악화 10%"
  ],
  "use": "근접 · 활아마",
  "url": "https://d2rdrops.com/ko/wiki/uniques/gore-rider/"
 },
 {
  "id": "goblin-toe",
  "n": "고블린 발가락",
  "en": "Goblin Toe",
  "alias": "고블린토",
  "cat": "유니크",
  "slot": "장화",
  "img": "item:goblin-toe",
  "why": "강타 수치를 우선할 때 좋은 저예산 횃불용 장화.",
  "rolls": [
   "강타 25%",
   "이동 속도 보너스 없음"
  ],
  "use": "슴딘",
  "url": "https://d2rdrops.com/ko/wiki/uniques/goblin-toe/"
 },
 {
  "id": "war-traveler",
  "n": "전쟁 여행자",
  "en": "War Traveler",
  "alias": "배추",
  "cat": "유니크",
  "slot": "장화",
  "img": "item:war-traveler",
  "why": "매찬과 추가 물리 피해를 동시에 얻는 파밍 장화.",
  "rolls": [
   "매찬 30–50%",
   "피해 15–25 추가",
   "힘·활력 +10"
  ],
  "use": "전 직업 · 활아마",
  "url": "https://d2rdrops.com/ko/wiki/uniques/war-traveler/"
 },
 {
  "id": "thundergods-vigor",
  "n": "천둥신의 박력",
  "en": "Thundergod's Vigor",
  "alias": "선더갓 썬더갓",
  "cat": "유니크",
  "slot": "벨트",
  "img": "item:thundergods-vigor",
  "why": "번개 저항 상한과 흡수로 우버 메피스토 등 대응.",
  "rolls": [
   "최대 번개 저항 +10%",
   "번개 흡수 +20",
   "힘·활력 +20"
  ],
  "use": "슴딘 · 자벨마",
  "url": "https://d2rdrops.com/ko/wiki/uniques/thundergods-vigor/"
 },
 {
  "id": "verdungos-hearty-cord",
  "n": "베르둔고의 튼튼한 노끈",
  "en": "Verdungo's Hearty Cord",
  "alias": "미스릴 벨트",
  "cat": "유니크",
  "slot": "벨트",
  "img": "item:verdungos-hearty-cord",
  "why": "물리 피해와 생존을 보완하는 벨트.",
  "rolls": [
   "물리 피해 감소 10–15%",
   "활력 30–40",
   "패힛 10%"
  ],
  "use": "근접 · 횃불",
  "url": "https://d2rdrops.com/ko/wiki/uniques/verdungos-hearty-cord/"
 },
 {
  "id": "razortail",
  "n": "서슬꼬리",
  "en": "Razortail",
  "alias": "관통벨트",
  "cat": "유니크",
  "slot": "벨트",
  "img": "item:razortail",
  "why": "자벨마·활아마의 관통을 늘려 밀집 몬스터에 유리.",
  "rolls": [
   "관통 33%",
   "민첩 +15",
   "최대 피해 +10"
  ],
  "use": "아마존",
  "url": "https://d2rdrops.com/ko/wiki/uniques/razortail/"
 },
 {
  "id": "highlords-wrath",
  "n": "대군주의 진노",
  "en": "Highlord's Wrath",
  "alias": "하이로드",
  "cat": "유니크",
  "slot": "목걸이",
  "img": "item:highlords-wrath",
  "why": "공속 프레임과 치명적 공격을 챙기는 물리 장비.",
  "rolls": [
   "공속 20%",
   "레벨 비례 치명적 공격",
   "번개 저항 35%"
  ],
  "use": "근접 · 활아마",
  "url": "https://d2rdrops.com/ko/wiki/uniques/highlords-wrath/"
 },
 {
  "id": "atmas-scarab",
  "n": "아트마의 스카라베",
  "en": "Atma's Scarab",
  "alias": "아트마",
  "cat": "유니크",
  "slot": "목걸이",
  "img": "item:atmas-scarab",
  "why": "피해 증폭 발동을 활용하는 물리 활 빌드. 다른 저주와 충돌 검토.",
  "rolls": [
   "타격 시 피해 증폭 5%",
   "독 저항 75%",
   "명중률 보너스 20%"
  ],
  "use": "활아마",
  "url": "https://d2rdrops.com/ko/wiki/uniques/atmas-scarab/"
 },
 {
  "id": "the-reapers-toll",
  "n": "사신의 종소리",
  "en": "The Reaper's Toll",
  "alias": "사종",
  "cat": "유니크",
  "slot": "무기",
  "img": "item:the-reapers-toll",
  "why": "노화와 생명력 흡수를 제공하는 물리 빌드 용병 무기.",
  "rolls": [
   "생명력 흡수 11–15%",
   "피해 증가 190–240%",
   "타격 시 노화 33%"
  ],
  "use": "액트2 용병",
  "url": "https://d2rdrops.com/ko/wiki/uniques/the-reapers-toll/"
 },
 {
  "id": "andariels-visage",
  "n": "안다리엘의 두개골",
  "en": "Andariel's Visage",
  "alias": "안뚜 안다뚜껑",
  "cat": "유니크",
  "slot": "투구",
  "img": "item:andariels-visage",
  "why": "용병 공속과 흡수, 힘 보완. 화염 저항 패널티를 소켓으로 보완.",
  "rolls": [
   "힘 25–30",
   "생명력 흡수 8–10%",
   "화염 저항 -30%, 공속 20%"
  ],
  "use": "용병",
  "url": "https://d2rdrops.com/ko/wiki/uniques/andariels-visage/"
 },
 {
  "id": "vampire-gaze",
  "n": "흡혈귀의 눈길",
  "en": "Vampire Gaze",
  "alias": "뱀파장 뱀파이어 게이즈",
  "cat": "유니크",
  "slot": "투구",
  "img": "item:vampire-gaze",
  "why": "생명력 흡수와 물리 피해 감소로 용병 안정성을 확보.",
  "rolls": [
   "물리 피해 감소 15–20%",
   "생명력 흡수 6–8%",
   "마법 피해 감소 10–15"
  ],
  "use": "용병",
  "url": "https://d2rdrops.com/ko/wiki/uniques/vampire-gaze/"
 },
 {
  "id": "kiras-guardian",
  "n": "키라의 수호자",
  "en": "Kira's Guardian",
  "alias": "키라",
  "cat": "유니크",
  "slot": "투구",
  "img": "item:kiras-guardian",
  "why": "저항과 빙결 방지를 우선하는 용병·본체 장비.",
  "rolls": [
   "모든 저항 50–70",
   "빙결 방지",
   "패힛 20%"
  ],
  "use": "용병 · 생존",
  "url": "https://d2rdrops.com/ko/wiki/uniques/kiras-guardian/"
 },
 {
  "id": "herald-of-zakarum",
  "n": "자카룸의 전령",
  "en": "Herald of Zakarum",
  "alias": "자카럼 쉴드",
  "cat": "유니크",
  "slot": "방패",
  "img": "item:herald-of-zakarum",
  "why": "성기사 기술과 방어를 함께 확보하는 유니크 방패.",
  "rolls": [
   "모든 저항 +50",
   "성기사 +2, 전투 기술 +2",
   "방어 증가 150–200%"
  ],
  "use": "성기사",
  "url": "https://d2rdrops.com/ko/wiki/uniques/herald-of-zakarum/"
 },
 {
  "id": "stormshield",
  "n": "폭풍막이",
  "en": "Stormshield",
  "alias": "유닉 모너크",
  "cat": "유니크",
  "slot": "방패",
  "img": "item:stormshield",
  "why": "물리 피해를 줄이는 단단한 방패. 패캐와 기술이 필요한 경우 영혼과 비교.",
  "rolls": [
   "물리 피해 감소 35%",
   "막기 속도 35%",
   "냉기 저항 60%, 번개 25%"
  ],
  "use": "생존 중심",
  "url": "https://d2rdrops.com/ko/wiki/uniques/stormshield/"
 },
 {
  "id": "natures-peace",
  "n": "자연의 평화",
  "en": "Nature's Peace",
  "alias": "네이처스 피스",
  "cat": "유니크",
  "slot": "반지",
  "img": "item:natures-peace",
  "why": "니흘라탁 시체 폭발 위험을 줄일 수 있는 반지. 착용자 막타 기준.",
  "rolls": [
   "처치한 괴물이 안식에 듦",
   "독 저항 20–30%",
   "피해 감소 7–11"
  ],
  "use": "니흘라탁 파밍",
  "url": "https://d2rdrops.com/ko/wiki/uniques/natures-peace/"
 },
 {
  "id": "laying-of-hands",
  "n": "안수",
  "en": "Laying of Hands",
  "alias": "고무장갑",
  "cat": "세트",
  "slot": "장갑",
  "img": "item:laying-of-hands",
  "why": "악마 몬스터를 물리 공격으로 잡는 빌드용.",
  "rolls": [
   "악마 대상 피해 +350%",
   "공속 20%",
   "화염 저항 50%"
  ],
  "use": "활아마 · 근접",
  "url": "https://d2rdrops.com/ko/wiki/set-items/laying-of-hands/"
 },
 {
  "id": "griswolds-honor",
  "n": "그리스월드의 명예",
  "en": "Griswold's Honor",
  "alias": "그리스월드 명예 볼텍스",
  "cat": "세트",
  "slot": "방패",
  "img": "item:griswolds-honor",
  "why": "3소켓과 기본 저항. 최상급 다이아몬드 3개로 가성비 저항 세팅.",
  "rolls": [
   "고정 3소켓",
   "모든 저항 45",
   "막기 속도 65%"
  ],
  "use": "성기사 · 슴딘",
  "url": "https://d2rdrops.com/ko/wiki/set-items/griswolds-honor/"
 },
 {
  "id": "griswolds-redemption",
  "n": "그리스월드의 구원",
  "en": "Griswold's Redemption",
  "alias": "그리스월드 구원 카두세우스",
  "cat": "세트",
  "slot": "무기",
  "img": "item:griswolds-redemption",
  "why": "풀세트의 소켓 자유도. 비싼 주얼 작업 전 3/4소켓 확인.",
  "rolls": [
   "3–4소켓 변동",
   "피해 증가 200–240%",
   "공속 40%"
  ],
  "use": "성기사",
  "url": "https://d2rdrops.com/ko/wiki/set-items/griswolds-redemption/"
 },
 {
  "id": "deaths-fathom",
  "n": "죽음의 깊이",
  "en": "Death's Fathom",
  "alias": "데쓰패덤 콜뎀",
  "cat": "유니크",
  "slot": "무기",
  "img": "item:deaths-fathom",
  "why": "냉기 기술 피해가 핵심인 블리자드 원소술사 엔드게임 무기.",
  "rolls": [
   "냉기 기술 피해 15–30%",
   "화염·번개 저항 25–40%",
   "패캐 20%"
  ],
  "use": "원소술사",
  "url": "https://d2rdrops.com/ko/wiki/uniques/deaths-fathom/"
 },
 {
  "id": "maras-kaleidoscope",
  "n": "마라의 만화경",
  "en": "Mara's Kaleidoscope",
  "alias": "마라목",
  "cat": "유니크",
  "slot": "목걸이",
  "img": "item:maras-kaleidoscope",
  "why": "모든 기술과 저항을 확보하는 범용 목걸이.",
  "rolls": [
   "모든 저항 20–30",
   "모든 기술 +2",
   "모든 능력치 +5"
  ],
  "use": "전 직업",
  "url": "https://d2rdrops.com/ko/wiki/uniques/maras-kaleidoscope/"
 }
]);
runewords.push(...[
 {
  "n": "소집",
  "en": "Call to Arms",
  "cat": "무기",
  "r": "Amn Ral Mal Ist Ohm",
  "k": "앰 랄 말 이스트 오움",
  "base": "5소켓 무기",
  "note": "전투 지시 수치 우선. 본체 낮은 요구치의 크리스탈 소드/플레일 고려.",
  "url": "https://classic.battle.net/diablo2exp/items/runewords-110.shtml",
  "img": "rw:Call to Arms"
 },
 {
  "n": "참나무의 심장",
  "en": "Heart of the Oak",
  "cat": "무기",
  "r": "Ko Vex Pul Thul",
  "k": "코 벡스 풀 주울",
  "base": "4소켓 지팡이 또는 허용 메이스",
  "note": "캐스터는 4소켓 플레일 권장. 모든 기술 +3, 패캐 40%와 가변 저항.",
  "url": "https://classic.battle.net/diablo2exp/items/runewords-110.shtml",
  "img": "rw:Heart of the Oak"
 },
 {
  "n": "신뢰",
  "en": "Faith",
  "cat": "무기",
  "r": "Ohm Jah Lem Eld",
  "k": "오움 자 렘 엘드",
  "base": "4소켓 원거리 무기",
  "note": "광신 오라 12–15 변동. 액트1 용병 착용 가능 베이스/요구치 확인.",
  "url": "https://classic.battle.net/diablo2exp/items/runewords-110.shtml",
  "img": "rw:Faith"
 },
 {
  "n": "협박",
  "en": "Duress",
  "cat": "갑옷",
  "r": "Shael Um Thul",
  "k": "샤엘 우움 주울",
  "base": "3소켓 갑옷",
  "note": "강타 15%, 상처 악화 33%. 횃불 저예산 갑옷 선택지.",
  "url": "https://classic.battle.net/diablo2exp/items/runewords-110.shtml",
  "img": "rw:Duress"
 },
 {
  "n": "어둠",
  "en": "Black",
  "cat": "무기",
  "r": "Thul Io Nef",
  "k": "주울 이오 네프",
  "base": "3소켓 곤봉·망치·메이스",
  "note": "3소켓 플레일 추천, 강타 40%로 저예산 슴딘.",
  "url": "https://classic.battle.net/diablo2exp/items/runewords-original.shtml",
  "img": "rw:Black"
 },
 {
  "n": "힘",
  "en": "Strength",
  "cat": "무기",
  "r": "Amn Tir",
  "k": "앰 티르",
  "base": "2소켓 근접 무기",
  "note": "초반 강타 25%와 생명력 흡수를 확보.",
  "url": "https://classic.battle.net/diablo2exp/items/runewords-original.shtml",
  "img": "rw:Strength"
 },
 {
  "n": "각운",
  "en": "Rhyme",
  "cat": "방패",
  "r": "Shael Eth",
  "k": "샤엘 에드",
  "base": "2소켓 방패",
  "note": "빙결 방지와 저항, 맨땅 파밍; 성기사 기본 저항 방패 고려.",
  "url": "https://classic.battle.net/diablo2exp/items/runewords-original.shtml",
  "img": "rw:Rhyme"
 },
 {
  "n": "잎새",
  "en": "Leaf",
  "cat": "무기",
  "r": "Tir Ral",
  "k": "티르 랄",
  "base": "2소켓 지팡이",
  "note": "화염 기술 +3. 법사 화염구 등 기본 기술이 붙은 지팡이 검토.",
  "url": "https://classic.battle.net/diablo2exp/items/runewords-original.shtml",
  "img": "rw:Leaf"
 },
 {
  "n": "악의",
  "en": "Malice",
  "cat": "무기",
  "r": "Ith El Eth",
  "k": "아이드 엘 에드",
  "base": "3소켓 근접 무기",
  "note": "초반 상처 악화 100%, 생명력 감소에 유의.",
  "url": "https://classic.battle.net/diablo2exp/items/runewords-original.shtml",
  "img": "rw:Malice"
 },
 {
  "n": "집행자",
  "en": "Lawbringer",
  "cat": "무기",
  "r": "Amn Lem Ko",
  "k": "앰 렘 코",
  "base": "3소켓 검·망치·셉터",
  "note": "노화/성역 오라. 안식 옵션으로 시체 활용 빌드와의 충돌 확인.",
  "url": "https://classic.battle.net/diablo2exp/items/runewords-110.shtml",
  "img": "rw:Lawbringer"
 },
 {
  "n": "순종",
  "en": "Obedience",
  "cat": "용병 장비",
  "r": "Hel Ko Thul Eth Fal",
  "k": "헬 코 주울 에드 팔",
  "base": "5소켓 미늘창 (검증된 기존 허용 타입)",
  "note": "물리 용병의 높은 피해와 강타. 생명력 흡수는 다른 부위에서.",
  "url": "https://classic.battle.net/diablo2exp/items/runewords-110.shtml",
  "img": "rw:Obedience"
 },
 {
  "n": "긍지",
  "en": "Pride",
  "cat": "용병 장비",
  "r": "Cham Sur Io Lo",
  "k": "참 수르 이오 로",
  "base": "4소켓 미늘창",
  "note": "집중 오라를 고려하는 물리 빌드. 용병 본체 피해·저주 충돌 비교.",
  "url": "https://classic.battle.net/diablo2exp/items/runewords-110.shtml",
  "img": "rw:Pride"
 },
 {
  "n": "명예의 굴레",
  "en": "Chains of Honor",
  "cat": "갑옷",
  "r": "Dol Um Ber Ist",
  "k": "돌 우움 베르 이스트",
  "base": "4소켓 갑옷",
  "note": "모든 기술 +2 및 모든 저항 +65. 고급 생존형, 수수께끼·인내와 비교.",
  "url": "https://classic.battle.net/diablo2exp/items/runewords-110.shtml",
  "img": "rw:Chains of Honor"
 },
 {
  "n": "불사조",
  "en": "Phoenix",
  "cat": "방패",
  "r": "Vex Vex Lo Jah",
  "k": "벡스 벡스 로 자",
  "base": "4소켓 무기 또는 방패",
  "note": "속죄 오라 10–15 변동. 시체 활용, 패캐 손실 및 저항 비교.",
  "url": "https://classic.battle.net/diablo2exp/items/runewords-110.shtml",
  "img": "rw:Phoenix"
 },
 {
  "n": "꿈",
  "en": "Dream",
  "cat": "투구",
  "r": "Io Jah Pul",
  "k": "이오 자 풀",
  "base": "3소켓 투구 또는 방패",
  "note": "신성한 충격 오라 15. 오라 장비 조합 및 모드 확인.",
  "url": "https://classic.battle.net/diablo2exp/items/runewords-110.shtml",
  "img": "rw:Dream"
 },
 {
  "n": "야수",
  "en": "Beast",
  "cat": "무기",
  "r": "Ber Tir Um Mal Lum",
  "k": "베르 티르 우움 말 룸",
  "base": "5소켓 도끼·셉터·망치",
  "note": "광신 오라 9와 강타. 소환·물리 지원용, 베이스 요구치 확인.",
  "url": "https://classic.battle.net/diablo2exp/items/runewords-110.shtml",
  "img": "rw:Beast"
 },
 {
  "n": "죽음의 숨결",
  "en": "Breath of the Dying",
  "cat": "무기",
  "r": "Vex Hel El Eld Zod Eth",
  "k": "벡스 헬 엘 엘드 조드 에드",
  "base": "6소켓 무기",
  "note": "파괴 불가와 흡수, 에테리얼 베이스 고려.",
  "url": "https://classic.battle.net/diablo2exp/items/runewords-110.shtml",
  "img": "rw:Breath of the Dying"
 },
 {
  "n": "죽음",
  "en": "Death",
  "cat": "무기",
  "r": "Hel El Vex Ort Gul",
  "k": "헬 엘 벡스 오르트 굴",
  "base": "5소켓 검·도끼",
  "note": "파괴 불가와 강타. 무기 공속·프레임 별도 검토.",
  "url": "https://classic.battle.net/diablo2exp/items/runewords-110.shtml",
  "img": "rw:Death"
 }
]);
const addedGear={"smite-p8": ["goblin-toe", "thundergods-vigor", "verdungos-hearty-cord", "maras-kaleidoscope", "raven-frost", "dwarf-star"], "smite-p1": ["goblin-toe", "thundergods-vigor", "maras-kaleidoscope", "raven-frost", "dwarf-star", "griswolds-honor"], "bow-amazon": ["windforce", "laying-of-hands", "razortail", "gore-rider", "atmas-scarab", "war-traveler"], "hammerdin": ["skin-of-the-vipermagi", "magefist", "maras-kaleidoscope", "herald-of-zakarum"], "blizzard-sorc": ["the-oculus", "skin-of-the-vipermagi", "magefist", "deaths-fathom", "war-traveler"], "lightning-sorc": ["skin-of-the-vipermagi", "magefist", "maras-kaleidoscope"], "javazon": ["titans-revenge", "thunderstroke", "razortail", "thundergods-vigor", "raven-frost"], "fohdin": ["herald-of-zakarum", "magefist", "maras-kaleidoscope"], "poison-nec": ["deaths-web", "skin-of-the-vipermagi", "maras-kaleidoscope"], "trapsin": ["magefist", "skin-of-the-vipermagi", "maras-kaleidoscope"], "whirlwind-barb": ["gore-rider", "highlords-wrath", "raven-frost", "dwarf-star", "verdungos-hearty-cord"], "fury-druid": ["gore-rider", "highlords-wrath", "raven-frost", "verdungos-hearty-cord"]};
builds.forEach(b=>{if(addedGear[b.id]) b.gear=[...new Set([...b.gear,...addedGear[b.id]])]});

builds.push(...[
 {
  "id": "fire-sorc",
  "n": "화염 원소술사",
  "en": "Fire Sorceress",
  "alias": "화염소서 파볼 소서",
  "cls": "원소술사",
  "type": "사냥",
  "img": "build:fire-sorc",
  "patch": "시즌 16 · 3.4",
  "state": "성장 방향 · 실전 프레임 미검증",
  "desc": "화염구·운석 낙하 중심의 원거리 사냥. 화염 면역 대응이 중요합니다.",
  "gear": [
   "the-oculus",
   "skin-of-the-vipermagi",
   "magefist",
   "arachnid",
   "maras-kaleidoscope",
   "flame-rift"
  ],
  "stats": [
   [
    "목적",
    "사냥"
   ],
   [
    "특화",
    "원거리 광역"
   ],
   [
    "점검",
    "화염 면역"
   ],
   [
    "운용",
    "보스 파밍"
   ]
  ],
  "skills": [
   "화염구 20",
   "운석 낙하 20",
   "화염 숙련 20",
   "화염탄 시너지 · 순간이동 1"
  ],
  "notes": "잎새/영혼으로 시작하고 초승달은 번개용이므로 화염 장비와 혼동하지 마세요. 화염 파괴참 사용 시 본인 저항 감소를 보완.",
  "source": [
   "https://github.com/blizzhackers/d2data/tree/51e7826e67515f4a84583ebaa882339aeeb99758",
   "https://d2rdrops.com/ko/wiki/classes/"
  ]
 },
 {
  "id": "summon-nec",
  "n": "소환 강령술사",
  "en": "Summon Necromancer",
  "alias": "조폭네크 소환네크",
  "cls": "강령술사",
  "type": "사냥",
  "img": "build:summon-nec",
  "patch": "시즌 16 · 3.4",
  "state": "성장 방향 · 실전 프레임 미검증",
  "desc": "해골 군대로 첫 시체를 만든 후 시체 폭발로 광역 처치.",
  "gear": [
   "shako",
   "spirit-monarch",
   "maras-kaleidoscope",
   "arachnid",
   "the-reapers-toll"
  ],
  "stats": [
   [
    "목적",
    "사냥"
   ],
   [
    "특화",
    "소환 안정"
   ],
   [
    "점검",
    "시체 폭발"
   ],
   [
    "운용",
    "저주"
   ]
  ],
  "skills": [
   "해골 되살리기 20",
   "해골 숙련 20",
   "시체 폭발 확장",
   "피해 증폭 1 · 소환 보조"
  ],
  "notes": "저예산은 영혼과 전승, 용병 통찰부터. 고급은 수수께끼의 이동/소환 집중과 야수 같은 지원을 비교. 안식 옵션을 피하세요.",
  "source": [
   "https://github.com/blizzhackers/d2data/tree/51e7826e67515f4a84583ebaa882339aeeb99758",
   "https://d2rdrops.com/ko/wiki/classes/"
  ]
 },
 {
  "id": "frenzy-barb",
  "n": "광분 야만용사",
  "en": "Frenzy Barbarian",
  "alias": "프렌지바바 쌍수",
  "cls": "야만용사",
  "type": "사냥",
  "img": "build:frenzy-barb",
  "patch": "시즌 16 · 3.4",
  "state": "성장 방향 · 실전 프레임 미검증",
  "desc": "쌍수 광분으로 이동과 공격을 연속 강화하는 근접 빌드.",
  "gear": [
   "grief",
   "gore-rider",
   "highlords-wrath",
   "raven-frost",
   "verdungos-hearty-cord",
   "dracul"
  ],
  "stats": [
   [
    "목적",
    "사냥"
   ],
   [
    "특화",
    "근접 쌍수"
   ],
   [
    "점검",
    "전투 지시"
   ],
   [
    "운용",
    "보스"
   ]
  ],
  "skills": [
   "광분 20",
   "선택한 무기 숙련",
   "전투 지시 20",
   "이중 타격 등 시너지 · 광폭화 보조"
  ],
  "notes": "무기별 피해, 공속과 명중률을 확인. 원소 저항과 흡수, 물리 면역 해결을 보완한 뒤 무기를 업그레이드.",
  "source": [
   "https://github.com/blizzhackers/d2data/tree/51e7826e67515f4a84583ebaa882339aeeb99758",
   "https://d2rdrops.com/ko/wiki/classes/"
  ]
 },
 {
  "id": "fire-druid",
  "n": "화염 드루이드",
  "en": "Fire Druid",
  "alias": "파이어드루 화산 드루",
  "cls": "드루이드",
  "type": "사냥",
  "img": "build:fire-druid",
  "patch": "시즌 16 · 3.4",
  "state": "성장 방향 · 실전 프레임 미검증",
  "desc": "균열과 화산의 광역 피해로 사냥하는 원소 드루이드.",
  "gear": [
   "skin-of-the-vipermagi",
   "magefist",
   "shako",
   "maras-kaleidoscope",
   "flame-rift"
  ],
  "stats": [
   [
    "목적",
    "사냥"
   ],
   [
    "특화",
    "광역 화염"
   ],
   [
    "점검",
    "지역 특화"
   ],
   [
    "운용",
    "원소 면역"
   ]
  ],
  "skills": [
   "균열 · 화산 중심",
   "화염폭풍 · 타오르는 바위 등 관련 시너지",
   "참나무 현자 · 소환 보조",
   "기술 시전 지연 고려"
  ],
  "notes": "화염 면역은 파괴참/용병 지원 검토. 기술별 시전 지연과 피해 종류가 다르므로 단순 장비 수치보다 처치 시간을 비교.",
  "source": [
   "https://github.com/blizzhackers/d2data/tree/51e7826e67515f4a84583ebaa882339aeeb99758",
   "https://d2rdrops.com/ko/wiki/classes/"
  ]
 }
]);

items.push(...[{"id": "ars-dulmephistos", "n": "메피스토 고서", "en": "Ars Dul'Mephistos", "alias": "메피 고서 둘메피 마깎", "cat": "유니크", "slot": "고서", "img": "item:ars-dulmephistos", "why": "심연·독기 사슬의 적 마법 저항 감소 및 20~30패캐. 집착과 사용 시 최저 20패캐도 125 달성.", "rolls": ["악마술사 기술 +2", "시전 속도 20~30%", "타격 회복 속도 30%", "적 마법 저항 -10~-20%"], "use": "혼돈·하이브리드 악마술사", "url": "https://d2rhub.com/wiki/unique/ars-dulmephistos"}, {"id": "wraithstep", "n": "망령걸음", "en": "Wraithstep", "alias": "혼돈 악마 기괴 신발", "cat": "유니크", "slot": "신발", "img": "item:wraithstep", "why": "악마 / 혼돈 / 기괴 기술 중 한 계열 +1. 힘 요구 163.", "rolls": ["한 계열 기술 +1", "달리기 30%", "타격 회복 속도 20%", "민첩/마력 각 10~15"], "use": "악마술사", "url": "https://d2r.org/data/uniques/wraithstep"}]);
runewords.push({"n": "집착", "en": "Obsession", "cat": "무기", "r": "Zod Ist Lem Lum Io Nef", "k": "조드 이스트 렘 룸 이오 네프", "base": "6소켓 워 스태프(War Staff) / 룬 스태프 / 아콘 스태프. 악마술사 전용이면 원소술사 스태프모드 불필요.", "note": "모든 기술 +4 · 65패캐 · 60패힛 · 모든 저항 60~70 · 최대 생명력 15~25%. 하이브리드의 샤코 125패캐 구성에 사용.", "url": "https://news.blizzard.com/en-gb/article/23788293/diablo-ii-resurrected-patch-2-4-ladder-now-live", "img": "rw:Obsession"});

// Preserve existing English keys (including saved workshop recipes) and recommendations.
const previousRunewords = new Map(runewords.map(w=>[w.en,w]));
const fullCatalog = completeRunewords.map(w=>{
 const old=previousRunewords.get(w.en), {note,...facts}=w;
 const cats=[...new Set([...w.cats,...(old?.cat?[old.cat]:[])])];
 return {...old,...facts,n:old?.n||w.n,alias:[w.alias,w.n,old?.n].filter(Boolean).join(' '),
  cat:old?.cat||w.cats[0],cats,
  k:w.r.split(' ').map(r=>runeK[runeN.indexOf(r)]).join(' '),
  base:old?.base||w.allowedBase,note:note||old?.note||'',
  ...(w.en==='Leaf'?{note:'화염 기술 +3. 마법부여 +3 지팡이에 제작하면 마법부여 +6.'}:{}),
  ...(w.en==='Eternity'?{allowedBase:'5소켓 근접 무기 / 확장판 3.4 래더·오프라인은 활·쇠뇌도 가능'}:{})
 };
});
// Keep the original popular-first ordering, then add all remaining recipes.
runewords.splice(0,runewords.length,...[...previousRunewords.keys()].map(en=>fullCatalog.find(w=>w.en===en)),...fullCatalog.filter(w=>!previousRunewords.has(w.en)));

// Each guide now uses its own real in-game image, rather than a shared generic symbol.
items.forEach(x=>x.img="item:"+x.id);
builds.forEach(x=>x.img="build:"+x.id);
runewords.forEach(x=>x.img="rw:"+x.en);
bosses.forEach(x=>x.img="boss:"+x.img);

builds.splice(1,0,hybridBuild);

// Retain the existing build ID, update its plan and add the source-linked gear.
items.push(...bowItems);
const bowIndex=builds.findIndex(b=>b.id==='warlock-bane');
if(bowIndex<0)throw Error('Expected existing Bowlock build');
builds.splice(bowIndex,1);builds.splice(2,0,bowBuild);
