{
// PC에서는 앱을 새 창으로 열어 지도를 남겨 둔다. ?desk는 윈도우 배경화면용: 아래쪽을 작업 표시줄만큼 띄운다.
const desk=new URLSearchParams(location.search).has('desk');document.documentElement.classList.toggle('desk',desk);
if(desk||matchMedia('(hover:hover) and (pointer:fine)').matches){const b=document.createElement('base');b.target='_blank';document.head.append(b)}
const $=i=>document.getElementById(i),cv=$('map'),g=cv.getContext('2d'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const store=(k,v)=>{try{if(v===undefined)return JSON.parse(localStorage.getItem('sasaworld.'+k));localStorage.setItem('sasaworld.'+k,JSON.stringify(v))}catch{return null}};
// 도장: {국가: 방문 날짜}. 예전 시안은 이름 배열로 저장했으므로 바꿔 읽는다.
let stamps=store('stamps')||{};if(Array.isArray(stamps))stamps=Object.fromEntries(stamps.map(k=>[k,'']));
let fresh=store('fresh')||[],moving=store('moving')??!calm,night=store('night')??matchMedia('(prefers-color-scheme:dark)').matches;
const art={};const world=()=>art[night]||(art[night]=paintWorld(night));
const COUNT=LANDS.filter(l=>l.url).length;

// 국가 경계 픽셀: 선택했을 때 반짝인다.
const rim=LANDS.map(()=>[]);for(let y=0;y<H;y++)for(let x=0;x<W;x++){const o=own(x,y);if(o>=0&&(own(x-1,y)!=o||own(x+1,y)!=o||own(x,y-1)!=o||own(x,y+1)!=o))rim[o].push(x,y)}

// 이름표
const tags=LANDS.map((l,i)=>{const b=document.createElement('button');b.textContent=l.name;b.onclick=()=>pick(i);$('names').append(b);return{b,x:l.x,y:l.y+(l.id=='plotter'?24:13),w:0,far:false}});
const bigs=Object.keys(CONT).map(k=>{const b=document.createElement('button');b.className='big';b.textContent=CONT[k];const all=LANDS.filter(l=>l.on==k);b.onclick=()=>all.length>1?fly(AT[k][0],AT[k][1]-32,3):pick(LANDS.indexOf(all[0]));$('names').append(b);return{b,x:AT[k][0],y:AT[k][1]-8,w:0,far:true}});
const measure=()=>[...tags,...bigs].forEach(t=>{t.b.hidden=false;t.w=t.b.offsetWidth});

// 카메라: z는 도트 한 칸의 CSS 픽셀 크기. 멈췄을 때는 기기 픽셀의 정수배로 맞춘다.
let vw,vh,dpr,z,tx=W/2,ty=H/2,tz,cx,cy,lo;const snap=v=>v<lo+.05?lo:Math.max(lo,Math.round(v*dpr)/dpr),clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
function size(){vw=innerWidth;vh=innerHeight;dpr=Math.min(devicePixelRatio||1,3);cv.width=vw*dpr;cv.height=vh*dpr;const fit=Math.min(vw/W,vh/H);lo=TALL?fit:Math.max(1/dpr,Math.floor(fit*dpr)/dpr)}
function bound(){const mx=Math.max(0,W/2-vw/z/2+46),my=Math.max(0,H/2-vh/z/2+60);tx=clamp(tx,W/2-mx,W/2+mx);ty=clamp(ty,H/2-my,H/2+my)}
size();tz=lo;cx=tx;cy=ty;z=calm?tz:tz*.55;
addEventListener('resize',()=>{size();tz=snap(tz);bound()});
const MAX=7;
function zoomAt(f,px=vw/2,py=vh/2){const n=clamp(f,lo,MAX),wx=cx+(px-vw/2)/z,wy=cy+(py-vh/2)/z;tx=wx-(px-vw/2)/n;ty=wy-(py-vh/2)/n;tz=n;bound()}
function fly(x,y,s){if(s)tz=snap(Math.max(tz,Math.min(s,vw<vh?2.7:4)));tx=x;ty=y}
const notch=d=>{const s=[lo];for(let k=1;k<=MAX;k+=k<2?.5:1)if(snap(k)>s[s.length-1]+.05)s.push(snap(k));const i=d>0?s.findIndex(v=>v>tz+.04):s.findLastIndex(v=>v<tz-.04);return i<0?tz:s[i]};
$('in').onclick=()=>{zoomAt(notch(1))};$('out').onclick=()=>{zoomAt(notch(-1))};
let wheelAt=0;cv.addEventListener('wheel',e=>{e.preventDefault();const n=performance.now();if(n-wheelAt<110)return;wheelAt=n;zoomAt(notch(-e.deltaY),e.clientX,e.clientY)},{passive:false});
addEventListener('gesturestart',e=>e.preventDefault());

// 비행선
const ship={x:232,y:150,vx:0,vy:0,gx:null,gy:null,face:1};let sel=-1,keyed=false;
const TIP=matchMedia('(pointer:coarse)').matches?'국가를 누르면 비행선이 날아갑니다':'국가를 누르거나 방향키로 비행선을 몰아 보십시오';$('tip').textContent=TIP;
function pick(i,quiet){sel=i;const l=LANDS[i];if(!quiet){ship.gx=l.x+(l.rx*.55|0);ship.gy=l.y-l.ry*.55-4;const s=snap(Math.max(tz,vw<vh?2.3:2));tz=s;tx=l.x;ty=l.y+(vw<vh?105:62)/s;bound()}
 $('talk').hidden=false;$('tip').hidden=true;$('name').textContent=l.name;$('desc').textContent=l.desc;$('land').textContent=CONT[l.on]+(l.id in stamps?' · 방문함':'');
 $('go').hidden=!l.url;if(l.url)$('go').href=l.url;tags.forEach((t,k)=>t.b.classList.toggle('on',k==i));shot()}
function leave(){sel=-1;$('talk').hidden=true;$('tip').hidden=false;tags.forEach(t=>t.b.classList.remove('on'))}
function shot(){if(sel<0)return;const l=LANDS[sel],s=$('shot').getContext('2d'),big=l.id=='plotter'?1.5:1;s.imageSmoothingEnabled=false;s.fillStyle=night?'#1b1b2b':'#8fd3ee';s.fillRect(0,0,56,44);s.drawImage(world(),l.x-28*big,l.y-31*big+(big>1?4:0),56*big,44*big,0,0,56,44)}
$('bye').onclick=leave;
const today=()=>{const d=new Date(),p=n=>String(n).padStart(2,'0');return`${d.getFullYear()}.${p(d.getMonth()+1)}.${p(d.getDate())}`};
const visits=()=>LANDS.filter(l=>l.url&&l.id in stamps).length;
function badge(){$('book').textContent=`여권 ${visits()}/${COUNT}`}
function visit(id){if(id in stamps)return;stamps[id]=today();store('stamps',stamps);fresh.push(id);store('fresh',fresh);badge()}
$('go').onclick=()=>visit(LANDS[sel].id);badge();
const passport=makePassport({$,store,stamps:()=>stamps,fresh:()=>fresh,clearFresh(){fresh=[];store('fresh',fresh)},visit,visits,total:COUNT,
 go(i){pick(i);$('go').focus({preventScroll:true})},night:()=>night,setNight(v){night=v;store('night',v);sky()},moving:()=>moving,setMoving(v){moving=v;store('moving',v)},
 wipe(){stamps={};fresh=[];store('stamps',stamps);store('fresh',fresh);badge()}});
$('book').onclick=()=>passport.open();
function sky(){document.documentElement.classList.toggle('night',night);$('sun').textContent=night?'낮으로':'밤으로';shot()}
$('sun').onclick=()=>{night=!night;store('night',night);sky()};sky();

// 입력: 끌기, 두 손가락 확대, 누르기, 방향키
const pts=new Map();let moved=0,pinch=0,keys=new Set();
cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);pts.set(e.pointerId,[e.clientX,e.clientY]);if(pts.size==1)moved=0;if(pts.size==2){const[a,b]=[...pts.values()];pinch=Math.hypot(a[0]-b[0],a[1]-b[1])/tz;moved=99}});
cv.addEventListener('pointermove',e=>{const p=pts.get(e.pointerId);if(!p){const o=own(cx+(e.clientX-vw/2)/z,cy+(e.clientY-vh/2)/z);hover=o;cv.style.cursor=o>=0?'pointer':'';return}
 const dx=e.clientX-p[0],dy=e.clientY-p[1];p[0]=e.clientX;p[1]=e.clientY;
 if(pts.size==1){moved+=Math.hypot(dx,dy);if(moved>6){document.body.classList.add('drag');tx-=dx/z;ty-=dy/z;bound();cx=tx;cy=ty}}
 else if(pts.size==2){const[a,b]=[...pts.values()];zoomAt(Math.hypot(a[0]-b[0],a[1]-b[1])/pinch,(a[0]+b[0])/2,(a[1]+b[1])/2);z=tz;cx=tx;cy=ty}});
const up=e=>{if(!pts.delete(e.pointerId))return;if(!pts.size){document.body.classList.remove('drag');tz=snap(tz);if(e.type=='pointerup'&&moved<=6){const x=cx+(e.clientX-vw/2)/z,y=cy+(e.clientY-vh/2)/z,o=own(x,y);if(o>=0)pick(o);else{const b=boats.find(b=>Math.hypot(b.x-x,b.y-3-y)<Math.max(9,16/z));leave();if(b)say(`${LANDS[b.from].name}에서 ${LANDS[b.to].name}(으)로 가는 ${b.kind.name}입니다`);else{ship.gx=x;ship.gy=y}}}}};
cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);let hover=-1;cv.addEventListener('pointerleave',()=>hover=-1);
const DIR={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]};
addEventListener('keydown',e=>{if(!$('pass').hidden){passport.key(e);return}if(e.key=='Escape'){leave();return}
 if(DIR[e.key]){e.preventDefault();keys.add(e.key);ship.gx=null;keyed=true}else if(e.key=='+'||e.key=='=')$('in').click();else if(e.key=='-')$('out').click();else if(e.key=='/'){e.preventDefault();passport.open(true)}});
addEventListener('keyup',e=>keys.delete(e.key));addEventListener('blur',()=>keys.clear());

// 움직이는 것들
const r=rng(99),waves=[];while(waves.length<170){const x=r()*(W+80)-40|0,y=r()*(H+80)-40|0;if([0,8,-4].every(a=>own(x+a,y)<0&&own(x+a,y-7)<0))waves.push([x,y,r()*6])}
const clouds=Array.from({length:7},(_,i)=>({x:r()*W,y:20+i*42+r()*14,v:2+r()*3,s:Array.from({length:4},()=>[r()*26|0,r()*6|0,12+r()*16|0,5+r()*4|0])}));
// 배: 육지를 피해 항로를 찾고, 도착하면 잠시 쉬었다가 다른 국가로 떠난다.
const say=t=>{$('tip').textContent=t;clearTimeout(say.t);say.t=setTimeout(()=>$('tip').textContent=TIP,4500)};
const C=4,GW=W/C|0,GH=H/C|0,open=new Uint8Array(GW*GH);
for(let j=0;j<GH;j++)for(let i=0;i<GW;i++){const x=i*C+2,y=j*C+2;let ok=x>8&&y>10&&x<W-8&&y<H-6;for(let a=-10;ok&&a<=10;a+=5)for(let b=-11;b<=7;b+=3)if(own(x+a,y+b)>=0){ok=false;break}open[j*GW+i]=ok?1:0}
const flood=from=>{const P=new Int32Array(GW*GH).fill(-1);let q=[from];P[from]=from;while(q.length){const n=[];for(const c of q){const x=c%GW;for(const d of[x?c-1:-1,x<GW-1?c+1:-1,c-GW,c+GW,x?c-GW-1:-1,x<GW-1?c-GW+1:-1,x?c+GW-1:-1,x<GW-1?c+GW+1:-1])if(d>=0&&d<GW*GH&&open[d]&&P[d]<0){P[d]=c;n.push(d)}}q=n}return P};
let main=null;for(let k=0;k<open.length;k+=7)if(open[k]){const P=flood(k),n=P.reduce((a,v)=>a+(v>=0),0);if(!main||n>main.n)main={P,n};if(n>GW*GH*.3)break}
const ports=LANDS.map(l=>{let best=-1,d=1e9;for(let k=0;k<open.length;k++)if(main.P[k]>=0){const x=(k%GW)*C+2-l.x,y=(k/GW|0)*C+2-l.y,v=Math.hypot(x/l.rx,y/l.ry)+(y<0?.5:0);if(v<d){d=v;best=k}}return best});
const clear=(a,b)=>{const n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/2);for(let i=0;i<=n;i++){const x=a[0]+(b[0]-a[0])*i/n,y=a[1]+(b[1]-a[1])*i/n;if(!open[(y/C|0)*GW+(x/C|0)])return false}return true};
function route(a,b){const P=flood(ports[b]),pts=[];let c=ports[a];while(c!=ports[b]){pts.push([(c%GW)*C+2,(c/GW|0)*C+2]);c=P[c]}pts.push([(c%GW)*C+2,(c/GW|0)*C+2]);
 const out=[pts[0]];for(let i=0;i<pts.length-1;){let j=pts.length-1;while(j>i+1&&!clear(pts[i],pts[j]))j--;out.push(pts[j]);i=j}return out}
const KIND=[{name:'돛단배',v:11},{name:'화물선',v:8},{name:'여객선',v:13},{name:'종이배',v:9}];
const sailTo=b=>{do b.to=LANDS.findIndex(l=>l.id==LANDS[Math.random()*COUNT|0].id);while(ports[b.to]==ports[b.from]);b.way=route(b.from,b.to);b.leg=1;b.rest=0};
const boats=Array.from({length:TALL?7:10},(_,i)=>{const b={kind:KIND[i%4],from:(i*4+1)%COUNT,c:['#e64553','#1e66f5','#40a02b','#df8e1d','#8839ef'][i%5],x:0,y:0,f:1,wake:[],t:0};sailTo(b);const k=Math.max(1,Math.random()*b.way.length|0);b.leg=k;const p=b.way[k-1],q=b.way[k],u=Math.random();b.x=p[0]+(q[0]-p[0])*u;b.y=p[1]+(q[1]-p[1])*u;return b});
function drawBoat(b){const k=night?'#0e0e17':'#4c4f69',y=b.y+(moving?Math.sin(T*2.4+b.x*.1)*.6:0),f=b.f,Q=(c,a,d,w,h)=>F(c,b.x+(f>0?a:-a-w),y+d,w,h),w=night?'#bac2de':'#eff1f5';
 for(const[x,v,a]of b.wake){g.globalAlpha=Math.max(0,.75-a/3);F(night?'#585b70':'#e6f8fd',x,v,a<1?2:3,1)}g.globalAlpha=1;
 if(b.kind.name=='돛단배'){Q(k,-6,-3,13,4);Q('#a8745a',-5,-3,11,2);Q(k,0,-13,1,10);for(let i=0;i<8;i++){Q(w,1,-12+i,1+i*.7|0,1);Q(b.c,-1-(i*.6|0),-11+i,1+(i*.6|0),1)}}
 else if(b.kind.name=='화물선'){Q(k,-10,-4,21,6);Q(b.c,-9,-3,19,3);Q(k,-9,-10,6,7);Q(w,-8,-9,4,6);Q(night?'#f9e2af':'#89b4fa',-7,-8,2,1);Q(k,-2,-8,11,5);Q('#fab387',-1,-7,3,3);Q('#94e2d5',2,-7,3,3);Q('#cba6f7',5,-7,3,3)}
 else if(b.kind.name=='여객선'){Q(k,-9,-4,19,5);Q(w,-8,-3,17,3);Q(b.c,-8,-1,17,1);Q(k,-6,-8,13,5);Q(w,-5,-7,11,3);for(let i=-4;i<6;i+=3)Q(night?'#f9e2af':'#74c7ec',i,-6,2,1);Q(k,-2,-12,4,5);Q(b.c,-1,-11,2,3)}
 else{Q(k,-7,-3,15,4);Q(w,-6,-3,13,3);for(let i=0;i<6;i++){Q(k,-i-.5|0,-9+i,i*2+2,1);Q(w,-i,-8+i,i*2+1,1)}Q('#9ca0b0',-4,-1,9,1)}}
const puff=[],birds=Array.from({length:3},()=>({x:r()*W,y:r()*H,v:9+r()*5,p:r()*6}));let smoke=0,last=performance.now(),T=0;
const F=(c,x,y,w,h)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),w,h)};
function blimp(x,y){const d=night,f=ship.face,Q=(c,a,b,w,h)=>F(c,x+(f>0?a:-a-w),y+b,w,h),k=d?'#0e0e17':'#4c4f69';
 Q(k,-12,-9,22,10);Q(k,-10,-11,18,14);Q(k,-15,-10,5,4);Q(k,-15,-2,5,4);Q(k,10,-6,2,5);Q('#fab387',-11,-8,20,8);Q('#fab387',-9,-10,16,12);Q('#fbd0b3',-7,-9,12,2);Q('#eff1f5',-11,-5,20,2);Q('#f38ba8',-14,-9,4,2);Q('#f38ba8',-14,-1,4,2);
 Q(k,-5,3,11,5);Q('#8c6a5a',-4,4,9,3);Q(d?'#f9e2af':'#dff4fb',-2,4,2,2);Q(d?'#f9e2af':'#dff4fb',2,4,2,2);Q(k,-17,-4+(T*12&1)*-2,2,5)}
function frame(now){const dt=Math.min(.05,(now-last)/1000);last=now;T+=dt;const e=k=>calm?1:1-Math.exp(-dt*k);
 // 비행선 이동
 let ax=0,ay=0;for(const k of keys){ax+=DIR[k]?.[0]||0;ay+=DIR[k]?.[1]||0}
 if(ship.gx!=null){const dx=ship.gx-ship.x,dy=ship.gy-ship.y,d=Math.hypot(dx,dy),v=Math.min(d*2.6,170);if(d<.6)ship.gx=null,ship.vx=ship.vy=0;else if(calm){ship.x=ship.gx;ship.y=ship.gy}else{ship.vx+=(dx/d*v-ship.vx)*e(7);ship.vy+=(dy/d*v-ship.vy)*e(7)}}
 else{ship.vx+=(ax*105-ship.vx)*e(5);ship.vy+=(ay*105-ship.vy)*e(5)}
 ship.x=clamp(ship.x+ship.vx*dt,-20,W+20);ship.y=clamp(ship.y+ship.vy*dt,-10,H+20);if(Math.abs(ship.vx)>4)ship.face=Math.sign(ship.vx);
 if(keyed&&ship.gx==null&&(ax||ay||Math.hypot(ship.vx,ship.vy)>6)){tx=ship.x;ty=ship.y+(sel>=0?40/z:0);bound();const o=own(ship.x,ship.y+22);if(o>=0&&o!=sel){pick(o,true);$('go').hidden||$('go').focus({preventScroll:true})}else if(o<0&&sel>=0)leave()}
 if(ship.gx!=null)keyed=false;
 const m=pts.size?30:5;z+=(tz-z)*e(m);if(Math.abs(tz-z)<.004)z=tz;cx+=(tx-cx)*e(m);cy+=(ty-cy)*e(m);
 // 그리기
 const s=z*dpr,ox=Math.round(cv.width/2-cx*s),oy=Math.round(cv.height/2-cy*s);g.setTransform(1,0,0,1,0,0);g.fillStyle=night?'#1b1b2b':'#8fd3ee';g.fillRect(0,0,cv.width,cv.height);g.setTransform(s,0,0,s,ox,oy);g.imageSmoothingEnabled=false;g.drawImage(world(),0,0);
 const foam=night?'#45476b':'#e6f8fd';for(const[x,y,p]of waves){const k=((moving?T:0)*.7+p)%6;if(k<2.4){const w=k<.6||k>1.8?3:6;F(foam,x-(w>>1),y,w,1);if(w>3)F(foam,x-1,y-1,3,1)}}
 const glow=i=>{const a=rim[i];for(let k=0;k<a.length;k+=2)g.fillRect(a[k],a[k+1],1,1)};
 if(hover>=0&&hover!=sel){g.fillStyle=night?'#cdd6f4':'#ffffff';glow(hover)}
 if(sel>=0){g.fillStyle=calm||T%1<.6?(night?'#f9e2af':'#8839ef'):(night?'#fab387':'#ffffff');glow(sel)}
 // 배
 for(const b of boats){if(moving){if(b.rest>0){if((b.rest-=dt)<=0){b.from=b.to;sailTo(b)}}else{const p=b.way[b.leg],dx=p[0]-b.x,dy=p[1]-b.y,d=Math.hypot(dx,dy),m=b.kind.v*dt;if(d<=m){b.x=p[0];b.y=p[1];if(++b.leg>=b.way.length)b.rest=3+Math.random()*5}else{b.x+=dx/d*m;b.y+=dy/d*m;if(Math.abs(dx)>1)b.f=Math.sign(dx)}
  if((b.t-=dt)<0){b.t=.45;b.wake.push([b.x-b.f*6,b.y+(b.wake.length%2),0])}}for(const w of b.wake)w[2]+=dt;if(b.wake[0]?.[2]>2.2)b.wake.shift()}}
 [...boats].sort((a,b)=>a.y-b.y).forEach(drawBoat);
 // 공장 연기, 새, 구름
 if(moving&&(smoke-=dt)<0){smoke=.7;const l=LANDS.find(l=>l.id=='works');puff.push({x:l.x-10,y:l.y-16,a:0})}
 for(let i=puff.length;i--;){const p=puff[i];p.a+=dt;p.y-=dt*6;p.x+=dt*(2+p.a);const w=2+p.a*1.6|0;g.globalAlpha=.75*(1-p.a/3.2);F(night?'#7f849c':'#ffffff',p.x,p.y,w,w);if(p.a>3.1)puff.splice(i,1)}g.globalAlpha=1;
 for(const b of birds){if(moving)b.x+=b.v*dt;if(b.x>W+30)b.x=-30,b.y=Math.random()*H;const y=b.y+Math.sin(T+b.p)*4,u=(T*5+b.p)%2<1,c=night?'#9399b2':'#4c4f69';F(c,b.x,y,1,1);F(c,b.x-2,y-(u?1:-1),2,1);F(c,b.x+1,y-(u?1:-1),2,1)}
 const bob=!moving?0:Math.sin(T*2)*1.5;g.globalAlpha=.22;F('#11111b',ship.x-9,ship.y+22,18,3);F('#11111b',ship.x-6,ship.y+21,12,5);g.globalAlpha=1;blimp(ship.x,ship.y+bob);
 const fog=LANDS[LANDS.length-1];g.globalAlpha=night?.5:.72;[[-18,-8,25,7],[-4,1,24,7],[-20,7,22,6]].forEach(([a,b,w,h],i)=>F(night?'#6c7086':'#ffffff',fog.x+a+Math.sin(T*.5+i*2)*4,fog.y+b,w,h));
 for(const c of clouds){if(moving)c.x+=c.v*dt;if(c.x>W+70)c.x=-90;g.globalAlpha=.09;for(const[a,b,w,h]of c.s)F('#11111b',c.x+a+8,c.y+b+26,w,h);g.globalAlpha=night?.16:.6;for(const[a,b,w,h]of c.s){F(night?'#9399b2':'#ffffff',c.x+a,c.y+b,w,h);F(night?'#9399b2':'#ffffff',c.x+a+2,c.y+b-2,w-4,2)}}g.globalAlpha=1;
 // 멀리서는 대륙 이름, 가까이서는 국가 이름
 const far=z<(TALL?1.1:1.45);for(const t of[...tags,...bigs]){const x=ox/dpr+t.x*z,y=oy/dpr+t.y*z,on=t.far==far&&x>-90&&x<vw+90&&y>-30&&y<vh+30;if(t.b.hidden==on)t.b.hidden=!on;if(on){if(!t.w)t.w=t.b.offsetWidth;t.b.style.transform=`translate(${Math.round(x-t.w/2)}px,${Math.round(y)}px)`}}
 requestAnimationFrame(frame)}
measure();document.fonts?.ready.then(measure);requestAnimationFrame(frame);
}
