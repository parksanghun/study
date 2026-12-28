export class TreeMap {
 constructor(canvas,data,planner,callbacks){
  this.el=canvas;this.ctx=canvas.getContext('2d');this.data=data;this.planner=planner;this.cb=callbacks;
  this.x=0;this.y=0;this.scale=.18;this.min=.018;this.max=.8;this.scope='main';this.points=new Map();this.dragged=false;this.pending=false;
  this.images={active:new Image(),inactive:new Image(),frames:new Image()};
  for(const [name,file] of [['active','skills.webp'],['inactive','skills-disabled.webp'],['frames','frame.webp']]){const img=this.images[name];img.onload=()=>this.schedule();img.src='./assets/'+file}
  this.visible=[];this.visibleSet=new Set();this.edges=[];
  this.observer=new ResizeObserver(()=>{this.resize();this.schedule()});this.observer.observe(canvas);this.resize();
  canvas.addEventListener('wheel',e=>{e.preventDefault();const p=this.position(e);this.zoom(Math.exp(-e.deltaY*.0015),p.x,p.y)},{passive:false});
  canvas.addEventListener('pointerdown',e=>{if(e.button!==0&&e.pointerType!=='touch')return;canvas.setPointerCapture(e.pointerId);const pos=this.position(e);if(!this.points.size){this.dragged=false;this.down={...pos};}this.points.set(e.pointerId,pos);if(this.points.size>1)this.dragged=true;});
  canvas.addEventListener('pointermove',e=>this.move(e));
  canvas.addEventListener('pointerup',e=>this.up(e));
  canvas.addEventListener('pointercancel',e=>{this.points.delete(e.pointerId);this.dragged=true});
  canvas.addEventListener('contextmenu',e=>{e.preventDefault();if(e.pointerType==='touch')return;const p=this.position(e),id=this.hit(p.x,p.y);if(id)this.cb.refund(id)});
  canvas.addEventListener('keydown',e=>{if(['+','=','-','ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key)){e.preventDefault();if(e.key==='+'||e.key==='=')this.zoom(1.3);else if(e.key==='-')this.zoom(.77);else{if(e.key==='ArrowLeft')this.x-=100/this.scale;if(e.key==='ArrowRight')this.x+=100/this.scale;if(e.key==='ArrowUp')this.y-=100/this.scale;if(e.key==='ArrowDown')this.y+=100/this.scale;this.schedule()}}});
 }
 resize(){const r=this.el.getBoundingClientRect(),dpr=Math.min(window.devicePixelRatio||1,2);this.w=Math.max(1,r.width);this.h=Math.max(1,r.height);this.el.width=Math.round(this.w*dpr);this.el.height=Math.round(this.h*dpr);this.dpr=dpr;}
 position(e){const r=this.el.getBoundingClientRect();return {x:e.clientX-r.left,y:e.clientY-r.top}}
 world(sx,sy){return {x:this.x+(sx-this.w/2)/this.scale,y:this.y+(sy-this.h/2)/this.scale}}
 screen(x,y){return {x:(x-this.x)*this.scale+this.w/2,y:(y-this.y)*this.scale+this.h/2}}
 setState(p,scope,selected,path,search){
  this.p=p;this.scope=scope;this.selected=selected;this.path=new Set(path||[]);this.search=new Set(search||[]);this.allocated=new Set(p.allocated);
  this.root=this.planner.root(p,scope);
  this.visible=Object.entries(this.data.nodes).filter(([,n])=>this.planner.visible(p,n,scope)).map(([id,n])=>[+id,n]);
  this.visibleSet=new Set(this.visible.map(([id])=>id));
  this.edges=this.data.edges.filter(([a,b])=>this.visibleSet.has(a)&&this.visibleSet.has(b));this.schedule()
 }
 fit(){if(!this.visible.length)return;const xs=this.visible.map(([,n])=>n.x),ys=this.visible.map(([,n])=>n.y),left=Math.min(...xs),right=Math.max(...xs),top=Math.min(...ys),bottom=Math.max(...ys);this.x=(left+right)/2;this.y=(top+bottom)/2;this.min=Math.max(.009,Math.min(this.w/(right-left+1000),this.h/(bottom-top+1000))*.75);this.scale=Math.max(this.min,Math.min(this.w/(right-left+950),this.h/(bottom-top+950)));this.schedule()}
 fitAllocated(){const ids=new Set([this.root,...this.p.allocated]);const points=this.visible.filter(([id])=>ids.has(id)).map(([,n])=>n);if(points.length<2){this.centerStart();return}const xs=points.map(n=>n.x),ys=points.map(n=>n.y),left=Math.min(...xs),right=Math.max(...xs),top=Math.min(...ys),bottom=Math.max(...ys);this.x=(left+right)/2;this.y=(top+bottom)/2;this.scale=Math.max(this.min,Math.min(this.max,this.w/(right-left+850),this.h/(bottom-top+850)));this.schedule()}
 centerStart(){if(!this.root)return;const n=this.data.nodes[this.root];if(this.scope==='asc'){this.fit();return}this.x=n.x;this.y=n.y;this.scale=this.w<600?.18:.21;this.schedule()}
 focus(id){const n=this.data.nodes[id];if(!n)return;this.x=n.x;this.y=n.y;this.scale=this.scope==='asc'?.24:Math.max(this.scale,.22);this.schedule()}
 zoom(f,sx=this.w/2,sy=this.h/2){const before=this.world(sx,sy);this.scale=Math.max(this.min,Math.min(this.max,this.scale*f));this.x=before.x-(sx-this.w/2)/this.scale;this.y=before.y-(sy-this.h/2)/this.scale;this.schedule()}
 move(e){
  if(!this.points.has(e.pointerId))return;
  const old=this.points.get(e.pointerId),pos=this.position(e);const prev=[...this.points.values()];this.points.set(e.pointerId,pos);const next=[...this.points.values()];
  if(next.length===2){const a={x:(prev[0].x+prev[1].x)/2,y:(prev[0].y+prev[1].y)/2};const b={x:(next[0].x+next[1].x)/2,y:(next[0].y+next[1].y)/2};const d0=Math.hypot(prev[0].x-prev[1].x,prev[0].y-prev[1].y),d1=Math.hypot(next[0].x-next[1].x,next[0].y-next[1].y);this.x-=(b.x-a.x)/this.scale;this.y-=(b.y-a.y)/this.scale;if(d0>1)this.zoom(d1/d0,b.x,b.y);this.dragged=true;this.schedule();return}
  if(Math.hypot(pos.x-this.down.x,pos.y-this.down.y)>5)this.dragged=true;
  if(this.dragged){this.x-=(pos.x-old.x)/this.scale;this.y-=(pos.y-old.y)/this.scale;this.schedule()}
 }
 up(e){const pos=this.position(e),one=this.points.size===1;this.points.delete(e.pointerId);if(!this.dragged&&one){const id=this.hit(pos.x,pos.y);if(id)this.cb.select(id,true)}if(!this.points.size)this.dragged=false}
 radius(n){return n.kind==='start'||n.kind==='ascStart'?112:n.kind==='keystone'?88:n.kind==='notable'||n.kind==='blighted'?62:n.kind==='socket'||n.kind==='mastery'||n.kind==='choice'?52:39}
 hit(sx,sy){
  let best=null,dist=Infinity;for(const [id,n] of this.visible){const p=this.screen(n.x,n.y),r=Math.max(this.radius(n)*this.scale+4,12),v=Math.hypot(p.x-sx,p.y-sy);if(v<=r&&v<dist){best=id;dist=v}}return best
 }
 schedule(){if(this.pending)return;this.pending=true;requestAnimationFrame(()=>{this.pending=false;this.draw()})}
 iconFrame(n,active=true){
  const source=active?this.data.icons:this.data.disabledIcons,suf=active?'Active':'Inactive';
  const typ=n.kind==='keystone'?'keystone':n.kind==='notable'||n.kind==='choice'?'notable':'normal';
  return source[typ+suf+':'+n.icon]||source['normal'+suf+':'+n.icon]||source['notable'+suf+':'+n.icon]||source['keystone'+suf+':'+n.icon]
 }
 drawIcon(ctx,n,sx,sy,r,active){
  const img=active?this.images.active:this.images.inactive,f=this.iconFrame(n,active);if(!f||!img.complete||!img.naturalWidth)return false;
  ctx.save();ctx.beginPath();ctx.arc(sx,sy,r,0,Math.PI*2);ctx.clip();ctx.drawImage(img,...f,sx-r,sy-r,r*2,r*2);ctx.restore();return true
 }
 draw(){
  if(!this.ctx||!this.p)return;const c=this.ctx,w=this.w,h=this.h,s=this.scale;c.setTransform(this.dpr,0,0,this.dpr,0,0);c.clearRect(0,0,w,h);
  const inView=(n,margin=60)=>{const p=this.screen(n.x,n.y);return p.x>-margin&&p.y>-margin&&p.x<w+margin&&p.y<h+margin};
  c.save();c.translate(w/2,h/2);c.scale(s,s);c.translate(-this.x,-this.y);
  const active=id=>id===this.root||this.allocated.has(id);
  // Curved edges use exported orbit centres; straight edges preserve all other links.
  for(const e of this.edges){const [a,b,cx,cy]=e,n=this.data.nodes[a],o=this.data.nodes[b];if(!inView(n,100)&&!inView(o,100))continue;const lit=active(a)&&active(b),trail=(this.path.has(a)&&(this.path.has(b)||active(b)))||(this.path.has(b)&&active(a));
   c.strokeStyle=lit?'#d8b478':trail?'#84bddf':'#464943';c.lineWidth=(lit?2.5:trail?2.1:1.15)/s;c.beginPath();
   if(e.length===4){const r=Math.hypot(n.x-cx,n.y-cy),r2=Math.hypot(o.x-cx,o.y-cy);if(r>0&&Math.abs(r-r2)<Math.max(8,r*.04)){const t=Math.atan2(n.y-cy,n.x-cx),u=Math.atan2(o.y-cy,o.x-cx),diff=Math.atan2(Math.sin(u-t),Math.cos(u-t));c.arc(cx,cy,r,t,t+diff,diff<0)}else{c.moveTo(n.x,n.y);c.lineTo(o.x,o.y)}}else{c.moveTo(n.x,n.y);c.lineTo(o.x,o.y)}c.stroke()
  }
  for(const [id,base] of this.visible){if(!inView(base,75))continue;const n=this.planner.effective(this.p,id),r=this.radius(n),on=active(id),path=this.path.has(id),found=this.search.has(id),sel=this.selected===id;
   const border=sel?'#ffe3ae':found?'#a4e0ff':on?'#efc17c':path?'#89c9ed':n.kind==='keystone'?'#8f7445':n.kind==='notable'?'#776649':'#585b54';
   const rr=Math.max(r,2.0/s);c.beginPath();c.arc(n.x,n.y,rr,0,Math.PI*2);c.fillStyle=on?'#ad8240':path?'#446b87':n.kind==='mastery'?'#303932':'#1d2324';c.fill();
   if(s>.065&&n.kind!=='start'&&n.kind!=='ascStart'&&n.kind!=='mastery')this.drawIcon(c,n,n.x,n.y,rr*.82,on||path||sel);
   c.lineWidth=(sel?2.5:on||path||found?1.7:1)/s;c.strokeStyle=border;c.stroke();
   if(n.kind==='start'||n.kind==='ascStart'){c.fillStyle=on?'#eac78d':'#756d5b';c.font='bold '+Math.max(80,11/s)+'px Georgia';c.textAlign='center';c.textBaseline='middle';c.fillText(on?'◆':'◇',n.x,n.y);if(s>.07){c.font=Math.max(65,11/s)+'px system-ui';c.fillStyle=on?'#f4ddb0':'#b7ad99';c.fillText(id===this.root?(this.scope==='main'?this.planner.cls(this.p).ko:this.planner.asc(this.p)?.ko||n.koName||n.name):'시작점',n.x,n.y+rr+70)}} 
   if(sel||found){c.beginPath();c.arc(n.x,n.y,rr+6/s,0,Math.PI*2);c.strokeStyle=sel?'#f7d18a88':'#8fd9ff88';c.lineWidth=1.5/s;c.stroke()}
  }
  c.restore()
 }
}
