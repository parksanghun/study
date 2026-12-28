// Game Build Planner experimental v1: https://www.pathofexile.com/developer/docs/game#buildplanner
// The game expects PassiveSkills string IDs of positioned nodes, not numeric graph
// hashes or a class/ascendancy override's replacement ID. Choices are recommendations.
import {encode} from './model.js?v=ko-1.0.1';
export const FORMATS=Object.freeze([
 {id:'build',title:'게임용 빌드',ext:'.build',note:'POE2 게임의 빌드 플래너에서 불러오기'},
 {id:'png',title:'스킬 트리 이미지',ext:'.png',note:'공용·전직 트리를 이미지 한 장으로 저장'},
 {id:'pdf',title:'문서·인쇄용 이미지',ext:'.pdf',note:'스킬 트리 이미지의 PDF 문서'},
 {id:'json',title:'빌드 백업',ext:'.json',note:'정확한 선택 상태 보존, 이 사이트에서 복원'},
 {id:'csv',title:'엑셀 기술 목록',ext:'.csv',note:'한글·영문 명칭과 효과를 표로 저장'},
 {id:'txt',title:'텍스트 기술 목록',ext:'.txt',note:'메모장·채팅에서 읽을 수 있는 기술 목록'},
 {id:'link',title:'공유 링크 복사',ext:'URL',note:'다른 PC나 모바일에서 같은 트리 열기'}
]);
const koName=n=>n?.koName||n?.name||'',koStats=n=>n?.koStats||n?.stats||[];
const asName=a=>a?.ko||a?.name||'전직 미선택';
function verify(plan,planner){if(!planner.valid(plan))throw Error('유효하지 않은 빌드입니다. 포인트와 기술 연결을 확인하세요.');}
export function defaultBuildName(plan,planner){return planner.cls(plan).ko+' · '+asName(planner.asc(plan))+' '+planner.counts(plan).main+'P'}
export function shareURL(plan,base='https://poe2kr.pages.dev/'){const url=new URL(base);url.search='';url.hash='plan='+encode(plan);return url.href;}
export function fileName(name,format){let stem=String(name||'POE2 빌드').normalize('NFKC').replace(/[<>:"/\\|?*\x00-\x1f]/g,'_').replace(/\s+/g,' ').replace(/^[ .]+|[ .]+$/g,'').slice(0,100);if(!stem||/^(CON|PRN|AUX|NUL|COM[1-9]|LPT[1-9])(?:\.|$)/i.test(stem))stem='POE2 '+(stem||'빌드');return stem+'.'+format;}
export function gameBuild({data,planner,plan,name,base='https://poe2kr.pages.dev/'}){
 verify(plan,planner);
 const passives=[],ids=new Set(),allocated=new Set(plan.allocated);
 for(const id of plan.allocated){
  const positioned=data.nodes[id],effective=planner.effective(plan,id);
  if(!positioned||!positioned.passiveId||ids.has(positioned.passiveId))throw Error('내보낼 수 없는 패시브 ID가 있습니다.');
  if(['start','ascStart','mastery','quest','blighted'].includes(positioned.kind)||positioned.weaponOnly)throw Error('지원되지 않는 기술을 제거한 뒤 내보내세요.');
  const choice=plan.choices[id];const notes=[];
  if(positioned.attribute)notes.push('능력치 선택: '+({str:'힘 +5 (Strength)',dex:'민첩 +5 (Dexterity)',int:'지능 +5 (Intelligence)'}[choice]||koName(effective)));
  else if(effective.variants?.some(x=>x.id===choice))notes.push('선택 효과: '+koStats(effective).join(' / ')+' ('+effective.stats.join(' / ')+')');
  if(positioned.choiceParent){const option=plan.allocated.find(i=>data.nodes[i]?.parent===id);if(option)notes.push('전직 선택: '+koName(planner.effective(plan,option)));}
  if(positioned.kind==='choice'&&allocated.has(positioned.parent))notes.push('전직 선택지: '+koName(effective));
  ids.add(positioned.passiveId);
  passives.push(notes.length?{id:positioned.passiveId,additional_text:notes.join('\n')}:positioned.passiveId);
 }
 if(!passives.length)throw Error('게임용 파일은 패시브를 한 개 이상 투자해야 합니다.');
 const c=planner.counts(plan),cls=planner.cls(plan),asc=planner.asc(plan);
 return {name:name.trim()||defaultBuildName(plan,planner),author:'레이클라스트의 기록서',
  description:cls.ko+' ('+cls.id+') · '+asName(asc)+' · POE2 '+data.version+' · 공용 '+c.main+'P / 전직 '+c.asc+'P. 게임 내 추천 패시브 표시용이며 능력치·전직 선택은 안내에 따라 직접 선택하세요. 장비 및 스킬 젬은 포함하지 않습니다.',
  link:shareURL(plan,base),...(asc?{ascendancy:asc.id}:{}),passives};
}
export function backupBuild({data,planner,plan,name}){
 verify(plan,planner);return {format:'wraeclast-passive-plan',schema:1,version:data.version,name:name.trim()||defaultBuildName(plan,planner),plan:JSON.parse(JSON.stringify(plan))};
}
export function restoreBackup(value,data,planner){if(!value||value.format!=='wraeclast-passive-plan'||value.schema!==1||value.version!==data.version||!planner.valid(value.plan))throw Error('이 사이트의 같은 버전 JSON 백업 파일만 불러올 수 있습니다.');return {name:String(value.name||defaultBuildName(value.plan,planner)).slice(0,100),plan:JSON.parse(JSON.stringify(value.plan))}}
function rowList({data,planner,plan}){
 verify(plan,planner);return plan.allocated.map((id,index)=>{const n=planner.effective(plan,id),b=data.nodes[id];return [index+1,b.asc?'전직':'공용',koName(n),n.name,koStats(n).join(' / '),n.stats.join(' / '),b.passiveId,id,planner.cost(b)]});
}
export function textBuild(args){const {data,planner,plan,name,base}=args,c=planner.counts(plan);return [name,'POE2 '+data.version+' · '+planner.cls(plan).ko+' · '+asName(planner.asc(plan)), '공용 '+c.main+' / '+c.total+'P · 전직 '+c.asc+' / '+plan.ascBudget+'P',shareURL(plan,base),'',...rowList(args).map(r=>r[0]+'. ['+r[1]+'] '+r[2]+' ('+r[3]+') · '+r[4])].join('\r\n');}
const quote=x=>{let s=String(x??'');if(/^[\s]*[=+\-@]/.test(s))s="'"+s;return '"'+s.replaceAll('"','""')+'"';};
export function csvBuild(args){return '\ufeff'+[['순서','구분','한글 기술명','영문 기술명','한글 효과','영문 효과','게임 ID','노드 번호','포인트'],...rowList(args)].map(row=>row.map(quote).join(',')).join('\r\n');}
// Write a small single-page PDF containing the same high-resolution tree image.
// Preserve binary byte offsets (including JPEG stream) in the cross-reference table.
export async function imagePDF(png){
 const bitmap=await createImageBitmap(png);const canvas=document.createElement('canvas');canvas.width=bitmap.width;canvas.height=bitmap.height;
 const g=canvas.getContext('2d');g.fillStyle='#161719';g.fillRect(0,0,canvas.width,canvas.height);g.drawImage(bitmap,0,0);bitmap.close();
 const jpeg=await new Promise((yes,no)=>canvas.toBlob(b=>b?yes(b):no(Error('PDF 이미지 변환 실패')),'image/jpeg',.94));
 const w=canvas.width,h=canvas.height,landscape=w>=h,pw=landscape?1190.55:841.89,ph=landscape?841.89:1190.55,k=Math.min((pw-32)/w,(ph-32)/h),dw=w*k,dh=h*k,x=(pw-dw)/2,y=(ph-dh)/2;
 const image=new Uint8Array(await jpeg.arrayBuffer()),enc=new TextEncoder(),parts=[],offsets=[0];let size=0;
 const add=v=>{const bytes=typeof v==='string'?enc.encode(v):v;parts.push(bytes);size+=bytes.byteLength};
 const obj=(id,content)=>{offsets[id]=size;add(id+' 0 obj\n');for(const v of Array.isArray(content)?content:[content])add(v);add('\nendobj\n');};
 add('%PDF-1.4\n% tree-image\n');
 obj(1,'<< /Type /Catalog /Pages 2 0 R >>');obj(2,'<< /Type /Pages /Kids [3 0 R] /Count 1 >>');
 obj(3,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 '+pw+' '+ph+'] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>');
 obj(4,['<< /Type /XObject /Subtype /Image /Width '+w+' /Height '+h+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+image.byteLength+' >>\nstream\n',image,'\nendstream']);
 const ops='q\n'+[dw,0,0,dh,x,y].map(v=>v.toFixed(3)).join(' ')+' cm\n/Im0 Do\nQ\n';obj(5,'<< /Length '+enc.encode(ops).length+' >>\nstream\n'+ops+'endstream');
 const start=size;add('xref\n0 6\n0000000000 65535 f \n');for(let i=1;i<=5;i++)add(String(offsets[i]).padStart(10,'0')+' 00000 n \n');add('trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n'+start+'\n%%EOF\n');return new Blob(parts,{type:'application/pdf'});
}
export function downloadBlob(blob,filename){const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=filename;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);}
