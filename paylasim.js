/* Kırmızı Kurdele — İnceleme / Alıntı / Okuma Kaydet */
(function(){
'use strict';
var KK=window.KK;if(!KK)return;
var GB='AIzaSyD1wMEFzDxt9Mzvv_UJwz8Ww8hRoUaJx2Q';
var TAGS=['Duygusal','Sürükleyici','Öğretici','İlham verici','Eğlenceli','Düşündürücü','Akıcı','Ağır','Hüzünlü','Heyecanlı','Sıcak','Çarpıcı'];
var PAL=['#1F3A93','#8B2635','#2F5D50','#6B4E2E','#5B3A8C','#2B6A8F','#9A4A1F'];
var ST={k:'',bk:null,rt:0,tg:[],st:'okuyorum',res:[],msg:'',busy:false,tm:0};
function E(s){return esc(String(s==null?'':s));}
function hcol(t){var h=0;t=String(t||'');for(var i=0;i<t.length;i++)h=(h*31+t.charCodeAt(i))>>>0;return PAL[h%PAL.length];}
function stars(n,big){var s='';for(var i=1;i<=5;i++)s+='<span style="color:'+(i<=n?'#c9a227':'#ccc')+(big?';font-size:28px;cursor:pointer;padding:0 2px" data-pz="star" data-v="'+i+'"':'"')+'>★</span>';return s;}
function pcv(b){var u=/^(https:|data:image\/)/.test(b.cover||'')?b.cover:(window.__kkCovFor?window.__kkCovFor(b.t,b.a):'');return u?'<img class="cv" src="'+String(u).replace(/"/g,'&quot;')+'" alt="" data-t="'+E(b.t).replace(/"/g,'&quot;')+'" style="object-fit:cover;padding:0;background:'+hcol(b.t)+'">':'<div class="cv" style="background:'+hcol(b.t)+'">'+E(b.t)+'</div>';}
function chip(p){var bi=window.__kkBk?window.__kkBk(p.bt,p.ba):-1;return '<div class="bk" '+(bi>=0?'data-c="bkgo" data-v="'+bi+'" ':'')+'style="margin-top:8px;cursor:pointer">'+(function(){var u=window.__kkCovFor?window.__kkCovFor(p.bt,p.ba):'';return u?'<img class="cv" src="'+String(u).replace(/"/g,'&quot;')+'" alt="" style="object-fit:cover;padding:0;background:'+hcol(p.bt)+'">':'<div class="cv" style="background:'+hcol(p.bt)+'">'+E(p.bt)+'</div>';})()+'<div style="min-width:0"><b>'+E(p.bt)+'</b><div class="small">'+E(p.ba)+'</div></div></div>';}
var LBL={inceleme:'İnceleme',alinti:'Alıntı',okuma:'Okuma kaydı'};
window.__pzCard=function(p){
  var h='<div class="small" style="margin-top:6px;font-weight:600;color:#8B2635">'+(LBL[p.k]||'')+'</div>';
  if(p.k=='inceleme'){h+=(p.rt?'<div style="margin-top:2px">'+stars(p.rt)+'</div>':'')+(p.ti?'<div style="margin-top:4px"><b>'+E(p.ti)+'</b></div>':'')+'<div style="margin-top:4px;white-space:pre-wrap">'+E(p.x)+'</div>'+(p.tg?'<div class="small" style="margin-top:6px">'+E(p.tg.split(',').join(' · '))+'</div>':'')+chip(p);}
  else if(p.k=='alinti'){h+='<blockquote style="margin:6px 0 0;padding:8px 12px;border-left:3px solid #8B2635;background:#faf6ee;white-space:pre-wrap">“'+E(p.x)+'”</blockquote>'+(p.pg?'<div class="small" style="margin-top:4px">Sayfa '+p.pg+'</div>':'')+(p.nt?'<div style="margin-top:6px">'+E(p.nt)+'</div>':'')+chip(p);}
  else{var d={okuyorum:'📖 Okuyor',okudum:'✓ Okudu',okuyacagim:'🔖 Okuyacağım listesine ekledi'}[p.sh]||'📖 Okuyor';
    h+='<div style="margin-top:2px"><b>'+d+'</b>'+(p.sh=='okudum'&&p.rt?' &nbsp;'+stars(p.rt):'')+'</div>';
    if(p.sh=='okuyorum'&&p.pg){var pc=p.tp?Math.min(100,Math.round(p.pg*100/p.tp)):0;h+='<div class="small" style="margin-top:4px">'+p.pg+(p.tp?' / '+p.tp:'')+' sayfa'+(p.tp?' · %'+pc:'')+'</div>'+(p.tp?'<div style="height:6px;background:#eee;border-radius:3px;margin-top:4px"><div style="height:6px;width:'+pc+'%;background:#8B2635;border-radius:3px"></div></div>':'');}
    if(p.nt)h+='<div style="margin-top:6px;white-space:pre-wrap">'+E(p.nt)+'</div>';h+=chip(p);}
  return h;};
function myLib(q){q=(q||'').toLowerCase();return (KK.cache||[]).filter(function(b){return !q||(b.t+' '+b.a).toLowerCase().indexOf(q)>=0;}).slice(0,6);}
function bkArea(){var el=document.getElementById('pz_bk');if(!el)return;
  if(ST.bk){el.innerHTML='<div style="display:flex;align-items:center;gap:8px">'+chip({bt:ST.bk.t,ba:ST.bk.a}).replace('class="bk" style="margin-top:8px"','class="bk" style="margin-top:0;flex:1"')+'<button class="link" data-pz="chg">Değiştir</button></div>';return;}
  var q=(document.getElementById('pz_q')||{}).value||'';
  var h='<input type="text" id="pz_q" placeholder="Kitap ara (ad veya yazar)…" value="'+E(q).replace(/"/g,'&quot;')+'" style="width:100%">';
  var lib=myLib(q);
  if(lib.length){h+='<div class="small" style="margin:8px 0 4px">Kitaplığın</div>'+lib.map(function(b,i){return '<button class="bk" style="width:100%;text-align:left;margin-top:4px" data-pz="pick" data-v="L'+i+'">'+pcv(b)+'<div style="min-width:0"><b>'+E(b.t)+'</b><div class="small">'+E(b.a)+'</div></div></button>';}).join('');}
  if(ST.res.length){h+='<div class="small" style="margin:8px 0 4px">Google Books</div>'+ST.res.map(function(b,i){return '<button class="bk" style="width:100%;text-align:left;margin-top:4px" data-pz="pick" data-v="G'+i+'">'+pcv(b)+'<div style="min-width:0"><b>'+E(b.t)+'</b><div class="small">'+E(b.a)+'</div></div></button>';}).join('');}
  if(ST.msg)h+='<div class="small" style="margin-top:6px">'+E(ST.msg)+'</div>';
  el.innerHTML=h;var inp=document.getElementById('pz_q');if(inp&&ST.focus){inp.focus();inp.setSelectionRange(inp.value.length,inp.value.length);}}
function search(q){q=(q||'').trim();if(q.length<2){ST.res=[];ST.msg='';bkArea();return;}
  ST.msg='Aranıyor…';ST.focus=1;bkArea();
  fetch('https://www.googleapis.com/books/v1/volumes?q='+encodeURIComponent(q)+'&maxResults=8&langRestrict=tr&key='+GB).then(function(r){return r.json();}).then(function(j){
    ST.res=(j.items||[]).map(function(x){var v=x.volumeInfo||{};return{t:v.title||'',a:(v.authors||[]).join(', '),pg:v.pageCount||0};}).filter(function(b){return b.t;});
    ST.msg=ST.res.length?'':'Sonuç yok.';ST.focus=1;bkArea();}).catch(function(){ST.msg='Arama yapılamadı.';bkArea();});}
function fields(){var k=ST.k,h='';
  if(k=='inceleme'){h+='<div class="small" style="margin-top:12px">Puanın</div><div id="pz_st">'+stars(ST.rt,1)+'</div><input type="text" id="pz_ti" maxlength="150" placeholder="Başlık (isteğe bağlı)" style="width:100%;margin-top:8px"><textarea id="pz_tx" maxlength="4000" placeholder="İncelemeni yaz (en az 20 karakter)…" style="width:100%;margin-top:8px;min-height:120px"></textarea><div class="small" style="margin:8px 0 4px">Hissin (en fazla 3)</div><div id="pz_tg">'+TAGS.map(function(t){return '<button class="chip'+(ST.tg.indexOf(t)>=0?' on':'')+'" data-pz="tag" data-v="'+t+'" style="margin:2px">'+t+'</button>';}).join('')+'</div>';}
  if(k=='alinti'){h+='<textarea id="pz_tx" maxlength="1500" placeholder="Kitaptan alıntı…" style="width:100%;margin-top:12px;min-height:100px"></textarea><input type="number" id="pz_pg" min="1" placeholder="Kaçıncı sayfada?" style="width:100%;margin-top:8px"><input type="text" id="pz_nt" maxlength="300" placeholder="Not ekle (isteğe bağlı)" style="width:100%;margin-top:8px">';}
  if(k=='okuma'){h+='<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:12px" id="pz_sh">'+[['okuyorum','Okuyorum'],['okudum','Okudum'],['okuyacagim','Okuyacağım']].map(function(s){return '<button class="chip'+(ST.st==s[0]?' on':'')+'" data-pz="sh" data-v="'+s[0]+'">'+s[1]+'</button>';}).join('')+'</div><div id="pz_ok"></div><textarea id="pz_tx" maxlength="500" placeholder="Not (isteğe bağlı)" style="width:100%;margin-top:8px;min-height:70px"></textarea>';}
  document.getElementById('pz_f').innerHTML=h;if(k=='okuma')okArea();}
function okArea(){var el=document.getElementById('pz_ok');if(!el)return;var h='';
  if(ST.st=='okuyorum')h='<div style="display:flex;gap:8px;margin-top:8px"><input type="number" id="pz_pg" min="0" placeholder="Okuduğun sayfa" style="flex:1"><input type="number" id="pz_tp" min="1" placeholder="Toplam sayfa" style="flex:1" value="'+(ST.bk&&ST.bk.pg?ST.bk.pg:'')+'"></div>';
  if(ST.st=='okudum')h='<div class="small" style="margin-top:8px">Puanın</div><div id="pz_st">'+stars(ST.rt,1)+'</div>';
  el.innerHTML=h;}
function close(){var o=document.getElementById('pz_ov');if(o)o.remove();}
function open(k){ST={k:k,bk:null,rt:0,tg:[],st:'okuyorum',res:[],msg:'',busy:false};close();
  var ov=document.createElement('div');ov.id='pz_ov';ov.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,.55);z-index:9999;display:flex;align-items:flex-start;justify-content:center;padding:12px;overflow:auto';
  ov.innerHTML='<div style="background:#fff;border-radius:14px;padding:16px;max-width:480px;width:100%;margin:auto"><div style="display:flex;justify-content:space-between;align-items:center"><h3 style="margin:0">'+({inceleme:'İnceleme Yaz',alinti:'Alıntı Paylaş',okuma:'Okuma Kaydet'})[k]+'</h3><button class="link" data-pz="x">Kapat</button></div><div class="small" style="margin:12px 0 4px">Kitap</div><div id="pz_bk"></div><div id="pz_f"></div><div style="text-align:right;margin-top:14px"><button class="btn" data-pz="send" id="pz_send">Paylaş</button></div></div>';
  document.body.appendChild(ov);bkArea();fields();}
function msg(t){if(window.toast)toast(t);}
function val(i){var e=document.getElementById(i);return e?e.value.trim():'';}
async function send(){if(ST.busy)return;var k=ST.k;
  if(!ST.bk){msg('Önce bir kitap seç.');return;}
  var b={kind:k,book_title:ST.bk.t,book_author:ST.bk.a,body:val('pz_tx')};
  if(k=='inceleme'){if(b.body.length<20){msg('İnceleme en az 20 karakter olmalı.');return;}b.title=val('pz_ti');b.rating=ST.rt;b.tags=ST.tg.join(',');}
  if(k=='alinti'){if(b.body.length<3){msg('Alıntıyı yaz.');return;}b.page=val('pz_pg');b.note=val('pz_nt');}
  if(k=='okuma'){b.shelf=ST.st;b.body='';b.note=val('pz_tx');if(ST.st=='okuyorum'){b.page=val('pz_pg');b.total_pages=val('pz_tp');}if(ST.st=='okudum')b.rating=ST.rt;}
  ST.busy=true;var sb=document.getElementById('pz_send');if(sb){sb.disabled=true;sb.textContent='Gönderiliyor…';}
  if(ST.club)window.__kkTarget=ST.club;try{var r=await KK.sb.functions.invoke('paylasim-ekle',{body:b});var d=r.data;
    if(r.error&&r.error.context&&r.error.context.json){try{d=await r.error.context.json();}catch(_e){}}
    if(!d||d.error)throw new Error((d&&d.error)||'x');
    if(d.status=='rejected'){close();msg('Paylaşımın yayınlanmadı: '+(d.reason||'topluluk kurallarına uygun değil')+'.');return;}
    if(k=='okuma')libSync(b);
    close();msg('Paylaşıldı.');if(KK.refresh)KK.refresh(true);}
  catch(e){msg('Paylaşılamadı. Biraz sonra tekrar dene.');if(sb){sb.disabled=false;sb.textContent='Paylaş';}}
  finally{ST.busy=false;}}
function libSync(b){try{var list=(KK.cache||[]).slice(),key=(b.book_title+'|'+b.book_author).toLowerCase(),f=null;
  list.forEach(function(x){if((x.t+'|'+x.a).toLowerCase()==key)f=x;});
  var st=b.shelf,r=st=='okudum'?(+b.rating||0):0;
  if(f){f.st=st;if(r)f.r=r;}else list.unshift({id:Date.now(),t:b.book_title,a:b.book_author||'',g:'',st:st,r:r,c:'',cover:'',d:new Date().toISOString().slice(0,10)});
  KK.saveBooks(list);}catch(e){}}
document.addEventListener('click',function(e){var t=e.target&&e.target.closest?e.target.closest('[data-pz]'):null;if(!t)return;var a0=t.getAttribute('data-pz');if(a0=='pushon'||a0=='pushno'||a0=='pushtest')return;e.stopImmediatePropagation();e.preventDefault();
  var a=t.getAttribute('data-pz'),v=t.getAttribute('data-v');
  if(a=='open'){var cc=+t.getAttribute('data-club')||0;open(v);ST.club=cc;}else if(a=='x')close();
  else if(a=='chg'){ST.bk=null;ST.res=[];ST.msg='';ST.focus=1;bkArea();if(ST.k=='okuma')okArea();}
  else if(a=='pick'){var s=v.charAt(0)=='L'?myLib(val('pz_q'))[+v.slice(1)]:ST.res[+v.slice(1)];if(s){ST.bk={t:s.t,a:s.a||'',pg:s.pg||0};ST.focus=0;bkArea();if(ST.k=='okuma')okArea();}}
  else if(a=='star'){ST.rt=ST.rt==+v?0:+v;var el=document.getElementById('pz_st');if(el)el.innerHTML=stars(ST.rt,1);}
  else if(a=='tag'){var i=ST.tg.indexOf(v);if(i>=0)ST.tg.splice(i,1);else if(ST.tg.length<3)ST.tg.push(v);else msg('En fazla 3 seçebilirsin.');var g=document.getElementById('pz_tg');if(g)g.querySelectorAll('button').forEach(function(x){x.className='chip'+(ST.tg.indexOf(x.getAttribute('data-v'))>=0?' on':'');});}
  else if(a=='sh'){ST.st=v;document.querySelectorAll('#pz_sh button').forEach(function(x){x.className='chip'+(x.getAttribute('data-v')==v?' on':'');});okArea();}
  else if(a=='send')send();},true);
document.addEventListener('input',function(e){if(e.target&&e.target.id=='pz_q'){clearTimeout(ST.tm);var q=e.target.value;ST.tm=setTimeout(function(){search(q);},450);var lib=document.querySelectorAll('#pz_bk [data-pz=pick]');}},true);
var _a=window.akis;
window.akis=function(){var h=_a();
  if(KK.on&&KK.on()){h=h.replace('<div class="tabs">',function(){return '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px"><button class="btn ghost" data-pz="open" data-v="inceleme">✍️ İnceleme Yaz</button><button class="btn ghost" data-pz="open" data-v="alinti">❝ Alıntı Paylaş</button><button class="btn ghost" data-pz="open" data-v="okuma">📖 Okuma Kaydet</button></div><div class="tabs">';});}
  return h;};

/* kapak yoksa Google Books'tan bul ve kaydet */
(function(){var tried=false,n=0,t=setInterval(function(){if(++n>40){clearInterval(t);return;}
  if(tried||!KK.on||!KK.on()||!KK.cache||!KK.cache.length)return;tried=true;clearInterval(t);
  var need=KK.cache.filter(function(b){return !b.cover&&b.t;}).slice(0,12);if(!need.length)return;
  Promise.all(need.map(function(b){return fetch('https://www.googleapis.com/books/v1/volumes?maxResults=3&key='+GB+'&q='+encodeURIComponent('intitle:'+b.t+(b.a?' inauthor:'+b.a.split(',')[0]:''))).then(function(r){return r.json();}).then(function(j){var it=(j.items||[]).filter(function(i){return i.volumeInfo&&i.volumeInfo.imageLinks;})[0];if(it)b.cover=it.volumeInfo.imageLinks.thumbnail.replace('http:','https:');}).catch(function(){});})).then(function(){
    if(need.some(function(b){return b.cover;})){KK.saveBooks(KK.cache.slice());setTimeout(function(){if(window.route)window.route();},800);}});},3000);})();

document.addEventListener('change',function(e){var t=e.target;if(!t||t.id!='kcovin'||!t.files[0])return;
  var nid=+(location.hash||'').replace('#kitap-',''),b=(KK.cache||[]).filter(function(x){return x.id==nid;})[0];if(!b)return;
  var rd=new FileReader();rd.onload=function(){var im=new Image();im.onload=function(){
    var W=220,H=320,c=document.createElement('canvas');c.width=W;c.height=H;var g=c.getContext('2d'),k=Math.max(W/im.width,H/im.height),w=im.width*k,h=im.height*k;
    g.fillStyle='#fff';g.fillRect(0,0,W,H);g.drawImage(im,(W-w)/2,(H-h)/2,w,h);
    var d=c.toDataURL('image/jpeg',0.8);if(d.length>60000)d=c.toDataURL('image/jpeg',0.55);
    b.cover=d;KK.saveBooks(KK.cache.slice());if(window.toast)toast('Kapak güncellendi.');if(window.route)window.route();};
    im.src=rd.result;};rd.readAsDataURL(t.files[0]);t.value='';},true);

/* ---- Telefon bildirimi (web push) ---- */
var VAPID='BOA5oWCn9ktBe4uY7457Op1G6io4qgIDdusqCBjM_IOaiiSu-dttuUcUbx36NzdUa5BegBvFKR3L7b9vXhCFCRA';
function u8(b){var p='='.repeat((4-b.length%4)%4),s=(b+p).replace(/-/g,'+').replace(/_/g,'/'),r=atob(s),o=new Uint8Array(r.length);for(var i=0;i<r.length;i++)o[i]=r.charCodeAt(i);return o;}
function pushOK(){return 'serviceWorker' in navigator&&'PushManager' in window&&'Notification' in window;}
function pkey(){return 'kk_push_'+(KK.user?KK.user.id:'');}
async function pushSave(sub){var j=sub.toJSON();var r=await KK.sb.from('push_subs').upsert({user_id:KK.user.id,endpoint:j.endpoint,p256dh:j.keys.p256dh,auth:j.keys.auth},{onConflict:'endpoint'});if(r.error)throw r.error;try{localStorage.setItem(pkey(),'1');}catch(e){}}
async function pushOn(){try{if(!pushOK()){msg('Bu cihazda bildirim desteklenmiyor. Uygulamayı ana ekrana ekleyip oradan aç.');return;}
  try{localStorage.setItem('kk_perr','');}catch(x){}var perm=await Notification.requestPermission();if(perm!=='granted'){msg('Bildirim izni verilmedi. Telefon ayarlarından açabilirsin.');return;}
  var reg=await navigator.serviceWorker.ready;var sub=await reg.pushManager.getSubscription();if(!sub){try{sub=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:u8(VAPID)});}catch(e1){throw new Error('abonelik: '+(e1.message||e1));}}
  try{await pushSave(sub);}catch(e2){throw new Error('kayıt: '+(e2.message||e2.code||JSON.stringify(e2)));}msg('Bildirimler açıldı.');if(window.route)window.route();}catch(e){var em=String((e&&(e.message||e.code))||e).slice(0,80);try{localStorage.setItem('kk_perr',em);}catch(x){}msg('Bildirim açılamadı ('+em+'). Ayarlar sayfasında ayrıntı var.');if(window.route)window.route();}}
document.addEventListener('click',function(e){var t=e.target&&e.target.closest?e.target.closest('[data-pz="pushon"],[data-pz="pushno"],[data-pz="pushtest"]'):null;if(!t)return;e.stopImmediatePropagation();e.preventDefault();
  if(t.getAttribute('data-pz')=='pushon')pushOn();else if(t.getAttribute('data-pz')=='pushtest'){pushTest();}else{try{localStorage.setItem('kk_pushno','1');}catch(x){}if(window.route)window.route();}},true);
var _a2=window.akis;
window.akis=function(){var h=_a2();
  if(KK.on&&KK.on()&&KK.user){var done=false,no=false;try{done=!!localStorage.getItem(pkey())&&window.Notification&&Notification.permission=='granted';no=!!localStorage.getItem('kk_pushno');}catch(e){}
    if(!done&&!no){var card=pushOK()?'<div class="card" style="margin-bottom:14px;display:flex;align-items:center;gap:10px;flex-wrap:wrap"><div style="flex:1;min-width:180px"><b>🔔 Bildirimleri aç</b><div class="small">Mesaj, takip, yorum ve beğeni gelince telefonuna haber verelim.</div></div><button class="btn" data-pz="pushon">Aç</button><button class="link" data-pz="pushno">Şimdi değil</button></div>':'<div class="card small" style="margin-bottom:14px">🔔 Bildirim almak için uygulamayı ana ekrana ekleyip oradan aç.<button class="link" data-pz="pushno" style="margin-left:8px">Tamam</button></div>';
      h=h.replace(/(<div class="top">[\s\S]*?<\/div><\/div>)/,function(m){return m+card;});}}
  return h;};
/* izin verilmişse aboneliği sessizce tazele */
(function(){var n=0,t=setInterval(function(){if(++n>30){clearInterval(t);return;}if(!KK.on||!KK.on()||!KK.user||!pushOK())return;clearInterval(t);
  if(Notification.permission!='granted')return;navigator.serviceWorker.ready.then(function(r){return r.pushManager.getSubscription();}).then(function(s){if(s)return pushSave(s);}).catch(function(){});},2500);})();

async function pushTest(){try{var r=await navigator.serviceWorker.ready;await r.showNotification('Kırmızı Kurdele',{body:'Bildirimler bu cihazda çalışıyor.',icon:'icon-192.png'});}catch(e){msg('Test bildirimi gösterilemedi: '+String(e.message||e).slice(0,60));}}
var _ay2=window.ayarlar;
window.ayarlar=function(){var h=_ay2();if(!(KK.on&&KK.on()&&KK.user))return h;
  var perm=window.Notification?Notification.permission:'yok',sa=(window.navigator.standalone===true)||(window.matchMedia&&matchMedia('(display-mode: standalone)').matches),er='';try{er=localStorage.getItem('kk_perr')||'';}catch(e){}
  var dur={granted:'İzin verildi',denied:'İzin reddedilmiş',default:'Henüz izin istenmedi',yok:'Bu tarayıcıda desteklenmiyor'}[perm]||perm;
  var c='<div class="card" style="margin-top:14px"><h3 style="font-size:17px;margin-bottom:6px">🔔 Bildirimler</h3><div class="small">Durum: <b>'+dur+'</b> · Ana ekran uygulaması: <b>'+(sa?'evet':'hayır')+'</b>'+(er?'<br>Son hata: '+E(er):'')+'</div><div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px"><button class="btn" data-pz="pushon">Bildirimleri aç</button><button class="btn ghost" data-pz="pushtest">Test bildirimi</button></div>'+(perm=='denied'?'<div class="small" style="margin-top:8px">İzin reddedilmiş. iPhone: Ayarlar → Bildirimler → Kırmızı Kurdele → Bildirimlere İzin Ver.</div>':'')+(!sa?'<div class="small" style="margin-top:8px">Bildirim için uygulamayı Safari’den ana ekrana ekleyip oradan açmalısın.</div>':'')+'</div>';
  return h+c;};
})();
