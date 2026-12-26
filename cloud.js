/* Kırmızı Kurdele — bulut katmanı: herkesin gördüğü veriler (Supabase) */
(function(){
'use strict';
var KK=window.KK;if(!KK)return;
var C={t:0,names:{},profiles:[],likes:[],saves:[],comments:[],follows:[],clubs:[],members:[],cols:[],items:[],events:[],reps:[],set:{},join:[],chal:[],msgs:[],notes:[],books:[],favs:[],savedPosts:[]};
var UI={ct:null,chat:null,et:'ortak',busy:false,img:''};
var PAL=['#1F3A93','#8B2635','#2F5D50','#6B4E2E','#5B3A8C','#2B6A8F','#9A4A1F'];
function $$(i){return document.getElementById(i);}
function E(s){return esc(String(s==null?'':s));}
function A(s){return E(s).replace(/"/g,'&quot;');}
function me(){return KK.user&&KK.user.id;}
function on(){return !!(KK.on&&KK.on()&&KK.user);}
function nm(id){return C.names[id]||'Okur';}
function mutual(id){var m=me();return C.follows.some(function(f){return f.follower==m&&f.followee==id;})&&C.follows.some(function(f){return f.follower==id&&f.followee==m;});}
var NOMSG='<span class="small" style="max-width:150px">Mesaj için karşılıklı takip gerekir</span>';
function myClubs(){return C.clubs.filter(function(c){return C.members.some(function(x){return x.club_id==c.id&&x.user_id==me();});});}
function askTarget(){return new Promise(function(res){
  if(window.__kkTarget!==undefined){var t0=window.__kkTarget;window.__kkTarget=undefined;return res(t0);}
  var cl=myClubs();if(!cl.length)return res(null);
  var d=document.createElement('div');d.style.cssText='position:fixed;inset:0;z-index:99998;background:rgba(0,0,0,.4);display:flex;align-items:flex-end;justify-content:center';
  d.innerHTML='<div class="card" style="width:100%;max-width:480px;margin:0;border-radius:16px 16px 0 0"><h3 style="font-size:17px;margin-bottom:10px">Nerede paylaşılsın?</h3><button class="btn" data-t="0" style="width:100%;margin-bottom:8px">🌍 Herkes</button>'+cl.map(function(c){return '<button class="btn ghost" data-t="'+c.id+'" style="width:100%;margin-bottom:8px">👥 '+E(c.name)+'</button>';}).join('')+'</div>';
  d.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-t]');if(!b)return;d.remove();res(+b.getAttribute('data-t')||null);});
  document.body.appendChild(d);});}
var wrapT=setInterval(function(){if(!(window.KK&&KK.sb&&KK.sb.functions&&KK.sb.functions.invoke))return;clearInterval(wrapT);
  var real=KK.sb.functions,o=real.invoke.bind(real),w=Object.create(real);
  w.invoke=async function(name,opt){
    if(name=='gonderi-ekle'||name=='paylasim-ekle'){var t=await askTarget();var re=null;try{re=await KK.sb.rpc('set_post_club',{c:t});}catch(e){re={error:e};}
      if(t&&re&&re.error){toast('Kulüpte paylaşılamadı. Biraz sonra tekrar dene.');return {data:null,error:{message:'kulup'}};}}
    return o(name,opt);};
  Object.defineProperty(KK.sb,'functions',{configurable:true,get:function(){return w;}});},400);
var BT=[[1000,'👑','Kütüphane'],[500,'🏆','Usta okur'],[100,'🏅','Kitap kurdu'],[50,'📚','Kitapsever'],[10,'📗','Okur'],[1,'🔖','İlk kitap']];
function topB(id){var n=C.books.filter(function(b){return b.user_id==id&&b.shelf=='okudum';}).length;for(var i=0;i<BT.length;i++)if(n>=BT[i][0])return {i:BT[i][1],t:BT[i][2]};return null;}
window.__kkMe=me;window.__kkClub=function(){var k=myClubs()[0];return k?k.name:'';};window.__kkFc=function(){var m=me();return [C.follows.filter(function(x){return x.followee==m;}).length,C.follows.filter(function(x){return x.follower==m;}).length];};window.__kkTopB=function(n){for(var i=0;i<BT.length;i++)if(n>=BT[i][0])return {i:BT[i][1],t:BT[i][2]};return null;};
function NL(id,t){var tb=topB(id);return '<button class="link" data-c="rpgo" data-v="'+id+'" style="font:inherit;font-weight:700;padding:0;text-decoration:none;color:inherit;text-align:left">'+E(t||nm(id))+'</button>'+(tb?'<span title="'+tb.t+'" style="font-size:13px"> '+tb.i+'</span>':'');}
var BR=[];function breg(t,a){var k=t+'|'+(a||''),i=-1;BR.forEach(function(x,j){if(x.k==k)i=j;});if(i<0){BR.push({k:k,t:t,a:a||''});i=BR.length-1;}return i;}
window.__kkBk=breg;
function BA(t,a){return ' data-c="bkgo" data-v="'+breg(t,a)+'" style="cursor:pointer"';}
function hash(){return (location.hash||'').replace('#','');}
function hcol(t){var h=0;t=String(t||'');for(var i=0;i<t.length;i++)h=(h*31+t.charCodeAt(i))>>>0;return PAL[h%PAL.length];}
function cv(t,a){var u=window.__kkCovFor?window.__kkCovFor(t,a):'';if(u)return '<img class="cv" src="'+A(u)+'" alt="" data-t="'+A(t)+'" loading="lazy" style="object-fit:cover;padding:0;background:'+hcol(t)+'">';return '<div class="cv" style="background:'+hcol(t)+'">'+E(t)+'</div>';}
function top2(t){return '<div class="top"><img src="logo.png" alt=""><div><h1>'+t+'</h1><p class="small kurum"></p></div></div>';}
function ago(iso){var d=(Date.now()-Date.parse(iso))/1000;if(isNaN(d))return '';if(d<60)return 'şimdi';if(d<3600)return Math.floor(d/60)+' dk önce';if(d<86400)return Math.floor(d/3600)+' sa önce';return Math.floor(d/86400)+' gün önce';}
function av(n,i,uid){var lk=uid&&uid!=me()?' data-c="rpgo" data-v="'+uid+'" style="cursor:pointer"':'';var a=uid&&C.av&&C.av[uid];if(a&&/^data:image\/jpeg;base64,/.test(a))return '<span class="avw"'+lk+'><div class="av" style="padding:0;overflow:hidden;position:relative"><img src="'+a+'" alt="" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;border-radius:50%"></div></span>';return '<span class="avw"'+lk+'><div class="av'+(i%2?' r':'')+'">'+E(String(n||'?').charAt(0))+'</div></span>';}
function isAdmin(){return true;}
function isAdminOld(){var p=C.profiles.slice().sort(function(a,b){return a.created_at<b.created_at?-1:1;})[0];return !!(p&&p.id==me());}
function myBooks(){return C.books.filter(function(b){return b.user_id==me();});}
function empty(t){return '<div class="card small">'+t+'</div>';}

/* ---------- veri çekme ---------- */
function q(p){return p.then(function(r){return r.error?[]:(r.data||[]);},function(){return [];});}
async function pull(){
  if(!on())return;var s=KK.sb;
  var R=await Promise.all([
    q(s.from('profiles').select('id,display_name,goal,created_at,avatar')),
    q(s.from('post_likes').select('post_id,user_id')),
    q(s.from('post_saves').select('post_id')),
    q(s.from('comments').select('id,post_id,user_id,body,created_at').order('created_at')),
    q(s.from('follows').select('follower,followee')),
    q(s.from('clubs').select('id,name,description,owner,created_at').order('created_at',{ascending:false})),
    q(s.from('club_members').select('club_id,user_id')),
    q(s.from('collections').select('id,user_id,name').order('created_at',{ascending:false}).limit(100)),
    q(s.from('collection_items').select('collection_id,book_id')),
    q(s.from('events').select('id,user_id,title,event_date,note').order('event_date')),
    q(s.from('event_reports').select('id,user_id,title,body,img,created_at').order('created_at',{ascending:false}).limit(30)),
    q(s.from('settings').select('key,value')),
    q(s.from('ortak_join').select('user_id')),
    q(s.from('user_chal').select('key')),
    q(s.from('messages').select('id,from_id,to_id,body,created_at,read').order('created_at')),
    q(s.from('notifications').select('id,text,created_at,read').order('created_at',{ascending:false}).limit(40)),
    q(s.from('books').select('id,user_id,title,author,genre,shelf,rating,review,created_at,cover')),
    q(s.from('book_favs').select('book_id'))
  ]);
  C.profiles=R[0];C.names={};C.av={};R[0].forEach(function(p){C.names[p.id]=p.display_name;if(p.avatar)C.av[p.id]=p.avatar;});
  C.likes=R[1];C.saves=R[2];C.comments=R[3];C.follows=R[4];C.clubs=R[5];C.members=R[6];C.cols=R[7];C.items=R[8];
  C.events=R[9];C.reps=R[10];C.set={};R[11].forEach(function(x){C.set[x.key]=x.value;});C.join=R[12];C.chal=R[13].map(function(x){return x.key;});
  C.msgs=R[14];C.notes=R[15];C.books=R[16];C.favs=R[17].map(function(x){return x.book_id;});
  var ids=C.saves.map(function(x){return x.post_id;});C.savedPosts=[];
  if(ids.length){var pr=await q(s.from('posts').select('id,user_id,body,created_at').in('id',ids).eq('status','published'));C.savedPosts=pr;}
  if(typeof C.set.kurum=='string'&&C.set.kurum){S.kurum=C.set.kurum;}
  try{localStorage.setItem('kk_cols',JSON.stringify(C.cols.filter(function(c){return c.user_id==me();}).map(function(c){return{id:String(c.id),n:c.name,b:[]};})));
    localStorage.setItem('kk_rep',JSON.stringify(C.reps.filter(function(r){return r.user_id==me();}).map(function(r){return{id:r.id,t:r.title,x:r.body,d:r.created_at};})));
    localStorage.setItem('kk_paylas',String(((S.posts&&S.posts.own)||[]).filter(function(p){return p.uid==me();}).length));}catch(e){}
  C.t=Date.now();setTimeout(kkFill,1200);
}
async function fn(kind,fields){
  var r=await KK.sb.functions.invoke('gonderi-ekle',{body:{kind:kind,fields:fields}});
  var d=r.data;if(r.error&&r.error.context&&r.error.context.json){try{d=await r.error.context.json();}catch(e){}}
  if(!d||d.error)throw new Error('x');
  if(d.status=='rejected'){toast('Yayınlanmadı: '+(d.reason||'topluluk kurallarına uygun değil')+'.');return null;}
  return d;
}
async function op(p,msg){try{var r=await p;if(r&&r.error)throw r.error;return r||true;}catch(e){toast(msg||'İşlem tamamlanamadı. Biraz sonra tekrar dene.');return null;}}
async function sync(){await pull();draw();}

/* ---------- gönderi ---------- */
var oldPost=window.postHTML;
window.postHTML=function(p,i){
  if(!on()||!p.pid)return oldPost?oldPost(p,i):'';
  var pid=p.pid,n=C.likes.filter(function(l){return l.post_id==pid;}).length;
  var liked=C.likes.some(function(l){return l.post_id==pid&&l.user_id==me();});
  var saved=C.saves.some(function(x){return x.post_id==pid;});
  var cm=C.comments.filter(function(c){return c.post_id==pid;});
  var h='<article class="card post"><div class="ph">'+av(p.n,i,p.uid)+'<div><b>'+NL(p.uid,p.n)+'</b><span class="small">'+E(p.t)+'</span></div></div>'+(p.cl?'<div style="margin:2px 0 6px"><span style="display:inline-block;font-size:10.5px;line-height:1.3;padding:1px 7px;border-radius:9px;background:#F4F5FA;color:#8E96B8;border:1px solid #E6E8F2;cursor:default">'+E((C.clubs.filter(function(c){return c.id==p.cl;})[0]||{}).name||'Kulüp')+' kulübünde</span></div>':'')+(window.__pzCard&&p.k&&p.k!='ileti'?window.__pzCard(p):'<div>'+E(p.x)+'</div>')+(p.im&&/^data:image\/jpeg;base64,/.test(p.im)?'<img src="'+p.im+'" alt="" loading="lazy" style="max-width:100%;border-radius:8px;margin-top:8px">':'')
   +'<div class="acts"><button data-c="like" data-v="'+pid+'" class="'+(liked?'on':'')+'">♥ '+n+'</button><button data-c="cm" data-v="'+pid+'" class="'+(UI.ct==pid?'on':'')+'">Yorum'+(cm.length?' '+cm.length:'')+'</button><button data-c="save" data-v="'+pid+'" class="'+(saved?'on':'')+'">Kaydet</button>'+(p.uid==me()?'<button data-c="pdel" data-v="'+pid+'" style="color:#8B2635">Sil</button>':'')+'<button class="sp" data-x="rep" data-v="'+i+'"'+(p.uid==me()?' hidden':'')+'>Şikâyet et</button></div>';
  if(UI.ct==pid){
    h+='<div style="margin-top:10px;border-top:1px solid var(--line,#e6dfc8);padding-top:10px">';
    h+=cm.length?cm.map(function(c){return '<div style="margin-bottom:8px"><b>'+NL(c.user_id)+'</b> <span class="small">'+ago(c.created_at)+'</span>'+((c.user_id==me()||p.uid==me())?' <button class="link" data-c="cdel" data-v="'+c.id+'">Sil</button>':'')+'<div>'+E(c.body)+'</div></div>';}).join(''):'<div class="small" style="margin-bottom:8px">Henüz yorum yok.</div>';
    h+='<div style="display:flex;gap:8px"><input type="text" id="ci_'+pid+'" maxlength="500" placeholder="Yorum yaz…"><button class="btn" data-c="csend" data-v="'+pid+'">Gönder</button></div></div>';
  }
  return h+'</article>';
};

/* ---------- sayfalar ---------- */
function clubPage(id){
  var c=C.clubs.filter(function(x){return x.id==id;})[0];if(!c){UI.cl=null;return clubs();}
  var ms=C.members.filter(function(x){return x.club_id==id;}),mine=ms.some(function(x){return x.user_id==me();});
  var h=top2(E(c.name))+'<button class="link" data-c="clubback" style="margin-bottom:10px">← Kulüplere dön</button><div class="card"><h3 style="font-size:18px">'+E(c.name)+'</h3>'+(c.description?'<div style="margin-top:4px">'+E(c.description)+'</div>':'')+'<div class="small" style="margin-top:6px">'+ms.length+' üye · kuran '+NL(c.owner)+'</div><div style="margin-top:10px"><button class="btn'+(mine?' ghost':'')+'" data-c="club" data-v="'+c.id+'">'+(mine?'Üyesin (ayrıl)':'Katıl')+'</button></div></div>';
  h+='<h3 style="font-size:16px;margin:14px 0 8px">Üyeler ('+ms.length+')</h3>'+(ms.length?ms.map(function(x,i){return '<div class="card" style="margin-bottom:8px;display:flex;align-items:center;gap:12px">'+av(nm(x.user_id),i,x.user_id)+'<div style="flex:1">'+NL(x.user_id)+(x.user_id==c.owner?' <span class="small">· kurucu</span>':'')+'</div></div>';}).join(''):empty('Henüz üye yok.'));
  if(mine){h+='<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px"><button class="btn ghost" data-pz="open" data-v="inceleme" data-club="'+c.id+'">✍️ İnceleme Yaz</button><button class="btn ghost" data-pz="open" data-v="alinti" data-club="'+c.id+'">❝ Alıntı Paylaş</button><button class="btn ghost" data-pz="open" data-v="okuma" data-club="'+c.id+'">📖 Okuma Kaydet</button></div><div class="card" style="margin-top:12px"><h3 style="font-size:16px;margin-bottom:8px">Kulübe paylaş</h3><textarea id="clpost" maxlength="1000" placeholder="Kulüp üyeleriyle bir şey paylaş…"></textarea><div style="text-align:right;margin-top:8px"><button class="btn" data-c="clpub" data-v="'+c.id+'">Paylaş</button></div></div>';}
  var cps=((S.posts&&S.posts.own)||[]).map(function(x,i){return [x,i];}).filter(function(x){return x[0].cl==id;});
  if(cps.length)h+='<h3 style="font-size:16px;margin:14px 0 8px">Kulüp paylaşımları</h3>'+cps.map(function(x){return window.postHTML(x[0],x[1]);}).join('');
  else if(mine)h+=empty('Henüz kulüp paylaşımı yok. İlk paylaşımı sen yap.');
  var inv=C.profiles.filter(function(p){return p.id!=me()&&!ms.some(function(x){return x.user_id==p.id;})&&mutual(p.id);});
  if(mine)h+='<h3 style="font-size:16px;margin:14px 0 8px">Okur davet et</h3>'+(inv.length?inv.map(function(p,i){return '<div class="card" style="margin-bottom:8px;display:flex;align-items:center;gap:12px">'+av(p.display_name,i,p.id)+'<div style="flex:1">'+NL(p.id,p.display_name)+'</div><button class="btn ghost" data-c="clubinv" data-v="'+p.id+'">Davet et</button></div>';}).join(''):empty('Davet için önce okurlarla karşılıklı takipleşmen gerekir.'));
  return h;
}
function clubs(){
  if(UI.cl)return clubPage(UI.cl);
  var h=top2('Kulüpler')+'<div class="card"><h3 style="font-size:17px;margin-bottom:8px">Kulüp kur</h3><div class="fld"><input type="text" id="cl_n" maxlength="60" placeholder="Kulüp adı"></div><div class="fld"><input type="text" id="cl_d" maxlength="200" placeholder="Kısa açıklama"></div><button class="btn" data-c="clubnew">Kulübü kur</button></div><div style="margin-top:12px">';
  h+=C.clubs.length?C.clubs.map(function(c){var n=C.members.filter(function(m){return m.club_id==c.id;}).length,mine=C.members.some(function(m){return m.club_id==c.id&&m.user_id==me();});
    return '<div class="card" style="margin-bottom:10px;display:flex;align-items:center;gap:12px"><div style="flex:1;cursor:pointer" data-c="clubgo" data-v="'+c.id+'"><b>'+E(c.name)+' ›</b><div class="small">'+E(c.description)+(c.description?' · ':'')+n+' üye · kuran '+NL(c.owner)+'</div></div><button class="btn'+(mine?' ghost':'')+'" data-c="club" data-v="'+c.id+'">'+(mine?'Üyesin':'Katıl')+'</button>'+(c.owner==me()?'<button class="link" data-c="clubdel" data-v="'+c.id+'">Sil</button>':'')+'</div>';}).join(''):empty('Henüz kulüp yok. İlk kulübü sen kur.');
  return h+'</div>';
}
var GBK='AIzaSyD1wMEFzDxt9Mzvv_UJwz8Ww8hRoUaJx2Q';C.cov=C.cov||{};C.covT=C.covT||{};
function fillCovers(list){var need=list.filter(function(b){return !b.cover&&!C.cov[b.id]&&!C.covT[b.id];}).slice(0,12);if(!need.length)return;
  need.forEach(function(b){C.covT[b.id]=1;});
  Promise.all(need.map(function(b){return fetch('https://www.googleapis.com/books/v1/volumes?maxResults=3&key='+GBK+'&q='+encodeURIComponent('intitle:'+b.title+(b.author?' inauthor:'+String(b.author).split(',')[0]:''))).then(function(r){return r.json();}).then(function(j){var it=(j.items||[]).filter(function(i){return i.volumeInfo&&i.volumeInfo.imageLinks;})[0];if(it)C.cov[b.id]=it.volumeInfo.imageLinks.thumbnail.replace('http:','https:');}).catch(function(){});})).then(function(){if(need.some(function(b){return C.cov[b.id];})&&(UI.rp||UI.bk!=null))draw();});}
var KFR=0;
var KKC={'bülbül':'https://covers.openlibrary.org/b/id/8314147-M.jpg','taş kâğıt makas':'taskagitmakas','akhilleus\'un şarkısı':'akhilleus','yılanı öldürseler':'yilani','kya\'nın şarkı söylediği yer':'kya','orta zekâlılar cenneti':'livaneli','hamnet':'hamnet','toprak ana':'toprakana','sus ey nefsim!':'susey','bir çift yürek':'bircift','altı harfli bir tatlı':'alti'};
function kkKnown(t){var k=String(t||'').toLowerCase().replace(/[\u2019\u2018`\u00b4]/g,"'").trim(),v=KKC[k];if(!v)return '';return /^https:/.test(v)?v:'https://kirmizikurdele.github.io/kapaklar/'+v+'.jpg';}
async function kkFind(t,a){
  var kn=kkKnown(t);if(kn)return kn;
  try{var j=await (await fetch('https://www.googleapis.com/books/v1/volumes?maxResults=3&key='+GBK+'&q='+encodeURIComponent('intitle:'+t+(a?' inauthor:'+String(a).split(',')[0]:'')))).json();
    var it=(j.items||[]).filter(function(i){return i.volumeInfo&&i.volumeInfo.imageLinks;})[0];
    if(it)return it.volumeInfo.imageLinks.thumbnail.replace('http:','https:');}catch(e){}
  try{var j2=await (await fetch('https://openlibrary.org/search.json?limit=5&fields=cover_i&title='+encodeURIComponent(t)+(a?'&author='+encodeURIComponent(String(a).split(',')[0]):''))).json();
    var d=(j2.docs||[]).filter(function(x){return x.cover_i;})[0];if(d)return 'https://covers.openlibrary.org/b/id/'+d.cover_i+'-M.jpg';}catch(e){}
  return '';
}
async function kkFill(){
  if(KFR||!on())return;KFR=1;
  try{
    var m=me();
    var need=C.books.filter(function(b){return b.title&&!b.cover&&!C.cov[b.id]&&!C.covT[b.id];}).sort(function(x,y){return (y.user_id==m)-(x.user_id==m);}).slice(0,40);
    var changed=0;
    for(var i=0;i<need.length;i++){
      var b=need[i];C.covT[b.id]=1;
      var u=await kkFind(b.title,b.author);
      if(u){C.cov[b.id]=u;changed++;
        if(b.user_id==m){try{await KK.sb.from('books').update({cover:u}).eq('id',b.id);b.cover=u;}catch(e){}}
        if(changed%4==0){try{draw();}catch(e){}}}
      await new Promise(function(r){setTimeout(r,350);});
    }
    if(changed){try{draw();}catch(e){}}
  }catch(e){}
  KFR=0;
}
C.cv2=C.cv2||{};
window.__kkCovFor=function(t,a){t=String(t||'');var k=t.toLowerCase(),r='';
  C.books.forEach(function(x){if(!r&&String(x.title).toLowerCase()==k&&/^(https:|data:image\/jpeg;base64,)/.test(x.cover||''))r=x.cover;});
  (KK.cache||[]).forEach(function(x){if(!r&&String(x.t).toLowerCase()==k&&/^(https:|data:image\/jpeg;base64,)/.test(x.cover||''))r=x.cover;});
  if(r)return r;if(C.cv2[k]!==undefined)return C.cv2[k];C.cv2[k]='';
  fetch('https://www.googleapis.com/books/v1/volumes?maxResults=3&key='+GBK+'&q='+encodeURIComponent('intitle:'+t+(a?' inauthor:'+String(a).split(',')[0]:''))).then(function(r){return r.json();}).then(function(j){var it=(j.items||[]).filter(function(i){return i.volumeInfo&&i.volumeInfo.imageLinks;})[0];if(it){C.cv2[k]=it.volumeInfo.imageLinks.thumbnail.replace('http:','https:');try{draw();}catch(e){}}}).catch(function(){});
  return '';};
function bcov(b){var u0=b.cover||C.cov[b.id]||'';b={id:b.id,title:b.title,author:b.author,rating:b.rating,cover:u0};var u=b.cover&&/^(https:|data:image\/jpeg;base64,)/.test(b.cover)?b.cover:'';return '<div class="bc"'+BA(b.title,b.author)+'>'+(u?'<img class="bcv" src="'+A(u)+'" alt="" loading="lazy" style="object-fit:cover;background:'+hcol(b.title)+'">':'<div class="bcv" style="background:'+hcol(b.title)+'">'+E(b.title)+'</div>')+'<b>'+E(b.title)+'</b><span class="small">'+E(b.author||'')+'</span>'+(b.rating>0?'<span class="stars" style="color:#c9a227">'+'★'.repeat(Math.round(b.rating))+'</span>':'')+'</div>';}
function readerProfile(id){
  window.__pt=0;
  var p=C.profiles.filter(function(x){return x.id==id;})[0];if(!p){UI.rp=null;return readers();}
  var bks=C.books.filter(function(b){return b.user_id==id;}),fo=C.follows.filter(function(f){return f.followee==id;}).length,f=C.follows.some(function(x){return x.followee==id&&x.follower==me();});
  var ps=((S.posts&&S.posts.own)||[]).map(function(x,i){return [x,i];}).filter(function(x){return x[0].uid==id;});
  function pl(fn,msg){var l=ps.filter(fn);return l.length?l.map(function(x){return window.postHTML(x[0],x[1]);}).join(''):'<div class="card pfe"><h3>'+msg[0]+'</h3><p class="small">'+msg[1]+'</p></div>';}
  function rcv(b){var u0=b.cover||C.cov[b.id]||'',u=u0&&/^(https:|data:image\/jpeg;base64,)/.test(u0)?u0:'';return '<div class="cvr" style="background:'+hcol(b.title)+'">'+(u?'<img src="'+A(u)+'" alt="" loading="lazy">':'<span>'+E(b.title)+'</span>')+'</div>';}
  var SH=[['okuyorum','Okuyor'],['okuyacagim','Okuyacağı'],['okudum','Okuduğu']];
  var kit=bks.length?'<div class="gf kcase rcase"><div>'+SH.map(function(g){var l=bks.filter(function(b){return b.shelf==g[0];});return '<div class="shelf"><div class="wall"><div class="bks">'+(l.slice(0,5).map(rcv).join('')||'<span class="kem">Bu rafta henüz kitap yok</span>')+'</div><div class="plank"><b>'+g[1]+'</b><small>'+l.length+'</small></div></div><div class="sl">'+l.map(function(b){return '<div class="sli"><span>'+E(b.title)+'</span><em>'+E(b.author||'')+'</em></div>';}).join('')+'</div></div>';}).join('')+'</div></div>':empty('Henüz kitap eklememiş.');
  var tb=topB(id),okd=bks.filter(function(b){return b.shelf=='okudum';}).length;
  var tabs=['Gönderiler','Alıntılar','Okuma'].map(function(t,i){return '<button data-x="ptab" data-v="'+i+'" class="'+(i==0?'on':'')+'">'+t+'</button>';}).join('');
  var h='<div class="pfb"><video autoplay muted loop playsinline poster="kapak.jpg" src="banner.mp4"></video><button class="pfback" data-c="rpback" aria-label="Geri">←</button></div>';
  h+='<div class="top pft">'+av(p.display_name,0,p.id)+'<div><h1>'+E(p.display_name)+'</h1>'+(tb?'<p class="small" style="margin:2px 0">'+tb.i+' '+tb.t+'</p>':'')+'</div></div>';
  h+='<div class="pfs"><div><b>'+ps.length+'</b><span>Gönderi</span></div><div><b>'+bks.length+'</b><span>Kitap</span></div><div><b>'+fo+'</b><span>Takipçi</span></div></div>';
  if(id!=me())h+='<div class="pfa">'+(mutual(id)?'<button class="btn ghost" data-c="dm" data-v="'+id+'">Mesaj</button>':NOMSG)+'<button class="btn'+(f?' ghost':'')+'" data-c="fol" data-v="'+id+'">'+(f?'Takipte':'Takip et')+'</button></div>';
  h+='<div class="pftb">'+tabs+'</div>';
  h+='<div class="pfp" data-p="0">'+pl(function(){return true;},['Henüz gönderi yok','Paylaştıkça burada görünecek.'])+'</div>';
  h+='<div class="pfp" data-p="1" hidden>'+pl(function(x){return x[0].k=='alinti';},['Henüz alıntı yok','Paylaştığı alıntılar burada görünecek.'])+'</div>';
  h+='<div class="pfp" data-p="2" hidden>'+kit+(p.goal?'<div class="card" style="margin-top:12px"><b>2026 okuma hedefi</b><div class="small">'+okd+' / '+E(p.goal)+' kitap</div></div>':'')+'</div>';
  return h;
}
function bookView(r){
  var key=function(b){return (b.title+'|'+(b.author||'')).toLowerCase();},k=key({title:r.t,author:r.a});
  var bs=C.books.filter(function(b){return key(b)==k;}),cov='';
  bs.forEach(function(b){if(!cov&&b.cover)cov=b.cover;});if(!cov&&bs.length&&C.cov[bs[0].id])cov=C.cov[bs[0].id];
  var mineB=bs.some(function(b){return b.user_id==me();}),SLb={okudum:'Okudu',okuyorum:'Okuyor',okuyacagim:'Okuyacak'};
  var h=top2(E(r.t))+'<button class="link" data-c="bkback" style="margin-bottom:10px">← Geri</button><div class="card" style="display:flex;gap:14px;align-items:flex-start"><div style="width:110px;flex:none">'+bcov({id:bs[0]?bs[0].id:0,title:r.t,author:'',cover:cov}).replace(/<b>.*?<\/b>/,'')+'</div><div style="flex:1;min-width:0"><h2 style="font-size:20px">'+E(r.t)+'</h2><div class="small">'+E(r.a||'Yazar belirtilmemiş')+(bs[0]&&bs[0].genre?' · '+E(bs[0].genre):'')+'</div><div class="small" style="margin-top:6px">'+bs.length+' okur</div>'+(mineB?'':'<button class="btn" data-c="bkadd" style="margin-top:10px">Okuyacaklarıma ekle</button>')+'</div></div>';
  if(bs.length)h+='<h3 style="font-size:16px;margin:14px 0 8px">Okuyanlar</h3>'+bs.map(function(b){return '<div class="card" style="margin-bottom:8px">'+NL(b.user_id)+' <span class="small">· '+(SLb[b.shelf]||'')+(b.rating>0?' · '+'★'.repeat(Math.round(b.rating)):'')+'</span>'+(b.review?'<div style="margin-top:4px">'+E(b.review)+'</div>':'')+'</div>';}).join('');
  var ps=((S.posts&&S.posts.own)||[]).map(function(x,i){return [x,i];}).filter(function(x){return x[0].bt==r.t&&x[0].k&&x[0].k!='ileti';});
  if(ps.length)h+='<h3 style="font-size:16px;margin:14px 0 8px">Paylaşımlar</h3>'+ps.map(function(x){return window.postHTML(x[0],x[1]);}).join('');
  setTimeout(function(){fillCovers(bs);},0);
  return h;
}
function readers(){
  if(UI.bk!=null&&BR[UI.bk])return bookView(BR[UI.bk]);
  if(UI.rp)return readerProfile(UI.rp);
  var ps=C.profiles.filter(function(p){return p.id!=me();});
  return top2('Okurlar')+(ps.length?ps.map(function(p,i){var bk=C.books.filter(function(b){return b.user_id==p.id;}).length,fo=C.follows.filter(function(f){return f.followee==p.id;}).length,f=C.follows.some(function(x){return x.followee==p.id&&x.follower==me();});
    return '<div class="card" style="margin-bottom:10px;display:flex;align-items:center;gap:12px;flex-wrap:wrap"><button data-c="rp" data-v="'+p.id+'" style="display:flex;align-items:center;gap:12px;flex:1 1 190px;min-width:0;text-align:left;background:none;border:0;padding:0;cursor:pointer;font:inherit;color:inherit">'+av(p.display_name,i,p.id)+'<div style="flex:1;min-width:0"><b>'+E(p.display_name)+'</b><div class="small">'+bk+' kitap · '+fo+' takipçi · profili gör</div></div></button>'+(mutual(p.id)?'<button class="btn ghost" data-c="dm" data-v="'+p.id+'">Mesaj</button>':'')+'<button class="btn'+(f?' ghost':'')+'" data-c="fol" data-v="'+p.id+'">'+(f?'Takipte':'Takip et')+'</button></div>';}).join(''):empty('Henüz başka okur yok. Arkadaşlarını davet et.'));
}
function collectionsPage(){
  var mine=C.cols.filter(function(c){return c.user_id==me();}),bs=myBooks();
  var h=top2('Koleksiyonlar')+'<div class="card"><div style="display:flex;gap:8px"><input type="text" id="cn" maxlength="60" placeholder="Koleksiyon adı…"><button class="btn" data-c="colnew" style="white-space:nowrap">Oluştur</button></div></div>';
  h+=mine.map(function(c){var its=C.items.filter(function(x){return x.collection_id==c.id;}).map(function(x){return bs.filter(function(b){return b.id==x.book_id;})[0];}).filter(Boolean);
    var rest=bs.filter(function(b){return !its.some(function(x){return x.id==b.id;});});
    return '<div class="card" style="margin-top:12px"><div style="display:flex;justify-content:space-between"><h3 style="font-size:17px">'+E(c.name)+'</h3><button class="link" data-c="coldel" data-v="'+c.id+'">Sil</button></div>'
     +(its.length?its.map(function(b){return '<div class="bk">'+cv(b.title)+'<div style="flex:1"><b>'+E(b.title)+'</b><div class="small">'+E(b.author)+'</div></div><button class="link" data-c="colrm" data-v="'+c.id+'" data-w="'+b.id+'">Çıkar</button></div>';}).join(''):'<div class="small">Henüz kitap yok.</div>')
     +(rest.length?'<div style="display:flex;gap:8px;margin-top:10px"><select id="cs_'+c.id+'">'+rest.map(function(b){return '<option value="'+b.id+'">'+E(b.title)+'</option>';}).join('')+'</select><button class="btn ghost" data-c="coladd" data-v="'+c.id+'">Ekle</button></div>':'')+'</div>';}).join('');
  if(!mine.length)h+='<div class="card small" style="margin-top:12px">Henüz koleksiyonun yok. Oluşturduğun koleksiyonları herkes görebilir.</div>';
  var oth=C.cols.filter(function(c){return c.user_id!=me();});
  if(oth.length){h+='<h3 style="font-size:17px;margin:18px 0 6px">Diğer okurların koleksiyonları</h3>'+oth.map(function(c){var its=C.items.filter(function(x){return x.collection_id==c.id;}).map(function(x){return C.books.filter(function(b){return b.id==x.book_id;})[0];}).filter(Boolean);
    return '<div class="card" style="margin-bottom:10px"><b>'+E(c.name)+'</b> <span class="small">· '+NL(c.user_id)+'</span>'+(its.length?its.map(function(b){return '<div class="bk"'+BA(b.title,b.author)+'>'+cv(b.title)+'<div style="flex:1"><b>'+E(b.title)+'</b><div class="small">'+E(b.author||'')+'</div></div></div>';}).join(''):'<div class="small">Henüz kitap yok.</div>')+'</div>';}).join('');}
  return h;
}
function discover(){
  var g={};C.books.forEach(function(b){var k=(b.title+'|'+(b.author||'')).toLowerCase();(g[k]=g[k]||{t:b.title,a:b.author,g:b.genre,n:0,u:{}});if(!g[k].u[b.user_id]){g[k].u[b.user_id]=1;g[k].n++;}});
  var l=Object.keys(g).map(function(k){return g[k];}).sort(function(a,b){return b.n-a.n;}).slice(0,12);C.disc=l;
  return top2('Kitap Keşifleri')+(l.length?l.map(function(d,i){return '<div class="bk"'+BA(d.t,d.a)+'>'+cv(d.t,d.a)+'<div style="flex:1;min-width:0"><b>'+E(d.t)+'</b><div class="small">'+E(d.a||'')+(d.g?' · '+E(d.g):'')+' · '+d.n+' okur</div></div><button class="btn ghost" data-c="kes" data-v="'+i+'">Okuyacağım</button></div>';}).join(''):empty('Henüz kimse kitap eklemedi. Kitaplar sayfasından ilk kitabı ekle.'));
}
function stories(){
  var l=C.books.filter(function(b){return b.review&&b.user_id!=me();}).sort(function(a,b){return a.created_at<b.created_at?1:-1;}).slice(0,15);
  return top2('Hikâyeler')+'<p style="margin:0 0 10px">Okurların kitaplar hakkındaki kısa yorumları.</p>'+(l.length?l.map(function(b){return '<div class="card" style="margin-bottom:10px"><b>'+E(b.title)+'</b> <span class="small">'+E(b.author||'')+'</span><div style="margin:6px 0">'+E(b.review)+'</div><div class="small">'+E(nm(b.user_id))+' · '+ago(b.created_at)+'</div></div>';}).join(''):empty('Henüz yorum yok. Bir kitabına yorum yazan ilk kişi sen ol.'))+'<button class="btn ghost" data-go="kitaplar">Kitaplığıma git</button>';
}
function explore(){
  var ps=((S.posts&&S.posts.own)||[]).map(function(p){var n=C.likes.filter(function(l){return l.post_id==p.pid;}).length,c=C.comments.filter(function(x){return x.post_id==p.pid;}).length;return{p:p,s:n*2+c};}).sort(function(a,b){return b.s-a.s;}).slice(0,8);
  return top2('Keşfet')+(ps.length?ps.map(function(x){var n=C.likes.filter(function(l){return l.post_id==x.p.pid;}).length;return '<div class="card" style="margin-bottom:10px"><b>'+E(x.p.n)+'</b><div>'+E(x.p.x)+'</div><div class="small" style="margin-top:6px">♥ '+n+' · '+C.comments.filter(function(c){return c.post_id==x.p.pid;}).length+' yorum</div></div>';}).join(''):empty('Henüz gönderi yok.'));
}
function saved(){
  var h=top2('Kaydedilenler')+'<h3 style="font-size:17px;margin:6px 0">Kitaplar</h3>';
  var fb=C.books.filter(function(b){return C.favs.indexOf(b.id)>=0;});
  h+=fb.length?'<div class="grid">'+fb.map(function(b){var nid=null;(KK.cache||[]).forEach(function(x){if(KK.map[x.id]==b.id)nid=x.id;});return '<button class="bc" '+(nid?'data-go="kitap-'+nid+'"':'')+'>'+(function(){var u0=b.cover||C.cov[b.id]||'',u=/^(https:|data:image\/jpeg;base64,)/.test(u0)?u0:'';return u?'<img class="bcv" src="'+A(u)+'" alt="" loading="lazy" style="object-fit:cover;background:'+hcol(b.title)+'">':'<div class="bcv" style="background:'+hcol(b.title)+'">'+E(b.title)+'</div>';})()+'<b>'+E(b.title)+'</b></button>';}).join('')+'</div>':empty('Kaydedilen kitap yok.');
  h+='<h3 style="font-size:17px;margin:14px 0 6px">Gönderiler</h3>';
  h+=C.savedPosts.length?C.savedPosts.map(function(p){return '<div class="card" style="margin-bottom:8px"><b>'+E(nm(p.user_id))+'</b><div>'+E(p.body)+'</div><button class="link" data-c="save" data-v="'+p.id+'">Kaydı kaldır</button></div>';}).join(''):empty('Kaydedilen gönderi yok.');
  return h;
}
function noteText(t){t=String(t||'');var best=null;C.profiles.forEach(function(p){var d=p.display_name||'';if(d&&t.indexOf(d)===0&&(!best||d.length>best.display_name.length))best=p;});
  if(!best)return E(t);return '<button class="link" data-c="rpgo" data-v="'+best.id+'" style="font:inherit;font-weight:700;padding:0">'+E(best.display_name)+'</button>'+E(t.slice(best.display_name.length));}
function dayK(i){return String(i||'').slice(0,10);}
function grpL(i){var d=(Date.now()-Date.parse(i))/864e5;return d<1?'Bugün':d<7?'Bu hafta':'Daha önce';}
function notes(){
  var g=[],last=null;C.notes.forEach(function(n){var k=String(n.text||'');if(last&&last.k==k&&last.d==dayK(n.created_at)){last.c++;if(!n.read)last.un=1;}else{last={k:k,n:n,c:1,d:dayK(n.created_at),un:n.read?0:1};g.push(last);}});
  var h=top2('Bildirimler'),cur='';
  if(!g.length)h+=empty('Henüz bildirimin yok.');
  g.forEach(function(x){var lb=grpL(x.n.created_at);if(lb!=cur){cur=lb;h+='<div class="ngh">'+lb+'</div>';}
    h+='<div class="card nt">'+(x.un?'<i class="nd"></i>':'')+'<div>'+noteText(x.n.text)+(x.c>1?' <b class="nx">×'+x.c+'</b>':'')+'<small>'+ago(x.n.created_at)+'</small></div></div>';});
  if(C.notes.some(function(n){return !n.read;})&&!UI.marking){UI.marking=1;KK.sb.from('notifications').update({read:true}).eq('read',false).then(function(){UI.marking=0;C.notes.forEach(function(n){n.read=true;});},function(){UI.marking=0;});}
  return h;
}
function messages(){
  var h=top2('Mesajlar'),m=me();
  if(UI.chat){
    var th=C.msgs.filter(function(x){return (x.from_id==m&&x.to_id==UI.chat)||(x.to_id==m&&x.from_id==UI.chat);});
    h+='<button class="link" data-c="mback">← Mesajlara dön</button><div class="card" style="margin-top:10px"><b>'+NL(UI.chat)+'</b><div style="margin-top:10px;display:flex;flex-direction:column;gap:6px">'+(th.length?th.map(function(x){var mine=x.from_id==m;return '<div style="align-self:'+(mine?'flex-end':'flex-start')+';max-width:80%;background:'+(mine?'#E8EDF8':'#F6F1E0')+';padding:8px 12px;border-radius:12px"><div>'+E(x.body)+'</div><div class="small">'+ago(x.created_at)+(mine&&x.id>0?' · <button class="link" data-c="mdel" data-v="'+x.id+'">Sil</button>':'')+'</div></div>';}).join(''):'<div class="small">Henüz mesaj yok. İlk mesajı sen yaz.</div>')+'</div><div style="display:flex;gap:8px;margin-top:12px"><input type="text" id="mi" maxlength="1000" placeholder="Mesaj yaz…"><button class="btn" data-c="msend">Gönder</button></div></div>';
    if(th.some(function(x){return x.to_id==m&&!x.read;})&&!UI.rd){UI.rd=1;KK.sb.from('messages').update({read:true}).eq('to_id',m).eq('from_id',UI.chat).eq('read',false).then(function(){UI.rd=0;th.forEach(function(x){if(x.to_id==m)x.read=true;});},function(){UI.rd=0;});}
    return h;
  }
  var peers={};C.msgs.forEach(function(x){var o=x.from_id==m?x.to_id:x.from_id;(peers[o]=peers[o]||{id:o,last:x,un:0});peers[o].last=x;if(x.to_id==m&&!x.read)peers[o].un++;});
  var l=Object.keys(peers).map(function(k){return peers[k];}).sort(function(a,b){return a.last.created_at<b.last.created_at?1:-1;});
  var others=C.profiles.filter(function(p){return p.id!=m&&mutual(p.id);});
  h+='<div class="card"><div style="display:flex;gap:8px"><select id="mto">'+others.map(function(p){return '<option value="'+p.id+'">'+E(p.display_name)+'</option>';}).join('')+'</select><button class="btn" data-c="mnew"'+(others.length?'':' disabled')+'>Yeni mesaj</button></div>'+(others.length?'':'<div class="small" style="margin-top:6px">Mesajlaşmak için okurlarla karşılıklı takipleşmen gerekir. Okurlar sayfasından takip et; onlar da seni takip edince yazışabilirsiniz.</div>')+'</div><div style="margin-top:12px">';
  h+=l.length?l.map(function(p,i){return '<button class="card" style="width:100%;text-align:left;margin-bottom:8px;display:flex;gap:12px;align-items:center" data-c="open" data-v="'+p.id+'">'+av(nm(p.id),i,p.id)+'<div style="flex:1;min-width:0"><b>'+E(nm(p.id))+'</b>'+(p.un?' <span class="small" style="color:#D62839">'+p.un+' yeni</span>':'')+'<div class="small" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">'+E(p.last.body)+'</div></div></button>';}).join(''):empty('Henüz mesajın yok.');
  return h+'</div>';
}
function goalOf(){var p=C.profiles.filter(function(x){return x.id==me();})[0];var g=p&&p.goal>0?p.goal:24,c=myBooks().filter(function(b){return b.shelf=='okudum';}).length;return{g:g,c:c,p:Math.min(100,Math.round(c*100/g))};}
var CHAL=[['m1','Bu ay 2 kitap bitir'],['m2','Daha önce okumadığın bir türden kitap oku'],['m3','Bir kitap için kısa yorum yaz'],['m4','Bir meslektaşına kitap öner']];
function events(){
  var h=top2('Okuma Etkinlikleri')+'<div class="tabs">'+[['ortak','Ortak Okuma'],['hedef','Hedef ve Meydan Okuma'],['takvim','Takvim'],['rapor','Etkinlik Raporları']].map(function(t){return '<button class="chip'+(UI.et==t[0]?' on':'')+'" data-c="et" data-v="'+t[0]+'">'+t[1]+'</button>';}).join('')+'</div>';
  if(UI.et=='ortak'){var o=C.set.ortak,j=C.join.some(function(x){return x.user_id==me();});
    h+='<div class="card"><h3 style="font-size:17px">Bu ayın ortak kitabı</h3>'+(o&&o.t?'<div class="bk" '+BA(o.t,o.a).replace('style="cursor:pointer"','style="margin-top:8px;cursor:pointer"')+'>'+cv(o.t)+'<div><b>'+E(o.t)+'</b><div class="small">'+E(o.a||'')+'</div><div class="small">'+C.join.length+' öğretmen okuyor</div></div></div><div style="margin-top:10px"><button class="btn'+(j?' ghost':'')+'" data-c="oj">'+(j?'Katıldım ✓':'Ben de okuyorum')+'</button></div>':'<div class="small" style="margin-top:6px">Henüz ortak kitap seçilmedi.</div>')+'</div>';
    if(isAdmin())h+='<div class="card" style="margin-top:12px"><h3 style="font-size:17px;margin-bottom:8px">Ortak kitabı değiştir</h3><div class="fld"><input type="text" id="o_t" maxlength="80" placeholder="Kitap adı"></div><div class="fld"><input type="text" id="o_a" maxlength="80" placeholder="Yazar"></div><button class="btn" data-c="osave">Kaydet</button></div>';}
  else if(UI.et=='hedef'){var gi=goalOf();
    h+='<div class="card"><h3 style="font-size:17px">Yıllık okuma hedefim</h3><div class="bar"><i style="width:'+gi.p+'%"></i></div><div class="small">'+gi.c+' / '+gi.g+' kitap · %'+gi.p+'</div><div style="display:flex;gap:8px;margin-top:10px"><input type="text" id="g_n" value="'+gi.g+'" inputmode="numeric" style="max-width:100px"><button class="btn" data-c="goal">Hedefi kaydet</button></div></div>';
    h+='<div class="card" style="margin-top:12px"><h3 style="font-size:17px;margin-bottom:6px">Meydan okumalar</h3>'+CHAL.map(function(m){return '<label class="chk"><input type="checkbox" data-c="chal" data-v="'+m[0]+'"'+(C.chal.indexOf(m[0])>=0?' checked':'')+'> '+m[1]+'</label>';}).join('')+'</div>';}
  else if(UI.et=='takvim'){
    h+='<div class="card"><h3 style="font-size:17px;margin-bottom:8px">Etkinlik ekle</h3><div class="fld"><input type="text" id="e_t" maxlength="80" placeholder="Etkinlik adı (ör. Okuma saati)"></div><div class="fld2"><div><input type="date" id="e_d"></div><div><input type="text" id="e_n" maxlength="200" placeholder="Yer / not"></div></div><button class="btn" data-c="evadd">Ekle</button></div>';
    h+='<div style="margin-top:12px">'+(C.events.length?C.events.map(function(e){return '<div class="card" style="margin-bottom:8px;display:flex;justify-content:space-between;gap:8px"><div><b>'+E(e.title)+'</b><div class="small">'+E(e.event_date||'')+(e.note?' · '+E(e.note):'')+' · '+NL(e.user_id)+'</div></div>'+(e.user_id==me()?'<button class="link" data-c="evdel" data-v="'+e.id+'">Sil</button>':'')+'</div>';}).join(''):empty('Henüz etkinlik eklenmedi.'))+'</div>';}
  else{
    h+='<div class="card"><h3 style="font-size:17px;margin-bottom:8px">Etkinlik raporu</h3><div class="fld"><input type="text" id="r_t" maxlength="80" placeholder="Etkinlik adı"></div><div class="fld"><textarea id="r_x" maxlength="1500" placeholder="Neler yapıldı, kaç öğrenci/öğretmen katıldı…"></textarea></div><div class="fld"><input type="file" id="rf2" accept="image/*"></div><div id="rp2">'+(UI.img?'<img src="'+UI.img+'" alt="" style="max-width:100%;border-radius:4px;margin-bottom:8px">':'')+'</div><button class="btn" data-c="repadd">Raporu kaydet</button></div>';
    h+='<div style="margin-top:12px">'+(C.reps.length?C.reps.map(function(r){return '<div class="card" style="margin-bottom:10px"><b>'+E(r.title)+'</b><div class="small">'+E(r.created_at.slice(0,10))+' · '+NL(r.user_id)+'</div><div style="margin:6px 0;white-space:pre-wrap">'+E(r.body)+'</div>'+(r.img?'<img src="'+A(r.img)+'" alt="" style="max-width:100%;border-radius:4px">':'')+(r.user_id==me()?'<div><button class="link" data-c="repdel" data-v="'+r.id+'">Sil</button></div>':'')+'</div>';}).join(''):empty('Henüz rapor yok.'))+'</div>';}
  return h;
}
function searchHTML(t){
  t=String(t||'').trim().toLocaleLowerCase('tr');if(!t){var ps0=(S.posts&&S.posts.own)||[],nq=ps0.filter(function(p){return p.k=='alinti';}).length,sg='<div class="ngh">Popüler başlıklar</div>';
  [['Kitap alıntıları',nq+' alıntı paylaşıldı · Okurların paylaştığı bölümler','kesfet'],['Kitap Keşifleri','Topluluğun önerdiği kitaplar','kitap-kesifleri'],['Koleksiyonlar','Okurların hazırladığı listeler','koleksiyonlar']].forEach(function(r,i){sg+='<button class="tpc" data-go="'+r[2]+'"><b>'+(i+1)+'</b><div><h4>'+r[0]+'</h4><small>'+r[1]+'</small></div></button>';});
  var pp=C.profiles.filter(function(p){return p.id!=me();}).slice(0,8);
  sg+='<div class="ngh">Senin için önerilenler</div>'+(pp.length?'<div class="rcs">'+pp.map(function(p,i){var f=C.follows.some(function(x){return x.followee==p.id&&x.follower==me();});return '<div class="rcd">'+av(p.display_name,i,p.id)+'<b>'+E(String(p.display_name||'').split(' ').slice(0,2).join(' '))+'</b><button class="btn'+(f?' ghost':'')+'" data-c="fol" data-v="'+p.id+'">'+(f?'Takipte':'Takip et')+'</button></div>';}).join('')+'</div>':'<div class="small" style="padding:6px">Henüz başka okur yok.</div>');
  sg+='<div class="ngh">Daha fazla</div><div class="mgr">'+[['okurlar','Okurlar'],['kitap-kesifleri','Kitap Keşifleri'],['koleksiyonlar','Koleksiyonlar'],['etkinlikler','Okuma Etkinlikleri'],['hikayeler','Hikâyeler'],['kulupler','Kulüpler'],['kaydedilenler','Kaydedilenler']].map(function(m){return '<button data-go="'+m[0]+'">'+m[1]+'</button>';}).join('')+'</div>';
  sg+='<div class="ngh">Okuma kulüpleri</div>'+(C.clubs.length?C.clubs.slice(0,4).map(function(k){return '<button class="tpc" data-go="kulupler"><b>★</b><div><h4>'+E(k.name)+'</h4><small>'+E(k.description||'')+'</small></div></button>';}).join(''):'<div class="small" style="padding:6px">Henüz kulüp yok.</div>');
  return sg;}var out='';
  var bs={};C.books.forEach(function(b){if((b.title+' '+(b.author||'')).toLocaleLowerCase('tr').indexOf(t)>=0)bs[(b.title+'|'+(b.author||'')).toLowerCase()]=b;});
  var bl=Object.keys(bs).slice(0,10).map(function(k){return bs[k];});
  var ps=C.profiles.filter(function(p){return String(p.display_name).toLocaleLowerCase('tr').indexOf(t)>=0;}).slice(0,8);
  var po=((S.posts&&S.posts.own)||[]).filter(function(p){return String(p.x).toLocaleLowerCase('tr').indexOf(t)>=0;}).slice(0,8);
  var cl=C.clubs.filter(function(c){return (c.name+' '+c.description).toLocaleLowerCase('tr').indexOf(t)>=0;}).slice(0,6);
  if(bl.length)out+='<h3 style="font-size:16px;margin:10px 0 6px">Kitaplar</h3>'+bl.map(function(b){return '<div class="bk"'+BA(b.title,b.author)+'>'+cv(b.title)+'<div><b>'+E(b.title)+'</b><div class="small">'+E(b.author||'')+'</div></div></div>';}).join('');
  if(ps.length)out+='<h3 style="font-size:16px;margin:10px 0 6px">Okurlar</h3>'+ps.map(function(p){return '<div class="card" style="margin-bottom:6px">'+NL(p.id,p.display_name)+'</div>';}).join('');
  if(cl.length)out+='<h3 style="font-size:16px;margin:10px 0 6px">Kulüpler</h3>'+cl.map(function(c){return '<div class="card" style="margin-bottom:6px"><b>'+E(c.name)+'</b><div class="small">'+E(c.description)+'</div></div>';}).join('');
  if(po.length)out+='<h3 style="font-size:16px;margin:10px 0 6px">Gönderiler</h3>'+po.map(function(p){return '<div class="card" style="margin-bottom:6px"><b>'+NL(p.uid,p.n)+'</b><div>'+E(p.x)+'</div></div>';}).join('');
  return out||empty('Eşleşme bulunamadı.');
}
function search(){return top2('Ara')+'<input type="text" id="aq" placeholder="Kitap, okur, kulüp ya da gönderi ara…"><div id="ares" style="margin-top:12px"></div>';}
var PAGES={kulupler:clubs,okurlar:readers,koleksiyonlar:collectionsPage,'kitap-kesifleri':discover,hikayeler:stories,kesfet:explore,kaydedilenler:saved,bildirimler:notes,mesajlar:messages,etkinlikler:events,ara:search};

/* ---------- çizim ---------- */
function rightPanel(){
  var el=$$('right');if(!el||!on())return;var gi=goalOf(),o=C.set.ortak;var today=new Date().toISOString().slice(0,10);
  var ev=C.events.filter(function(e){return !e.event_date||e.event_date>=today;})[0];
  el.innerHTML='<div class="card"><h3 style="font-size:16px">Okuma hedefim</h3><div class="bar"><i style="width:'+gi.p+'%"></i></div><div class="small">'+gi.c+' / '+gi.g+' kitap</div></div>'
   +'<div class="card"><h3 style="font-size:16px">Bu ayın ortak kitabı</h3>'+(o&&o.t?'<div class="bk" style="margin-top:8px">'+cv(o.t)+'<div><b>'+E(o.t)+'</b><div class="small">'+C.join.length+' öğretmen okuyor</div></div></div>':'<div class="small" style="margin-top:6px">Henüz seçilmedi.</div>')+'</div>'
   +'<div class="card"><h3 style="font-size:16px">Yaklaşan etkinlik</h3>'+(ev?'<div style="margin-top:6px"><b>'+E(ev.title)+'</b><div class="small">'+E(ev.event_date||'')+(ev.note?' · '+E(ev.note):'')+'</div></div>':'<div class="small" style="margin-top:6px">Yaklaşan etkinlik yok.</div>')+'</div>';
}
var KPD=0;setInterval(function(){if(KPD&&!window.__kkDrag){KPD=0;draw();}},800);
function draw(){if(window.__kkDrag){KPD=1;return;}
  if(!on())return;var id=hash(),col=$$('col');if(!col)return;
  if(id=='akis'){var q0=$$('q'),qv=q0?q0.value:'';var mq=$$('mq');col.innerHTML=window.akis();var q1=$$('q');if(q1)q1.value=qv;}
  else if(PAGES[id]){var keep={};['aq','cl_n','cl_d','mi','e_t','e_d','e_n','r_t','r_x','cn','o_t','o_a'].forEach(function(k){var e=$$(k);if(e)keep[k]=e.value;});
    col.innerHTML=C.t?PAGES[id]():top2('Yükleniyor…');Object.keys(keep).forEach(function(k){var e=$$(k);if(e&&keep[k])e.value=keep[k];});
    if(id=='ara'&&$$('aq')){$$('ares').innerHTML=searchHTML($$('aq').value);}}
  else if(/^kitap-/.test(id)){bookTweaks();}
  else if(id=='ayarlar'){var k=$$('kurum');if(k){k.value=S.kurum||'';if(!isAdmin()){k.disabled=true;}}}
  if(id=='profil')avatarUI();
  applyKurum();rightPanel();
}
function uploadAvatar(d){toast('Fotoğraf kontrol ediliyor…');KK.sb.functions.invoke('gorsel-ekle',{body:{kind:'avatar',img:d}}).then(async function(r){var o=r.data;if(r.error&&r.error.context&&r.error.context.json){try{o=await r.error.context.json();}catch(_e){}}if(o&&o.status=='ok'){C.av=C.av||{};C.av[me()]=d;window.route();toast('Profil fotoğrafın güncellendi.');}else if(o&&o.status=='rejected'){toast(o.unchecked?'Fotoğraf şu an kontrol edilemedi, tekrar dene.':'Bu fotoğraf uygun bulunmadı.');}else toast('Fotoğraf yüklenemedi.');},function(){toast('Fotoğraf yüklenemedi.');});}
function cropAvatar(im,done){
  var P=260,base=P/Math.min(im.width,im.height),z=1,ox=0,oy=0;
  var ov=document.createElement('div');ov.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,.6);z-index:9999;display:flex;align-items:center;justify-content:center;padding:16px';
  ov.innerHTML='<div style="background:#fff;border-radius:14px;padding:16px;max-width:320px;width:100%;text-align:center"><h3 style="margin:0 0 4px">Fotoğrafı ayarla</h3><div class="small" style="margin-bottom:10px">Sürükleyerek yüzünü ortala, kaydırıcıyla yakınlaştır.</div><canvas id="cr_c" width="'+P+'" height="'+P+'" style="border-radius:50%;touch-action:none;cursor:grab;background:#eee;max-width:100%"></canvas><input type="range" id="cr_z" min="1" max="3" step="0.01" value="1" style="width:100%;margin:12px 0"><div style="display:flex;gap:8px;justify-content:center"><button type="button" class="btn ghost" id="cr_x">Vazgeç</button><button type="button" class="btn" id="cr_s">Kaydet</button></div></div>';
  document.body.appendChild(ov);
  var cv=ov.querySelector('#cr_c'),g=cv.getContext('2d');
  function clamp(){var w=im.width*base*z,h=im.height*base*z;var mx=Math.max(0,(w-P)/2),my=Math.max(0,(h-P)/2);ox=Math.max(-mx,Math.min(mx,ox));oy=Math.max(-my,Math.min(my,oy));}
  function draw0(){clamp();var w=im.width*base*z,h=im.height*base*z;g.fillStyle='#eee';g.fillRect(0,0,P,P);g.drawImage(im,(P-w)/2+ox,(P-h)/2+oy,w,h);}
  draw0();
  var drag=null;
  cv.addEventListener('pointerdown',function(e){drag={x:e.clientX,y:e.clientY,ox:ox,oy:oy};cv.setPointerCapture(e.pointerId);cv.style.cursor='grabbing';});
  cv.addEventListener('pointermove',function(e){if(!drag)return;var k=P/cv.getBoundingClientRect().width;ox=drag.ox+(e.clientX-drag.x)*k;oy=drag.oy+(e.clientY-drag.y)*k;draw0();});
  cv.addEventListener('pointerup',function(){drag=null;cv.style.cursor='grab';});
  ov.querySelector('#cr_z').addEventListener('input',function(e){z=parseFloat(e.target.value);draw0();});
  ov.querySelector('#cr_x').addEventListener('click',function(){ov.remove();});
  ov.querySelector('#cr_s').addEventListener('click',function(){var o=document.createElement('canvas');o.width=192;o.height=192;var k=192/P,w=im.width*base*z*k,h=im.height*base*z*k,x=o.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,192,192);x.drawImage(im,(192-w)/2+ox*k,(192-h)/2+oy*k,w,h);ov.remove();done(o.toDataURL('image/jpeg',0.8));});
}
function avatarUI(){var t=document.querySelector('#col .top .av');if(!t||document.getElementById('avin'))return;var a=C.av&&C.av[me()];var w=document.createElement('div');w.style.cssText='display:flex;flex-direction:column;align-items:center;gap:4px';var h=t.closest('.avw')||t;h.parentNode.insertBefore(w,h);t.style.cssText+=';padding:0;overflow:hidden;position:relative';if(a&&/^data:image\/jpeg;base64,/.test(a)){t.innerHTML='<img src="'+a+'" alt="" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;border-radius:50%">';}w.appendChild(h);var l=document.createElement('label');l.className='small avcam';l.style.cssText='cursor:pointer;color:#5A3E08;text-decoration:none;font-weight:600;font-size:12px;padding:5px 12px;border-radius:999px;border:1px solid rgba(255,255,255,.9);background:linear-gradient(180deg,rgba(255,236,170,.75),rgba(224,184,90,.4));box-shadow:0 3px 8px rgba(120,90,20,.18)';l.innerHTML='Fotoğraf değiştir<input type="file" id="avin" accept="image/*" style="display:none">';h.style.position='relative';h.appendChild(l);}
function bookTweaks(){
  var nid=+hash().replace('kitap-',''),uuid=KK.map&&KK.map[nid];if(!uuid)return;
  var f=document.querySelector('[data-x="kfav"]');if(f)f.textContent=C.favs.indexOf(uuid)>=0?'Kaydedilenlerden çıkar':'Kaydet';
  if(!$$('kcovin')){var cd=document.querySelector('#col .card');if(cd)cd.insertAdjacentHTML('beforeend','<div style="margin-top:14px"><label class="btn ghost" style="display:inline-block;cursor:pointer">🖼 Kapak ekle / değiştir<input type="file" id="kcovin" accept="image/*" style="display:none"></label></div>');}
  if(!document.querySelector('[data-c="kcoladd"]')){var mine=C.cols.filter(function(c){return c.user_id==me();});var card=document.querySelector('#col .card');
    if(mine.length&&card)card.insertAdjacentHTML('beforeend','<div style="margin-top:14px" class="small">Koleksiyona ekle:</div><div style="display:flex;gap:8px"><select id="kcol2">'+mine.map(function(c){return '<option value="'+c.id+'">'+E(c.name)+'</option>';}).join('')+'</select><button class="btn ghost" data-c="kcoladd">Ekle</button></div>');}
}
var last=0;
function enter(){
  if(!on())return;var id=hash();
  if(!(id=='akis'||PAGES[id]||id=='ayarlar'||/^kitap-/.test(id)||id=='profil')){rightPanel();return;}
  draw();
  if(Date.now()-last>3000){last=Date.now();pull().then(function(){if((id=='profil'||/^kitap-/.test(id))&&!window.__kkFirst){window.__kkFirst=1;try{R0.apply(window,[]);}catch(e){}}draw();});}
}
var R0=window.route;
window.route=function(){var r=R0.apply(this,arguments);try{enter();}catch(e){}return r;};
window.addEventListener('hashchange',function(){UI.rp=null;UI.bk=null;UI.cl=null;setTimeout(function(){try{enter();}catch(e){}},0);});
// oturum açıldığında ilk veri
var iv=setInterval(function(){if(on()){clearInterval(iv);last=0;enter();setInterval(function(){if(on()&&!document.hidden&&!UI.busy&&!document.activeElement.matches('input,textarea,select')){pull().then(draw);}},45000);}},400);

/* ---------- olaylar ---------- */
function val(i){var e=$$(i);return e?e.value.trim():'';}
function shrink(file,cb){var r=new FileReader();r.onload=function(){var im=new Image();im.onload=function(){var m=800,w=im.width,h=im.height,s=Math.min(1,m/Math.max(w,h));var c=document.createElement('canvas');c.width=Math.round(w*s);c.height=Math.round(h*s);c.getContext('2d').drawImage(im,0,0,c.width,c.height);cb(c.toDataURL('image/jpeg',0.7));};im.onerror=function(){toast('Görsel okunamadı.');};im.src=r.result;};r.readAsDataURL(file);}
async function act(a,v,el){
  var m=me();
  if(a=='rpgo'){UI.bk=null;UI.rp=v;if(hash()=='okurlar'){draw();}else{location.hash='okurlar';setTimeout(function(){UI.rp=v;draw();window.scrollTo(0,0);},60);}return;}
  if(a=='bkgo'){UI.bkFrom=hash();UI.bk=+v;if(hash()=='okurlar'){draw();window.scrollTo(0,0);}else{location.hash='okurlar';setTimeout(function(){UI.bk=+v;draw();window.scrollTo(0,0);},60);}return;}
  if(a=='bkback'){UI.bk=null;if(UI.bkFrom&&UI.bkFrom!='okurlar'){var f0=UI.bkFrom;UI.bkFrom=null;location.hash=f0;}else{draw();window.scrollTo(0,0);}return;}
  if(a=='bkadd'){var r0=BR[UI.bk],ak0=window.__kk&&window.__kk.addBook;if(r0&&ak0){var g0=(C.books.filter(function(b){return b.title==r0.t;})[0]||{}).genre||'';toast(ak0({t:r0.t,a:r0.a||'',g:g0,st:'okuyacagim'})?'Okuyacaklarına eklendi.':'Zaten kitaplığında.');setTimeout(function(){pull().then(draw);},1500);}return;}
  if(a=='rp'){UI.bk=null;UI.rp=v;draw();window.scrollTo(0,0);return;}
  if(a=='rpback'){UI.rp=null;draw();window.scrollTo(0,0);return;}
  if(a=='like'){var l=C.likes.some(function(x){return x.post_id==v&&x.user_id==m;});
    if(l){C.likes=C.likes.filter(function(x){return !(x.post_id==v&&x.user_id==m);});draw();await op(KK.sb.from('post_likes').delete().eq('post_id',v).eq('user_id',m));}
    else{C.likes.push({post_id:+v,user_id:m});draw();await op(KK.sb.from('post_likes').insert({post_id:+v}));}return;}
  if(a=='save'){var s=C.saves.some(function(x){return x.post_id==v;});
    if(s){C.saves=C.saves.filter(function(x){return x.post_id!=v;});C.savedPosts=C.savedPosts.filter(function(p){return p.id!=v;});draw();await op(KK.sb.from('post_saves').delete().eq('post_id',v).eq('user_id',m));}
    else{C.saves.push({post_id:+v});draw();await op(KK.sb.from('post_saves').insert({post_id:+v}));}return;}
  if(a=='cm'){UI.ct=UI.ct==v?null:+v;draw();return;}
  if(a=='csend'){var t=val('ci_'+v);if(!t)return;UI.busy=true;try{var d=await fn('comment',{post_id:+v,body:t});if(d){await pull();UI.ct=+v;draw();}}catch(e){toast('Yorum gönderilemedi.');}UI.busy=false;return;}
  if(a=='cdel'){C.comments=C.comments.filter(function(c){return c.id!=v;});draw();await op(KK.sb.from('comments').delete().eq('id',v));return;}
  if(a=='fol'){var f=C.follows.some(function(x){return x.followee==v&&x.follower==m;});
    if(f){C.follows=C.follows.filter(function(x){return !(x.followee==v&&x.follower==m);});draw();await op(KK.sb.from('follows').delete().eq('follower',m).eq('followee',v));}
    else{C.follows.push({follower:m,followee:v});draw();await op(KK.sb.from('follows').insert({followee:v}));}return;}
  if(a=='dm'){if(!mutual(v)){toast('Mesajlaşmak için birbirinizi takip etmelisiniz.');return;}UI.chat=v;location.hash='mesajlar';draw();return;}
  if(a=='open'){UI.chat=v;draw();return;}
  if(a=='mnew'){var to=$$('mto');if(to&&to.value&&mutual(to.value)){UI.chat=to.value;draw();}return;}
  if(a=='mback'){UI.chat=null;draw();return;}
  if(a=='msend'){var b=val('mi');if(!b||!UI.chat)return;if($$('mi'))$$('mi').value='';var tmp={id:-Date.now(),from_id:m,to_id:UI.chat,body:b,created_at:new Date().toISOString(),read:false};C.msgs.push(tmp);draw();if($$('mi'))$$('mi').value='';var r=await op(KK.sb.from('messages').insert({to_id:UI.chat,body:b}),'Mesaj gönderilemedi.');if(!r)C.msgs=C.msgs.filter(function(x){return x!==tmp;});await pull();draw();return;}
  if(a=='clpub'){var tx=val('clpost');if(!tx||UI.busy)return;UI.busy=true;window.__kkTarget=+v;try{var rr=await KK.sb.functions.invoke('gonderi-ekle',{body:{body:tx}});var dd=rr.data;if(rr.error&&rr.error.context&&rr.error.context.json){try{dd=await rr.error.context.json();}catch(_e){}}
      if(dd&&dd.status=='ok'||(dd&&dd.id&&dd.status!='rejected')){toast('Kulüpte paylaşıldı.');}else toast((dd&&dd.message)||'Paylaşılamadı. Biraz sonra tekrar dene.');}catch(e){toast('Paylaşılamadı.');}window.__kkTarget=undefined;UI.busy=false;try{await KK.refresh(true);}catch(e){}draw();return;}
  if(a=='pdel'){if(!confirm('Bu paylaşım silinsin mi?'))return;var pp=((S.posts&&S.posts.own)||[]).filter(function(x){return x.pid==v;})[0];if(!pp||pp.uid!=m)return;S.posts.own=S.posts.own.filter(function(x){return x.pid!=v;});draw();var rd=await op(KK.sb.from('posts').delete().eq('id',v),'Silinemedi.');if(rd)toast('Paylaşım silindi.');try{await KK.refresh(true);}catch(e){}draw();return;}
  if(a=='mdel'){if(!confirm('Bu mesaj silinsin mi?'))return;var keep=C.msgs.slice();C.msgs=C.msgs.filter(function(x){return x.id!=v;});draw();var rm=await op(KK.sb.from('messages').delete().eq('id',v),'Mesaj silinemedi.');if(!rm){C.msgs=keep;draw();}else toast('Mesaj silindi.');return;}
  if(a=='clubgo'){UI.cl=+v;draw();window.scrollTo(0,0);return;}
  if(a=='clubback'){UI.cl=null;draw();window.scrollTo(0,0);return;}
  if(a=='clubinv'){var c9=C.clubs.filter(function(x){return x.id==UI.cl;})[0];if(!c9)return;var r9=await op(KK.sb.from('messages').insert({to_id:v,body:'📚 Seni «'+c9.name+'» kulübüne davet ediyorum. Kulüpler sayfasından katılabilirsin.'}),'Davet gönderilemedi.');if(r9)toast('Davet mesajı gönderildi.');return;}
  if(a=='club'){var j=C.members.some(function(x){return x.club_id==v&&x.user_id==m;});
    if(j){C.members=C.members.filter(function(x){return !(x.club_id==v&&x.user_id==m);});draw();await op(KK.sb.from('club_members').delete().eq('club_id',v).eq('user_id',m));}
    else{C.members.push({club_id:+v,user_id:m});draw();await op(KK.sb.from('club_members').insert({club_id:+v}));}return;}
  if(a=='clubnew'){var n=val('cl_n');if(n.length<2){toast('Kulüp adı en az 2 karakter olmalı.');return;}UI.busy=true;
    try{var d2=await fn('club',{name:n,description:val('cl_d')});if(d2){await KK.sb.from('club_members').insert({club_id:d2.id});await pull();$$('cl_n')&&($$('cl_n').value='');$$('cl_d')&&($$('cl_d').value='');draw();toast('Kulüp kuruldu.');}}catch(e){toast('Kulüp kurulamadı. Biraz sonra tekrar dene.');}UI.busy=false;return;}
  if(a=='clubdel'){C.clubs=C.clubs.filter(function(c){return c.id!=v;});draw();await op(KK.sb.from('clubs').delete().eq('id',v));return;}
  if(a=='colnew'){var cn=val('cn');if(!cn){toast('Koleksiyon adı gerekli.');return;}UI.busy=true;try{var d6=await fn('collection',{name:cn});if(d6){$$('cn').value='';await sync();}}catch(e){toast('Koleksiyon oluşturulamadı.');}UI.busy=false;return;}
  if(a=='coldel'){await op(KK.sb.from('collections').delete().eq('id',v));await sync();return;}
  if(a=='coladd'){var sel=$$('cs_'+v);if(sel&&sel.value){await op(KK.sb.from('collection_items').insert({collection_id:+v,book_id:sel.value}));await sync();}return;}
  if(a=='colrm'){await op(KK.sb.from('collection_items').delete().eq('collection_id',v).eq('book_id',el.getAttribute('data-w')));await sync();return;}
  if(a=='kcoladd'){var nid=+hash().replace('kitap-',''),bu=KK.map&&KK.map[nid],cs=$$('kcol2');if(!bu||!cs)return;var dup=C.items.some(function(x){return x.collection_id==cs.value&&x.book_id==bu;});if(dup){toast('Zaten bu koleksiyonda.');return;}var r3=await op(KK.sb.from('collection_items').insert({collection_id:+cs.value,book_id:bu}));if(r3){await pull();toast('Koleksiyona eklendi.');}return;}
  if(a=='kes'){var d3=C.disc&&C.disc[+v];if(!d3)return;var ak=window.__kk&&window.__kk.addBook;if(ak){toast(ak({t:d3.t,a:d3.a||'',g:d3.g||'',st:'okuyacagim'})?'Okuyacaklarına eklendi.':'Zaten kitaplığında.');setTimeout(function(){pull().then(draw);},1500);}return;}
  if(a=='et'){UI.et=v;draw();return;}
  if(a=='oj'){var j2=C.join.some(function(x){return x.user_id==m;});if(j2){C.join=C.join.filter(function(x){return x.user_id!=m;});draw();await op(KK.sb.from('ortak_join').delete().eq('user_id',m));}else{C.join.push({user_id:m});draw();await op(KK.sb.from('ortak_join').insert({}));}return;}
  if(a=='osave'){var t1=val('o_t');if(!t1){toast('Kitap adı gerekli.');return;}var r4=await op(KK.sb.from('settings').upsert({key:'ortak',value:{t:t1.slice(0,80),a:val('o_a').slice(0,80)}}),'Ortak kitap kaydedilemedi.');if(r4){await sync();toast('Ortak kitap güncellendi.');}return;}
  if(a=='goal'){var g=parseInt(val('g_n'),10);if(!(g>0&&g<1000)){toast('Geçerli bir sayı gir.');return;}var r5=await op(KK.sb.from('profiles').update({goal:g}).eq('id',m));if(r5){await sync();toast('Hedef kaydedildi.');}return;}
  if(a=='chal'){var ck=el.checked;if(ck){C.chal.push(v);await op(KK.sb.from('user_chal').insert({key:v}));}else{C.chal=C.chal.filter(function(x){return x!=v;});await op(KK.sb.from('user_chal').delete().eq('key',v).eq('user_id',m));}return;}
  if(a=='evadd'){var et=val('e_t');if(!et){toast('Etkinlik adı gerekli.');return;}UI.busy=true;try{var d4=await fn('event',{title:et,event_date:val('e_d')||null,note:val('e_n')});if(d4){['e_t','e_d','e_n'].forEach(function(k){$$(k)&&($$(k).value='');});await sync();}}catch(e){toast('Etkinlik eklenemedi.');}UI.busy=false;return;}
  if(a=='evdel'){await op(KK.sb.from('events').delete().eq('id',v));await sync();return;}
  if(a=='repadd'){var rt=val('r_t');if(!rt){toast('Etkinlik adı gerekli.');return;}UI.busy=true;try{var d5=await fn('rapor',{title:rt,body:val('r_x'),img:UI.img||null});if(d5){UI.img='';await sync();toast('Rapor kaydedildi.');}}catch(e){toast('Rapor kaydedilemedi.');}UI.busy=false;return;}
  if(a=='repdel'){await op(KK.sb.from('event_reports').delete().eq('id',v));await sync();return;}
}
document.addEventListener('click',function(e){
  if(!on())return;var t=e.target&&e.target.closest?e.target.closest('[data-c],[data-x="kfav"],#ksave'):null;if(!t)return;
  if(t.id=='ksave'){e.stopImmediatePropagation();var v0=val('kurum');if(!v0){toast('Kurum adı boş olamaz.');return;}
    op(KK.sb.from('settings').upsert({key:'kurum',value:v0.slice(0,60)}),'Kurum adı kaydedilemedi.').then(function(r){if(r){S.kurum=v0.slice(0,60);applyKurum();toast('Kurum adı güncellendi.');}});return;}
  if(t.getAttribute('data-x')=='kfav'){e.stopImmediatePropagation();var nid=+hash().replace('kitap-',''),bu=KK.map&&KK.map[nid];if(!bu)return;
    var has=C.favs.indexOf(bu)>=0;if(has)C.favs=C.favs.filter(function(x){return x!=bu;});else C.favs.push(bu);bookTweaks();
    op(has?KK.sb.from('book_favs').delete().eq('book_id',bu):KK.sb.from('book_favs').insert({book_id:bu}));return;}
  e.stopImmediatePropagation();act(t.getAttribute('data-c'),t.getAttribute('data-v'),t);
},true);
document.addEventListener('input',function(e){if(!on())return;if(e.target&&e.target.id=='aq'){e.stopImmediatePropagation();var r=$$('ares');if(r)r.innerHTML=searchHTML(e.target.value);}},true);
document.addEventListener('keydown',function(e){if(!on()||e.key!='Enter')return;var i=e.target&&e.target.id;
  if(i&&i.indexOf('ci_')==0){e.preventDefault();act('csend',i.slice(3),null);}else if(i=='mi'){e.preventDefault();act('msend',null,null);}},true);
document.addEventListener('change',function(e){if(!on())return;var t=e.target;if(t&&t.id=='avin'&&t.files[0]){var f=t.files[0];var rd=new FileReader();rd.onload=function(){var im=new Image();im.onload=function(){cropAvatar(im,uploadAvatar);t.value='';};im.onerror=function(){toast('Fotoğraf okunamadı.');};im.src=rd.result;};rd.readAsDataURL(f);return;}if(t&&t.id=='rf2'&&t.files[0]){shrink(t.files[0],function(d){UI.img=d;var p=$$('rp2');if(p)p.innerHTML='<img src="'+d+'" alt="" style="max-width:100%;border-radius:4px;margin-bottom:8px">';});}},true);

/* ---------- Akış: banner + ikon satırı + şu an okuyorlar ---------- */
(function(){var _ak=window.akis;if(!_ak)return;
var IC={ara:'<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>',mesajlar:'<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M3 7l9 6 9-6"/>',bildirimler:'<path d="M6 9a6 6 0 0112 0c0 6 2 7 2 7H4s2-1 2-7"/><path d="M10 20a2 2 0 004 0"/>'};
function ib(go,l){return '<button class="aib" data-go="'+go+'" aria-label="'+l+'"><svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+IC[go]+'</svg></button>';}
window.akis=function(){var h=_ak.apply(this,arguments);if(!on())return h;
var pre='<div class="akb"><img src="kapak.jpg" alt="Kırmızı Kurdele"></div><div class="air">'+ib('ara','Ara')+'<span style="flex:1"></span>'+ib('mesajlar','Mesajlar').replace('</button>',(function(){var n=C.msgs.filter(function(x){return x.to_id==me()&&!x.read;}).length;return n?'<span class="badge-n">'+n+'</span>':'';})()+'</button>')+ib('bildirimler','Bildirimler')+'</div>';
var seen={},rd=[];C.books.slice().sort(function(a,b){return (b.user_id==me())-(a.user_id==me());}).forEach(function(b){if(b.shelf=='okuyorum'&&!seen[b.user_id]){seen[b.user_id]=1;rd.push(b);}});
if(rd.length){var ps={};C.profiles.forEach(function(p){ps[p.id]=p;});
pre+='<div class="aks">Şu an okuyorlar</div><div class="akn">'+rd.slice(0,10).map(function(b,i){var p=ps[b.user_id]||{};var u=b.cover||C.cov[b.id]||'';var ok=u&&/^(https:|data:image\/jpeg;base64,)/.test(u);return '<button class="akr" '+(b.user_id==me()?'data-go="profil"':'data-c="rp" data-v="'+b.user_id+'"')+'><div class="akc" style="background:'+hcol(b.title||'')+'">'+(ok?'<img src="'+A(u)+'" alt="">':'<span style="position:relative">'+E(b.title||'')+'</span>')+'</div><b>'+E(String(p.display_name||'').split(' ')[0])+'</b></button>';}).join('')+'</div>';}
h=h.replace(/<div class="top">.*?<\/div><\/div>/,'');
h=h.replace('<div class="tabs">','<h2 class="akh">Akış</h2><div class="tabs">');
return pre+h;};})();
document.addEventListener('click',function(e){var w=e.target.closest&&e.target.closest('.rcase .wall');if(w)w.parentNode.classList.toggle('open');});

/* ---------- aşağı çekince yenile ---------- */
(function(){
  var y0=0,dy=0,act=false,busy=false,el=null;
  function ind(){if(el)return el;el=document.createElement('div');el.style.cssText='position:fixed;top:-50px;left:50%;margin-left:-19px;z-index:9999;width:38px;height:38px;border-radius:50%;background:linear-gradient(180deg,rgba(255,236,170,.96),rgba(224,184,90,.92));box-shadow:0 6px 18px rgba(120,90,20,.3);display:flex;align-items:center;justify-content:center;color:#5A3E08;font-size:19px;font-weight:700;pointer-events:none;transition:top .2s';el.textContent='\u2193';document.body.appendChild(el);return el;}
  function hide(){var e=ind();e.style.transition='top .2s';e.style.top='-50px';e.style.animation='';}
  document.addEventListener('touchstart',function(e){
    act=false;if(busy||!on()||e.touches.length!=1)return;
    var t=e.target;if(t&&t.closest&&t.closest('input,textarea,select,[contenteditable],#sheet,.kcase,.shelf,.mod,.modal'))return;
    if((window.scrollY||document.documentElement.scrollTop||0)>2)return;
    y0=e.touches[0].clientY;dy=0;act=true;
  },{passive:true});
  document.addEventListener('touchmove',function(e){
    if(!act)return;dy=e.touches[0].clientY-y0;
    if(dy<=0){hide();return;}
    var x=ind();x.style.transition='none';x.style.top=(Math.min(dy*0.5,80)-50)+'px';x.style.transform='rotate('+Math.min(dy*2,200)+'deg)';
  },{passive:true});
  document.addEventListener('touchend',async function(){
    if(!act)return;act=false;
    if(dy<110){hide();return;}
    busy=true;var x=ind();x.style.transition='top .2s';x.style.top='24px';x.textContent='\u21BB';
    x.style.animation='kkspin .8s linear infinite';
    try{await sync();setTimeout(kkFill,300);}catch(e){}
    hide();x.textContent='\u2193';x.style.transform='';busy=false;
  },{passive:true});
  var st=document.createElement('style');st.textContent='@keyframes kkspin{to{transform:rotate(360deg)}}';document.head.appendChild(st);
})();
/* Büyülü Kütüphane: herkes yalnızca kendi kitaplarını görür */
var KTL=null;
function ktLoad(){return KTL||(KTL=new Promise(function(ok,no){if(window.KKLib)return ok();var s=document.createElement('script');s.src='kut/kutuphane.js?v=5';s.onload=function(){window.KKLib?ok():no();};s.onerror=function(){KTL=null;s.remove();no();};document.head.appendChild(s);}));}
function ktN(t){return String(t||'').toLocaleLowerCase('tr').replace(/[\u2019\u2018`\u00b4]/g,"'").replace(/\s+/g,' ').trim();}
/* 3B çizim yalnızca izin veren adreslerden resim alabilir; izin vermeyen kapaklar wsrv.nl resim aracısından geçer */
function ktCov(u){u=String(u||'');if(!u)return [];if(/^data:/.test(u))return [{u:u}];
  var px=function(x,o){return 'https://wsrv.nl/?url='+encodeURIComponent(x)+(o||'')+'&output=jpg&q=88';},up='&w=480&sharp=1';
  var g=/^https:\/\/books\.google\.[^\/]+\/books\/.*[?&]id=([\w-]+)/.exec(u);
  if(g&&g[1]=='QhlOAAAAMAAJ')return [{u:'https://kirmizikurdele.github.io/kapaklar/yilani.jpg'}]; /* Google'daki kopya kapaksız kütüphane cildi */
  if(g)return [{u:px('https://books.google.com/books/publisher/content/images/frontcover/'+g[1]+'?fife=w480-h720&source=gbs_api'),min:300},{u:px('https://books.google.com/books/content?id='+g[1]+'&printsec=frontcover&img=1&zoom=1',up)}];
  if(/^https:\/\/(covers\.openlibrary\.org|kirmizikurdele\.github\.io)\//.test(u))return [{u:u},{u:px(u,up)}];
  return [{u:px(u,up)},{u:u}];}
var KT={h:null,who:null,t:0,sb:0};
function ktShown(){return document.body.classList.contains('klo');}
function ktData(){
  var who=me()||null,ok=function(u){return /^(https:|data:image\/)/.test(u||'')?u:'';},big=function(u){return String(u||'').replace(/(covers\.openlibrary\.org\/b\/id\/\d+)-[SM]\.jpg/,'$1-L.jpg');};
  var ps=who?((S.posts&&S.posts.own)||[]).filter(function(p){return p.uid==who&&p.k=='alinti'&&p.x;}):[];
  var bs=(window.__bk()||[]).map(function(b){var k=ktN(b.t);return {id:b.id,t:b.t,a:b.a,g:b.g,st:b.st||'okudum',r:b.r||0,c:b.c||'',cover:big(ok(b.cover)||kkKnown(b.t)||ok(C.cov[KK.map&&KK.map[b.id]])),q:ps.filter(function(p){return ktN(p.bt)==k;}).map(function(p){return p.x;})};});
  var ot={};if(who)C.books.forEach(function(b){if(b.user_id==who||b.shelf!='okudum'||!b.title)return;var k=ktN(b.title),e=ot[k]||(ot[k]={t:b.title,a:b.author||'',g:b.genre||'',cover:'',n:0,u:{}});if(!e.u[b.user_id]){e.u[b.user_id]=1;e.n++;}e.cover=e.cover||ok(b.cover)||ok(C.cov[b.id]);});
  bs.forEach(function(b){b.cv=ktCov(b.cover);});
  return {b:bs,o:Object.keys(ot).map(function(k){var e=ot[k],cv=big(e.cover||kkKnown(e.t));return {t:e.t,a:e.a,g:e.g,cover:cv,cv:ktCov(cv),n:e.n};})};
}
function ktSide(){var h=KT.h;if(!h)return;var r=$$('side')&&$$('side').getBoundingClientRect();h.el.style.left=r&&r.width?Math.round(r.right)+'px':'';}
function ktWait(v){var e=document.getElementById('ktw');if(!v){if(e)e.remove();return;}if(!e){e=document.createElement('div');e.id='ktw';e.textContent='Kütüphanen hazırlanıyor';document.body.appendChild(e);}}
function ktIn(){clearTimeout(KT.t);var d=document.documentElement;if(d.classList.contains('dark')){KT.dk=1;d.classList.remove('dark');}document.body.classList.add('klo');ktSide();}
function ktOut(kill){ktWait(0);if(!KT.h)return;var h=KT.h,was=ktShown();document.body.classList.remove('klo');if(KT.dk){KT.dk=0;try{if(localStorage.getItem('kk_dark')=='1')document.documentElement.classList.add('dark');}catch(e){}}
  if(kill)h.close();else if(was)h.hide();if(window.KKLib.active()!==h){KT.h=null;return;}clearTimeout(KT.t);KT.t=setTimeout(function(){if(KT.h===h&&!ktShown()){h.close();KT.h=null;}},180000);}
var KV='kut';try{localStorage.removeItem('kk_gor');}catch(e){}
function ktPref(v){if(v)KV=v;return KV;}
/* sekmeye her basışta kütüphane açılır; liste yalnızca o an için */
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('#bottom [data-go="kitaplar"],#side [data-go="kitaplar"]');if(!b)return;KV='kut';KT.bad=0;if(hash()=='kitaplar')setTimeout(ktSync,0);},true);
window.__kut=async function(){
  if(KT.sb)return;KT.sb=1;KT.bad=0;ktPref('kut');
  try{
    if(hash()!='kitaplar'){location.hash='kitaplar';}
    var who=me()||null;
    if(KT.h&&KT.who!==who)ktOut(1);
    var d=ktData();
    if(KT.h){if(!ktShown()){KT.h.show();ktIn();}KT.h.refresh(d.b,d.o);return;}
    if(!window.KKLib)ktWait(1);
    await ktLoad();
    if((me()||null)!==who){setTimeout(ktSync,60);return;}if(hash()!='kitaplar'||ktPref()!='kut')return;
    d=ktData();KT.who=who;
    KT.h=window.KKLib.open({books:d.b,others:d.o,base:'kut/',
      onAdd:function(r){var f=window.__kk&&window.__kk.addBook;if(!f||!f({t:r.t,a:r.a||'',g:r.g||'',st:'okuyacagim',cover:r.cover||''}))return false;var n=ktN(r.t);return (window.__bk()||[]).filter(function(b){return ktN(b.t)==n;})[0]||true;},
      onEdit:function(id,p){if(!window.__kk.editBook(id,p)){toast('Kaydedilemedi. Sayfayı yenileyip tekrar dene.');return;}toast(p.st?({okudum:'Okudum',okuyorum:'Okuyorum',okuyacagim:'Okuyacağım'})[p.st]+' rafına geçti':p.c!=null?'Notun kaydedildi':p.r?p.r+' yıldız verdin':'Puanı kaldırdın');},
      onPage:function(id){if(id)location.hash='kitap-'+id;},
      onNew:function(t){window.__kk.openAdd();var s=$$('a_st');if(s&&t!='al')s.value=t;},
      onList:function(){ktPref('liste');ktOut();try{window.route();}catch(e){}},
      onFail:function(){KT.bad=1;}});
    if(!KT.h){toast('Bu telefonda kütüphane açılamadı, liste görünümündesin.');return;}
    ktIn();
    if(on())pull().then(function(){if(KT.h&&ktShown()){var x=ktData();KT.h.refresh(x.b,x.o);}}).catch(function(){});
  }catch(e){KT.bad=1;toast('Kütüphane açılamadı. İnternetini kontrol edip tekrar dene.');}
  finally{ktWait(0);KT.sb=0;}
};
/* Kitaplık sekmesi kütüphaneyle açılır; "Liste" yalnızca o ziyaret için geçerlidir */
function ktHas(){try{return Object.keys(localStorage).some(function(k){return /^sb-.*-auth-token$/.test(k);});}catch(e){return false;}}
var ktT0=Date.now();
function ktSync(){
  if(hash()!='kitaplar'){if(!/^kitap-/.test(hash()))KV='kut';if(KT.h&&ktShown())ktOut();else ktWait(0);return;}
  if(ktPref()!='kut'||KT.bad)return;
  if(!on()&&ktHas()&&Date.now()-ktT0<9000){ktWait(1);setTimeout(ktSync,250);return;}
  window.__kut();
}
var ktR=window.route;window.route=function(){var r=ktR.apply(this,arguments);setTimeout(ktSync,0);return r;};
window.addEventListener('hashchange',function(){KT.bad=0;setTimeout(ktSync,0);});
window.addEventListener('resize',ktSide);
setTimeout(ktSync,0);
setTimeout(function(){var n=navigator.connection;if(ktPref()=='kut'&&!(n&&n.saveData))ktLoad().catch(function(){});},5000);
})();
