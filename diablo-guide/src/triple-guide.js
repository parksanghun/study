// Season 16 / 3.4. Three-client manual party, numbers are planning targets, not benchmark results.
import {bowPoints} from './bow-guide.js';
export const triplePlans={
 'triple-war':{cls:'war',tab:2,level:90,points:bowPoints,label:'폭활 악마술사',focus:392},
 'triple-sor':{cls:'sor',tab:1,level:90,points:{36:17,37:20,40:1,42:1,43:1,47:20,52:20,54:1,61:20},label:'인챈소서',focus:52},
 'triple-bar':{cls:'bar',tab:3,level:90,points:{130:1,131:20,138:20,142:20,149:20,155:20},label:'함성바바',focus:149}
};
export const tripleRoles=[
 {id:'triple-war',art:'class:war',label:'1클라 · 폭활 악마술사',role:'메인 사냥 · 마법 + 화염 폭발',gear:[
 ['무기','악마의 기계 (Demon Machine) · 추코누','기본 관통 66%, 폭발 화살. 업그레이드는 물리 피해만 높이므로 화염 중심에서는 우선하지 않음. 소켓은 수호자의 불꽃(Defender’s Fire) 화깎 5~10 / 화피 5~10 또는 화염 무지개 자락 5/5.','item:demon-machine'],
 ['소켓 주얼','Defender’s Fire (화염 위압 주얼)','화깎 및 화피 각각 5~10%. 화염 위압 주얼 1개만 본체에 착용. 기존 감시자의 빛을 유지할 때는 일반 화염 무지개 자락으로 대체.','item:defenders-fire'],
 ['투구','지옥파수꾼의 의지 (Hellwarden’s Will)','화깎·마깎 각각 5~8, 공속·패캐 20. 표준 조합은 참룬으로 빙결 방지. 다른 부위에서 빙결 방지 확보 시 화염 자락.','item:hellwardens-will'],
 ['갑옷','수수께끼 (Enigma)','순간이동과 기술 +2. 가성비 시작은 구교복으로 별도 패캐 조정.','rw:Enigma'],
 ['장갑','마수 (Magefist)','패캐 20, 화염 기술 +1, 마나 재생.','item:magefist'],
 ['벨트','서슬꼬리 (Razortail)','관통 33% → 폭활과 합계 99%. 거미 그물띠로 바꾸면 관통률이 감소.','item:razortail'],
 ['목걸이','악마술사 2기술 / 15패캐 이상','저항, 생명력, 힘·민첩. 화염 파괴참의 저항 손실 보완 우선.','item:maras-kaleidoscope'],
 ['반지 1','새총 (Sling)','10패캐, 적 마법 저항 감소 3~5%.','item:sling'],
 ['반지 2','10패캐 저항 레어 반지','마나·생명력 흡수는 물리 타격에만 유효; 저항·생명력/마나 우선.','item:soj'],
 ['신발','화염·번개·냉기 저항 레어 부츠','이동속도 및 타격 회복 우선. 저항이 충족되면 망령걸음 +기괴 기술 비교.','item:wraithstep'],
 ['부적','화염 파괴참 (Renewed Flame Rift)','적 화염 저항 -10% 목표, 본인 화염 저항 -70%. 횃불·애니·기괴 기술참과 저항/생명력. Renewed는 종류와 관계없이 한 개만 소지 가능.','item:renewed-flame-rift'],
 ['용병','2막 기도 · 무공 + 치료 + 명예의 굴레','선고가 적 화염 저항·방어력을 감소. 명굴의 생명력 흡수로 치료 투구와 조합. 예산형 생존 조합은 무공+안다리엘 투구+에테 듀리엘 갑옷. 마나 부족 시 통찰과 선고 악마 대안은 별도 속박 세팅 필요.','rw:Infinity'],
 ['버프 스왑','망송의 가르침 등 +기술 무기 / 고서','함성바바가 있으므로 본체 소집은 선택. 재앙 시전용 기술 장비는 장착 조건에 맞춰 비교.','rw:Obsession']
 ],notes:'최종 75패캐 = 투구20 + 마수20 + 목걸이15 + 반지10×2. 99% 관통. 화염 집중 주얼과 마법 집중 주얼은 동시에 본체에 장착 불가. 보유 감시자의 빛 -10마깎/+6마피는 마법 집중 대안 (다른 소켓은 일반 화염 자락).'},
 {id:'triple-sor',art:'class:sor',label:'2클라 · 인챈소서',role:'마법부여 · 화염 피해·명중률 지원',gear:[
 ['무기','집착 (Obsession) +3 마법부여 베이스','6소켓 지팡이, 모든 기술 +4와 베이스 마법부여 +3. 화염 숙련 스태프 모드 추가도 좋음. 가성비는 +3 마법부여 2솟 지팡이에 잎새(Leaf), Tir → Ral.','rw:Obsession'],
 ['투구','화염 기술 +3 매직 서클릿','소켓 있으면 화염 기술 피해 5% 자락. 또는 꺼져가는 불길로 화염 저항 오라 지원 (용병/캐릭 위치에 따라 적용).','item:magic-helm-3'],
 ['갑옷','오르무스의 장포 (Ormus’ Robes)','마법부여 +3 및 화염 기술 피해 최대 15%, 화염 피해 주얼을 추가하면 시전 시 버프 화력 보강.','item:ormus-robes'],
 ['목걸이','화염 기술 +3 목걸이','순수 버프용. 생존 우선이면 +2 원소술사/저항 또는 마라.','item:maras-kaleidoscope'],
 ['장갑','마수 (Magefist)','화염 기술 +1.','item:magefist'],
 ['벨트','거미 그물띠 (Arachnid Mesh)','모든 기술 +1.','item:arachnid'],
 ['반지','요르단의 반지 ×2','모든 기술 +2 합산.','item:soj'],
 ['신발','저항·이동속도 레어 부츠','버프 지원 시 스킬 상승보다 생존과 편의.','item:war-traveler'],
 ['부적','화염 기술참 ×9 + 횃불 + 애니','9장 기준, 큐브 등 인벤 여유 필요 시 줄인다. 장비 예시대로 +3 마법부여 집착과 함성 +1까지 받으면 이론상 마법부여 54레벨.','item:skiller']
 ],notes:'온기 20 직접 투자가 마법부여 시너지, 화염 숙련은 장비 기술 보너스까지 적용. 버프 시전자의 화염 저항 감소는 본체에게 전달되지 않으며, 시전자와 공격자의 화염 기술 피해 적용 단계를 구분한다. 화염구·화염탄은 혼자 육성/사냥용 여유 투자.'},
 {id:'triple-bar',art:'class:bar',label:'3클라 · 함성바바',role:'전투 지시 · 생명력·마나·방어 지원',gear:[
 ['무기','함성 +3 매직 무기 ×2','저렴한 에코잉 무기 두 자루(상점/거래)를 우선. 편의성은 오심×2(+3 모든 기술 각).','rw:Heart of the Oak'],
 ['투구','함성 +3 / 전투 지시 +3 야만용사 전용 투구','최고급 후보. 가성비는 +2 야만용사/+3 전투 지시 또는 전승 +전투 지시 베이스.','item:magic-helm-3'],
 ['갑옷','수수께끼 또는 모든 기술 +2 갑옷','이동 편의면 수수, 저항 중심이면 명예의 굴레. 가성비 +기술 갑옷도 가능.','rw:Enigma'],
 ['목걸이','함성 기술 +3 목걸이','전투 지시 레벨을 높이는 직접적인 선택.','item:maras-kaleidoscope'],
 ['벨트','거미 그물띠','기술 +1.','item:arachnid'],
 ['반지','요르단의 반지 ×2 또는 불카토스 ×2','모든 기술 +2.','item:soj'],
 ['장갑·신발','저항 / 생존 / 이동속도','지원 캐릭 생존이 목적.','item:war-traveler'],
 ['부적','함성 기술참 ×9 + 횃불 + 애니','좋은 장비로 전투 지시 50대 레벨을 목표로 하되 실제 장비 수치에서 확인.','item:skiller']
 ],notes:'전투 지시 20은 생명력·마나를 높이고, 외침 20은 방어력 및 지속 시간, 전투 명령 20은 지속 시간 (기술 +1 효과 자체는 1레벨과 동일). 나머지 물약 발견·아이템 발견 20씩은 선택적 시체 파밍용으로, 보조 역할만 한다면 생존·이동에 재배분 가능.'}
];
export const tripleArticle={
 id:'bowlock-triple',category:'전투',title:'3클라 인챈 폭활 악마술사 · 인챈소서 · 함성바바',en:'Demon Machine Bowlock + Enchantress + BO Barbarian',tag:'16시즌 · 3.4 · 3클라 파티',art:'item:demon-machine',
 summary:'폭활 99% 관통, 75패캐와 화염 폭발을 메인으로. 세 캐릭터의 장비, 90레벨 101P 스킬트리, 버프 및 용병 구성을 한 화면에 정리.',
 sections:[
 ['운용 순서','세 캐릭터를 같은 파티에 모으고 전투 명령 → 전투 지시 → 외침을 받는다. 인챈소서가 본체(필요시 용병과 소환수)에 마법부여를 시전. 본체는 파멸자를 소모하고 재앙을 켠 뒤 파멸자 등 보조 악마를 소환한다. 지원 캐릭터는 안전한 곳에 두고 버프 만료 전에 다시 시전. 버프가 끝났는데 계속 사냥하지 않도록 확인.'],
 ['면역과 저항','무공 선고는 화염·냉기·번개 저항 및 방어력을 낮추지만 마법 저항은 낮추지 않는다. 화염 파괴참은 면역을 95%로 낮춘 뒤 본체 화깎을 적용하므로 화염 저항이 높은 적에 효과적이다. 화염 면역에는 재앙 마법 피해, 마법 면역은 인챈트 화염 피해로 대응. 3클라 자체는 3인방이며 8인방·5단계 전령은 별도 실측 필요.'],
 ['장비 구매 순서','폭활 및 서슬꼬리 → 지옥파수꾼·75패캐 → 저항/빙결 방지 → 인챈소서 스킬 장비 → 함성바바 → 화염 우버 주얼 및 파괴참. 약한 물리 피해 때문에 물리 흡수만으로 마나 회복을 기대하지 않는다.'],
 ['안개와 비교','안개는 100% 관통과 모든 기술 +3·올레지 40, 물리 피해 및 안정성이 장점. 인챈트 지원이 항상 있다면 폭활은 밀집된 몹에서 관통 후 화염 폭발이 겹치는 것이 장점이다. 같은 조건의 시즌16 8인방 전령 실측은 없으므로 실제 사냥으로 비교.']
 ],
 links:[
 ['https://news.blizzard.com/ko-kr/article/24316567/ii-16','블리자드 시즌 16 / 3.4'],
 ['https://d2r.org/data/uniques/demon-machine','폭활 원본 옵션'],
 ['https://d2r.org/data/uniques/hellwardens-will','지옥파수꾼의 의지'],
 ['https://d2r.org/data/uniques/razortail','관통벨트'],
 ['https://d2r.org/data/uniques/defenders-fire','화염 위압 주얼'],
 ['https://d2r.org/data/uniques/renewed-flame-rift','화염 파괴참 및 소지 제한'],
 ['https://d2r.org/mechanics/enchant','마법부여 메커니즘'],
 ['https://d2r.org/mechanics/mirrored-blades','거울상 칼날 투사체'],
 ['https://d2r.org/mechanics/battle-orders','전투 지시'],
 ['https://d2r.org/mechanics/battle-command','전투 명령'],
 ['https://d2r.org/mechanics/conviction','선고와 적 저항']
 ],
 related:[['build','warlock-bane'],['build','fire-sorc'],['build','whirlwind-barb'],['item','razortail'],['item','guardians-light']]
};
