// 여권: 첫 장은 신상과 설정, 둘째 장은 찾기, 이후는 대륙별 도장이다. 국가가 많은 대륙은 from·to로 장을 나눈다.
function makePassport(A){
const {$}=A,page=(on,from=0,to=9)=>({on,from,to}),PAGES=['id','index',page(['story','abyss']),page(['word']),page(['book']),page(['chart']),page(['paper'],0,3),page(['paper'],3)];
const INK=['#7028d8','#1e56c8','#b3203c','#1f7a33','#a8520c','#0f6f76'],wide=()=>innerWidth>640;
let at=0,busy=false;
const lands=p=>LANDS.map((l,i)=>[l,i]).filter(([l])=>p?.on?.includes(l.on)),on=p=>lands(p).slice(p.from,p.to);
// 건물 그림을 잉크 한 색으로 찍는다.
function ink(c,l,color){c.width=72;c.height=58;const g=c.getContext('2d'),big=l.id=='plotter',R=(k,x,y,w,h)=>{const light=parseInt(k.slice(1,3),16)+parseInt(k.slice(3,5),16)*2+parseInt(k.slice(5),16)>760;const a=[Math.round(36+x),Math.round(56+y),Math.max(1,Math.round(w)),Math.max(1,Math.round(h))];g.clearRect(...a);if(light)return;g.globalAlpha=k==K||k=='#11111b'?1:.5;g.fillStyle=color;g.fillRect(...a)};
 if(big)g.setTransform(1,0,0,1,0,0);ART[l.art](R,(x,y,w,h)=>R(K,x,y,w,h))}
function globe(c,color){c.width=c.height=33;const g=c.getContext('2d');g.fillStyle=color;const p=(x,y)=>g.fillRect(x,y,1,1);for(let y=0;y<33;y++)for(let x=0;x<33;x++){const a=x-16,b=y-16,d=Math.hypot(a,b);if(d>12.6)continue;const s=Math.sqrt(1-Math.min(1,(b/12.6)**2))*12.6;if(d>11.4||b==0||a==0||Math.abs(Math.abs(a)-s*.55)<.55||Math.abs(b)==6)p(x,y)}
 for(let i=0;i<7;i++){p(3+(i/3|0),24+i/1.4|0);p(29-(i/3|0),24+i/1.4|0);p(1+(i/2|0),22+i);p(31-(i/2|0),22+i)}}
function photo(c){c.width=28;c.height=35;const g=c.getContext('2d'),R=(k,x,y,w,h)=>{g.fillStyle=k;g.fillRect(x,y,w,h)};const K='#4c4f69',F='#f5a97f';R('#a5def2',0,0,28,35);R(K,5,7,18,17);R(K,5,4,5,6);R(K,18,4,5,6);R(F,6,8,16,15);R(F,6,5,3,5);R(F,19,5,3,5);R('#dd7878',7,6,1,3);R('#dd7878',20,6,1,3);R('#fbe0cf',10,17,8,5);R(K,9,13,2,3);R(K,17,13,2,3);R('#dd7878',13,17,2,1);R(K,12,19,1,1);R(K,15,19,1,1);R(K,13,18,2,1);R(K,2,17,5,1);R(K,21,17,5,1);R(K,2,20,5,1);R(K,21,20,5,1);R(K,4,25,20,10);R('#8839ef',5,26,18,9);R('#f9e2af',12,25,4,4);R(K,8,6,12,3);R('#8839ef',8,3,12,4);R('#f9e2af',13,4,2,2)}
const issued=A.store('issued')||(()=>{const d=new Date(),v=`${d.getFullYear()}.${String(d.getMonth()+1).padStart(2,'0')}.${String(d.getDate()).padStart(2,'0')}`;A.store('issued',v);return v})();
function body(p){const S=A.stamps(),n=A.visits();
 if(p=='id')return`<h2>여권 <small>SASA WORLD</small></h2><div class="id"><canvas data-photo></canvas><dl><div><dt>이름</dt><dd>SASA</dd></div><div><dt>발급일</dt><dd>${issued}</dd></div><div><dt>최근 방문</dt><dd>${LANDS.find(l=>l.id==Object.keys(S).pop())?.name||'아직 없음'}</dd></div><div><dt>방문</dt><dd>${n} / ${A.total}개국</dd></div></dl></div>
  <div class="bar" aria-hidden="true">${LANDS.filter(l=>l.url).map((_,i)=>`<i class="${i<n?'y':''}"></i>`).join('')}</div>
  <div class="set"><span>지도 시간</span><button data-do="night">${A.night()?'밤':'낮'}</button></div><div class="set"><span>배·구름 움직임</span><button data-do="move">${A.moving()?'켬':'끔'}</button></div><div class="set"><span>도장 기록</span><button data-do="wipe">모두 지우기</button></div>
  <p class="mrz" aria-hidden="true">P&lt;SASA&lt;&lt;WORLD&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;</p>`;
 if(p=='index')return`<h2>국가 찾기</h2><input id="find" type="search" placeholder="이름이나 설명" aria-label="국가 찾기" autocomplete="off"><div id="rows">${list('')}</div>`;
 const whole=lands(p),all=on(p),c=whole.filter(([l])=>l.id in S).length;
 return`<h2><span>${p.on.map(k=>CONT[k]).join(' · ')}${p.from?' <small>이어서</small>':''}</span> <small>${c} / ${whole.length}</small></h2><div class="sts">${all.map(([l,i])=>{const y=l.id in S;return`<div class="st"><button class="${y?(i%3==0?'rd ':'')+(A.fresh().includes(l.id)?'hit':''):'no'}" style="--k:${INK[i%6]};--a:${[-6,4,-3,7,-5][i%5]}deg" data-go="${i}" aria-label="${l.name}, ${y?'방문함':'아직 방문하지 않음'}, 지도에서 보기"><canvas data-ink="${i}"></canvas><b>${l.name}</b><small>${y?S[l.id]||'방문함':'미방문'}</small></button><a href="${l.url}" data-v="${l.id}" aria-label="${l.name} 열기">열기</a></div>`}).join('')}</div>`}
function list(q){const S=A.stamps();return Object.keys(CONT).map(k=>{const a=LANDS.map((l,i)=>[l,i]).filter(([l])=>l.on==k&&l.url&&(l.name+l.desc+CONT[k]).toLowerCase().includes(q));return a.length?`<h3>${CONT[k]}</h3>`+a.map(([l,i])=>`<div class="row"><button data-go="${i}"><i style="background:${l.id in S?l.c:'transparent'}"></i>${l.name}</button><a href="${l.url}" data-v="${l.id}" aria-label="${l.name} 열기">열기</a></div>`).join(''):''}).join('')||'<p>찾는 국가가 없습니다.</p>'}
function fill(el,i){const p=PAGES[i];el.innerHTML=body(p);el.scrollTop=0;el.querySelectorAll('[data-ink]').forEach(c=>{const l=LANDS[c.dataset.ink];ink(c,l,l.id in A.stamps()?INK[c.dataset.ink%6]:'#8c8fa1')});el.querySelectorAll('[data-globe]').forEach(c=>globe(c,c.dataset.globe));el.querySelectorAll('[data-photo]').forEach(photo)}
const step=()=>wide()?2:1,norm=i=>wide()?i-i%2:i;
function seen(){const ids=[PAGES[at],wide()?PAGES[at+1]:0].filter(p=>p.on).flatMap(p=>on(p).map(([l])=>l.id));if(A.fresh().some(f=>ids.includes(f)))A.clearFresh()}
function show(){at=norm(at);if(wide()){fill($('left'),at);fill($('right'),at+1)}else{$('left').innerHTML='';fill($('right'),at)}
 $('no').textContent=`${at/step()+1|0} / ${PAGES.length/step()}`;$('pv').disabled=at==0;$('nx').disabled=at+step()>=PAGES.length;$('pv').style.opacity=at?1:.4;$('nx').style.opacity=$('nx').disabled?.4:1;seen()}
function turn(d){const to=at+d*step();if(busy||to<0||to>=PAGES.length)return;const two=wide(),old=(d>0||!two?$('right'):$('left')).cloneNode(true);
 old.removeAttribute('id');old.querySelectorAll('[id]').forEach(e=>e.removeAttribute('id'));const src=(d>0||!two?$('right'):$('left')).querySelectorAll('canvas');old.querySelectorAll('canvas').forEach((c,k)=>c.getContext('2d').drawImage(src[k],0,0));
 const fwd=d>0;old.className='pg turn out';old.style.cssText=fwd?`right:0;transform-origin:left`:two?`left:0;transform-origin:right`:`right:0;transform-origin:right`;
 at=to;if(two){const stay=fwd?$('left'):$('right');stay.classList.add('in');stay.style.transformOrigin=fwd?'right':'left'}
 show();$('bk').append(old);busy=true;setTimeout(()=>{old.remove();$('left').classList.remove('in');$('right').classList.remove('in');busy=false},420)}
function open(find){const f=A.fresh();at=find?1:f.length?Math.max(0,PAGES.findIndex(p=>p.on&&on(p).some(([l])=>l.id==f[f.length-1]))):0;
 $('cover').className='';$('cover').innerHTML='<canvas></canvas><b>PASSPORT</b><span>SASA WORLD</span>';globe($('cover').firstChild,'#f9e2af');$('pass').hidden=false;$('book').setAttribute('aria-expanded',true);
 document.querySelectorAll('.hit').forEach(e=>e.classList.remove('hit'));show();void $('cover').offsetWidth;$('cover').classList.add('go');setTimeout(()=>{$('cover').classList.add('off');if(find)$('find')?.focus()},790);$('nx').focus({preventScroll:true})}
function close(){$('pass').hidden=true;$('book').setAttribute('aria-expanded',false);$('book').focus({preventScroll:true});}
$('pv').onclick=()=>turn(-1);$('nx').onclick=()=>turn(1);$('shut').onclick=close;
let ask=0;$('pass').onclick=e=>{if(e.target==$('pass'))return close();const b=e.target.closest('button,a');if(!b)return;
 if(b.dataset.v){A.visit(b.dataset.v);setTimeout(show,300)}
 else if(b.dataset.go){close();A.go(+b.dataset.go)}
 else if(b.dataset.do=='night'){A.setNight(!A.night());show()}
 else if(b.dataset.do=='move'){A.setMoving(!A.moving());show()}
 else if(b.dataset.do=='wipe'){if(b.dataset.sure){A.wipe();show()}else{b.dataset.sure=1;b.textContent='한 번 더 누르면 지움'}}};
$('pass').oninput=e=>{if(e.target.id=='find')$('rows').innerHTML=list(e.target.value.trim().toLowerCase())};
let sx=null;$('bk').addEventListener('pointerdown',e=>{sx=e.target.closest('input')?null:[e.clientX,e.clientY]});addEventListener('pointerup',e=>{if(!sx)return;const dx=e.clientX-sx[0],dy=e.clientY-sx[1];sx=null;if(!$('pass').hidden&&Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.5)turn(dx<0?1:-1)});addEventListener('pointercancel',()=>sx=null);
addEventListener('resize',()=>{if(!$('pass').hidden&&document.activeElement?.id!='find')show()});
return{open,key(e){if(e.key=='Escape')close();else if(e.target.id=='find'){if(e.key=='Enter')$('rows').querySelector('button')?.click()}else if(e.key=='ArrowRight')turn(1);else if(e.key=='ArrowLeft')turn(-1)}}
}
