// Independent image renderer: official exported coordinates, connections and icon atlas.
const C={bg:'#0d1115',card:'#161b20',line:'#5b4b36',gold:'#e8bd76',bright:'#ffe3ac',text:'#dedbd1',muted:'#a5aaa8',green:'#a7d3b6'};
const font='"Noto Sans KR","Malgun Gothic","Apple SD Gothic Neo",system-ui,sans-serif';
const asset=name=>new URL('./assets/'+name,import.meta.url).href;
async function loadImage(name,optional=false){
 if(!name)return null;
 try{const img=new Image();img.src=asset(name);await img.decode();return img}
 catch(e){if(optional)return null;throw new Error('게임 아이콘을 불러오지 못했습니다. 잠시 후 다시 시도하세요.')}
}
const radius=n=>['start','ascStart'].includes(n.kind)?112:n.kind==='keystone'?88:['notable','blighted'].includes(n.kind)?62:['socket','mastery','choice'].includes(n.kind)?52:39;
function rect(ctx,x,y,w,h,fill=C.card,stroke=C.line,r=13){
 ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fillStyle=fill;ctx.fill();if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=2;ctx.stroke()}
}
function text(ctx,str,x,y,size=28,color=C.text,weight=400,align='left'){
 ctx.font=weight+' '+size+'px '+font;ctx.fillStyle=color;ctx.textAlign=align;ctx.textBaseline='middle';ctx.fillText(String(str??''),x,y);
}
function short(ctx,s,max,w,size=28){
 s=String(s??'');ctx.font=w+' '+size+'px '+font;
 if(ctx.measureText(s).width<=max)return s;
 const chars=Array.from(s);while(chars.length&&ctx.measureText(chars.join('')+'…').width>max)chars.pop();
 return chars.join('')+'…'
}
function circle(ctx,x,y,r,fill,stroke,width=2){ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fillStyle=fill;ctx.fill();ctx.strokeStyle=stroke;ctx.lineWidth=width;ctx.stroke()}
function iconFrame(data,n,on){
 const bank=on?data.icons:data.disabledIcons,s=on?'Active':'Inactive',t=n.kind==='keystone'?'keystone':['notable','choice'].includes(n.kind)?'notable':'normal';
 return bank[t+s+':'+n.icon]||bank['normal'+s+':'+n.icon]||bank['notable'+s+':'+n.icon]||bank['keystone'+s+':'+n.icon];
}
function icon(ctx,data,images,n,x,y,r,on){
 const f=iconFrame(data,n,on),img=on?images.active:images.inactive;
 if(!f||!img)return false;
 ctx.save();ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.clip();ctx.drawImage(img,...f,x-r,y-r,r*2,r*2);ctx.restore();return true;
}
function portrait(ctx,img,x,y,r){
 if(!img)return false;
 ctx.save();ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.clip();let side=Math.min(img.width,img.height);
 ctx.drawImage(img,(img.width-side)/2,(img.height-side)/2,side,side,x-r,y-r,r*2,r*2);ctx.restore();return true;
}
const nodeName=n=>n.koName||n.name||'기술';
function drawGraph(ctx,{data,planner,plan,images,scope,x,y,w,h,rootPortrait}){
 const root=planner.root(plan,scope);
 const title=scope==='main'?'공용 패시브 트리':'전직 트리';
 const counts=planner.counts(plan),used=scope==='main'?counts.main:counts.asc,total=scope==='main'?counts.total:plan.ascBudget;
 rect(ctx,x,y,w,h,C.card,C.line,15);
 text(ctx,title,x+30,y+45,32,C.bright,700);
 text(ctx,used+' / '+total+' P',x+w-30,y+45,30,C.gold,700,'right');
 if(!root||!data.nodes[root]){text(ctx,'선택된 전직이 없습니다.',x+w/2,y+h/2,28,C.muted,500,'center');return}
 const allocated=new Set(plan.allocated.filter(i=>planner.scope(data.nodes[i])===scope)),active=new Set([root,...allocated]);
 // Purchased path and available neighbors preserve orientation without the entire tree.
 const context=new Set(active);
 for(const [a,b] of data.edges){
  if(active.has(a)&&planner.visible(plan,data.nodes[b],scope))context.add(b);
  if(active.has(b)&&planner.visible(plan,data.nodes[a],scope))context.add(a);
 }
 // Include the entire chosen ascendancy for alternative branches.
 if(scope==='asc')for(const [id,node] of Object.entries(data.nodes))if(planner.visible(plan,node,scope))context.add(+id);
 const nodes=[...context].map(id=>[id,data.nodes[id]]).filter(([id,n])=>n&&Number.isFinite(n.x)&&Number.isFinite(n.y));
 const minX=Math.min(...nodes.map(([,n])=>n.x-radius(n))),maxX=Math.max(...nodes.map(([,n])=>n.x+radius(n)));
 const minY=Math.min(...nodes.map(([,n])=>n.y-radius(n))),maxY=Math.max(...nodes.map(([,n])=>n.y+radius(n)));
 const pad=scope==='main'?78:46,plot={x:x+18,y:y+89,w:w-36,h:h-107};
 const scale=Math.min(0.55,(plot.w-2*pad)/Math.max(1,maxX-minX),(plot.h-2*pad)/Math.max(1,maxY-minY));
 const cx=(minX+maxX)/2,cy=(minY+maxY)/2;
 ctx.save();ctx.beginPath();ctx.roundRect(plot.x,plot.y,plot.w,plot.h,8);ctx.clip();
 const gradient=ctx.createRadialGradient(plot.x+plot.w/2,plot.y+plot.h/2,50,plot.x+plot.w/2,plot.y+plot.h/2,Math.max(plot.w,plot.h)*.7);
 gradient.addColorStop(0,'#252a28');gradient.addColorStop(1,'#0b1013');ctx.fillStyle=gradient;ctx.fillRect(plot.x,plot.y,plot.w,plot.h);
 ctx.translate(plot.x+plot.w/2,plot.y+plot.h/2);ctx.scale(scale,scale);ctx.translate(-cx,-cy);
 // Actual orbit centers from official graph; straight fallback for irregular edges.
 const drawEdge=(e,on)=>{
  const [a,b,ox,oy]=e,n=data.nodes[a],o=data.nodes[b];if(!n||!o)return;
  ctx.beginPath();ctx.strokeStyle=on?'#cc9d59':'#46504b';ctx.lineWidth=(on?4:1.5)/scale;
  const r=Math.hypot(n.x-ox,n.y-oy),r2=Math.hypot(o.x-ox,o.y-oy);
  if(e.length===4&&r>0&&Math.abs(r-r2)<Math.max(8,r*.04)){
   const t=Math.atan2(n.y-oy,n.x-ox),u=Math.atan2(o.y-oy,o.x-ox),diff=Math.atan2(Math.sin(u-t),Math.cos(u-t));ctx.arc(ox,oy,r,t,t+diff,diff<0)
  }else{ctx.moveTo(n.x,n.y);ctx.lineTo(o.x,o.y)}
  ctx.stroke()
 };
 const edges=data.edges.filter(([a,b])=>context.has(a)&&context.has(b));
 for(const e of edges)if(!(active.has(e[0])&&active.has(e[1])))drawEdge(e,false);
 for(const e of edges)if(active.has(e[0])&&active.has(e[1]))drawEdge(e,true);
 // Purchased nodes last so context icons cannot obscure the path.
 for(const on of [false,true])for(const [id,base] of nodes){
  if(active.has(id)!==on)continue;
  const n=planner.effective(plan,id),r=Math.max(radius(n),3/scale),isRoot=id===root;
  circle(ctx,base.x,base.y,r,on?'#a97c3e':'#1c2426',on?'#ffdb90':n.kind==='notable'?'#716243':'#515a54',(on?2.8:1.2)/scale);
  if(isRoot){if(!portrait(ctx,rootPortrait,base.x,base.y,r*.82))text(ctx,'◆',base.x,base.y,Math.min(r*1.3,20/scale),C.bright,700,'center')}
  else if(!['start','ascStart','mastery'].includes(n.kind))icon(ctx,data,images,n,base.x,base.y,r*.82,on);
 }
 ctx.restore();
 if(!allocated.size)text(ctx,'아직 투자한 기술 없음 · 시작점 주변 표시',x+w/2,y+h-33,23,C.muted,500,'center');
}
function majorNodes(data,planner,plan,scope){
 const kinds=['notable','keystone','choice'];
 return plan.allocated.filter(i=>planner.scope(data.nodes[i])===scope&&kinds.includes(data.nodes[i].kind)).map(i=>[i,planner.effective(plan,i)]);
}
function drawList(ctx,{x,y,w,h,title,rows,data,images,cols=1}){
 rect(ctx,x,y,w,h,C.card,C.line,15);text(ctx,title+'  ('+rows.length+')',x+28,y+38,29,C.bright,700);
 if(!rows.length){text(ctx,'아직 투자한 주요 기술이 없습니다.',x+28,y+91,25,C.muted);return}
 const rh=51,cw=(w-50)/cols,per=Math.ceil(rows.length/cols);
 rows.forEach(([id,n],i)=>{
  const col=Math.floor(i/per),row=i%per,px=x+25+col*cw,py=y+86+row*rh;
  circle(ctx,px+21,py,21,'#a97c3e',C.gold,2);icon(ctx,data,images,n,px+21,py,17,true);
  text(ctx,short(ctx,nodeName(n),cw-55,500,24),px+55,py,24,C.text,500);
 });
}
/** Return a PNG Blob, without changing the plan or requiring a rendered live map. */
export async function buildPlanImage({data,planner,plan,name}){
 if(!planner.valid(plan))throw new Error('유효한 빌드를 먼저 선택하세요.');
 const p=JSON.parse(JSON.stringify(plan)),cls=planner.cls(p),asc=planner.asc(p),counts=planner.counts(p);
 const [active,inactive,clsPic,ascPic]=await Promise.all([loadImage('skills.webp'),loadImage('skills-disabled.webp'),loadImage(cls.art,true),loadImage(asc?.art,true)]);
 const images={active,inactive};
 if(document.fonts?.ready)await document.fonts.ready;
 const mainNodes=majorNodes(data,planner,p,'main'),ascNodes=majorNodes(data,planner,p,'asc');
 const W=2400,margin=42,gap=24,top=230,graphH=1370,rightW=820,mainW=W-2*margin-gap-rightW;
 const ascListH=Math.max(156,Math.ceil(ascNodes.length/2)*51+112),ascGraphH=graphH-gap-ascListH;
 const listHeight=Math.max(156,Math.ceil(mainNodes.length/4)*51+112),listTop=top+graphH+gap,H=listTop+listHeight+110;
 const canvas=document.createElement('canvas');canvas.width=W;canvas.height=H;
 const ctx=canvas.getContext('2d');if(!ctx)throw new Error('이미지 캔버스를 만들 수 없습니다.');
 const grad=ctx.createLinearGradient(0,0,0,H);grad.addColorStop(0,'#362b20');grad.addColorStop(.15,C.bg);grad.addColorStop(1,'#10171a');ctx.fillStyle=grad;ctx.fillRect(0,0,W,H);
 rect(ctx,margin,margin,W-2*margin,164,'#1b2022',C.line,17);
 circle(ctx,margin+85,margin+82,62,'#10171a',C.gold,3);portrait(ctx,ascPic||clsPic,margin+85,margin+82,58);
 const infoX=margin+171;
 text(ctx,'POE2  ·  레이클라스트의 기록서',infoX,margin+33,24,C.gold,700);
 text(ctx,short(ctx,name||cls.ko+' '+(asc?.ko||asc?.name||'')+' 빌드',W-infoX-630,700,46),infoX,margin+85,46,C.bright,700);
 text(ctx,cls.ko+'  /  '+(asc?.ko||asc?.name||'전직 없음')+'  ·  '+data.version,infoX,margin+134,27,C.text,500);
 text(ctx,'사용 포인트',W-margin-480,margin+38,24,C.muted,500);
 text(ctx,counts.main+' / '+counts.total+' P',W-margin-480,margin+82,39,C.bright,700);
 text(ctx,'전직 '+counts.asc+' / '+p.ascBudget+' P',W-margin-480,margin+135,27,C.green,700);
 drawGraph(ctx,{data,planner,plan:p,images,scope:'main',x:margin,y:top,w:mainW,h:graphH,rootPortrait:clsPic});
 const rightX=margin+mainW+gap;
 drawGraph(ctx,{data,planner,plan:p,images,scope:'asc',x:rightX,y:top,w:rightW,h:ascGraphH,rootPortrait:ascPic});
 drawList(ctx,{data,images,x:rightX,y:top+ascGraphH+gap,w:rightW,h:ascListH,title:'투자한 전직 주요 기술',rows:ascNodes,cols:2});
 drawList(ctx,{data,images,x:margin,y:listTop,w:W-2*margin,h:listHeight,title:'투자한 공용 주요 기술',rows:mainNodes,cols:4});
 const foot=H-62;
 circle(ctx,margin+8,foot,10,'#a97c3e',C.gold,2);text(ctx,'투자 완료',margin+30,foot,23,C.text,500);
 circle(ctx,margin+196,foot,10,'#1c2426','#515a54',2);text(ctx,'인접 미투자',margin+218,foot,23,C.muted,500);
 text(ctx,'공식 게임 노드·이미지 © Grinding Gear Games  ·  poe2kr.pages.dev',W-margin,foot,23,C.muted,500,'right');
 const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'));
 if(!blob)throw new Error('PNG 파일을 만들지 못했습니다.');
 return blob;
}
