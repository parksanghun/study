// Confirmed relationships for the Warlock hybrid build (3.4 game-table extracts).
// Entries are additive per hard point within their own damage component.
export const synergyEdges=[
 {from:380,to:376,rate:20,unit:'%',label:'화염구 화염 피해',source:'summon-tainted'},
 {from:378,to:380,rate:20,unit:'%',label:'화염 피해',source:'blood-boil'},
 {from:379,to:380,rate:20,unit:'%',label:'물리 피해',source:'blood-boil'},
 ...[395,402].flatMap(from=>[{from,to:399,rate:10,unit:'%',label:'연결 마법 피해',source:'miasma-chain'},{from,to:399,rate:20,unit:'%',label:'구름 초당 피해',source:'miasma-chain'}]),
 ...[399,402].flatMap(from=>[{from,to:395,rate:10,unit:'%',label:'볼트 마법 피해',source:'miasma-bolt'},{from,to:395,rate:20,unit:'%',label:'구름 초당 피해',source:'miasma-bolt'}]),
 ...[395,399].flatMap(from=>[{from,to:402,rate:10,unit:'%',label:'마법 피해',source:'abyss'},{from,to:402,rate:10,unit:'%',label:'평균 초당 피해',source:'abyss'}]),
 {from:379,to:386,rate:1,unit:'',label:'적 처치당 생명력·마나 각각',source:'hex-siphon'},
 {from:384,to:386,rate:0.2,unit:'초',label:'적에게 걸리는 주술 지속시간',source:'hex-siphon'}
];
export const synergyNotes={
 374:'악마 숙련 직접 투자 5/10P에서 각각 2/3기 소환 가능. 피해와 공격 속도 등은 장비 보너스가 포함된 기술 레벨로 상승.',
 376:'악마 숙련의 피해·속도 보너스와 피의 맹세의 생존 보조를 받음. 본체 화염 피해/저항 감소 옵션이 직접 이전되지 않음.',
 378:'피해 분담 및 악마 생존 보조. 끓는 피에는 직접 투자한 포인트만 시너지로 반영.',
 379:'소환 악마를 회복시키고 공격을 보조하는 버프. 주술: 흡수의 처치 회복에도 직접 투자분이 반영됨.',
 380:'화염+물리 주문. 소환수가 자동 발동하는 끓는 피의 레벨은 본체의 직접 투자량을 사용.',
 386:'본체 처치 시 생명력/마나 회복, 오염된 자와 용병 처치에는 적용되지 않음.',
 395:'향상된 엔트로피의 실제 기술 레벨이 구름 범위와 지속시간을 확장.',
 397:'독기 볼트·독기 사슬의 구름과 심연 범위를 확장하는 패시브. 장비 +기술이 반영되는 효과이며 직접 투자 시너지와 구별.',
 399:'향상된 엔트로피 레벨이 구름 지속시간/반경을 확장. 시너지와 별도로 적용.',
 402:'향상된 엔트로피 레벨이 폭발 범위를 확장. 선고는 마법 저항을 낮추지 않음.'
};
export function synergyRows(id,points={}){
 const calc=e=>({...e,points:points[e.from]||0,bonus:Number(((points[e.from]||0)*e.rate).toFixed(2))});
 return {incoming:synergyEdges.filter(e=>e.to===id).map(calc),outgoing:synergyEdges.filter(e=>e.from===id).map(calc),note:synergyNotes[id]||''};
}
