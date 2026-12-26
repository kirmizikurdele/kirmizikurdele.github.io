/* Kırmızı Kurdele: küçük animasyonlar. Hepsi bir dokunuşa ya da bir olaya bağlıdır, boşta hiçbir şey çalışmaz. */
(function(){
if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
var D=document,$=function(q,r){return (r||D).querySelector(q);},$$=function(q,r){return [].slice.call((r||D).querySelectorAll(q));};
var PI=Math.PI,R=Math.random,cl=function(x,a,b){return x<a?a:x>b?b:x;},mix=function(a,b,t){return a+(b-a)*t;},rnd=function(a,b){return a+(b-a)*R();};
var E3=function(x){x=cl(x,0,1);return x*x*x*(x*(x*6-15)+10);},out=function(x){x=cl(x,0,1);return 1-Math.pow(1-x,3);};
var spring=function(t,f,d){return t<=0?0:1-Math.exp(-d*t)*Math.cos(f*t);};
var SOFT='cubic-bezier(.22,.9,.28,1)';
function hash(){return (location.hash||'').replace('#','');}
function run(ms,f,end){var s=performance.now();(function g(n){var k=(n-s)/ms;if(k>=1){f(1,ms/1000);end&&end();return;}f(Math.max(0,k),Math.max(0,n-s)/1000);requestAnimationFrame(g);})(s);}
var css=D.createElement('style');css.id='kkacss';css.textContent=
'#kka{position:fixed;left:0;top:0;width:0;height:0;z-index:100020;pointer-events:none}#kka>*{position:absolute}#kkc{position:fixed;inset:0;width:100%;height:100%;z-index:100021;pointer-events:none}'+
'html.dark #kka{filter:invert(1) hue-rotate(180deg)}html.dark #kka :is(img,.btn){filter:none!important}'+
'.card.post{position:relative}.kst{position:absolute;top:-9px;right:-5px;width:38px;height:38px;pointer-events:none;z-index:2;filter:drop-shadow(0 2px 3px rgba(120,70,0,.38))}.kst svg{display:block;width:100%;height:100%;overflow:visible}html.dark .kst{filter:invert(1) hue-rotate(180deg)}'+
'.kpl,.kpl *{-webkit-backdrop-filter:none!important;backdrop-filter:none!important;animation:none!important;transition:none!important}'+
'.bar{height:14px!important;border-radius:8px!important;overflow:visible!important;position:relative;background:rgba(150,110,40,.16)!important;box-shadow:inset 0 1px 3px rgba(90,60,10,.25)}.bar>i{display:block;height:100%!important;border-radius:8px!important;position:relative;background:linear-gradient(180deg,#ffdf83 0,#f7b52c 40%,#dd8a0c 78%,#bd6d04)!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.45),0 1px 9px rgba(240,150,20,.55)}html.dark .bar>i{filter:invert(1) hue-rotate(180deg)}'+
'.kbs{position:absolute;inset:0;border-radius:8px;overflow:hidden}.kbs::after{content:"";position:absolute;top:0;bottom:0;width:70px;left:-80px;background:linear-gradient(100deg,transparent,rgba(255,255,255,.65),transparent);animation:kbs 1.5s .75s cubic-bezier(.4,0,.3,1) both}@keyframes kbs{to{left:110%}}.kbw{position:absolute;right:-19px;top:50%;width:38px;height:38px;margin-top:-19px;border-radius:50%;background:radial-gradient(circle,#fffef4 0,#fff1b5 15%,#ffc63a 27%,rgba(245,150,16,.5) 42%,rgba(235,130,0,.16) 60%,rgba(235,130,0,0) 72%)}'+
'#col img[src*="rz-"]{cursor:pointer}';
D.head.appendChild(css);
var L=D.createElement('div');L.id='kka';L.setAttribute('aria-hidden','true');D.body.appendChild(L);
function put(html,x,y,st){var d=D.createElement('div');d.innerHTML=html;d.style.cssText='left:'+x+'px;top:'+y+'px;'+(st||'');L.appendChild(d);return d;}

/* ---------- büyü ışığı: örülü ince ışık telleri, arkasından savrulan zerreler ---------- */
var cv=null,g=null,dp=1,P=[],WS=[],on=0,last=0,sh=0,shT=0,SP=null,dk=0,TAU=2*PI;
function sprite(n,f){var c=D.createElement('canvas');c.width=c.height=n;f(c.getContext('2d'),n/2);return c;}
function rad(x,h,st){var G=x.createRadialGradient(h,h,0,h,h,h);st.forEach(function(s){G.addColorStop(s[0],s[1]);});x.fillStyle=G;x.fillRect(0,0,2*h,2*h);}
function sprites(){SP={
  m:sprite(64,function(x,h){rad(x,h,[[0,'#fffef6'],[.16,'#fff3bd'],[.3,'rgba(255,200,60,.98)'],[.46,'rgba(243,152,18,.55)'],[.7,'rgba(230,120,0,.13)'],[1,'rgba(230,120,0,0)']]);}),
  l:sprite(64,function(x,h){rad(x,h,[[0,'#ffb91f'],[.14,'rgba(252,174,22,.96)'],[.27,'rgba(244,152,12,.5)'],[.5,'rgba(238,140,8,.16)'],[1,'rgba(235,130,0,0)']]);}),
  h:sprite(128,function(x,h){rad(x,h,[[0,'rgba(255,190,60,.42)'],[.3,'rgba(250,170,40,.22)'],[.65,'rgba(240,150,20,.06)'],[1,'rgba(240,150,20,0)']]);}),
  s:sprite(160,function(x,h){rad(x,h,[[0,'rgba(255,205,90,.75)'],[.16,'rgba(248,165,30,.32)'],[.45,'rgba(240,150,20,.06)'],[1,'rgba(240,150,20,0)']]);
    [[1,.055,'#f09a12'],[.86,.034,'#ffd668'],[.66,.02,'#fffdf0']].forEach(function(q){x.fillStyle=q[2];x.beginPath();for(var i=0;i<4;i++){var a=i*PI/2,L=h*q[0]*(i%2?.98:.7),w=h*q[1]*1.5,b=a+PI/4;i?x.lineTo(h+Math.cos(a)*L,h+Math.sin(a)*L):x.moveTo(h+Math.cos(a)*L,h+Math.sin(a)*L);x.quadraticCurveTo(h+Math.cos(b)*w*.5,h+Math.sin(b)*w*.5,h+Math.cos(a+PI/2)*h*q[0]*(i%2?.7:.98),h+Math.sin(a+PI/2)*h*q[0]*(i%2?.7:.98));}x.fill();});
    x.fillStyle='#fffef8';x.beginPath();x.arc(h,h,h*.07,0,TAU);x.fill();})};}
function wake(){if(!SP)sprites();if(!cv){cv=D.createElement('canvas');cv.id='kkc';cv.setAttribute('aria-hidden','true');D.body.appendChild(cv);g=cv.getContext('2d');}
  var d=Math.min(devicePixelRatio||1,2),w=Math.round(innerWidth*d),h=Math.round(innerHeight*d);if(dp!=d||cv.width!=w||cv.height!=h){dp=d;cv.width=w;cv.height=h;}cv.style.display='';if(!on){on=1;last=performance.now();requestAnimationFrame(tick);}}
/* zerre: k 2 = nokta, k 3 = dört kollu parıltı */
function spark(x,y,vx,vy,o){o=o||{};P.push({k:o.s?3:2,x:x,y:y,vx:vx,vy:vy,z:o.z||rnd(1.2,3),t:0,l:o.l||rnd(.5,1),gr:o.gr==null?60:o.gr,dr:o.dr||2.4,ph:R()*7,tw:rnd(7,15),cu:o.cu==null?60:o.cu,de:o.de||0,r:rnd(-.25,.25)});}
function star(x,y,z,l,de,vx,vy,gr){spark(x,y,vx||0,vy||0,{s:1,z:z,l:l,de:de,gr:gr||0,cu:0});}
/* tel: f(u) 0..1 arası yol; q kalınlık, len kuyruğun süresi, b(u) görünürlük */
function wisp(f,o){WS.push({f:f,d:o.d,len:o.len||.42,q:o.q||1,w:o.w||6,b:o.b,ph:R()*7,t:-(o.de||0),e:o.e||0,sh:o.sh==null?1:o.sh});}
function drawWisp(w){var N=Math.round(cl(w.len*150,40,84)),A=[],i,j;for(i=0;i<=N;i++){var u=(w.t-w.len*i/N)/w.d;if(u<0||u>1){A.push(null);continue;}var p=w.f(u);A.push([p[0],p[1],Math.pow(1-i/N,1.25)*(w.b?w.b(u):1)*cl(u*9,0,1),u,p[2]||1]);}
  for(i=0;i<N;i+=3)if(A[i]){var a=A[i],z=(13+15*a[2])*w.q*a[4];g.globalAlpha=a[2]*.62;g.drawImage(SP.h,a[0]-z,a[1]-z,z*2,z*2);}
  g.lineCap='butt';for(j=0;j<3;j++){var pv=null;for(i=0;i<N;i++){a=A[i];var b=A[i+1]||A[i-1];if(!a||!b){pv=null;continue;}var s=A[i+1]?1:-1,dx=(a[0]-b[0])*s,dy=(a[1]-b[1])*s,l=Math.hypot(dx,dy)||1,k=i/N,of=Math.sin(a[3]*w.d*13+w.ph+j*TAU/3)*w.w*w.q*(.12+k*1.15)*a[4],x=a[0]-dy/l*of,y=a[1]+dx/l*of;
      if(pv&&a[2]>.01){var W=(j?1.5:2.5)*w.q*(.3+.7*a[2])*a[4];g.globalAlpha=Math.min(1,a[2]*1.25);g.strokeStyle=dk?'#f0960f':'#f5a51c';g.lineWidth=W+(dk?1.5:.9);g.beginPath();g.moveTo(pv[0],pv[1]);g.lineTo(x,y);g.stroke();g.strokeStyle=k<.4?'#fffbe4':dk?'#ffe08a':'#ffd35e';g.lineWidth=W*.66;g.beginPath();g.moveTo(pv[0],pv[1]);g.lineTo(x,y);g.stroke();}pv=[x,y];}}
  a=A[0];if(a&&a[2]>.02){z=11*w.q*a[4]*(1+.12*Math.sin(w.t*40));g.globalAlpha=a[2];g.drawImage(SP.m,a[0]-z,a[1]-z,z*2,z*2);}
  return a;}
function tick(n){var dt=Math.min(.033,(n-last)/1000),i,p;last=n;g.setTransform(dp,0,0,dp,0,0);g.globalCompositeOperation='source-over';g.globalAlpha=1;g.clearRect(0,0,innerWidth,innerHeight);
  sh+=(shT-sh)*(1-Math.exp(-dt*(shT>sh?6:3)));if(sh<.004&&!shT)sh=0;
  if(sh){var G=g.createRadialGradient(innerWidth/2,innerHeight*.4,0,innerWidth/2,innerHeight*.4,Math.max(innerWidth,innerHeight)*.75);G.addColorStop(0,'rgba(74,30,14,'+.80*sh+')');G.addColorStop(1,'rgba(20,8,6,'+.93*sh+')');g.fillStyle=G;g.fillRect(0,0,innerWidth,innerHeight);if(sh>.35)g.globalCompositeOperation='lighter';}
  if(D.getElementById('kkm'))g.globalCompositeOperation='lighter';dk=g.globalCompositeOperation=='lighter';
  for(i=WS.length-1;i>=0;i--){var w=WS[i];w.t+=dt;if(w.t<0)continue;if(w.t>w.d&&w.e){var e=w.e;w.e=0;e();}if(w.t>w.d+w.len){WS.splice(i,1);continue;}var a=drawWisp(w);if(a&&w.sh){var c=w.f(Math.max(0,w.t/w.d-.02)),m=dt*78*w.sh;while(m>0){if(R()<m){var B=R()<.07;spark(a[0]+rnd(-3,3),a[1]+rnd(-3,3),(a[0]-c[0])*rnd(.6,2.6)+rnd(-30,30),(a[1]-c[1])*rnd(.6,2.6)+rnd(-30,30),{s:B,z:B?rnd(8,14)*w.q:rnd(.8,2.5)*Math.sqrt(w.q)*a[4],l:rnd(.5,1.25),gr:42});}m--;}}}
  for(i=P.length-1;i>=0;i--){p=P[i];if(p.de>0){p.de-=dt;continue;}p.t+=dt;if(p.t>p.l||p.y>innerHeight+60){P[i]=P[P.length-1];P.pop();continue;}
    var f=Math.exp(-p.dr*dt);p.vx=p.vx*f+Math.sin(p.y*.022+p.ph+p.t*2.2)*p.cu*dt*2;p.vy=p.vy*f+(p.gr+Math.cos(p.x*.022+p.ph)*p.cu)*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;var k=p.t/p.l;
    if(p.k==3){var s=p.z*Math.sin(PI*Math.pow(k,.6))*(.86+.14*Math.sin(p.t*p.tw*2));if(s<=0)continue;g.globalAlpha=1;g.save();g.translate(p.x,p.y);g.rotate(p.r+p.t*.35);g.drawImage(SP.s,-s,-s,2*s,2*s);g.restore();}
    else{var z=p.z*3.1*(1-.45*k);g.globalAlpha=cl((1-k)*2.4,0,1)*(.62+.38*Math.sin(p.t*p.tw+p.ph));g.drawImage(dk?SP.m:SP.l,p.x-z,p.y-z,2*z,2*z);}}
  g.globalAlpha=1;if(P.length||WS.length||sh||shT)requestAnimationFrame(tick);else{on=0;cv.style.display='none';cv.width=cv.height=1;}}
function dust(x,y,n,v,o){o=o||{};for(var i=0;i<n;i++){var a=R()*TAU,s=Math.sqrt(rnd(.04,1))*v,d=s*.045;spark(x+Math.cos(a)*d,y+Math.sin(a)*d,Math.cos(a)*s,Math.sin(a)*s,{z:rnd(.8,2.6)*(o.z||1),l:rnd(.6,1.5)*(o.l||1),gr:o.gr==null?55:o.gr,dr:o.dr||2.9});}}
function burst(x,y,q){q=q||1;wake();star(x,y,46*q,.5);dust(x,y,Math.round(44*q),330*q);for(var i=0;i<6;i++){var a=i/6*TAU+rnd(-.3,.3),d=rnd(28,62)*q;star(x+Math.cos(a)*d,y+Math.sin(a)*d,rnd(9,17)*Math.sqrt(q),rnd(.45,.8),rnd(.08,.4),0,10);}}
/* hedef dolunca: sayfa kararır, alttan yükselen ışıklar ortada buluşup dağılır */
function rain(){wake();shT=1;var W=innerWidth,H=innerHeight,cx=W/2,cy=H*.38,S=Math.min(W,560),n=6,i;
  for(i=0;i<n;i++)(function(i){var sd=i%2?1:-1,x0=cx+sd*S*(.10+.13*(i/2|0)),tr=2.6+.35*i,p0=i*1.1;wisp(function(u){var e=1-Math.pow(1-u,1.7),r=S*.31*Math.sin(PI*Math.min(1,e*1.02))*(1-.25*(i/2|0)/2),a=p0+u*tr*sd;return [mix(x0,cx,e)+Math.cos(a)*r*(1-e*.4),mix(H+30,cy,e)+Math.sin(a)*r*.33*(1-e),mix(1.25,.85,e)];},{d:1.55,len:.6,q:1.15,w:8,de:.15+i*.045,sh:.8});})(i);
  setTimeout(function(){wake();burst(cx,cy,2.1);dust(cx,cy,130,W<600?620:900,{z:1.25,l:1.9,gr:70,dr:1.9});for(var j=0;j<5;j++)(function(j){var a0=j/5*TAU-PI/2,L=S*rnd(.42,.56);wisp(function(u){var e=out(u),a=a0+e*1.5;return [cx+Math.cos(a)*L*e,cy+Math.sin(a)*L*e+60*u*u];},{d:.95,len:.42,q:.8,b:function(u){return 1-u*u;},sh:.7});})(j);
    for(j=0;j<90;j++)spark(R()*W,rnd(-.05,.55)*H,rnd(-10,10),rnd(10,50),{z:rnd(.8,2.6),l:rnd(1.4,2.8),de:rnd(.1,1.5),gr:26,dr:.6});for(j=0;j<16;j++)star(R()*W,rnd(.06,.72)*H,rnd(10,26),rnd(.6,1.1),rnd(.2,2));},1690);
  setTimeout(function(){shT=0;},3500);}

/* ---------- beğen ---------- */
var HP='M50 88C20 66 6 49 6 31 6 16 17 7 29 7c9 0 17 5 21 13C54 12 62 7 71 7c12 0 23 9 23 24 0 18-14 35-44 57z';
function heart(b){var tn=b.firstChild,r=b.getBoundingClientRect(),x=r.left+16,y=r.top+r.height/2;try{var q=D.createRange();q.setStart(tn,0);q.setEnd(tn,1);var c=q.getBoundingClientRect();x=c.left+c.width/2;y=c.top+c.height/2;}catch(e){}
  var id='h'+(R()*1e6|0),d=put('<svg width="100" height="100" viewBox="0 0 100 100" style="overflow:visible;display:block"><defs><radialGradient id="'+id+'" cx=".34" cy=".24" r=".95"><stop offset="0" stop-color="#ff9aa2"/><stop offset=".35" stop-color="#e5354a"/><stop offset=".8" stop-color="#a81126"/><stop offset="1" stop-color="#7d0a1b"/></radialGradient></defs><circle class="rg" cx="50" cy="48" r="40" fill="none" stroke="#d62839" stroke-width="10"/><g class="ht"><path d="'+HP+'" fill="url(#'+id+')"/><path d="M19 32c0-9 6-14 12-14" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="5" stroke-linecap="round"/></g></svg>',x-50,y-50),h=$('.ht',d),rg=$('.rg',d);h.style.transformOrigin='50px 50px';
  h.parentNode.parentNode.style.zIndex=1;wake();var cy=y-6;
  /* ışık butondan çıkar, kalbin çevresinde iki tur döner (arkadayken kalbin ardında kalır), sonra yukarı savrulur */
  wisp(function(u){var a=-.6+u*TAU*2.05,r=mix(20,43,out(u*1.6)),up=u>.78?Math.pow((u-.78)/.22,2):0;return [Math.max(16,x+Math.cos(a)*r),cy+Math.sin(a)*r*.36+mix(16,-14,u)-up*92,1+.28*Math.sin(a)];},{d:1.12,len:.36,q:.78,w:4,sh:.75,de:.1,b:function(u){var a=-.6+u*TAU*2.05,s=Math.sin(a),c=Math.abs(Math.cos(a));return u>.76?1:s<0?cl((c-.62)/.2,0,1):1;},e:function(){burst(x+30,cy-104,.55);}});
  setTimeout(function(){wake();dust(x,cy,16,210);},200);b.style.color='transparent';
  run(1500,function(k,t){var up=t<.15?mix(.16,.05,out(t/.15)):.05+.56*spring(t-.15,17,7.5),e2=E3((t-1.16)/.32),z=mix(up,.19,e2);h.style.transform='scale('+z.toFixed(4)+') rotate('+(Math.sin(t*15)*7*Math.exp(-t*4.5)).toFixed(2)+'deg)';var c=cl((t-.12)/.42,0,1),e=out(c);rg.setAttribute('r',(8+38*e).toFixed(2));rg.setAttribute('stroke-width',(13*(1-e)).toFixed(2));rg.style.opacity=c<=0?0:1-c*c;},function(){d.remove();b.style.color='';});}

/* ---------- kaydet: ışık düğmeden köşeye uçar, altın bir yıldız bırakır ---------- */
var stn=0;
function mark(){var s=D.createElement('div'),i='ks'+(++stn),o='',k,a,p=function(r,a){return (50+Math.cos(a)*r).toFixed(1)+' '+(50+Math.sin(a)*r).toFixed(1);};s.className='kst';s.setAttribute('aria-hidden','true');
  for(k=0;k<8;k++){a=k*PI/4-PI/2;var L=k%2?25:49;o+='<path d="M50 50L'+p(L,a)+'L'+p(15,a+PI/8)+'z" fill="url(#'+i+'a)"/><path d="M50 50L'+p(L,a)+'L'+p(15,a-PI/8)+'z" fill="url(#'+i+'b)"/>';}
  s.innerHTML='<svg viewBox="0 0 100 100"><defs><radialGradient id="'+i+'a" gradientUnits="userSpaceOnUse" cx="50" cy="50" r="50"><stop offset="0" stop-color="#f3b437"/><stop offset="1" stop-color="#b06a05"/></radialGradient><radialGradient id="'+i+'b" gradientUnits="userSpaceOnUse" cx="50" cy="50" r="50"><stop offset="0" stop-color="#fffbe2"/><stop offset=".5" stop-color="#ffe08a"/><stop offset="1" stop-color="#eda829"/></radialGradient></defs>'+o+'<circle cx="50" cy="50" r="5" fill="#fffdf0"/></svg>';return s;}
var justSaved=0;
function dropMark(m){var a=m.closest('article'),b=a&&$('[data-c="save"]',a);if(!b)return;var r=b.getBoundingClientRect(),x0=r.left+r.width/2,y0=r.top+r.height/2,q=m.getBoundingClientRect(),v=m.firstChild;v.style.transform='scale(0)';wake();
  var x1=q.left+q.width/2,y1=q.top+q.height/2;if(y1<70){y1=70;}var dy=y0-y1,bx=Math.min(120,innerWidth*.26);
  star(x0,y0,24,.4);wisp(function(u){var e=mix(u,E3(u),.6),i=1-e,a=TAU*e*1.0,r=bx*.42*Math.sin(PI*e),mx=mix(x0,x1,.62),my=y0+6;return [i*i*x0+2*i*e*mx+e*e*x1+(Math.cos(a)-1)*r*.8,i*i*y0+2*i*e*my+e*e*y1-Math.sin(a)*r*.7];},{d:.95,len:.4,q:1,w:6,e:function(){var q=m.getBoundingClientRect(),X=q.left+q.width/2,Y=q.top+q.height/2;burst(X,Y,.8);run(950,function(k,t){v.style.transform='rotate('+(-150*Math.pow(1-out(t/.8),2)).toFixed(1)+'deg) scale('+(k<1?spring(t,13,6.5):1).toFixed(3)+')';},function(){v.style.transform='';});}});
  setTimeout(function(){if(v.style.transform=='scale(0)')v.style.transform='';},2600);}

/* ---------- sayfa çevirme: alt köşeden kıvrılır; ön yüz kesilir, arka yüz kıvrım çizgisine göre yansıtılır, gölgeler tuvale çizilir ---------- */
var turning=0;
function clipHalf(P,nx,ny,d,side){var o=[],i,n=P.length;for(i=0;i<n;i++){var a=P[i],b=P[(i+1)%n],da=(a[0]*nx+a[1]*ny-d)*side,db=(b[0]*nx+b[1]*ny-d)*side;if(da<=0)o.push(a);if(da*db<0){var t=da/(da-db);o.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]);}}return o;}
function poly(P){return P.length<3?'polygon(0 0,0 0,0 0)':'polygon('+P.map(function(p){return p[0].toFixed(1)+'px '+p[1].toFixed(1)+'px';}).join(',')+')';}
function leaf(from){var col=D.getElementById('col');if(!col||turning||!from)return;turning=1;var r=from.r,phone=innerWidth<821,x0=phone?0:r.left,top=Math.max(0,r.top),W=phone?innerWidth:r.width,H=innerHeight-top,q=Math.min(devicePixelRatio||1,2);
  var PAPER='linear-gradient(115deg,#fdeec6 0,#f8f0dc 38%,#f3ead3 100%)',box=put('',x0,top,'width:'+W+'px;height:'+H+'px;overflow:hidden');
  function sheet(bg,op){var s=D.createElement('div');s.className='kpl';s.style.cssText='position:absolute;inset:0;background:'+bg+';will-change:clip-path,transform;transform-origin:0 0';var c=op?from.el.cloneNode(true):from.el;c.style.cssText='position:absolute;margin:0;left:'+(r.left-x0)+'px;top:'+(r.top-top)+'px;width:'+r.width+'px;'+from.el.pd+(op?'opacity:'+op:'');s.appendChild(c);return s;}
  function can(){var c=D.createElement('canvas');c.width=W*q;c.height=H*q;c.style.cssText='position:absolute;inset:0;width:100%;height:100%;filter:none';return c;}
  var back=sheet('#efe2c2',.13),front=sheet(PAPER,0),c1=can(),c2=can(),g1=c1.getContext('2d'),g2=c2.getContext('2d');box.appendChild(c1);box.appendChild(front);box.appendChild(back);box.appendChild(c2);
  var RC=[[0,0],[W,0],[W,H],[0,H]],diag=0;
  function band(g,nx,ny,F,a,b,st){/* kıvrım çizgisine dik şerit gradyanı: a..b uzaklıkları */var G=g.createLinearGradient(nx*(F+a),ny*(F+a),nx*(F+b),ny*(F+b));st.forEach(function(s){G.addColorStop(s[0],s[1]);});g.fillStyle=G;}
  function path(g,P){g.beginPath();P.forEach(function(p,i){i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]);});g.closePath();}
  function frame(k){var e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2,ph=mix(.62,.03,out(k*1.15)),nx=Math.cos(ph),ny=Math.sin(ph),mx=nx*W+ny*H,F=mix(mx+4,-W*.10,e),rr=mix(16,Math.min(64,W*.15),Math.sin(PI*Math.min(1,k*1.1)));
    var keep=clipHalf(RC,nx,ny,F,1),gone=clipHalf(RC,nx,ny,F,-1);front.style.clipPath=front.style.webkitClipPath=poly(keep);
    var a=1-2*nx*nx,b=-2*nx*ny,d=1-2*ny*ny;back.style.transform='matrix('+[a,b,b,d,2*F*nx,2*F*ny].map(function(v){return v.toFixed(5);}).join(',')+')';back.style.clipPath=back.style.webkitClipPath=poly(gone);
    var flap=gone.map(function(p){var s=2*(p[0]*nx+p[1]*ny-F);return [p[0]-s*nx,p[1]-s*ny];});
    [g1,g2].forEach(function(g){g.setTransform(q,0,0,q,0,0);g.clearRect(0,0,W,H);});
    /* alttaki yeni sayfaya düşen gölge */
    band(g1,nx,ny,F,-4,rr*2.6+40,[[0,'rgba(58,30,6,.50)'],[.22,'rgba(58,30,6,.27)'],[.6,'rgba(58,30,6,.08)'],[1,'rgba(58,30,6,0)']]);g1.fillRect(0,0,W,H);
    /* kıvrılan yaprağın ön yüze gölgesi */
    if(flap.length>2){g2.save();path(g2,keep);g2.clip();g2.shadowColor='rgba(50,26,4,.55)';g2.shadowBlur=rr*.9*q;g2.shadowOffsetX=-rr*.22*q;g2.shadowOffsetY=rr*.10*q;path(g2,flap);g2.fillStyle='#e9dbb8';g2.fill();g2.restore();
      g2.save();g2.globalCompositeOperation='destination-out';path(g2,flap);g2.fillStyle='#000';g2.fill();g2.restore();
      g2.save();path(g2,flap);g2.clip();band(g2,nx,ny,F,0,-rr*2.4,[[0,'rgba(66,36,8,.62)'],[.07,'rgba(88,52,14,.40)'],[.2,'rgba(140,98,44,.16)'],[.34,'rgba(255,252,240,.62)'],[.46,'rgba(255,250,234,.30)'],[.72,'rgba(120,84,34,.10)'],[1,'rgba(120,84,34,.03)']]);g2.fillRect(0,0,W,H);
      g2.lineWidth=1.2;g2.strokeStyle='rgba(120,86,40,.35)';path(g2,flap);g2.stroke();g2.restore();}}
  frame(0);run(820,frame,function(){box.remove();turning=0;});}
function snap(){var c=D.getElementById('col');if(!c||!c.firstChild||D.body.classList.contains('klo'))return null;var r=c.getBoundingClientRect();if(!r.width)return null;var el=c.cloneNode(false),k=[].slice.call(c.children),i;for(i=0;i<k.length;i++){var q=k[i].getBoundingClientRect();if(q.top>innerHeight+40)break;if(q.bottom<-20){var sp=D.createElement('div');sp.style.height=(k[i+1]?k[i+1].getBoundingClientRect().top-q.top:q.height)+'px';el.appendChild(sp);}else el.appendChild(k[i].cloneNode(true));}el.removeAttribute('id');var cs=getComputedStyle(c);el.pd='box-sizing:border-box;padding:'+cs.padding+';border-left:'+cs.borderLeft+';border-right:'+cs.borderRight+';font:'+cs.font+';color:'+cs.color+';';$$('[id]',el).forEach(function(x){x.removeAttribute('id');});$$('video',el).forEach(function(v){v.removeAttribute('autoplay');v.removeAttribute('src');});
  $$('.kst',el).forEach(function(m){m.style.filter='none';});return {el:el,r:r};}
var cur=hash(),R0=window.route;
if(R0)window.route=function(){var h=hash(),ch=h!==cur,s=null;if(ch&&h&&h!='giris'&&cur&&cur!='giris'&&h!='kitaplar')try{s=snap();}catch(e){}
  if(ch){cur=h;seen={};born=performance.now();}var r=R0.apply(this,arguments);if(s)try{leaf(s);}catch(e){turning=0;}return r;};

/* ---------- akışta kartlar belirir ---------- */
var seen={},born=0,io=window.IntersectionObserver?new IntersectionObserver(function(es){var i=0;es.forEach(function(e){if(!e.isIntersecting)return;io.unobserve(e.target);show(e.target,i++);});},{rootMargin:'0px 0px -6% 0px'}):null;
function show(el,i){if(!el.kh)return;el.kh=0;el.style.opacity='';el.animate([{opacity:0,transform:'perspective(900px) translateY(30px) rotateX(-9deg) scale(.975)'},{opacity:1,transform:'none'}],{duration:620,delay:Math.min(i,5)*65,easing:SOFT,fill:'backwards'});}
function key(el){return (el.textContent||'').replace(/\d+/g,'').slice(0,60);}
function cards(){if(!io)return;$$('#col .card').forEach(function(el){if(el.kz||el.parentElement.closest('.card'))return;el.kz=1;var k=key(el);if(seen[k])return;seen[k]=1;el.kh=1;el.style.opacity=0;io.observe(el);setTimeout(function(){if(el.isConnected&&el.kh&&el.getBoundingClientRect().top<innerHeight)show(el,0);},1500);});}

/* ---------- okuma hedefi ---------- */
var barSeen={};
function tip(){return '<div class="kbw"></div>';}
function bars(){$$('.bar>i').forEach(function(b){if(b.kz||!b.offsetParent)return;b.kz=1;var p=parseFloat(b.style.width)||0,k=hash()+(b.closest('#right')?'r':'')+p;b.innerHTML='<span class="kbs"></span>'+tip();var w=b.lastChild,tx=b.parentNode.nextElementSibling,full=p>=100;if(barSeen[k]){$('.kbs',b).remove();return;}barSeen[k]=1;var m=tx&&/^(\s*)(\d+)(.*)$/.exec(tx.textContent),z=m&&+m[2];
  run(1250,function(q,t){var e=out(q);b.style.width=(p*e)+'%';w.style.transform='scale('+(.4+.75*spring(t,12,5)+.5*Math.sin(PI*q)).toFixed(3)+')';if(q<.9&&R()<.6){var br=w.getBoundingClientRect();if(br.top>0&&br.top<innerHeight){wake();spark(br.left+19,br.top+19,rnd(-90,10),rnd(-80,30),{z:rnd(.8,1.7),l:rnd(.4,.9)});}}if(m&&tx.childNodes.length==1)tx.textContent=Math.round(z*e)+m[3];},function(){b.style.width=p+'%';if(full&&!b.closest('#right')){var kk='kk_hdf'+new Date().getFullYear()+(m?m[3]:'');var d=0;try{d=localStorage.getItem(kk);localStorage.setItem(kk,'1');}catch(e){}if(!d||window.__kkaTest)rain();}});});}

/* ---------- şu an okuyorlar: kapak aralanır ---------- */
function openCover(b,go){var c=$('.akc',b),r=c.getBoundingClientRect(),nm=($('b',b)||{}).textContent||'',W=r.width,H=r.height,cc=c.cloneNode(true);cc.style.cssText+=';width:'+W+'px;height:'+H+'px;margin:0;position:absolute;inset:0;border-radius:3px 8px 8px 3px;box-shadow:none;backface-visibility:hidden';
  var e=D.createElement('span');e.textContent=nm;var name=e.innerHTML;
  var d=put('<div class="bk3" style="position:relative;width:'+W+'px;height:'+H+'px;transform-style:preserve-3d"><div style="position:absolute;inset:0;border-radius:3px 8px 8px 3px;background:#7c1220;box-shadow:0 18px 34px rgba(40,20,5,.45)"></div><div class="pg" style="position:absolute;inset:3px 4px 3px 1px;border-radius:1px 5px 5px 1px;background:linear-gradient(90deg,#c9b283,#f8efd6 14%,#fdf7e6);box-shadow:2px 0 0 #e9dcb8,3px 1px 0 #cbb88c;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;font:600 13px/1.25 Georgia,serif;color:#5b3413"><span>'+name+'</span><span style="font:italic 11px/1.3 Georgia,serif;opacity:.75">bunu okuyor</span><i style="display:block;width:34px;height:1px;background:#b98d3e;margin-top:7px"></i></div><div class="lf" style="position:absolute;inset:3px 5px 3px 1px;transform-origin:0 50%;background:linear-gradient(90deg,#cdb78a,#fbf4e0 20%);border-radius:1px 5px 5px 1px"></div><div class="cw" style="position:absolute;inset:0;transform-origin:0 50%;transform-style:preserve-3d"><div class="in" style="position:absolute;inset:0;border-radius:8px 3px 3px 8px;background:linear-gradient(90deg,#f1e3bf,#d3bd8c);transform:rotateY(180deg);backface-visibility:hidden"></div></div></div>',r.left,r.top,'perspective:900px;perspective-origin:30% 45%');
  $('.cw',d).appendChild(cc);c.style.visibility='hidden';var k3=$('.bk3',d),cw=$('.cw',d),lf=$('.lf',d),dx=cl(r.left+W*.4,innerWidth*.5-W*.1,innerWidth-W*1.35)-r.left;wake();
  run(880,function(k,t){var a=out(t/.5),o=E3((t-.1)/.62),l=E3((t-.26)/.6);k3.style.transform='translate3d('+(dx*a)+'px,'+(H*.42*a)+'px,0) scale('+mix(1,1.5,a)+') rotateX('+(9*Math.sin(PI*Math.min(1,k*1.1)))+'deg)';cw.style.transform='rotateY('+(-156*o)+'deg)';lf.style.transform='rotateY('+(-150*l)+'deg)';},function(){go();var f=d.animate([{opacity:1},{opacity:0}],{duration:260,delay:120,fill:'forwards'});f.onfinish=function(){d.remove();c.style.visibility='';};});}

/* ---------- mesaj: mektup katlanır, uçar, yerine açılır ---------- */
var mail=0;
function myLast(){var l=$$('#col [style*="align-self:flex-end"],#col [style*="align-self: flex-end"]');return l[l.length-1];}
function fly(from){var b=myLast();if(!b){mail=0;return;}var r=b.getBoundingClientRect(),x0=from.x,y0=from.y,x1=r.left+r.width/2,y1=r.top+r.height/2,wx=78,hy=54;
  var d=put('<svg width="78" height="54" viewBox="0 0 78 54" style="overflow:visible;display:block"><defs><linearGradient id="ev" y2="1" x2=".3"><stop stop-color="#fffaf0"/><stop offset="1" stop-color="#ead9b2"/></linearGradient><linearGradient id="ev2" x2="0" y2="1"><stop stop-color="#fdf4de"/><stop offset="1" stop-color="#dcc592"/></linearGradient></defs><rect width="78" height="54" rx="5" fill="#cfb780"/><g class="lt"><rect x="6" y="4" width="66" height="44" rx="3" fill="#fffdf6"/><path d="M14 14h44M14 21h50M14 28h30" stroke="#c9b283" stroke-width="2.400" stroke-linecap="round"/></g><path d="M0 9l33 24q6 4 12 0L78 9v40a5 5 0 01-5 5H5a5 5 0 01-5-5z" fill="url(#ev)"/><path d="M1 52l30-25M77 52L47 27" stroke="#c6ab70" stroke-width="1.200" fill="none"/><g class="fp"><path d="M2 2h74L45 30q-6 5-12 0z" fill="url(#ev2)" stroke="#c6ab70" stroke-width=".8"/></g><g class="ml"><circle cx="39" cy="29" r="8.500" fill="#b3182c"/><circle cx="39" cy="29" r="6.200" fill="none" stroke="#e8606f" stroke-width="1.200"/><path d="M39 33.500c-4-3-5-4.800-5-6.600 0-2.800 3.800-3.300 5-.7 1.200-2.600 5-2.100 5 .7 0 1.800-1 3.600-5 6.600z" fill="#ffc9cd"/></g></svg>',x0-wx/2,y0-hy/2,'filter:drop-shadow(0 9px 10px rgba(70,40,10,.3))'),fp=$('.fp',d),lt=$('.lt',d),ml=$('.ml',d);fp.style.transformOrigin='39px 2px';ml.style.transformOrigin='39px 29px';
  var cx=mix(x0,x1,.5)+(x0>x1?70:-70),cy=Math.min(y0,y1)-90,px=x0,py=y0;wake();
  run(1180,function(k,t){var c=cl(t/.3,0,1),f=E3((t-.26)/.62),o=E3((t-.88)/.24);lt.style.transform='translateY('+(-30*(1-E3(c*1.25))-22*o)+'px)';fp.style.transform='scaleY('+(c<1?mix(-1,1,E3((c-.35)/.65)):mix(1,-1,o))+')';ml.style.transform='scale('+(c<.8?0:Math.min(1.15,spring((t-.24),20,9)))*(1-o)+')';
    var u=1-f,x=u*u*x0+2*u*f*cx+f*f*x1,y=u*u*y0+2*u*f*cy+f*f*y1,s=mix(.55+.45*out(t/.18),.8,f);d.style.transform='translate('+(x-x0)+'px,'+(y-y0)+'px) rotate('+(cl((x-px)*1.5,-24,24)*(1-o)).toFixed(2)+'deg) scale('+s.toFixed(3)+')';if(f>.04&&f<.97&&R()<.7)spark(px,py,rnd(-16,16),rnd(-10,26),{gr:50,l:.6,z:rnd(1,2.2)});px=x;py=y;d.style.opacity=1-E3((t-1.02)/.16);},
    function(){d.remove();});
  setTimeout(function(){mail=0;var b=myLast();if(!b)return;b.style.opacity='';b.animate([{opacity:0,transform:'scale(.35,.2)'},{opacity:1,transform:'scale(1.05,1.04)',offset:.55},{transform:'scale(.985)',offset:.8},{opacity:1,transform:'none'}],{duration:430,easing:'ease-out'});},990);}

/* ---------- rozet: kalınlığı olan madalya, ışık geçer ---------- */
function medal(src,name,note){var S=Math.min(230,innerWidth*.56),n=11,ly='',i;for(i=0;i<n;i++)ly+='<img src="'+src+'" alt="" style="position:absolute;inset:0;width:100%;height:100%;transform:translateZ('+((i-(n-1)/2)*1.25).toFixed(2)+'px);'+(i==0||i==n-1?'':'filter:brightness(.62) saturate(1.15)!important')+'">';
  var m='-webkit-mask:url('+src+') center/100% 100%;mask:url('+src+') center/100% 100%;',e=D.createElement('span');e.textContent=name;var nm=e.innerHTML;e.textContent=note||'';
  var o=D.createElement('div');o.id='kkm';o.setAttribute('role','dialog');o.setAttribute('aria-label','Yeni rozet: '+name);o.style.cssText='position:fixed;inset:0;z-index:100019;display:flex;flex-direction:column;align-items:center;justify-content:center;background:radial-gradient(circle at 50% 42%,rgba(92,34,20,.86),rgba(24,10,6,.94));-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);color:#fdf1d6;text-align:center;overflow:hidden;opacity:0;transition:opacity .35s';if(D.documentElement.classList.contains('dark'))o.style.filter='invert(1) hue-rotate(180deg)';
  o.innerHTML='<canvas style="position:absolute;inset:0;width:100%;height:100%;filter:none!important"></canvas><div style="position:relative;width:'+S+'px;height:'+S+'px;perspective:1100px"><div class="sp" style="position:absolute;inset:0;transform-style:preserve-3d">'+ly.replace(/<img /g,'<img data-kx="1" ')+'<div class="sw" style="position:absolute;inset:0;transform:translateZ('+((n-1)/2*1.25+.6)+'px);'+m+'background:linear-gradient(105deg,transparent 38%,rgba(255,255,255,.95) 50%,transparent 62%) no-repeat;background-size:260% 100%;background-position:130% 0"></div></div></div><div class="tx" style="position:relative;margin-top:26px;opacity:0"><div style="font:600 14px/1.3 -apple-system,system-ui,sans-serif;color:#f1c878">Yeni rozet</div><div style="font:700 29px/1.15 Georgia,serif;margin:6px 20px 6px">'+nm+'</div><div style="font:500 15px/1.4 -apple-system,system-ui,sans-serif;opacity:.85;max-width:280px;margin:0 auto">'+e.innerHTML+'</div><button type="button" style="margin-top:22px;border:0;border-radius:22px;padding:13px 30px;font:600 16px -apple-system,system-ui,sans-serif;color:#3d2706;background:linear-gradient(180deg,#fbe9bd,#e2b863);box-shadow:0 6px 18px rgba(0,0,0,.4);cursor:pointer">Harika</button></div>';D.body.appendChild(o);requestAnimationFrame(function(){o.style.opacity=1;});
  var sp=$('.sp',o),sw=$('.sw',o),c=$('canvas',o),x=c.getContext('2d'),q=Math.min(devicePixelRatio||1,1.5),live=1,t0=performance.now();c.width=innerWidth*q;c.height=innerHeight*q;$$('img',o).forEach(function(z){z.style.setProperty('border-radius','0');});
  function close(){if(!live)return;live=0;o.style.opacity=0;setTimeout(function(){o.remove();},360);D.removeEventListener('keydown',esc);}function esc(e){if(e.key=='Escape')close();}D.addEventListener('keydown',esc);$('button',o).onclick=close;o.onclick=function(e){if(e.target===o||e.target===c)close();};
  var hit=0,b0=$('.sp',o).parentNode;wake();[0,PI].forEach(function(p0){wisp(function(u){var a=p0+u*TAU*1.75,r=S*mix(.95,.62,u),e=out(u*1.3);return [innerWidth/2+Math.cos(a)*r,mix(innerHeight+20,innerHeight*.40,e)+Math.sin(a)*r*.34,1+.35*Math.sin(a)];},{d:1.25,len:.5,q:1.15,w:8,b:function(u){var a=p0+u*TAU*1.75;return Math.sin(a)<0?cl((Math.abs(Math.cos(a))-.55)/.25,.0,1):1;}});});(function f(n){if(!live)return;var t=(n-t0)/1000,k=cl(t/1.7,0,1),a=1080*(1-Math.pow(1-k,3.2)),idle=t>1.7?Math.sin((t-1.7)*1.5)*15*Math.min(1,(t-1.7)*1.2):0;sp.style.transform='translateY('+((1-out(t/.8))*innerHeight*.5).toFixed(1)+'px) scale('+mix(.25,1,out(t/1.1)).toFixed(3)+') rotateX('+(8*Math.sin(t*1.1)).toFixed(2)+'deg) rotateY('+(a+idle).toFixed(2)+'deg)';var s=t<1.45?0:((t-1.45)%3.4)/1.05;sw.style.backgroundPosition=(130-160*cl(s,0,1)).toFixed(1)+'% 0';
    var r=b0.getBoundingClientRect(),X=(r.left+r.width/2)*q,Y=(r.top+r.height/2)*q,Z=Math.max(c.width,c.height)*.62,al=out((t-.5)/1);x.clearRect(0,0,c.width,c.height);if(al>0){x.save();x.translate(X,Y);for(var i=0;i<18;i++){var an=i*PI/9+t*.11*(i%2?1:-.7),wd=.055+.03*Math.sin(t*1.2+i*2),g2=x.createRadialGradient(0,0,S*q*.25,0,0,Z);g2.addColorStop(0,'rgba(255,206,120,'+(.30*al)+')');g2.addColorStop(1,'rgba(255,190,90,0)');x.fillStyle=g2;x.beginPath();x.moveTo(0,0);x.arc(0,0,Z,an-wd,an+wd);x.fill();}x.restore();}
    if(!hit&&t>1.15){hit=1;$('.tx',o).animate([{opacity:0,transform:'translateY(22px)'},{opacity:1,transform:'none'}],{duration:620,easing:SOFT,fill:'forwards'});wake();var bx=r.left+r.width/2,by=r.top+r.height/2;burst(bx,by,1.7);dust(bx,by,90,720,{z:1.2,l:1.7,gr:40,dr:2.1});for(i=0;i<4;i++)(function(i){var a0=i*PI/2+.5;wisp(function(u){var e=out(u),a=a0+e*2.1;return [bx+Math.cos(a)*S*(.42+.42*e),by+Math.sin(a)*S*(.42+.42*e)];},{d:1,len:.45,q:.85,b:function(u){return 1-u*u;}});})(i);for(i=0;i<9;i++){var A=R()*TAU;star(bx+Math.cos(A)*S*rnd(.5,.85),by+Math.sin(A)*S*rnd(.5,.8),rnd(10,24),rnd(.6,1),rnd(.2,1.8));}}
    requestAnimationFrame(f);})(t0);setTimeout(function(){var b=$('button',o);b&&b.focus({preventScroll:true});},1500);}
function twirl(im){var r=im.getBoundingClientRect(),s=im.getAttribute('src'),d=put('<div style="position:relative;width:'+r.width+'px;height:'+r.height+'px;transform-style:preserve-3d">'+[-1.5,-.75,0,.75,1.5].map(function(z,i){return '<img src="'+s+'" alt="" style="position:absolute;inset:0;width:100%;height:100%;transform:translateZ('+z+'px);'+(i%4?'filter:brightness(.62)!important':'')+'">';}).join('')+'</div>',r.left,r.top,'perspective:420px'),k3=d.firstChild;im.style.visibility='hidden';run(1050,function(k){k3.style.transform='translateY('+(-15*Math.sin(PI*k))+'px) scale('+(1+.75*Math.sin(PI*k))+') rotateY('+(720*E3(k))+'deg)';},function(){d.remove();im.style.visibility='';});setTimeout(function(){wake();for(var i=0;i<12;i++){var a=R()*2*PI;spark(r.left+r.width/2,r.top+r.height/2-14,Math.cos(a)*rnd(50,130),Math.sin(a)*rnd(50,130));}},480);}

/* ---------- olaylar ---------- */
var pass=0;
window.addEventListener('click',function(e){var t=e.target&&e.target.closest;if(!t)return;t=function(q){return e.target.closest(q);};var b;
  if((b=t('[data-c="like"],[data-like]'))){var w=!b.classList.contains('on'),id=b.getAttribute('data-v'),q=b.dataset.c?'[data-c="like"][data-v="'+id+'"]':'[data-like="'+b.dataset.like+'"]';if(w)setTimeout(function(){var n=$$(q).filter(function(x){return x.offsetParent;})[0];if(n&&n.classList.contains('on'))heart(n);},0);return;}
  if((b=t('[data-c="save"]'))){justSaved=b.classList.contains('on')?0:b.getAttribute('data-v');setTimeout(function(){justSaved=0;},500);return;}
  if((b=t('.akr'))){if(pass){pass=0;return;}if($('.akc',b)){e.stopImmediatePropagation();e.preventDefault();if(b.kb)return;b.kb=1;openCover(b,function(){b.kb=0;if(!b.isConnected){return;}pass=1;b.click();pass=0;});}return;}
  if((b=t('#col img[src*="rz-"]'))){twirl(b);return;}
  if((b=t('[data-c="msend"]')))send(b);},true);
D.addEventListener('keydown',function(e){if(e.key=='Enter'&&e.target.id=='mi')send($('[data-c="msend"]'));},true);
function send(b){var i=D.getElementById('mi');if(!i||!i.value.trim()||mail||!b)return;var r=b.getBoundingClientRect(),n=0,go=0,T=0;n=mine();mail=n+1;(function w(){if(go)return;if(mine()>n){go=1;fly({x:r.left+r.width/2,y:r.top+r.height/2});return;}if((T+=40)>4000){mail=0;return;}setTimeout(w,40);})();}
function mine(){return $$('#col [style*="align-self:flex-end"],#col [style*="align-self: flex-end"]').length;}
function dress(){cards();bars();$$('article.post [data-c="save"].on').forEach(function(b){var a=b.closest('article');if($('.kst',a))return;var m=mark();a.appendChild(m);if(justSaved&&justSaved==b.getAttribute('data-v')){justSaved=0;dropMark(m);}});if(mail&&mine()>=mail){var l=myLast();if(l)l.style.opacity=0;}}
var app=D.getElementById('app');if(app)new MutationObserver(dress).observe(app,{childList:true,subtree:true});dress();

/* ---------- yeni rozet: önceki listeyle karşılaştırır ---------- */
window.__kka={medal:medal,rain:rain,burst:burst,medals:function(l){/* l: kazanılmış rozetler [{n:ad,s:resim,d:tür}]; görülenler birikir, aynı rozet ikinci kez kutlanmaz */
  var k='kk_roz_'+KK.user.id,o=null;try{o=JSON.parse(localStorage.getItem(k)||'null');}catch(e){}var y=o?l.filter(function(x){return o.indexOf(x.n)<0;}):[];if(o&&!y.length)return;
  try{localStorage.setItem(k,JSON.stringify((o||[]).concat((o?y:l).map(function(x){return x.n;}))));}catch(e){return;}
  if(y.length&&!D.getElementById('kkm'))setTimeout(function(){medal(y[0].s,y[0].n,y[0].d+' rozetini kazandın.');},700);}};
var mt=0;function medCheck(){clearTimeout(mt);mt=setTimeout(function(){var K=window.KK;if(!K||!K.on||!K.on()||!K.user||K.signing||K.bl!=K.user.id||!window.__kkb||D.getElementById('modal'))return;try{window.__kka.medals(window.__kkb());}catch(e){}},900);}
if(app)new MutationObserver(medCheck).observe(app,{childList:true,subtree:true});medCheck();
})();
