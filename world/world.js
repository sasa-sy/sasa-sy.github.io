// 세계 지도 자료와 그림. 새 앱은 LANDS에 한 줄 추가하고, 같은 대륙에 두려면 x·y를 이웃 국가 가까이에 놓는다.
// x,y: 중심 / rx,ry: 크기 / c: 땅 색(Catppuccin) / art: 아래 ART의 건물 이름
const CONT={story:'이야기 섬',word:'낱말 대륙',abyss:'어비스 섬',book:'책 대륙',chart:'차트 대륙',paper:'영수증 대륙',none:'미개척지'};
const AT={story:[138,176],word:[134,290],abyss:[46,92],book:[284,242],chart:[372,136],paper:[428,284],none:[478,70]};
const S='https://sasa-sy.github.io/';
const LANDS=[
 {id:'plotter',name:'Plotter',desc:'플롯·세계관·캐릭터를 정리하는 집필 도구',url:'https://plotter-one-sand.vercel.app/',on:'story',x:146,y:118,rx:66,ry:47,c:'#cba6f7',art:'castle'},
 {id:'names',name:'Names',desc:'캐릭터 작명·이름 조합',url:S+'createname/',on:'word',x:82,y:246,rx:30,ry:26,c:'#f5c2e7',art:'sign'},
 {id:'traits',name:'Traits',desc:'캐릭터 성격·랜덤 조합',url:S+'traits/',on:'word',x:132,y:258,rx:30,ry:26,c:'#f2a9b4',art:'tent'},
 {id:'synonyms',name:'Synonyms',desc:'유의어 노트·지문 표현',url:S+'synonym-note/',on:'word',x:182,y:246,rx:30,ry:25,c:'#f5d3c8',art:'twins'},
 {id:'abyss',name:'어비스 코퍼레이션',desc:'가상 회사 홈페이지와 사내망',url:S+'abyss-corp/',on:'abyss',x:46,y:66,rx:25,ry:18,c:'#9399b2',art:'city'},
 {id:'gyodok',name:'교독',desc:'함께 읽는 교환 독서',url:'https://gyodok.vercel.app/',on:'book',x:262,y:196,rx:32,ry:27,c:'#fab387',art:'library'},
 {id:'excerpt',name:'발췌 카드',desc:'책 속 문장을 카드로 만들기',url:'https://excerpt-card.vercel.app/',on:'book',x:312,y:208,rx:29,ry:25,c:'#f9e2af',art:'post'},
 {id:'booksearch',name:'노션 책 검색',desc:'노션에 쓸 책 정보 찾기',url:'https://notion-book-search.vercel.app/',on:'book',x:254,y:270,rx:17,ry:13,c:'#f5e0dc',art:'light'},
 {id:'candle',name:'s.candle',desc:'캔들 차트와 드로잉',url:'https://chart-ten-chi.vercel.app/',on:'chart',x:330,y:86,rx:44,ry:33,c:'#a6e3a1',art:'candles'},
 {id:'chartbook',name:'Chart+Book',desc:'차트 공부 정리 노트',url:'https://la-cha-ten.vercel.app/',on:'chart',x:402,y:100,rx:39,ry:31,c:'#dcd8a8',art:'range'},
 {id:'works',name:'SASA WORKS',desc:'감열 프린터로 뽑아 쓰는 생활 도구의 수도',url:S,on:'paper',x:426,y:220,rx:25,ry:19,c:'#eff1f5',art:'factory'},
 {id:'planner',name:'Planner',desc:'하루·주간·한 달 플래너',url:S+'planner-receipt/',on:'paper',x:386,y:194,rx:27,ry:21,c:'#b4befe',art:'clock'},
 {id:'ledger',name:'Ledger',desc:'폰·PC 연동 가계부',url:S+'my-ledger/',on:'paper',x:468,y:192,rx:28,ry:22,c:'#94e2d5',art:'bank'},
 {id:'print',name:'Ledger Print',desc:'지출 영수증 출력',url:S+'ledger/',on:'paper',x:388,y:248,rx:28,ry:21,c:'#bac2de',art:'press'},
 {id:'receipts',name:'Receipts',desc:'독서 카드·장보기 목록',url:S+'receipt/',on:'paper',x:466,y:250,rx:28,ry:21,c:'#f5bde0',art:'market'},
 {id:'new',name:'미개척지',desc:'다음에 만들 앱이 들어올 자리입니다.',url:'',on:'none',x:478,y:50,rx:16,ry:12,c:'#a6adc8',art:'fog'},
];
// 세로 화면(폰)에서는 대륙을 위아래로 쌓은 배치를 쓴다: [x, y]
const TALL=innerWidth<innerHeight,UP={plotter:[172,140],names:[60,264],traits:[110,278],synonyms:[160,264],abyss:[52,92],gyodok:[56,368],excerpt:[106,380],booksearch:[166,352],candle:[236,306],chartbook:[238,366],works:[150,478],planner:[110,452],ledger:[192,450],print:[112,506],receipts:[190,508],new:[258,66]};
if(TALL){LANDS.forEach(l=>[l.x,l.y]=UP[l.id]);Object.assign(AT,{story:[172,196],word:[110,308],abyss:[52,116],book:[84,408],chart:[238,402],paper:[150,532],none:[258,84]})}
const W=TALL?300:520,H=TALL?590:320,OWN=new Int8Array(W*H).fill(-1);
const rng=s=>()=>(s=(s*16807)%2147483647)/2147483647;
{ // 해안선: 타원에 잡음을 더해 만든다.
 const r=rng(77),G=Array.from({length:4096},r),h=(x,y)=>G[((x&63)+(y&63)*64)];
 const n=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),u=x-i,v=y-j,s=t=>t*t*(3-2*t),a=s(u),b=s(v);return(h(i,j)*(1-a)+h(i+1,j)*a)*(1-b)+(h(i,j+1)*(1-a)+h(i+1,j+1)*a)*b};
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const k=(n(x/17,y/17)-.5)*.62+(n(x/6+20,y/6)-.5)*.3;let best=1,o=-1;LANDS.forEach((l,i)=>{const d=Math.hypot((x-l.x)/l.rx,(y-l.y)/l.ry)+k*(l.rx<20?.6:1);if(d<best){best=d;o=i}});OWN[y*W+x]=o}
}
const own=(x,y)=>x<0||y<0||x>=W||y>=H?-1:OWN[(y|0)*W+(x|0)];
const mix=(a,b,t)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.substr(i,2),16)*(1-t)+parseInt(b.substr(i,2),16)*t).toString(16).padStart(2,'0')).join('');

// 건물: R(색,x,y,너비,높이). 기준점은 바닥 가운데. L은 밤에 켜지는 창문.
const K='#4c4f69',WT='#eff1f5';
const house=(R,L,x,w,h,wall,roof)=>{R(K,x-1,-h-1,w+2,h+1);R(wall,x,-h,w,h);for(let i=0;i<5;i++)R(i==4?K:roof,x-2+i,-h-i-1,w+4-i*2,1);R(K,x+w/2-1,-4,3,4);L(x+2,-h+2,2,2);if(w>8)L(x+w-4,-h+2,2,2)};
const ART={
 castle(R,L){const t=(x,h,w=9)=>{R(K,x-1,-h-1,w+2,h+1);R('#eee6fb',x,-h,w,h);R('#cdbdec',x+w-2,-h,2,h);for(let i=0;i<w;i+=3)R(K,x+i,-h-3,2,3);L(x+w/2-1,-h+5,2,4)};
  R(K,-25,-15,50,15);R('#e2d6f7',-24,-14,48,14);for(let i=-23;i<23;i+=4)R('#cdbdec',i,-9+(i&4),3,1);t(-30,23);t(21,23);t(-16,30);t(7,30);t(-6,42,12);
  for(const[x,h,w]of[[-30,23,9],[21,23,9],[-16,30,9],[7,30,9],[-6,42,12]])for(let i=0;i<8;i++)R(i==7?K:'#7c6cf2',x-1+i*(w/18|0||.5)+i*.1,-h-3-i,Math.max(1,w+2-i*(w+1)/7),1);
  R(K,-5,-11,10,11);R('#7c5a4a',-4,-10,8,10);R(K,0,-10,1,10)},
 sign(R,L){house(R,L,-18,11,8,'#fbe9f5','#ea76cb');R(K,5,-20,2,20);R(K,-1,-20,17,8);R(WT,0,-19,15,6);R(K,2,-17,7,1);R(K,2,-15,10,1);R(K,2,-10,14,7);R('#f9e2af',3,-9,12,5);R(K,5,-7,7,1)},
 tent(R,L){const t=(x,a,b)=>{for(let i=0;i<13;i++){R(K,x-i/1.3-1,-13+i,i*1.54+2,1);for(let j=0;j<i*1.54;j+=4){R(a,x-i/1.3+j,-13+i,2,1);R(b,x-i/1.3+j+2,-13+i,Math.min(2,Math.max(0,i*1.54-j-2)),1)}}R(K,x-2,-6,4,6);R(K,x,-18,1,5);R('#d20f39',x+1,-18,4,2)};t(-9,'#e64553',WT);t(11,'#7287fd',WT)},
 twins(R,L){house(R,L,-15,11,9,'#fdf3ee','#fe640b');house(R,L,5,11,9,'#fdf3ee','#179299');R(K,-3,-7,7,1);R(K,-3,-5,7,1)},
 city(R,L){const b=(x,w,h,c)=>{R('#11111b',x-1,-h-1,w+2,h+1);R(c,x,-h,w,h);for(let y=3;y<h-2;y+=4)for(let i=2;i<w-1;i+=3)L(x+i,-h+y,1,2)};b(-17,8,16,'#45475a');b(9,9,19,'#45475a');b(-9,8,25,'#585b70');b(-1,9,35,'#313a66');R('#89b4fa',3,-41,1,5)},
 library(R,L){R(K,-19,-13,38,13);R('#fde7d6',-18,-12,36,12);for(let i=0;i<9;i++)R(i==8?K:'#df8e1d',-20+i*2,-14-i,40-i*4,1);for(let x=-15;x<16;x+=7){R(WT,x,-12,3,12);R('#c9b7a8',x+2,-12,1,12)}L(-10,-9,3,4);L(4,-9,3,4);R(K,-3,-8,5,8);R(K,-8,-34,17,9);R(WT,-7,-33,7,7);R(WT,1,-33,7,7);R('#9ca0b0',-6,-31,5,1);R('#9ca0b0',-6,-29,5,1);R('#9ca0b0',2,-31,5,1);R('#9ca0b0',2,-29,5,1)},
 post(R,L){house(R,L,-14,18,11,'#fffaf0','#d20f39');R(K,7,-15,16,11);R(WT,8,-14,14,9);for(let i=0;i<7;i++){R('#d20f39',8+i,-14+i*.7,1,1);R('#d20f39',21-i,-14+i*.7,1,1)}R(K,14,-4,2,4)},
 light(R,L){for(let i=0;i<18;i++)R(K,-5+i/9,-i,10-i/4.5,1);for(let i=0;i<18;i++)R((i/5|0)%2?'#d20f39':WT,-4+i/9,-i,8-i/4.5,1);R(K,-4,-24,8,7);L(-3,-23,6,5);R(K,-5,-26,10,2);R(K,-3,-28,6,2)},
 candles(R,L){[[-26,8,15,1],[-18,13,13,1],[-10,7,16,0],[-2,14,15,1],[6,20,16,1],[14,15,13,0],[22,24,15,1]].forEach(([x,y,h,u])=>{const c=u?'#22ab94':'#f23645';R(K,x+1,-y-h-5,2,y+h+5);R(K,x-1,-y-h+5,6,h+2);R(c,x,-y-h+6,4,h);R('#ffffff',x,-y-h+6,1,h);R(K,x-1,-2,6,2)})},
 range(R,L){const m=(x,h)=>{for(let i=0;i<h;i++){const w=i*1.25+1;R(K,x-w/2-1,-h+i,w+2,1);R('#8f8a6a',x-w/2,-h+i,w,1);R('#6d6950',x+w*.08,-h+i,w*.42,1);if(i<h*.3)R('#fffdf5',x-w/2,-h+i,w*.62,1)}};m(-20,17);m(24,30);m(-6,25);m(9,19);house(R,L,-29,10,7,'#fffaf0','#1c1b18')},
 factory(R,L){R(K,-16,-13,32,13);R('#ffffff',-15,-12,30,12);R('#ccd0da',-15,-3,30,3);R(K,-13,-25,6,13);R('#e64553',-12,-24,4,12);R(K,-4,-20,15,8);R('#ccd0da',-3,-19,13,7);R(K,-1,-28,9,10);R(WT,0,-27,7,9);R(K,1,-25,5,1);R(K,1,-23,3,1);R(K,1,-21,5,1);L(-12,-9,3,3);L(-7,-9,3,3);L(9,-9,3,3);R(K,1,-8,5,8)},
 clock(R,L){R(K,-6,-29,12,29);R('#e6e9ff',-5,-28,10,28);for(let i=0;i<6;i++)R(i==5?K:'#7287fd',-7+i,-30-i,14-i*2,1);R(K,-4,-26,8,8);R(WT,-3,-25,6,6);R(K,0,-24,1,3);R(K,0,-22,2,1);L(-1,-14,2,4);R(K,-2,-5,4,5);house(R,L,9,9,7,WT,'#7287fd')},
 bank(R,L){R(K,-15,-12,30,12);R('#f2fffc',-14,-11,28,11);for(let i=0;i<7;i++)R(i==6?K:'#179299',-16+i*2,-13-i,32-i*4,1);for(let x=-12;x<13;x+=6)R('#9fcfc6',x,-11,2,11);R(K,-16,-2,32,2);R(K,-2,-8,5,7);L(-8,-8,2,3);L(6,-8,2,3);R(K,-3,-27,7,7);R('#f9c74f',-2,-26,5,5);R('#df8e1d',0,-25,1,3)},
 press(R,L){house(R,L,-17,15,10,WT,'#5c5f77');R(K,2,-12,16,12);R('#9399b2',3,-11,14,10);R(K,5,-20,10,9);R(WT,6,-19,8,9);R(K,7,-17,6,1);R(K,7,-15,4,1);R(K,7,-13,6,1);L(13,-6,2,2)},
 market(R,L){const s=(x,a)=>{R(K,x-1,-11,16,11);R('#f6e3c5',x,-6,14,5);R('#7c5a4a',x,-3,14,2);for(let i=0;i<7;i++)R(i%2?WT:a,x+i*2,-13,2,5);R(K,x-1,-14,16,1);R('#40a02b',x+2,-7,2,2);R('#fe640b',x+6,-7,2,2);R('#d20f39',x+10,-7,2,2)};s(-17,'#ea76cb');s(3,'#1e66f5')},
 fog(R,L){R(K,0,-12,1,12);R(K,-4,-13,9,7);R(WT,-3,-12,7,5);R(K,0,-11,1,2);R(K,0,-8,1,1)},
};
function paintWorld(night){
 const cv=document.createElement('canvas');cv.width=W;cv.height=H;const g=cv.getContext('2d'),r=rng(4242);
 const P=c=>night?mix(c,'#1e1e2e',.52):c,dot=(c,x,y,w=1,h=1)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),Math.max(1,Math.round(w)),Math.max(1,Math.round(h)))};
 const sea=night?['#1b1b2b','#22233a','#2c2e4b']:['#8fd3ee','#a5def2','#c3ecf7'],coast=night?'#0e0e17':'#4c4f69';
 // 바다: 해안에서의 거리로 깊이를 나눈다.
 const D=new Uint8Array(W*H).fill(99);let q=[];OWN.forEach((o,i)=>{if(o>=0){D[i]=0;q.push(i)}});
 for(let d=1;d<=13;d++){const n=[];for(const i of q){const x=i%W;for(const j of[x?i-1:-1,x<W-1?i+1:-1,i-W,i+W])if(j>=0&&j<W*H&&D[j]==99){D[j]=d;n.push(j)}}q=n}
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x,o=OWN[i];let c;
  if(o<0){const d=D[i],e=((x*7+y*13)%5)/2;c=d<=1?coast:d<4+e/2?sea[2]:d<10+e?sea[1]:sea[0];
   if(own(x,y-1)>=0||own(x,y-2)>=0)c=coast;else if(own(x,y-3)>=0||own(x,y-4)>=0||own(x,y-5)>=0)c=P(mix(LANDS[own(x,y-3)>=0?own(x,y-3):own(x,y-4)>=0?own(x,y-4):own(x,y-5)].c,'#4c4f69',.5));else if(own(x,y-6)>=0)c=coast}
  else{const b=LANDS[o].c,u=own(x+1,y),v=own(x,y+1);c=P(b);
   if(own(x-2,y)<0||own(x+2,y)<0||own(x,y-2)<0||own(x,y+2)<0)c=P(mix(b,'#ffffff',.55));
   else if((u>=0&&u!=o)||(v>=0&&v!=o))c=(x+y)%4<2?P(mix(b,'#4c4f69',.7)):P(b);
   else{const k=(x*73856093^y*19349663)>>>0;if(k%23==0)c=P(mix(b,'#4c4f69',.14));else if(k%29==0)c=P(mix(b,'#ffffff',.4))}}
  g.fillStyle=c;g.fillRect(x,y,1,1)}
 // 나무와 건물은 아래쪽이 앞에 오도록 y 순서로 그린다.
 const things=LANDS.map(l=>({y:l.y+10,f:()=>{const R=(c,x,y,w,h)=>dot(P(c),l.x+x,l.y+10+y,w,h),L=(x,y,w,h)=>dot(night?'#f9e2af':'#7f849c',l.x+x,l.y+10+y,w,h);g.fillStyle=night?'#00000040':'#4c4f6926';g.fillRect(l.x-l.rx*.5|0,l.y+9,l.rx|0,3);ART[l.art](R,L)}}));
 const put=[];for(let t=0;t<5200&&put.length<230;t++){const x=r()*W|0,y=r()*H|0,o=own(x,y);if(o<0||LANDS[o].id=='new')continue;const l=LANDS[o];
  if([[-6,0],[6,0],[0,4],[0,-7]].some(([a,b])=>own(x+a,y+b)!=o)||put.some(p=>Math.hypot(p[0]-x,(p[1]-y)*1.3)<6.5))continue;
  const w=l.id=='plotter'?36:l.rx*.72;if(Math.abs(x-l.x)<(l.id=='plotter'&&y>l.y+10?25:w)&&y<l.y+(l.id=='plotter'?40:26)&&y>l.y-(l.id=='plotter'?46:30))continue;put.push([x,y]);const kind=r();
  const leaf=mix(l.c,'#40a02b',l.id=='abyss'?.2:.68),dark=mix(leaf,'#4c4f69',.4);
  things.push({y,f:()=>{const R=(c,a,b,w,h)=>dot(P(c),x+a,y+b,w,h);if(kind<.5){R(K,-2,-9,5,8);R(K,-3,-8,7,6);R(leaf,-1,-8,3,1);R(leaf,-2,-7,5,4);R(leaf,-1,-3,3,1);R(dark,1,-5,2,2);R(dark,0,-3,2,1);R(K,0,-2,1,2)}else if(kind<.85){for(let i=0;i<8;i++){R(K,-i/2-1,-10+i,i+3,1);R(i%3==2?dark:leaf,-i/2,-10+i,i+1,1)}R(K,0,-2,1,2)}else{R(K,-3,-4,7,4);R(mix(l.c,'#7f849c',.5),-2,-3,5,3);R(mix(l.c,'#ffffff',.5),-2,-3,2,1)}}})}
 things.sort((a,b)=>a.y-b.y).forEach(t=>t.f());
 return cv}
