(()=>{const still=matchMedia('(prefers-reduced-motion:reduce)').matches,c=document.getElementById('bg'),x=c.getContext('2d');
let W,H,t=0;const size=()=>{W=c.width=innerWidth;H=c.height=innerHeight};size();
const stars=Array.from({length:550},()=>[Math.random(),Math.random(),Math.random()*6.3,Math.random()<.1?1.8:1.2]);
// stars scatter away from the pointer, then spring back
const push=stars.map(()=>[0,0,0,0]);let px=-1e4,py=-1e4;
addEventListener('pointermove',e=>{px=e.clientX;py=e.clientY});
['pointerup','pointercancel'].forEach(n=>addEventListener(n,e=>{if(e.pointerType!=='mouse')px=py=-1e4}));
document.documentElement.addEventListener('pointerleave',()=>px=py=-1e4);
// floor grid: rows slide away from you toward the horizon
function grid(){const hz=H*.48,fall=H-hz,f=(t*4)%1;
const g=x.createLinearGradient(0,hz,0,H);g.addColorStop(0,'rgba(29,95,224,0)');g.addColorStop(.06,'rgba(29,95,224,0)');g.addColorStop(.35,'rgba(59,123,255,.6)');g.addColorStop(1,'rgba(59,123,255,.85)');
x.globalAlpha=1;x.strokeStyle=g;x.lineWidth=1.5;x.beginPath();
for(let k=-3;k<60;k++){const y=hz+fall/(1+(k+f)*.3);x.moveTo(0,y);x.lineTo(W,y)}
const n=Math.ceil(W/320/.06);for(let k=-n;k<=n;k++){x.moveTo(W/2,hz);x.lineTo(W/2+k*160,H)}
x.stroke()}
function draw(){t+=.0025;x.clearRect(0,0,W,H);grid();x.fillStyle='#fff';
stars.forEach(([sx,sy,o,z],n)=>{const p=push[n];let X=sx*W,Y=sy*H*.46;
if(!still){const dx=X+p[0]-px,dy=Y+p[1]-py,far=Math.hypot(dx,dy)||1;if(far<130){const f=(1-far/130)*3.2;p[2]+=dx/far*f;p[3]+=dy/far*f}
p[2]=(p[2]-p[0]*.04)*.88;p[3]=(p[3]-p[1]*.04)*.88;p[0]+=p[2];p[1]+=p[3];X+=p[0];Y+=p[1]}
x.fillStyle=matchMedia('(hover:hover) and (pointer:fine)').matches&&Math.hypot(X-px,Y-py)<130?'#1d5fe0':'#fff';x.globalAlpha=.7+.3*Math.sin(t*14+o);x.beginPath();x.arc(X,Y,z,0,7);x.fill()});
x.globalAlpha=1;if(!still)requestAnimationFrame(draw)}
draw();addEventListener('resize',()=>{size();if(still)draw()});
const q=s=>document.querySelectorAll(s);
const info={net:['Networks','Cisco (basic)','Packet Tracer','Wireshark','Wi-Fi','OutdoorRouter'],sec:['Security','Security cameras','myQ cameras','LiftMaster myQ Video Keypad'],sys:['Systems','Ubuntu','Ubuntu Server','Windows','Windows Server','Active Directory','Proxmox cluster','VMware','VirtualBox','Remote Desktop'],hw:['Hardware','3 gaming PCs','ASUS and EVGA motherboards','Intel','AMD Ryzen','NVIDIA','Soldering','Console modding','RTX 3080 Ti','RTX 3070','EVGA 3080 Ti'],host:['Web & data','Cloudflare Pages','Cloudflare R2','GitHub','SQL Server','CSV import'],gate:['Gates','LiftMaster','Ghost Controls']};
// the square tile opens the skill map in a pop-up window
const tile=document.querySelector('.maptile'),dlg=document.getElementById('mapbox');
if(tile){tile.onclick=()=>dlg.showModal();document.getElementById('mapclose').onclick=()=>dlg.close();dlg.onclick=e=>{if(e.target===dlg)dlg.close()}}
const nodes=q('.map [data-k]'),lines=q('.map .flow'),panel=document.getElementById('detail'),map=document.querySelector('.map');
if(map){const wrap=map.parentElement;wrap.classList.add('mapbox');let open=-1;
const HOME=[[180,50],[68,150],[292,150],[68,300],[292,300],[180,390]],REACH=32;
const out=i=>{const X=HOME[i][0]-180,Y=HOME[i][1]-220,d=Math.hypot(X,Y);return[X/d*(still?0:REACH),Y/d*(still?0:REACH)]};
const close=()=>{open=-1;panel.classList.remove('show');nodes.forEach((o,j)=>{o.setAttribute('aria-pressed',false);lines[j].classList.remove('on')})};
const pick=i=>{if(open===i)return;open=i;const n=nodes[i],[title,...items]=info[n.dataset.k];nodes.forEach((o,j)=>{o.setAttribute('aria-pressed',i===j);lines[j].classList.toggle('on',i===j)});
panel.innerHTML='<h3>'+title+'</h3><ul class="tags">'+items.map(s=>'<li>'+s+'</li>').join('')+'</ul>';
// pop up over the graph: above the bubble, or just under it for the top one
const m=map.getScreenCTM(),e=out(i),P=new DOMPoint(HOME[i][0]+e[0],HOME[i][1]+e[1]).matrixTransform(m),b={left:P.x-77*m.a,width:154*m.a,top:P.y-32*m.a,bottom:P.y+32*m.a},o=wrap.getBoundingClientRect(),pw=panel.offsetWidth,ph=panel.offsetHeight,up=i!==0;
const x=Math.max(8,Math.min(b.left+b.width/2-o.left-pw/2,o.width-pw-8)),y=up?b.top-o.top-ph-14:b.bottom-o.top+14;
panel.style.left=x+'px';panel.style.top=y+'px';panel.style.setProperty('--tip',b.left+b.width/2-o.left-x+'px');panel.dataset.side=up?'u':'d';panel.classList.add('show')};
nodes.forEach((n,i)=>{n.onclick=n.onpointerenter=n.onfocus=()=>pick(i);n.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();pick(i)}}});
if(dlg)dlg.addEventListener('close',close);
wrap.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')close()});
addEventListener('pointerdown',e=>{if(!wrap.contains(e.target))close()});addEventListener('keydown',e=>{if(e.key==='Escape')close()});
// magnet: the pointer pulls on the lines and bubbles, and they spring back
if(!still){const home=[[180,50],[68,150],[292,150],[68,300],[292,300],[180,390]];let mouse=null;
// one spring per line middle, then one per bubble
const springs=[...home.map(([x,y])=>({x:(180+x)/2,y:(220+y)/2,reach:170,max:55})),...home.map(([x,y])=>({x,y,reach:110,max:14}))];
springs.forEach(p=>{p.dx=p.dy=p.vx=p.vy=0});
addEventListener('pointermove',e=>{const m=map.getScreenCTM();if(m)mouse=new DOMPoint(e.clientX,e.clientY).matrixTransform(m.inverse())});
['pointercancel','pointerup'].forEach(t=>addEventListener(t,e=>{if(e.pointerType!=='mouse')mouse=null}));
document.documentElement.onpointerleave=()=>mouse=null;
(function pull(){springs.forEach(p=>{let tx=0,ty=0;if(mouse){const X=mouse.x-p.x,Y=mouse.y-p.y,d=Math.hypot(X,Y)||1,k=Math.max(0,1-d/p.reach),step=Math.min(d,p.max*k*2)/d;tx=X*step;ty=Y*step}
const j=springs.indexOf(p),i=j%6;
// the selected line stretches out and shoves everything else away
if(open>=0){const e=out(open),f=j<6?.5:1;if(i===open){tx+=e[0]*f;ty+=e[1]*f}else{const X=p.x-HOME[open][0]-e[0],Y=p.y-HOME[open][1]-e[1],d=Math.hypot(X,Y)||1,push=30*Math.max(0,1-d/330);tx+=X/d*push;ty+=Y/d*push}}
p.vx=(p.vx+(tx-p.dx)*.12)*.8;p.vy=(p.vy+(ty-p.dy)*.12)*.8;p.dx+=p.vx;p.dy+=p.vy});
nodes.forEach((n,i)=>{const b=springs[i+6],c=springs[i];n.style.translate=b.dx+'px '+b.dy+'px';
lines[i].setAttribute('d',`M180 220Q${c.x+c.dx} ${c.y+c.dy} ${home[i][0]+b.dx} ${home[i][1]+b.dy}`)});
requestAnimationFrame(pull)})()}
}
q('[data-c]').forEach(b=>b.addEventListener('click',()=>{const i=document.getElementById('cmd');i.value=b.dataset.c;i.onkeydown({key:'Enter',target:i})}));
const type=document.getElementById('type');if(type)type.textContent='IT support';
// snap only between the two home sections, then let the page scroll freely
const second=document.getElementById('more'),root=document.documentElement;root.style.scrollSnapType='';
if(second)addEventListener('scroll',()=>{const d=second.getBoundingClientRect().top;if(d<-5)root.style.scrollSnapType='none';else if(d>5)root.style.scrollSnapType=''},{passive:true});
// round button: down to the second section, then back up to the top
const jump=document.getElementById('jump');if(jump&&second){const down=()=>second.getBoundingClientRect().top<innerHeight*.5;
const face=()=>{jump.textContent=down()?'↑':'↓';jump.setAttribute('aria-label',down()?'Back to the top':'Go to the next section')};
jump.onclick=()=>{const behavior=still?'auto':'smooth';if(down()){root.style.scrollSnapType='';scrollTo({top:0,behavior})}else second.scrollIntoView({behavior})};
addEventListener('scroll',face,{passive:true});face()}
if(still)return;
q('.pill,.btn,.win,.info,.stats div,.block').forEach(el=>{const btn=el.matches('.pill,.btn');
el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect(),X=e.clientX-r.left,Y=e.clientY-r.top;el.style.setProperty('--x',X+'px');el.style.setProperty('--y',Y+'px');});
el.addEventListener('pointerleave',()=>el.style.transform='');
});
if(type){const w=['IT support','Network administration','Virtualization','Gate automation'];let i=0,n=0,d=1;(function go(){n+=d;type.textContent=w[i].slice(0,n)+'▌';let ms=d>0?80:35;if(n===w[i].length){d=-1;ms=1500}else if(!n){d=1;i=(i+1)%w.length}setTimeout(go,ms)})()}
const word=document.getElementById('word');if(word){const list=['Support.','Solutions.','Security.','Automation.'];let i=0,n=list[0].length,d=-1;(function go(){n+=d;word.textContent=list[i].slice(0,n)+'▌';let ms=d>0?110:55;if(n===list[i].length){d=-1;ms=1800}else if(!n){d=1;i=(i+1)%list.length;ms=250}setTimeout(go,ms)})()}
const m=document.querySelector('.mail');if(m)m.addEventListener('pointerenter',()=>{const r=m.getBoundingClientRect();for(let i=0;i<18;i++){const p=document.createElement('i');p.className='bit';p.style.cssText=`left:${r.left+r.width/2}px;top:${r.top+r.height/2}px;background:${i%2?'#3b7bff':'#141414'}`;document.body.append(p);p.animate([{opacity:1},{transform:`translate(${Math.random()*160-80}px,${-Math.random()*130}px)`,opacity:0}],700).onfinish=()=>p.remove()}})})();
