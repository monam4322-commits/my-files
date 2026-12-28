/* المجموعات: لوحات على طريقة Trello، تُعرض داخل شاشة #sf نفسها */
(function(){
var A,box,bid=null,cid=null,rt=null,t,drag=false,dirty=false,D={boards:null,b:{}};
var SR='viewer',FR='',LINK='',JK='cm-join',RN={viewer:'مشاهدة فقط',editor:'تعديل'};
var COL=['#627061','#8a6a4f','#4f6d8a','#8a5a6d','#6b5b8a','#3f7d74'],LB=['#d9825f','#e0b44c','#6fa36b','#5b93c4','#9a7bbd','#d27390'];
var css=document.createElement('style');
css.textContent=`#sf.cm{touch-action:pan-x pan-y}#sf.cm>*{max-width:720px}
#sf .gr{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:12px}
#sf .gr button{margin:0;height:104px;border-radius:22px;border:0;text-align:right;display:flex;flex-direction:column;justify-content:flex-end;padding:14px;color:#fff;background:linear-gradient(140deg,var(--c),color-mix(in srgb,var(--c) 55%,#fff));box-shadow:0 6px 16px #0002;font-weight:600;text-shadow:0 1px 3px #0006}
#sf .dots{display:flex;gap:10px;justify-content:center;margin:8px 0}#sf .dots input{display:none}#sf .dots i{display:block;width:30px;height:30px;border-radius:50%;background:var(--c);border:3px solid transparent;box-shadow:0 0 0 1px var(--bd)}#sf .dots :checked+i{border-color:var(--card,#fff);box-shadow:0 0 0 2px var(--c)}
#sf.cm.bd{display:flex;flex-direction:column;overflow:hidden;padding:env(safe-area-inset-top) 0 0;background:linear-gradient(165deg,color-mix(in srgb,var(--c) 34%,var(--bg)),var(--bg) 75%)}
#sf.cm.bd>*{max-width:none}#sf .bh{display:flex;align-items:center;gap:8px;padding:10px 12px}#sf .bh h2{flex:1;margin:0;font-size:1.1em;text-align:right;color:var(--tx)}
#sf .av{display:inline-grid;place-items:center;width:28px;height:28px;border-radius:50%;background:var(--ac2);color:var(--ac);font-size:.8em;font-weight:600;border:2px solid var(--card);margin-inline-start:-8px}
#sf .cols{flex:1;min-height:0;display:flex;align-items:flex-start;gap:12px;overflow-x:auto;padding:4px 14px 14px;scroll-snap-type:x proximity;scroll-padding:14px}
#sf .col{flex:none;width:min(80vw,290px);max-height:100%;display:flex;flex-direction:column;box-sizing:border-box;padding:10px;border-radius:22px;background:color-mix(in srgb,var(--card) 72%,var(--bg));border:1px solid var(--bd);scroll-snap-align:start}
#sf .col h3{display:flex;align-items:center;gap:6px;margin:0 4px 8px}#sf .col h3 span{flex:1}#sf .col h3 small{color:var(--mut)}#sf .col h3 button{border:0;background:none;margin:0;padding:0 6px}
#sf .kl{flex:1;min-height:12px;overflow-y:auto;display:flex;flex-direction:column;gap:8px}
#sf .kc{flex:none;cursor:pointer;background:var(--card);border:1px solid var(--bd);border-radius:16px;padding:10px 12px;box-shadow:0 2px 6px #0000000f;overflow-wrap:anywhere;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;transition:transform .12s}
#sf .kc:active{transform:scale(.98)}#sf .sortable-ghost{opacity:.35}#sf .sortable-drag{transform:rotate(3deg)}
#sf .lbs{display:flex;gap:4px;margin-bottom:6px}#sf .lbs i{width:34px;height:7px;border-radius:9px;background:var(--c)}
#sf .bg{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-top:8px;font-size:.76em;color:var(--mut)}#sf .bg .sp{flex:1}
#sf .chip{padding:2px 8px;border-radius:99px;background:var(--ac2)}#sf .chip.late{background:#c0392b;color:#fff}#sf .chip.ok{background:#4c9a6a;color:#fff}
#sf .col input{margin:8px 0 0}
#sf .kc .cv{display:block;width:calc(100% + 24px);margin:-10px -12px 8px;aspect-ratio:16/9;object-fit:cover;border-radius:15px 15px 0 0;background:var(--ac2);pointer-events:none}
#sf .addc{display:flex;align-items:center;gap:6px;margin-top:8px}#sf .addc input{flex:1;min-width:0;margin:0}#sf .addc [data-c="join"]{width:auto!important;padding:0 14px!important;font-size:.9em!important;border-radius:999px!important;background:var(--ac)!important}
#sf .addc button{flex:none;width:40px;height:40px;margin:0;padding:0;border-radius:50%;border:0;background:var(--c);color:#fff;font-size:1.2em}
#sf .sheet .cvb{display:block;width:100%;aspect-ratio:16/9;object-fit:cover;border-radius:18px;margin:8px 0}
#sf .upl{display:inline-block;cursor:pointer;margin:6px 3px;padding:8px 16px;border-radius:999px;background:var(--ac2);border:1px solid var(--bd)}
#sf .shade{position:fixed;inset:0;z-index:5;max-width:none;background:#0006;display:flex;align-items:flex-end;justify-content:center}
#sf .sheet{width:100%;max-width:640px;max-height:90%;overflow-y:auto;overscroll-behavior:contain;box-sizing:border-box;padding:14px 16px calc(20px + env(safe-area-inset-bottom));border-radius:28px 28px 0 0;background:var(--bg);animation:cm-up .25s cubic-bezier(.2,.8,.2,1)}
@keyframes cm-up{from{transform:translateY(40px);opacity:0}}
#sf .sheet textarea{display:block;width:100%;box-sizing:border-box;min-height:80px;padding:11px 16px;font:inherit;font-size:16px;border-radius:18px;border:1px solid var(--bd);background:var(--card);color:inherit}
#sf .sheet h3{margin:14px 0 4px}#sf .pick button{opacity:.5}#sf .pick button.on{opacity:1;box-shadow:0 0 0 2px var(--ac)}#sf .pick .lb{width:44px;height:28px;background:var(--c)}
#sf .ck{display:flex;align-items:center;gap:8px}#sf .ck button{margin:0;border:0;background:none;padding:6px}#sf .ck span{flex:1}#sf .ck .av{flex:none;margin:0}#sf .ck.done span{text-decoration:line-through;color:var(--mut)}
#sf .bar{height:6px;border-radius:9px;background:var(--ac2)}#sf .bar i{display:block;height:100%;border-radius:9px;background:var(--ac);transition:width .25s}
#sf .col h3{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}#sf .cols.dragging{scroll-snap-type:none}#sf .cols.dragging .kl{min-height:72px}
#sf .shh{position:sticky;top:-14px;z-index:1;display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:-14px -16px 6px;padding:18px 16px 8px;background:var(--bg);touch-action:none}
#sf .shh:before{content:'';position:absolute;top:7px;left:50%;width:40px;height:5px;margin-left:-20px;border-radius:9px;background:var(--bd)}#sf .shh b{flex:1;color:var(--mut);font-size:.85em}#sf .shh button{margin:0}
#sf .sheet textarea{overflow:hidden;resize:none}#sf .ro{white-space:pre-wrap;overflow-wrap:anywhere}#sf .sheet select{font-size:16px}#sf .ck small{color:var(--mut);display:block;font-size:.72em}
@media(min-width:700px){#sf .shade{align-items:center}#sf .sheet{border-radius:28px;max-height:86%}}`;
/* تصميم اللوحات */
css.textContent+=`#sf.cm button{margin:0;line-height:1.3}
#sf.cm .card{border-radius:14px;padding:12px}
#sf .gr{grid-template-columns:repeat(auto-fill,minmax(155px,1fr));align-items:start}
#sf .gr button{height:auto;min-height:118px;justify-content:flex-start;gap:6px;padding:12px;border-radius:6px;background:var(--card);color:var(--tx);text-shadow:none;border-top:6px solid var(--c);box-shadow:0 1px 2px #0002,0 8px 18px #0001}
#sf .gr b{font-size:1.02em}#sf .gr span{display:block;font-size:.8em;font-weight:400;color:var(--mut);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#sf.cm.bd{background:linear-gradient(160deg,var(--c),color-mix(in srgb,var(--c) 68%,#000))}
#sf .bh{background:#0003;color:#fff}#sf .bh h2{color:#fff;text-align:start}
#sf .bh>button{border:0;border-radius:8px;background:#ffffff2e;color:#fff;padding:7px 12px}
#sf.cm.bd>#sf-m{color:#fff;text-align:center}
#sf .cols{gap:10px;padding-top:10px}
#sf .col{width:min(78vw,280px);padding:8px;border:0;border-radius:12px;background:color-mix(in srgb,var(--bg) 94%,var(--tx));box-shadow:0 2px 8px #0003}
#sf .col h3{font-size:.95em;margin:2px 4px 8px;text-align:start}#sf .col h3 button{border:0;background:none;width:32px}
#sf .kc{border-radius:8px;border:0;padding:9px 10px;box-shadow:0 1px 2px #0003;text-align:start;line-height:1.45}
#sf .kc .cv{border-radius:8px 8px 0 0;margin:-9px -10px 8px;width:calc(100% + 20px)}
#sf .lbs i{width:38px;height:6px}
#sf .col input{border-radius:8px;border:1px solid transparent;background:transparent;margin:0;font-size:16px}
#sf .col input:focus{background:var(--card)}
#sf .addc{margin-top:6px}#sf.cm .addc button{width:36px;height:36px;border-radius:8px}
#sf .sheet{border-radius:16px 16px 0 0}#sf .sheet button,#sf .upl{border-radius:8px}`;
document.head.appendChild(css);
var e=function(s){return A.e(s)};
css.textContent+=`#sf.cm:not(.bd)>*{max-width:960px;margin-inline:auto}#sf.cm:not(.bd) h2{text-align:start}
#sf .st{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-bottom:12px}
#sf .st div{background:var(--card);border:1px solid var(--bd);border-radius:14px;padding:10px 4px;text-align:center;font-size:.74em;color:var(--mut)}
#sf .st b{display:block;font-size:1.8em;color:var(--tx)}#sf .st .warn b{color:#c0392b}
#sf details.card summary{cursor:pointer;font-weight:600}
#sf .today .ti{display:flex;justify-content:space-between;gap:8px;width:100%;box-sizing:border-box;border:0;border-bottom:1px solid var(--bd);border-radius:0;background:none;padding:10px 2px;text-align:start}
#sf .today small{color:var(--mut)}
#sf .pg{display:block;height:5px;border-radius:9px;background:var(--ac2);margin-top:auto;width:100%;overflow:hidden}#sf .pg i{display:block;height:100%;background:var(--c)}
#sf .tools{display:flex;gap:6px;align-items:center;padding:8px 12px 0;overflow-x:auto;flex:none}
#sf .tools input{flex:1 0 130px;max-width:280px;margin:0;border-radius:8px;border:0;padding:8px 12px;font-size:16px;background:var(--card)}
#sf.cm .tools button{flex:none;border:0;border-radius:8px;padding:8px 12px;background:#ffffff2e;color:#fff}
#sf.cm .tools button.on{background:#fff;color:#222}
#sf .col h3 .plus{font-size:1.3em}
#sf .kc{content-visibility:auto;contain-intrinsic-size:auto 90px}#sf .kc.lt{box-shadow:inset 0 3px #c0392b,0 1px 2px #0003}#sf .kc[hidden]{display:none}
#sf .av{background:hsl(var(--h,100) 45% 82%);color:#222}
@media(min-width:800px){#sf .col{width:auto;flex:1 0 250px;max-width:340px}#sf .st b{font-size:2.2em}}`;
var Q='',FL='all';
function day(){return new Date().toLocaleDateString('en-CA')}
function isDone(x,ls){return x.done||(ls||[]).some(function(l){return l.id==x.list_id&&/^(تم|done)/i.test(l.name.replace(/[\u064B-\u0652]/g,''))})}
function filt(){var d=cur();if(!d||!box)return;var t=day(),u=A.uid(),q=Q.trim().toLowerCase();
 box.querySelectorAll('.kc').forEach(function(k){var x=d.cards.find(function(v){return v.id==k.dataset.id});if(!x)return;
  k.hidden=!((!q||x.title.toLowerCase().indexOf(q)>=0)&&(FL=='all'||(FL=='mine'&&x.members.indexOf(u)>=0)||(FL=='late'&&x.due&&x.due<t&&!isDone(x,d.lists))||(FL=='today'&&x.due==t)))});
 box.querySelectorAll('[data-fl]').forEach(function(b){b.classList.toggle('on',b.dataset.fl==FL)})}
function dash(cs,open){var now=new Date(),t=day(),iso=function(d){return d.toLocaleDateString('en-CA')},n=[],i,cal='';
 for(i=0;i<7;i++){var d=new Date(now);d.setDate(d.getDate()+i);n.push({d:d,n:open.filter(function(x){return x.due==iso(d)}).length})}
 var max=Math.max.apply(null,n.map(function(x){return x.n}))||1,first=new Date(now.getFullYear(),now.getMonth(),1).getDay(),len=new Date(now.getFullYear(),now.getMonth()+1,0).getDate();
 ['ح','ن','ث','ر','خ','ج','س'].forEach(function(w){cal+='<span class="wd">'+w+'</span>'});
 for(i=0;i<first;i++)cal+='<span></span>';
 for(i=1;i<=len;i++){var k=iso(new Date(now.getFullYear(),now.getMonth(),i));cal+='<span class="'+(k==t?'now':open.some(function(x){return x.due==k})?'due':'')+'">'+i+'</span>'}
 return'<div class="dash"><div class="card"><b>مهام الأسبوع</b><div class="wk">'+n.map(function(x,i){return'<div'+(i?'':' class="now"')+'><i style="height:'+(8+x.n/max*58)+'px"></i>'+x.d.toLocaleDateString('ar',{weekday:'narrow'})+'</div>'}).join('')+'</div></div>'
 +'<div class="card wide cc"><b>'+now.toLocaleDateString('ar',{month:'long',year:'numeric'})+'</b><div class="cal">'+cal+'</div></div></div>'}
function prog(id){var cs=(D.peek||[]).filter(function(x){return x.board_id==id}),n=cs.filter(function(x){return isDone(x,D.pl)}).length;
 return'<i class="pg"><i style="width:'+(cs.length?Math.round(n/cs.length*100):0)+'%"></i></i>'}

function $(i){return document.getElementById(i)}
function say(x){var m=$('sf-m');if(m)m.textContent=x}
function ok(r){if(r.error){say(/board/.test(r.error.message)&&/exist|schema/.test(r.error.message)?'لم تُجهَّز قاعدة البيانات بعد: شغّلي ملف community.sql.':'خطأ: '+r.error.message);throw r.error}return r.data}
function btn(a,h,id,cls){return'<button type="button" data-c="'+a+'" data-id="'+e(id)+'"'+(cls?' class="'+cls+'"':'')+'>'+h+'</button>'}
function cur(){return D.b[bid]}
function card(){var d=cur();return d&&d.cards.find(function(c){return c.id==cid})}
function who(d,id){return(d.people[id]||{}).name||'؟'}
function W(d){return d&&d.role!='viewer'}
function pend(v){try{if(v===undefined)return localStorage.getItem(JK)||'';v?localStorage.setItem(JK,v):localStorage.removeItem(JK)}catch(x){}return''}
function roleSel(id,v,label){return'<select id="'+id+'" aria-label="'+e(label)+'">'+['viewer','editor'].map(function(r){return'<option value="'+r+'"'+(r==v?' selected':'')+'>'+RN[r]+'</option>'}).join('')+'</select>'}
function av(d,id){return'<span class="av" style="--h:'+(parseInt(String(id).slice(0,4),16)%360||90)+'" title="'+e(who(d,id))+'">'+e(who(d,id).charAt(0))+'</span>'}

async function loadBoards(){var l=ok(await A.SB.from('boards').select('*').order('created_at'));D.boards=l;var p=await A.SB.from('board_cards').select('board_id,list_id,title,done,due').order('pos').limit(1000);D.peek=p.data||[];var pl=await A.SB.from('board_lists').select('id,name');D.pl=pl.data||[];
 var mm=await A.SB.from('board_members').select('board_id,user_id'),ac=await A.SB.from('board_activity').select('*').order('created_at',{ascending:false}).limit(6);D.mm=mm.data||[];D.ac=ac.data||[];
 var ids=D.mm.concat(D.ac).map(function(x){return x.user_id}).concat(A.uid()).filter(function(v,i,a){return v&&a.indexOf(v)==i});
 var pf=await A.SB.from('profiles').select('id,name').in('id',ids);D.pf={};(pf.data||[]).forEach(function(p){D.pf[p.id]=p.name});if(!bid&&box.isConnected)paint()}
var seq=0;
async function loadBoard(){var id=bid,S=A.SB,n=++seq;
 var r=await Promise.all([S.from('boards').select('*').eq('id',id).maybeSingle(),S.from('board_lists').select('*').eq('board_id',id).order('pos'),S.from('board_cards').select('*').eq('board_id',id).order('pos'),S.from('board_members').select('*').eq('board_id',id),S.from('board_comments').select('*').eq('board_id',id).order('created_at'),S.from('board_events').select('*').eq('board_id',id)]);
 var b=ok(r[0]);if(!b){delete D.b[id];if(bid==id){bid=cid=null;paint();await loadBoards()}return}
 var ms=ok(r[3]),roles={};ms.forEach(function(m){roles[m.user_id]=m.role||'editor'});
 var d={b:b,lists:ok(r[1]),cards:ok(r[2]),members:ms.map(function(m){return m.user_id}),roles:roles,role:b.owner==A.uid()?'owner':roles[A.uid()]||'editor',com:ok(r[4]),occ:ok(r[5]),people:{}};
 ok(await S.from('profiles').select('id,name,username').in('id',d.members)).forEach(function(p){d.people[p.id]=p});
 await covers(d.cards.concat({cover:b.bg}));if(n!==seq)return;D.b[id]=d;if(bid==id){paint();var ch=$('cm-chat');if(ch){ch.innerHTML=msgs(d);down()}}}
function reload(){return bid?loadBoard():loadBoards()}

var BK='board-covers',U={};
async function covers(cards){var need=cards.map(function(c){return c.cover}).filter(function(p){return p&&!(U[p]&&U[p].t>Date.now())});
 if(!need.length)return;var r=await A.SB.storage.from(BK).createSignedUrls(need,3600);
 (r.data||[]).forEach(function(x){if(x.signedUrl)U[x.path]={url:x.signedUrl,t:Date.now()+3300000}})}
function img(c,cls){var u=c.cover&&U[c.cover];return u?'<img class="'+cls+'" alt="" draggable="false" src="'+e(u.url)+'">':''}
async function shrink(file){var im=new Image(),src=URL.createObjectURL(file);try{im.src=src;await im.decode();
 var k=Math.min(1,900/Math.max(im.naturalWidth,im.naturalHeight)),v=document.createElement('canvas');v.width=Math.round(im.naturalWidth*k);v.height=Math.round(im.naturalHeight*k);v.getContext('2d').drawImage(im,0,0,v.width,v.height);
 return await new Promise(function(res,rej){v.toBlob(function(b){b?res(b):rej(new Error('تعذّر قراءة الصورة'))},'image/jpeg',.82)})}finally{URL.revokeObjectURL(src)}}
function drop(p){if(p)A.SB.storage.from(BK).remove([p]).catch(function(){})}
async function setCover(file){var c=card(),b=bid;if(!c||!file)return;say('جارٍ رفع الصورة…');
 var old=c.cover,path=b+'/'+c.id+'-'+Date.now()+'.jpg';
 ok(await A.SB.storage.from(BK).upload(path,await shrink(file),{contentType:'image/jpeg'}));
 var r=await A.SB.from('board_cards').update({cover:path}).eq('id',c.id);if(r.error){drop(path);ok(r)}
 drop(old);await loadBoard()}

function paint(force){
 if(!box||!box.isConnected||A.mode()!='groups')return;
 var a=document.activeElement;var typing=a&&box.contains(a)&&a.matches('input,textarea,select');if(drag||(typing&&!force)){dirty=true;return}dirty=false;var fid=typing&&a.id,fval=typing&&a.value;
 var sc={};box.querySelectorAll('[data-sc]').forEach(function(x){sc[x.dataset.sc]=[x.scrollLeft,x.scrollTop]});
 var had=box.querySelector('.sheet'),det=box.querySelector('details'),dop=det&&det.open;
 if(!bid){box.className='cm';box.style.removeProperty('--c');box.innerHTML=boardsHtml()}
 else{var d=cur();box.className='cm bd';
  if(!d){box.innerHTML='<div class="bh">'+btn('home','→','','')+'<h2>…</h2></div><div id="sf-m" role="status"></div>';return}
  box.style.setProperty('--c',d.b.color);var pic=d.b.bg&&U[d.b.bg];if(pic){box.classList.add('pic');box.style.setProperty('--pic','url("'+pic.url+'")')}box.innerHTML=boardHtml(d)+(cid?sheet(d):'');if(W(d))sortable();grow()}
 if(had&&box.querySelector('.sheet'))box.querySelector('.sheet').style.animation='none';
 if(dop&&box.querySelector('details'))box.querySelector('details').open=true;
 filt();fit();if(!bid)widgets();
 box.querySelectorAll('[data-sc]').forEach(function(x){var s=sc[x.dataset.sc];if(s){x.scrollLeft=s[0];x.scrollTop=s[1]}});
 var f=fid&&$(fid);if(f){f.value=fval;f.focus({preventScroll:true})}}

var TINT=['#5f9e7e','#dd7f5f','#9678a8','#e0a32a','#5f9296'],ART='<svg viewBox="0 0 400 120" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><rect width="400" height="120" fill="#f6b98a"/><circle cx="205" cy="62" r="44" fill="#fbdc8e"/><path d="M0 92L70 34l48 40 30-18 62 52H0z" fill="#a99cbf"/><path d="M190 108l82-62 40 34 32-28 56 42v26H190z" fill="#d98f99"/><path d="M0 88q60-22 130 4t150-4 120 6v26H0z" fill="#8fb3a5"/><path d="M0 108q90-26 200-2t200-10v24H0z" fill="#4f8079"/><path d="M26 108l9-30 9 30zm18 4l8-24 8 24zm312-6l9-32 9 32z" fill="#1f4f4a"/></svg>';
function nm(id){return(D.pf||{})[id]||'عضو'}
function face(id){return'<span class="av" style="--h:'+(parseInt(String(id).slice(0,4),16)%360||90)+'">'+e(nm(id).charAt(0))+'</span>'}
function panel(t,b){return'<section class="card pn"><h3>'+t+'</h3>'+b+'</section>'}
css.textContent+=`#sf .hero>img{display:block;width:100%;height:140px;object-fit:cover}
#sf .pick-hero{position:absolute;top:8px;inset-inline-end:8px;display:flex;gap:6px}#sf.cm .pick-hero label,#sf.cm .pick-hero button{cursor:pointer;margin:0;padding:6px 10px;border-radius:9px;border:1px solid var(--bd);background:var(--card);color:var(--tx);font-size:.78em}
@media(min-width:800px){#sf .hero>img{height:200px}}`;
function hero(){try{return localStorage.getItem('cm-hero')||''}catch(x){return''}}
function heroImg(){var u=hero();return u.indexOf('data:image/')==0?'<img alt="" src="'+e(u)+'">':ART}
async function setHero(file){var blob=await shrink(file),url=await new Promise(function(res,rej){var r=new FileReader();r.onload=function(){res(r.result)};r.onerror=rej;r.readAsDataURL(blob)});
 try{localStorage.setItem('cm-hero',url)}catch(x){return say('الصورة كبيرة على مساحة الجهاز، جرّبي صورة أصغر.')}paint()}
css.textContent+=`#sf.cm.bd.pic{background:linear-gradient(#0003,#0003),var(--pic) center/cover no-repeat}
#sf.cm .vs{flex:none;display:block;margin:8px 12px 0;padding:10px 14px;border-radius:14px;border:1px solid var(--bd);background:var(--card);color:var(--tx);text-align:start;white-space:pre-wrap;overflow-wrap:anywhere;max-height:84px;overflow:hidden}
#sf.cm .sheet #cm-vs{min-height:160px;overflow-y:auto;resize:vertical}#sf.cm.pic>#sf-m:not(:empty){background:var(--card);align-self:center;border-radius:9px;padding:2px 10px}`;
function vision(d){var own=d.role=='owner',b=d.b;
 return'<h3>🌟 الرؤية</h3>'+(own?'<textarea id="cm-vs" data-f="vision" maxlength="4000" placeholder="رؤيتكم للمستقبل، أفكار، أو أي نص">'+e(b.vision||'')+'</textarea>':'<p class="ro">'+e(b.vision||'لم تُكتب بعد.')+'</p>')
 +(own?'<h3>خلفية اللوحة</h3><label class="upl">🖼 '+(b.bg?'تغيير الصورة':'اختيار صورة')+'<input type="file" accept="image/*" data-bg hidden></label>'+(b.bg?btn('nobg','إزالة الصورة',''):''):'')}
async function setBg(file){var id=bid,d=cur();if(!d||!file)return;say('جارٍ رفع الصورة…');
 var old=d.b.bg,path=id+'/bg-'+Date.now()+'.jpg';ok(await A.SB.storage.from(BK).upload(path,await shrink(file),{contentType:'image/jpeg'}));
 var r=await A.SB.from('boards').update({bg:path}).eq('id',id);if(r.error){drop(path);ok(r)}drop(old);await loadBoard()}
function boardsHtml(){var l=D.boards,cs=D.peek||[],t=day(),open=cs.filter(function(x){return!isDone(x,D.pl)}),late=open.filter(function(x){return x.due&&x.due<t}),done=cs.length-open.length,
 names={};(l||[]).forEach(function(b){names[b.id]=b.name});
 function stat(i,ic,label,v){return'<div style="--k:'+TINT[i]+'"><i>'+ic+'</i>'+label+'<b>'+v+'</b></div>'}
 var prj=(l||[]).map(function(b,i){var x=cs.filter(function(v){return v.board_id==b.id}),p=x.length?Math.round(x.filter(function(v){return isDone(v,D.pl)}).length/x.length*100):0;
  return'<button type="button" class="row" data-c="open" data-id="'+b.id+'"><span class="n">'+e(b.name)+'</span><span class="track"><i style="width:'+p+'%;background:'+e(b.color)+'"></i></span><small>'+p+'%</small></button>'}).join('');
 var dl=open.filter(function(x){return x.due&&names[x.board_id]}).sort(function(a,b){return a.due<b.due?-1:1}).slice(0,5).map(function(x){var d=new Date(x.due+'T00:00');
  return'<button type="button" class="row" data-c="open" data-id="'+x.board_id+'"><span class="dt'+(x.due<t?' late':'')+'"><small>'+d.toLocaleDateString('ar',{month:'short'})+'</small><b>'+d.getDate()+'</b></span><span class="n">'+e(x.title)+'<small>'+(x.due<t?'متأخرة · ':'')+e(names[x.board_id])+'</small></span></button>'}).join('');
 var people=(D.mm||[]).map(function(x){return x.user_id}).filter(function(v,i,a){return a.indexOf(v)==i}).slice(0,6).map(function(id){var n=(D.mm||[]).filter(function(x){return x.user_id==id}).length;return'<div class="row">'+face(id)+'<span class="n">'+e(nm(id))+'</span><small>'+n+' مجموعة</small></div>'}).join('');
 var K={add:'أضاف بطاقة',del:'حذف بطاقة',move:'نقل بطاقة',done:'أنجز',undone:'أعاد فتح',com:'علّق',file:'أرفق ملفًا'};
 var act=(D.ac||[]).map(function(x){return'<div class="row">'+face(x.user_id)+'<span class="n">'+e(nm(x.user_id))+'<small>'+(K[x.kind]||'')+(x.title?' · '+e(x.title):'')+'</small></span><small>'+new Date(x.created_at).toLocaleDateString('ar',{day:'numeric',month:'short'})+'</small></div>'}).join('');
 var none=function(s){return'<p><small>'+s+'</small></p>'},me=(D.pf||{})[A.uid()]||'';
 return'<div class="top"><button data-s="x">→ رجوع</button></div><div class="hero">'+heroImg()+'<span class="pick-hero"><label>🖼 تغيير الصورة<input type="file" accept="image/*" data-hero hidden></label>'+(hero()?btn('heroreset','الأصلية',''):'')+'</span><div><h2>لوحة الفريق</h2><p>أهلًا '+e(me)+'، هذا ما يحدث في مجموعاتك اليوم.</p></div></div><div id="sf-m" role="status"></div>'
 +(!l?'<p>…</p>':'<div class="st">'+stat(0,'▣','المجموعات',l.length)+stat(1,'☐','مهام مفتوحة',open.length)+stat(2,'!','متأخرة',late.length)+stat(3,'✓','منجزة',done)+'</div>'
 +'<div class="pns">'+panel('تقدم المشاريع',prj||none('أنشئي مجموعتك الأولى من الأسفل.'))+panel('🌟 الرؤى',(l||[]).filter(function(b){return b.vision}).map(function(b){return'<button type="button" class="row" data-c="open" data-id="'+b.id+'"><span class="n">'+e(b.name)+'<small>'+e(b.vision)+'</small></span></button>'}).join('')||none('افتحي مجموعة واضغطي «الرؤية» لكتابتها.'))+panel('المواعيد القادمة',dl||none('لا مواعيد بعد.'))+panel('أعضاء الفريق',people||none('ادعي أعضاء من داخل المجموعة.'))+panel('آخر النشاط',act||none('لا نشاط بعد.'))+'</div>'+dash(cs,open))
 +'<details class="card"'+(l&&!l.length?' open':'')+'><summary>＋ مجموعة جديدة</summary><input id="cm-n" data-enter="new" maxlength="60" placeholder="اسم المجموعة الجديدة"><div class="dots">'+COL.map(function(c,i){return'<label style="--c:'+c+'"><input type="radio" name="cm-c" value="'+c+'"'+(i?'':' checked')+'><i></i></label>'}).join('')+'</div><div style="text-align:center">'+btn('new','＋ إنشاء مجموعة','','p')+'</div></details>'
 +'<div class="card"><div class="addc"><input id="cm-j" data-enter="join" dir="ltr" placeholder="الصقي رابط الدعوة هنا" autocapitalize="none" autocorrect="off">'+btn('join','انضمام','')+'</div></div>'}

function cardHtml(d,c){var done=c.checklist.filter(function(x){return x.d}).length,n=d.com.filter(function(x){return x.card_id==c.id}).length,late=c.due&&c.due<new Date().toLocaleDateString('en-CA');
 return'<div class="kc'+(late&&!c.done?' lt':'')+'" data-c="card" data-id="'+c.id+'">'+img(c,'cv')+(c.labels.length?'<div class="lbs">'+c.labels.map(function(i){return'<i style="--c:'+LB[i]+'"></i>'}).join('')+'</div>':'')+e(c.title)+(c.body?'<small class="ds">'+e(c.body)+'</small>':'')
 +'<div class="bg">'+(c.body&&!c.sub?'<span>☰</span>':'')+(c.due?'<span class="chip'+(c.done?' ok':late?' late':'')+'">🕒 '+new Date(c.due+'T00:00').toLocaleDateString('ar',{day:'numeric',month:'short'})+'</span>':'')+(c.checklist.length?'<span class="chip'+(done==c.checklist.length?' ok':'')+'">☑ '+done+'/'+c.checklist.length+'</span>':'')+(n?'<span>💬 '+n+'</span>':'')+'<span class="sp"></span><span>'+c.members.filter(function(m){return d.people[m]}).map(function(m){return av(d,m)}).join('')+'</span></div></div>'}

css.textContent+=`#sf .sum{display:grid;grid-template-columns:repeat(4,1fr);flex:none;margin:8px 12px 0;padding:8px 4px;border-radius:14px;border:1px solid var(--bd);background:var(--card);text-align:center;font-size:.72em;color:var(--mut)}#sf .sum b{display:block;font-size:1.6em;color:var(--tx)}#sf .sum .warn b{color:#c0392b}
#sf .col h3 .av{margin:0;flex:none}#sf .col .pp{height:5px;border-radius:9px;background:var(--ac2);margin:-2px 4px 10px;overflow:hidden}#sf .col .pp i{display:block;height:100%;background:var(--ac)}`;
var V='';try{V=localStorage.getItem('cm-view')||''}catch(x){}
function summary(d){var t=day(),open=d.cards.filter(function(x){return!isDone(x,d.lists)}),late=open.filter(function(x){return x.due&&x.due<t}).length;
 return'<div class="sum"><div><b>'+open.length+'</b>مفتوحة</div><div><b>'+open.filter(function(x){return x.due==t}).length+'</b>اليوم</div><div'+(late?' class="warn"':'')+'><b>'+late+'</b>متأخرة</div><div><b>'+(d.cards.length-open.length)+'</b>منجزة</div></div>'}
function peopleCols(d){return d.members.concat('').map(function(m){
  var cs=d.cards.filter(function(x){var who2=x.members.filter(function(i){return d.members.indexOf(i)>=0});return m?who2.indexOf(m)>=0:!who2.length});
  if(!m&&!cs.length)return'';var n=cs.filter(function(x){return isDone(x,d.lists)}).length;
  return'<section class="col"><h3>'+(m?av(d,m):'')+'<span>'+(m?e(who(d,m)):'بدون مسؤول')+' <small>'+cs.length+'</small></span></h3><div class="pp"><i style="width:'+(cs.length?Math.round(n/cs.length*100):0)+'%"></i></div><div class="kl" data-person="'+m+'" data-sc="p'+m+'">'
  +cs.map(function(x){var l=d.lists.find(function(q){return q.id==x.list_id});return cardHtml(d,Object.assign({},x,{body:l?l.name:'',sub:1}))}).join('')+'</div>'
  +(W(d)&&d.lists.length?'<div class="addc"><input id="cm-p'+m+'" data-enter="padd" data-id="'+m+'" maxlength="200" enterkeyhint="done" placeholder="أضيفي مهمة"><button type="button" data-c="paddbtn" data-id="'+m+'" aria-label="إضافة مهمة">＋</button></div>':'')+'</section>'}).join('')}
function boardHtml(d){
 return'<div class="bh"><button type="button" data-c="home" data-back aria-label="رجوع">→</button><h2>'+e(d.b.name)+'</h2>'+btn('team',d.members.slice(0,3).map(function(m){return av(d,m)}).join('')+(d.role=='owner'?' مشاركة':' الأعضاء'))+'</div><div class="tools">'+(W(d)&&d.lists.length&&V!='people'?btn('plus','＋ مهمة',d.lists[0].id,'new'):'')+'<input id="cm-q" type="search" placeholder="ابحثي عن مهمة" value="'+e(Q)+'">'+[['all','الكل'],['mine','مهامي'],['today','اليوم'],['late','متأخرة']].map(function(f){return'<button type="button" data-fl="'+f[0]+'">'+f[1]+'</button>'}).join('')+btn('view',V=='people'?'▦ حسب القوائم':'👥 حسب الأشخاص','')+btn('vision','🌟 الرؤية','')+btn('chat','💬 دردشة','')+btn('occ','🎉 المناسبات','')+btn('time','📅 الخط الزمني','')+'</div>'+(d.b.vision?btn('vision','🌟 '+e(d.b.vision),'','vs'):'')+'<div id="sf-m" role="status">'+(W(d)?'':'👁 مشاهدة فقط')+'</div>'
 +summary(d)+'<div class="cols" data-hscroll data-sc="cols">'+(V=='people'?peopleCols(d):d.lists.map(function(l){var cs=d.cards.filter(function(c){return c.list_id==l.id});
  return'<section class="col" data-col="'+l.id+'"><h3><span>'+e(l.name)+' <small>'+cs.length+'</small></span>'+(W(d)?btn('plus','＋',l.id,'plus')+btn('lmenu','⋯',l.id):'')+'</h3><div class="kl" data-list="'+l.id+'" data-sc="'+l.id+'">'+cs.map(function(c){return cardHtml(d,c)}).join('')+'</div>'+(W(d)?'<div class="addc"><input id="cm-a'+l.id+'" data-enter="add" data-id="'+l.id+'" maxlength="200" enterkeyhint="done" placeholder="أضيفي بطاقة"><button type="button" data-c="addbtn" data-id="'+l.id+'" aria-label="إضافة بطاقة">＋</button></div>':'')+'</section>'}).join('')
 +(W(d)?'<section class="col"><input id="cm-l" data-enter="list" maxlength="60" enterkeyhint="done" placeholder="＋ قائمة جديدة"></section>':''))+'</div>'}

function comments(d,c){return d.com.filter(function(x){return x.card_id==c.id}).map(function(x){var mine=x.user_id==A.uid()||d.role=='owner';
 return'<div class="ck">'+av(d,x.user_id)+'<span><small>'+e(who(d,x.user_id))+(x.created_at?' · '+new Date(x.created_at).toLocaleString('ar',{day:'numeric',month:'short',hour:'numeric',minute:'2-digit'}):'')+'</small>'+e(x.body)+'</span>'+(W(d)&&mine?btn('delcom','✕',x.id):'')+'</div>'}).join('')}
function team(d){var own=d.role=='owner',h='';
 if(own)h+='<h3>رابط دعوة</h3>'+roleSel('cm-sr',SR,'صلاحية الدعوة')+btn('mklink','🔗 إنشاء رابط','')+btn('revoke','إلغاء كل الروابط','')
  +(LINK?'<input id="cm-ln" dir="ltr" readonly value="'+e(LINK)+'">'+btn('sharelink','⤴ مشاركة الرابط','','p')+'<small>صالح 7 أيام. كل من يملكه يستطيع الانضمام.</small>':'');
 h+='<h3>الأعضاء</h3>'+d.members.map(function(m){var o=m==d.b.owner;return'<div class="ck">'+av(d,m)+'<span>'+e(who(d,m))+'<small>'+(o?'المالكة':RN[d.roles[m]])+'</small></span>'+(own&&!o?roleSel('cm-r'+m,d.roles[m],'صلاحية '+who(d,m)).replace('<select','<select data-role="'+e(m)+'"')+btn('kick','✕',m):'')+'</div>'}).join('');
 return h+(own?'<h3>إضافة من أصدقائي</h3><div id="cm-fr">'+(FR||'…')+'</div><h3>اسم المجموعة</h3><input id="cm-bn" data-f="bname" maxlength="60" value="'+e(d.b.name)+'">'+btn('delb','حذف المجموعة',''):btn('leave','مغادرة المجموعة',''))}
function view(d,c){var names=c.members.filter(function(m){return d.people[m]}).map(function(m){return who(d,m)}).join('، ');
 return img(c,'cvb')+'<h2 class="ro">'+e(c.title)+'</h2>'+(c.body?'<p class="ro">'+e(c.body)+'</p>':'')
 +(c.due?'<p>🕒 '+new Date(c.due+'T00:00').toLocaleDateString('ar',{day:'numeric',month:'long'})+(c.done?' ✓':'')+'</p>':'')+(names?'<p>👥 '+e(names)+'</p>':'')
 +(c.checklist.length?'<h3>قائمة المهام</h3>'+c.checklist.map(function(x){return'<div class="ck'+(x.d?' done':'')+'">'+(x.d?'☑':'☐')+'<span>'+e(x.t)+'</span></div>'}).join(''):'')
 +'<h3>التعليقات</h3>'+(comments(d,c)||'<small>لا تعليقات.</small>')}
function edit(d,c){var done=c.checklist.filter(function(x){return x.d}).length;
 return img(c,'cvb')+'<label class="upl">🖼 '+(c.cover?'تغيير الغلاف':'إضافة غلاف')+'<input id="cm-cv" type="file" accept="image/*" data-cover hidden></label>'+(c.cover?btn('nocover','إزالة الغلاف',''):'')+'<input id="cm-t" data-f="title" maxlength="200" value="'+e(c.title)+'"><textarea id="cm-b" data-f="body" maxlength="4000" placeholder="الوصف">'+e(c.body)+'</textarea>'
 +'<h3>القائمة</h3><select id="cm-mv" data-f="list_id">'+d.lists.map(function(l){return'<option value="'+l.id+'"'+(l.id==c.list_id?' selected':'')+'>'+e(l.name)+'</option>'}).join('')+'</select>'
 +'<h3>الملصقات</h3><div class="pick">'+LB.map(function(col,i){return'<button type="button" aria-label="ملصق '+(i+1)+'" class="lb'+(c.labels.indexOf(i)>=0?' on':'')+'" style="--c:'+col+'" data-c="label" data-id="'+i+'"></button>'}).join('')+'</div>'
 +'<h3>الأعضاء</h3><div class="pick">'+d.members.map(function(m){return btn('mem',e(who(d,m)),m,c.members.indexOf(m)>=0?'on':'')}).join('')+'</div>'
 +'<h3>الموعد</h3><input id="cm-d" type="date" data-f="due" value="'+e(c.due)+'">'+(c.due?btn('done',c.done?'✓ منجزة':'تعليم كمنجزة',''):'')
 +'<h3>قائمة المهام</h3>'+(c.checklist.length?'<div class="bar"><i style="width:'+Math.round(done/c.checklist.length*100)+'%"></i></div>':'')+c.checklist.map(function(x,i){return'<div class="ck'+(x.d?' done':'')+'">'+btn('tick',x.d?'☑':'☐',i)+'<span>'+e(x.t)+'</span>'+btn('untick','✕',i)+'</div>'}).join('')+'<input id="cm-ck" data-enter="ck" maxlength="200" placeholder="＋ مهمة (ثم إدخال)">'
 +'<h3>التعليقات</h3>'+comments(d,c)+'<input id="cm-cm" data-enter="com" maxlength="1000" enterkeyhint="send" placeholder="اكتبي تعليقاً…">'
 +btn('delc','حذف البطاقة','')}
css.textContent+=`#sf #cm-chat{display:flex;flex-direction:column;gap:6px;max-height:48vh;overflow-y:auto;overscroll-behavior:contain}
#sf .msg{align-self:flex-start;max-width:85%;background:var(--card);border-radius:12px;padding:7px 11px;white-space:pre-wrap;overflow-wrap:anywhere}#sf .msg.me{align-self:flex-end;background:var(--ac2)}
#sf .msg small{display:block;font-size:.72em;color:var(--mut)}
#sf .tl{border-inline-start:3px solid var(--c);padding-inline-start:12px;margin:8px 4px}#sf .tl small{color:var(--mut)}#sf .tl button{display:block;width:100%;text-align:start;border-radius:10px;margin:4px 0;background:var(--card)}
#sf #cm-tm{font-size:3em;text-align:center;font-variant-numeric:tabular-nums;margin:12px 0}`;
css.textContent+=`#sf.cm.bd{background:var(--bg)}
#sf .bh{background:var(--card);color:var(--tx);border-bottom:1px solid var(--bd)}#sf .bh h2{color:var(--tx)}#sf .bh h2:before{content:'';display:inline-block;width:10px;height:10px;border-radius:3px;background:var(--c);margin-inline-end:8px}
#sf .bh>button,#sf.cm .tools button{background:var(--card);color:var(--tx);border:1px solid var(--bd);border-radius:10px;font-size:.88em}
#sf.cm .tools button.on{background:var(--ac2);border-color:var(--ac);color:var(--tx)}#sf.cm .tools button.new{background:var(--tx);color:var(--bg);border-color:var(--tx);font-weight:600}
#sf .tools{padding-top:10px}#sf .tools input{border:1px solid var(--bd);border-radius:10px}#sf.cm.bd>#sf-m{color:var(--mut)}
#sf .col{background:color-mix(in srgb,var(--tx) 4%,var(--bg));box-shadow:none;border-radius:14px}
#sf .kc{border:1px solid var(--bd);border-radius:12px;box-shadow:0 1px 3px #0000000f;padding:12px;font-weight:600}
#sf .kc.lt{box-shadow:inset 0 3px #c0392b}#sf .kc .ds{display:block;font-weight:400;font-size:.82em;color:var(--mut);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#sf .kc .bg{font-weight:400}#sf .chip{border-radius:7px;background:transparent;border:1px solid var(--bd)}#sf .lbs i{width:24px;height:5px}
#sf.cm .addc button{background:var(--ac);color:var(--on,#fff)}
#sf .hi small{color:var(--mut)}#sf.cm:not(.bd) .hi h2{margin:2px 0 12px}
#sf .st div{box-shadow:var(--sh);text-align:start;padding:10px}
#sf .dash{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:12px}#sf .gr{margin-bottom:14px}#sf .dash>.card{margin:0;min-width:0;box-shadow:var(--sh);border-radius:18px}
#sf .wk{display:flex;gap:5px;align-items:flex-end;height:90px;margin-top:10px}#sf .wk div{flex:1;text-align:center;font-size:.68em;color:var(--mut)}#sf .wk i{display:block;border-radius:99px;background:var(--ac3,var(--ac2));margin-bottom:4px}#sf .wk .now i{background:var(--ac)}
#sf .dash>.tk{background:color-mix(in srgb,var(--ac) 16%,var(--card));color:var(--tx);text-align:center}#sf .tk #cm-tm{color:var(--tx)}#sf .tk #cm-tm{font-size:2em;margin:14px 0}#sf.cm .tk button{background:var(--card);color:var(--tx);border:1px solid var(--bd);padding:7px 12px}#sf.cm .tk button:first-of-type{background:var(--ac);border-color:var(--ac);color:var(--on,#fff)}
#sf .cal{display:grid;grid-template-columns:repeat(7,1fr);gap:2px;text-align:center;font-size:.72em;margin-top:8px}#sf .cal span{width:26px;height:26px;justify-self:center;display:grid;place-items:center;border-radius:50%}#sf .cal .wd{color:var(--mut)}#sf .dash>.cc{order:2}#sf .cal .due{background:var(--ac2);font-weight:700}#sf .cal .now{background:var(--ac);color:var(--on,#fff)}
#sf .wide{grid-column:1/-1}#sf .today small{font-size:.8em}
@media(min-width:800px){#sf .dash{grid-template-columns:repeat(2,1fr)}}`;
css.textContent+=`#sf .hero{position:relative;border-radius:22px;overflow:hidden;box-shadow:var(--sh);margin-bottom:12px;background:var(--card)}#sf .hero svg{display:block;width:100%;height:120px}#sf .hero div{padding:10px 16px}#sf .hero h2{margin:0}#sf .hero p{margin:2px 0;color:var(--mut);font-size:.85em}
#sf .st div{background:color-mix(in srgb,var(--k) 24%,var(--card));border:0;color:var(--tx);padding:10px 8px}#sf .st i{display:grid;place-items:center;width:26px;height:26px;margin-bottom:6px;border-radius:50%;background:var(--k);color:#fff;font-style:normal}
#sf .pns{display:grid;gap:10px;margin-bottom:12px;grid-template-columns:minmax(0,1fr)}#sf .pn{margin:0;border-radius:18px;box-shadow:var(--sh);padding:12px 14px}#sf .pn h3{margin:0 0 6px;font-size:1em}
#sf.cm .row{display:flex;align-items:center;gap:10px;width:100%;margin:0;padding:8px 2px;border:0;border-radius:10px;background:none;color:var(--tx);text-align:start;box-sizing:border-box}
#sf .row .n{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#sf .row .n small{display:block;overflow:hidden;text-overflow:ellipsis}#sf .row small{color:var(--mut);font-size:.76em}#sf .row .av{margin:0;flex:none}
#sf .track{flex:1.3;height:8px;border-radius:9px;background:var(--ac2);overflow:hidden}#sf .track i{display:block;height:100%;border-radius:9px;animation:grow .7s cubic-bezier(.2,.8,.2,1)}@keyframes grow{from{width:0}}
#sf .dt{flex:none;width:40px;padding:3px 0;border-radius:10px;background:var(--ac2);text-align:center;line-height:1.2}#sf .dt small,#sf .dt b{display:block}#sf .dt.late{background:color-mix(in srgb,#c0392b 24%,var(--card))}
#sf button.row:active,#sf .st div:active{transform:scale(.98)}
@media(hover:hover){#sf button.row:hover{background:var(--ac2)}#sf .kc:hover{transform:translateY(-2px)}}
@media(min-width:800px){#sf .pns{grid-template-columns:repeat(2,minmax(0,1fr))}#sf .hero svg{height:170px}}
@media(prefers-reduced-motion:reduce){#sf .track i{animation:none}}`;
function msgs(d){return d.com.filter(function(x){return!x.card_id}).map(function(x){return'<div class="msg'+(x.user_id==A.uid()?' me':'')+'"><small>'+e(who(d,x.user_id))+' · '+new Date(x.created_at).toLocaleTimeString('ar',{hour:'numeric',minute:'2-digit'})+'</small>'+e(x.body)+'</div>'}).join('')||'<small>لا رسائل بعد.</small>'}
function chat(d){return'<div id="cm-chat">'+msgs(d)+'</div>'+(W(d)?'<div class="addc"><input id="cm-msg" data-enter="msg" maxlength="1000" enterkeyhint="send" placeholder="اكتبي رسالة">'+btn('sendmsg','➤','')+'</div>':'')}
function down(){var el=$('cm-chat');if(el)el.scrollTop=el.scrollHeight}
function timeline(d){var last='',l=d.cards.filter(function(x){return x.due}).sort(function(a,b){return a.due<b.due?-1:1});
 return l.map(function(x){var h=x.due!=last?'<small>'+new Date(x.due+'T00:00').toLocaleDateString('ar',{weekday:'long',day:'numeric',month:'long'})+'</small>':'';last=x.due;return'<div class="tl">'+h+btn('card',(x.done?'✓ ':'')+e(x.title),x.id)+'</div>'}).join('')||'<small>أضيفي موعدًا لأي بطاقة لتظهر هنا.</small>'}
function sheet(d){var c=card(),head,body;
 if(cid=='team'){head=d.role=='owner'?'المشاركة':'الأعضاء';body=team(d)}
 else if(cid=='vision'){head='الرؤية';body=vision(d)}
 else if(cid=='chat'){head='دردشة المجموعة';body=chat(d)}
 else if(cid=='occ'){head='مناسباتنا';body=occasions(d)}
 else if(cid=='time'){head='الخط الزمني';body=timeline(d)}
 else if(c){var l=d.lists.find(function(x){return x.id==c.list_id});head=l?l.name:'';body=W(d)?edit(d,c):view(d,c)}
 else{cid=null;return''}
 var sb=cid=='chat',on=false;try{on=sb&&localStorage.getItem('sf-side')=='1'}catch(x){}
 return'<div class="shade'+(on?' dock':'')+'" data-c="shade"><div class="sheet" role="dialog" aria-modal="true" data-sc="sheet"><div class="shh"><b>'+e(head)+'</b>'+(sb?'<button type="button" class="sdb" data-c="side">'+(on?'⛶ ملء الشاشة':'◧ جانبية')+'</button>':'')+'<button type="button" data-c="close" data-back>✕ إغلاق</button></div>'+body+'</div></div>'}
function grow(){var t=$('cm-b');if(t){t.style.height='auto';t.style.height=t.scrollHeight+2+'px'}}

async function friends(){var d=cur(),u=A.uid(),S=A.SB;
 var f=ok(await S.from('friends').select('*').eq('status','accepted')).map(function(x){return x.a==u?x.b:x.a}).filter(function(i){return d.members.indexOf(i)<0});
 var p=f.length?ok(await S.from('profiles').select('id,name').in('id',f)):[],el=$('cm-fr');
 FR=p.map(function(x){return btn('invite','＋ '+e(x.name),x.id,'')}).join('')||'<small>لا يوجد أصدقاء لإضافتهم.</small>';if(el)el.innerHTML=FR}

function sortable(){if(!window.Sortable)return;var cols=box.querySelector('.cols');
 var base={animation:180,delay:220,delayOnTouchOnly:true,forceFallback:true,fallbackOnBody:false,scroll:cols,forceAutoScrollFallback:true,bubbleScroll:true,scrollSensitivity:70,scrollSpeed:14};
 function start(){drag=true;cols.classList.add('dragging');if(navigator.vibrate)navigator.vibrate(10)}
 function end(){drag=false;cols.classList.remove('dragging')}
 function save(up){paint();Promise.all(up).then(function(r){r.forEach(ok)}).catch(function(x){console.error(x);loadBoard().then(function(){say('تعذّر حفظ الترتيب')})})}
 new Sortable(cols,Object.assign({},base,{draggable:'[data-col]',handle:'h3',filter:'button',preventOnFilter:false,onStart:start,
  onEnd:function(){end();var d=cur(),up=[];[].forEach.call(cols.querySelectorAll('[data-col]'),function(k,i){var l=d.lists.find(function(q){return q.id==k.dataset.col});if(l&&l.pos!=i){l.pos=i;up.push(A.SB.from('board_lists').update({pos:i}).eq('id',l.id))}});d.lists.sort(function(a,b){return a.pos-b.pos});save(up)}}));
 box.querySelectorAll('.kl').forEach(function(el){
  if(el.dataset.person!==undefined){new Sortable(el,Object.assign({},base,{group:'cmp',sort:false,emptyInsertThreshold:40,onStart:start,onEnd:function(v){end();
    var x=cur().cards.find(function(q){return q.id==v.item.dataset.id}),from=v.from.dataset.person,to=v.to.dataset.person;if(!x||from==to)return paint();
    patch({members:to?x.members.filter(function(i){return i!=from&&i!=to}).concat(to):[]},x).catch(function(z){say('تعذّر الحفظ: '+z.message);loadBoard()})}}));return}
  new Sortable(el,Object.assign({},base,{group:'cm',emptyInsertThreshold:40,onStart:start,
   onEnd:function(v){end();var d=cur(),up=[];
    [v.from,v.to].filter(function(x,i,a){return a.indexOf(x)==i}).forEach(function(l){[].forEach.call(l.children,function(k,i){var c=d.cards.find(function(q){return q.id==k.dataset.id});if(c&&(c.pos!=i||c.list_id!=l.dataset.list)){c.pos=i;c.list_id=l.dataset.list;up.push(A.SB.from('board_cards').update({pos:i,list_id:c.list_id}).eq('id',c.id))}})});
    d.cards.sort(function(a,b){return a.pos-b.pos});save(up)}}))})}

function blur(){var a=document.activeElement;if(a&&box.contains(a))a.blur()}
async function patch(v,c){c=c||card();if(!c)return;Object.assign(c,v);paint();ok(await A.SB.from('board_cards').update(v).eq('id',c.id))}
async function join(text){var m=String(text||'').match(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/i);if(!m)return say('الرابط غير صحيح.');
 var r=await A.SB.rpc('join_board',{p_token:m[0]});pend('');if(r.error)return say(/invalid/.test(r.error.message)?'انتهت صلاحية الرابط أو أُلغي.':'خطأ: '+r.error.message);
 bid=r.data;cid=null;paint();return loadBoard()}
function next(l){return l.reduce(function(m,x){return Math.max(m,x.pos+1)},0)}
async function addCard(inp,list,members){var title=inp.value.trim(),d=cur(),b=bid;if(!title)return;inp.value='';Q='';FL='all';
 var q=$('cm-q');if(q)q.value='';
 var row={board_id:b,list_id:list,title:title,members:members,pos:next(d.cards.filter(function(x){return x.list_id==list}))};
 var tmp=Object.assign({id:'tmp'+Date.now()+Math.random(),body:'',labels:[],checklist:[],due:null,done:false,cover:null},row);
 function show(){paint(true);var f=$(inp.id),col=f&&f.closest('.col'),cl=col&&col.querySelector('.kl');if(cl)cl.scrollTop=cl.scrollHeight}
 d.cards.push(tmp);show();
 var r=await A.SB.from('board_cards').insert(row).select().single();
 var now=D.b[b];if(!now)return;now.cards=now.cards.filter(function(x){return x.id!==tmp.id&&(!r.data||x.id!==r.data.id)});
 if(r.data)now.cards.push(r.data);
 if(bid!==b)return;show();
 if(r.error){var f=$(inp.id);if(f&&!f.value)f.value=title;say('لم تُضف المهمة: '+r.error.message)}}
async function act(a,id,el){var S=A.SB,d=cur(),c=card();
 if(a=='join'){var tx0=$('cm-j').value;blur();return join(tx0)}
 if(a!='open'&&a!='home'&&a!='close'&&a!='shade'&&a!='card'&&a!='team'&&a!='leave'&&a!='new'&&a!='chat'&&a!='time'&&a!='heroreset'&&a!='vision'&&a!='view'&&a!='side'&&a!='occ'&&!W(d))return;
 if(a=='side'){blur();try{localStorage.setItem('sf-side',localStorage.getItem('sf-side')=='1'?'':'1')}catch(x){}paint();return down()}
 if(a=='occ'){blur();cid='occ';return paint()}
 if(a=='occadd'){var t=$('cm-ot').value.trim(),dt=$('cm-od').value,y=$('cm-oy').checked;if(!t||!dt)return say('اكتبي اسم المناسبة وتاريخها.');blur();
  ok(await S.from('board_events').insert({board_id:bid,title:t,date:dt,yearly:y}));OC={t:'',d:'',y:true};await loadBoard();if(window.SFOccLoad)SFOccLoad();return}
 if(a=='occdel'){if(!confirm('حذف هذه المناسبة؟'))return;ok(await S.from('board_events').delete().eq('id',id));await loadBoard();if(window.SFOccLoad)SFOccLoad();return}
 if(a=='occlists'){var add=['خططنا','إنجازاتنا','أحلامنا'].filter(function(n){return!d.lists.some(function(l){return l.name==n})}),p=next(d.lists);if(add.length)ok(await S.from('board_lists').insert(add.map(function(n,i){return{board_id:bid,name:n,pos:p+i}})));cid=null;await loadBoard();return}
 if(a=='view'){blur();V=V=='people'?'':'people';try{localStorage.setItem('cm-view',V)}catch(x){}return paint()}
 if(a=='paddbtn'){el=$('cm-p'+id);if(!el.value.trim())return el.focus();a='padd'}
 if(a=='padd'){var pi=$('cm-p'+id),l0=d.lists[0];if(!l0)return say('أضيفي قائمة أولاً.');return addCard(pi,l0.id,id?[id]:[])}
 if(a=='vision'){blur();cid='vision';return paint()}
 if(a=='nobg'){var was=d.b.bg;ok(await S.from('boards').update({bg:null}).eq('id',bid));drop(was);return loadBoard()}
 if(a=='heroreset'){try{localStorage.removeItem('cm-hero')}catch(x){}return paint()}
 if(a=='chat'){blur();cid='chat';paint();return down()}
 if(a=='time'){blur();cid='time';return paint()}
 if(a=='sendmsg'||a=='msg'){var inp=$('cm-msg'),txt=inp.value.trim();if(!txt)return;inp.value='';
  var r=await S.from('board_comments').insert({board_id:bid,body:txt});if(r.error){inp.value=txt;ok(r)}
  await loadBoard();var box2=$('cm-chat');if(box2){box2.innerHTML=msgs(cur());down()}return}
 if(a=='delcom'){ok(await S.from('board_comments').delete().eq('id',id));return loadBoard()}
 if(a=='mklink'){var inv=ok(await S.from('board_invites').insert({board_id:bid,role:SR}).select().single());LINK=location.origin+location.pathname+'#board='+inv.token;return paint()}
 if(a=='sharelink'){if(navigator.share)return navigator.share({title:d.b.name,url:LINK}).catch(function(){});await navigator.clipboard.writeText(LINK);return say('نُسخ الرابط.')}
 if(a=='revoke'){ok(await S.from('board_invites').delete().eq('board_id',bid));LINK='';paint();return say('أُلغيت الروابط.')}
 if(a=='plus'){var f=$('cm-a'+id);f.scrollIntoView({block:'nearest',inline:'nearest'});return f.focus()}
 if(a=='addbtn'){el=$('cm-a'+id);if(!el.value.trim())return el.focus();a='add'}
 if(a=='nocover'){var old=c.cover;await patch({cover:null});return drop(old)}
 if(a=='new'){var n=$('cm-n').value.trim();if(!n)return say('اكتبي اسم المجموعة.');var col=box.querySelector('[name="cm-c"]:checked').value;blur();
  var b=ok(await S.from('boards').insert({name:n,color:col}).select().single());
  ok(await S.from('board_lists').insert(['للتنفيذ','قيد العمل','تمّ'].map(function(x,i){return{board_id:b.id,name:x,pos:i}})));
  D.boards=(D.boards||[]).concat(b);bid=b.id;paint();return loadBoard()}
 if(a=='open'){Q='';FL='all';bid=id;cid=null;paint();return loadBoard()}
 if(a=='home'){blur();bid=cid=null;paint();return loadBoards()}
 if(a=='close'||a=='shade'){blur();cid=null;return paint()}
 if(a=='card'){if(String(id).indexOf('tmp')==0)return;blur();cid=id;return paint()}
 if(a=='team'){cid='team';LINK=FR='';paint();if(d.role=='owner')await friends();return}
 if(a=='add')return addCard(el,id,[]);
 if(a=='list'||a=='ck'||a=='com'){var tx=el.value.trim();if(!tx)return;el.value='';
  if(a=='list')ok(await S.from('board_lists').insert({board_id:bid,name:tx,pos:next(d.lists)}));
  if(a=='com')ok(await S.from('board_comments').insert({board_id:bid,card_id:cid,body:tx}));
  var key=el.id;el.blur();if(a=='ck')await patch({checklist:c.checklist.concat({t:tx,d:false})});else await loadBoard();
  var again=$(key);if(again&&a!='list')again.focus();return}
 if(a=='label'){var i=+id;return patch({labels:c.labels.indexOf(i)>=0?c.labels.filter(function(x){return x!=i}):c.labels.concat(i)})}
 if(a=='mem')return patch({members:c.members.indexOf(id)>=0?c.members.filter(function(x){return x!=id}):c.members.concat(id)});
 if(a=='done')return patch({done:!c.done});
 if(a=='tick')return patch({checklist:c.checklist.map(function(x,i){return i==id?{t:x.t,d:!x.d}:x})});
 if(a=='untick')return patch({checklist:c.checklist.filter(function(x,i){return i!=id})});
 if(a=='delc'){if(!confirm('حذف البطاقة؟'))return;ok(await S.from('board_cards').delete().eq('id',cid));drop(c.cover);cid=null;return loadBoard()}
 if(a=='lmenu'){var l=d.lists.find(function(x){return x.id==id}),nm=prompt('اسم القائمة (اتركيه فارغاً لحذفها)',l.name);if(nm===null)return;
  if(nm.trim())ok(await S.from('board_lists').update({name:nm.trim()}).eq('id',id));else{if(!confirm('حذف القائمة وكل بطاقاتها؟'))return;var cv=d.cards.filter(function(x){return x.list_id==id&&x.cover}).map(function(x){return x.cover});ok(await S.from('board_lists').delete().eq('id',id));cv.forEach(drop)}return loadBoard()}
 if(a=='invite'){ok(await S.from('board_members').insert({board_id:bid,user_id:id,role:SR}));await loadBoard();return friends()}
 if(a=='kick'){if(!confirm('إزالة هذا العضو؟'))return;ok(await S.from('board_members').delete().eq('board_id',bid).eq('user_id',id));await loadBoard();return friends()}
 if(a=='leave'){if(!confirm('مغادرة المجموعة؟'))return;ok(await S.from('board_members').delete().eq('board_id',bid).eq('user_id',A.uid()))}
 else if(a=='delb'){if(!confirm('حذف المجموعة نهائياً بكل ما فيها؟'))return;var cvs=d.cards.map(function(x){return x.cover}).concat(d.b.bg).filter(Boolean);if(cvs.length)await S.storage.from(BK).remove(cvs);ok(await S.from('boards').delete().eq('id',bid))}
 else return;
 delete D.b[bid];D.boards=(D.boards||[]).filter(function(x){return x.id!=bid});bid=cid=null;paint();return loadBoards()}
function run(a,id,el){act(a,id,el).catch(function(x){console.error(x);say('خطأ: '+x.message)})}

function bind(){if(box._cm)return;box._cm=1;
 box.addEventListener('click',function(ev){var x=ev.target.closest('[data-c]');if(!x||A.mode()!='groups')return;
  if(x.dataset.c=='shade'&&ev.target!==x)return;run(x.dataset.c,x.dataset.id,x)});
 box.addEventListener('keydown',function(ev){var x=ev.target;if(ev.key=='Enter'&&!ev.isComposing&&x.dataset.enter){ev.preventDefault();run(x.dataset.enter,x.dataset.id,x)}});
 box.addEventListener('change',function(ev){var x=ev.target,f=x.dataset.f,v=x.value.trim();
  if(x.hasAttribute('data-hero')){var pic=x.files[0];x.blur();if(pic)setHero(pic).catch(function(z){console.error(z);say('تعذّر قراءة الصورة')});return}
  if(x.hasAttribute('data-cover')){var file=x.files[0];x.blur();setCover(file).catch(function(z){console.error(z);say('تعذّر رفع الصورة: '+z.message)});return}
  if(x.id=='cm-sr'){SR=x.value;LINK='';x.blur();paint();friends().catch(function(){});return}
  if(x.dataset.role){var m=x.dataset.role,rv=x.value;x.blur();A.SB.from('board_members').update({role:rv}).eq('board_id',bid).eq('user_id',m).then(function(r){ok(r);return loadBoard()}).then(friends).catch(function(){});return}
  if(x.hasAttribute('data-bg')){var bf=x.files[0];x.blur();if(bf)setBg(bf).catch(function(z){console.error(z);say('تعذّر رفع الصورة: '+z.message)});return}
  if(!f||!W(cur()))return;
  if(f=='vision'){var bd=cur();A.SB.from('boards').update({vision:v}).eq('id',bid).then(function(r){ok(r);bd.b.vision=v;paint()}).catch(function(z){say('تعذّر الحفظ: '+z.message)});return}
  if(f=='bname'){if(v)A.SB.from('boards').update({name:v}).eq('id',bid).then(function(r){ok(r);cur().b.name=v});return}
  if(f=='title'&&!v)return;var o={};o[f]=f=='due'?v||null:v;var c=card();if(!c)return;
  if(f=='list_id')o.pos=next(cur().cards.filter(function(q){return q.list_id==v}));
  setTimeout(function(){patch(o,c).catch(function(z){say('تعذّر الحفظ: '+z.message)})},0)});
 box.addEventListener('input',function(ev){if(ev.target.id=='cm-b')grow();if(ev.target.id=='cm-q'){Q=ev.target.value;filt()}});
 box.addEventListener('click',function(ev){var f=ev.target.closest('[data-fl]');if(f){FL=f.dataset.fl;filt()}});
 document.addEventListener('keydown',function(ev){if(ev.key=='Escape'&&cid&&box.isConnected&&A.mode()=='groups')run('close')});
 var y0=null,sh=null;
 box.addEventListener('pointerdown',function(ev){var h=ev.target.closest('.shh');if(!h||ev.target.closest('button'))return;sh=h.parentNode;y0=ev.clientY;h.setPointerCapture(ev.pointerId)});
 box.addEventListener('pointermove',function(ev){if(y0!==null){sh.style.animation='none';sh.style.transform='translateY('+Math.max(0,ev.clientY-y0)+'px)'}});
 function up(ev){if(y0===null)return;var dy=ev.clientY-y0;y0=null;if(ev.type=='pointerup'&&dy>90)run('close');else sh.style.transform=''}
 box.addEventListener('pointerup',up);box.addEventListener('pointercancel',up);
 box.addEventListener('focusout',function(){setTimeout(function(){if(dirty)paint()},150)})}

function fit(){var v=window.visualViewport;if(!box||!v)return;if(box.classList.contains('bd')){box.style.height=v.height+'px';box.style.top=v.offsetTop+'px';box.style.bottom='auto'}else box.style.height=box.style.top=box.style.bottom=''}
if(window.visualViewport){visualViewport.addEventListener('resize',fit);visualViewport.addEventListener('scroll',fit)}
css.textContent+=`
#sf.cm button,#sf.cm .kc{touch-action:manipulation;-webkit-tap-highlight-color:transparent}
#sf.cm.bd{overflow:hidden;animation:none}
#sf.cm .cols{overscroll-behavior:contain;-webkit-overflow-scrolling:touch}
#sf.cm .col{max-height:100%;min-height:0;box-shadow:none;border:1px solid var(--bd)}
#sf.cm .kl{overscroll-behavior:contain;-webkit-overflow-scrolling:touch;padding:2px;gap:6px}
#sf.cm .col h3{font-weight:600}#sf.cm .col h3 small{background:color-mix(in srgb,var(--tx) 8%,transparent);border-radius:6px;padding:1px 7px;margin-inline-start:4px}
#sf.cm .kc{flex:none;border-radius:8px;padding:10px 12px;font-weight:500;line-height:1.5;box-shadow:0 1px 2px #0000001a;transition:border-color .15s,box-shadow .15s,opacity .2s}
#sf.cm .kc[data-id^=tmp]{opacity:.55}
@media(hover:hover){#sf.cm .kc:hover{border-color:var(--ac);box-shadow:0 3px 10px #0000001f}}
#sf.cm .addc{flex:none;margin-top:6px}
#sf.cm .tools{scrollbar-width:none}#sf.cm .tools::-webkit-scrollbar{display:none}
`;
css.textContent+=`#sf .shh .sdb{display:none}
@media(min-width:700px){#sf .shh .sdb{display:inline-block}
#sf.cm .shade.dock{right:auto;width:min(380px,45vw);background:none;align-items:stretch}
#sf.cm .shade.dock .sheet{height:100%;max-height:100%;border-radius:0;animation:none;display:flex;flex-direction:column;box-shadow:4px 0 18px #0002}
#sf.cm .shade.dock #cm-chat{flex:1;min-height:0;max-height:none}
#sf.cm.bd:has(.shade.dock){padding-left:min(380px,45vw)}}
@media(max-width:699px){#sf.cm .shade.dock{right:0;width:auto}}`;
var OC={t:'',d:'',y:true};
function occNext(x){var t=day();if(!x.yearly||x.date>=t)return x.date;var y=+t.slice(0,4),f=function(y){var md=x.date.slice(5);if(md=='02-29'&&new Date(y,1,29).getMonth()!=1)md='02-28';return y+'-'+md};return f(y)>=t?f(y):f(y+1)}
function occasions(d){var t=day(),l=(d.occ||[]).slice().sort(function(a,b){var x=occNext(a),y=occNext(b),p=x<t,q=y<t;return p-q||x.localeCompare(y)});
 var rows=l.map(function(x){var n=occNext(x),k=Math.round((Date.parse(n)-Date.parse(t))/864e5),yr=+n.slice(0,4)-+x.date.slice(0,4);
  return'<div class="row"><span class="n">'+e(x.title)+'<small>'+new Date(n+'T12:00').toLocaleDateString('ar',{day:'numeric',month:'long',year:'numeric'})+(x.yearly?' · ↻ سنوياً'+(yr>0?' · الذكرى '+yr:''):'')+'</small></span><small>'+(k==0?'اليوم 🎉':k>0?'بعد '+k+' يوم':'مضت')+'</small>'+(W(d)?btn('occdel','✕',x.id):'')+'</div>'}).join('')||'<p>لا مناسبات بعد.</p>';
 return rows+(W(d)?'<h3>مناسبة جديدة</h3><input id="cm-ot" data-oc="t" maxlength="120" placeholder="اسم المناسبة" value="'+e(OC.t)+'"><input id="cm-od" data-oc="d" type="date" value="'+e(OC.d)+'"><label><input type="checkbox" id="cm-oy" data-oc="y"'+(OC.y?' checked':'')+'> تكرار سنوي</label>'+btn('occadd','حفظ المناسبة','','p')+btn('occlists','＋ قوائم: خططنا، إنجازاتنا، أحلامنا',''):'')}
document.addEventListener('input',function(ev){var k=ev.target.dataset&&ev.target.dataset.oc;if(k)OC[k]=k=='y'?ev.target.checked:ev.target.value});
css.textContent+=`#sf.cm .sheet label input[type=checkbox]{display:inline-block;width:auto;margin-inline-end:6px}`;
/* ودجات صفحة المجموعات: ضغط مطوّل للنقل وتغيير الحجم والإخفاء */
var WE=false,WS=null,lpAt=0;
function wcfg(v){try{if(v)localStorage.setItem('cm-wid',JSON.stringify(v));return JSON.parse(localStorage.getItem('cm-wid'))||{o:[],s:{},h:{}}}catch(x){return v||{o:[],s:{},h:{}}}}
function widgets(){var els=[].slice.call(box.querySelectorAll('.hero,.st,.dash>.card,.pns>.pn'));if(!els.length)return;var c=wcfg(),g=document.createElement('div');g.className='wg'+(WE?' edit':'');els[0].parentNode.insertBefore(g,els[0]);
 var items=els.map(function(el){var h=el.querySelector('h3,b'),k=el.classList.contains('hero')?'hero':el.classList.contains('st')?'stats':(h?h.textContent.trim():el.className),w=document.createElement('div'),full=c.s[k]!=null?c.s[k]:!el.matches('.dash>.card');
  w.className='wgi'+(full?' full':'')+(c.h[k]?' off':'');w.dataset.k=k;w.appendChild(el);
  if(WE)w.insertAdjacentHTML('beforeend','<div class="wgb"><button type="button" data-w="size">'+(full?'تصغير':'تكبير')+'</button><button type="button" data-w="off">'+(c.h[k]?'تفعيل':'تعطيل')+'</button></div>');return w});
 items.sort(function(a,b){var x=c.o.indexOf(a.dataset.k),y=c.o.indexOf(b.dataset.k);return(x<0?99:x)-(y<0?99:y)}).forEach(function(w){g.appendChild(w)});
 box.querySelectorAll('.dash,.pns').forEach(function(x){if(!x.children.length)x.remove()});
 if(WE){g.insertAdjacentHTML('beforebegin','<button type="button" class="wgdone" data-w="done">✓ تم</button>');
  if(window.Sortable){if(WS&&WS.el.isConnected)WS.destroy();WS=new Sortable(g,{animation:180,forceFallback:true,filter:'button',preventOnFilter:false,onStart:function(){drag=true},onEnd:function(){drag=false;var n=wcfg();n.o=[].map.call(g.children,function(x){return x.dataset.k});wcfg(n)}})}}}
(function(){var tm=0,x=0,y=0;function stop(){clearTimeout(tm)}
document.addEventListener('pointerdown',function(ev){stop();if(WE||bid||!box||!ev.target.closest||!ev.target.closest('.wgi'))return;x=ev.clientX;y=ev.clientY;tm=setTimeout(function(){WE=true;lpAt=Date.now();if(navigator.vibrate)navigator.vibrate(20);paint()},550)});
document.addEventListener('pointermove',function(ev){if(Math.abs(ev.clientX-x)+Math.abs(ev.clientY-y)>10)stop()});
['pointerup','pointercancel','scroll'].forEach(function(n){document.addEventListener(n,stop,true)});
document.addEventListener('click',function(ev){if(!box||bid||!ev.target.closest)return;var b=ev.target.closest('[data-w]'),w=ev.target.closest('.wgi');
 if(!(WE&&(b||w))&&!(w&&Date.now()-lpAt<700))return;ev.preventDefault();ev.stopPropagation();if(!b)return;
 var c=wcfg();if(b.dataset.w=='done')WE=false;else if(b.dataset.w=='size')c.s[w.dataset.k]=!w.classList.contains('full');else c.h[w.dataset.k]=!c.h[w.dataset.k];wcfg(c);paint()},true)})();
css.textContent+=`
#sf .wg{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-bottom:12px;align-items:start}
#sf .wgi{position:relative;min-width:0;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}#sf .wgi.full{grid-column:1/-1}#sf .wgi>*:first-child{margin:0}
#sf .wgi.off{display:none}#sf .wg.edit .wgi.off{display:block;opacity:.4}
#sf .wg.edit .wgi{touch-action:none;outline:2px dashed var(--ac);border-radius:16px;animation:jig .14s ease-in-out infinite alternate}
#sf .wgb{position:absolute;bottom:6px;left:6px;display:flex;gap:6px}#sf.cm .wgb button,#sf.cm .wgdone{margin:0;padding:6px 12px;border:0;border-radius:8px;background:var(--tx);color:var(--bg);font-size:.8em}#sf.cm .wgdone{display:block;margin-bottom:10px}
/* أسلوب لوحة المهام */
#sf.cm.bd,#sf.cm.bd.pic{background:var(--card)}
#sf.cm.bd .bh{background:var(--card);color:var(--tx);border-bottom:1px solid var(--bd)}#sf.cm.bd .bh h2{color:var(--tx)}#sf.cm.bd .bh>button{background:var(--card);color:var(--tx);border:1px solid var(--bd)}
#sf.cm.bd .tools{padding-bottom:8px}#sf.cm.bd .tools button{background:var(--card);color:var(--tx);border:1px solid var(--bd)}#sf.cm.bd .tools button.on{background:color-mix(in srgb,var(--tx) 10%,var(--card))}#sf.cm.bd .tools button.new{background:var(--tx);color:var(--card)}#sf.cm.bd .tools input{border:1px solid var(--bd)}
#sf.cm.bd .col{background:color-mix(in srgb,var(--tx) 3%,var(--card));border:0;border-radius:10px}
#sf.cm.bd .col h3 span:before{content:'';display:inline-block;width:11px;height:11px;border-radius:50%;border:2px dotted #999;margin-inline-end:8px}
#sf.cm.bd .col:nth-child(2) h3 span:before{border-color:#d9a400}#sf.cm.bd .col:nth-child(3) h3 span:before{border-color:#3563d9}
#sf.cm.bd .kc{background:var(--card);font-size:.92em}#sf.cm.bd .kc .chip{border:0;background:color-mix(in srgb,var(--tx) 6%,transparent);padding:2px 8px}#sf.cm.bd .kc .chip.late{color:#c0392b;background:#c0392b1a}
#sf .sortable-fallback{rotate:3deg;box-shadow:0 12px 28px #0003!important;opacity:1!important}
#sf .sortable-ghost{opacity:.25}
@media(min-width:900px){#sf.cm.bd{padding-right:210px}#sf.cm.bd .tools{position:absolute;top:0;bottom:0;right:0;width:210px;box-sizing:border-box;flex-direction:column;align-items:stretch;overflow-y:auto;padding:14px 10px;background:color-mix(in srgb,var(--tx) 4%,var(--card));border-left:1px solid var(--bd)}
#sf.cm.bd .tools input{flex:none;max-width:none}#sf.cm.bd .tools button{text-align:start}#sf.cm.bd .tools button:not(.new):not(.on){border-color:transparent;background:transparent}}
`;
window.SFC={
 show:function(api){A=api;box=A.box();bind();setTimeout(fit,0);bid=cid=null;paint();
  if(rt)A.SB.removeChannel(rt);
  if(A.SB.channel){rt=A.SB.channel('cm-'+Date.now());['boards','board_lists','board_cards','board_members','board_comments','board_events'].forEach(function(n){rt.on('postgres_changes',{event:'*',schema:'public',table:n},function(){clearTimeout(t);t=setTimeout(function(){if(box.isConnected)reload().catch(function(){})},300)})});rt.subscribe()}
  var tk=pend();if(tk)join(tk).catch(function(x){say('خطأ: '+x.message)});loadBoards().catch(function(){})},
 stop:function(){WE=false;if(box)box.style.height=box.style.top=box.style.bottom='';if(rt){A.SB.removeChannel(rt);rt=null}drag=dirty=false}};
})();
