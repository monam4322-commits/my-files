/* المجموعات: لوحات على طريقة Trello، قسم عادي داخل التطبيق وودجاته من ودجات التطبيق */
(function(){
var A={get SB(){return SB},uid:function(){return CU&&CU.id}},box=document.getElementById('v'),layer=document.createElement('div'),loading=false,NC='',bid=null,cid=null,rt=null,t,drag=false,dirty=false,D={boards:null,b:{}};
var SR='viewer',FR='',LINK='',JK='cm-join',RN={viewer:'مشاهدة فقط',editor:'تعديل'};
var COL=['#627061','#8a6a4f','#4f6d8a','#8a5a6d','#6b5b8a','#3f7d74'],LB=['#d9825f','#e0b44c','#6fa36b','#5b93c4','#9a7bbd','#d27390'];
var css=document.createElement('style');
css.textContent=`:is(#cm-root,#cm-layer) h3{margin:0 0 6px;font-size:1em;color:var(--ac)}
:is(#cm-root,#cm-layer) input{display:block;width:100%;box-sizing:border-box;margin:6px 0;padding:11px 16px;font:inherit;font-size:16px;border-radius:999px;border:1px solid var(--bd);background:var(--card);color:var(--tx)}
:is(#cm-root,#cm-layer) input[type=file][hidden]{display:none}
:is(#cm-root,#cm-layer) button{font:inherit;padding:8px 16px;margin:3px;border-radius:999px;border:1px solid var(--bd);background:var(--ac2);color:var(--tx);cursor:pointer;touch-action:manipulation}
:is(#cm-root,#cm-layer) button.p{background:var(--ac);color:var(--on,#fff)}
:is(.cmx,#sf).cm{touch-action:pan-x pan-y}:is(.cmx,#sf).cm>*{max-width:720px}
:is(.cmx,#sf) .gr{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:12px}
:is(.cmx,#sf) .gr button{margin:0;height:104px;border-radius:22px;border:0;text-align:right;display:flex;flex-direction:column;justify-content:flex-end;padding:14px;color:#fff;background:linear-gradient(140deg,var(--c),color-mix(in srgb,var(--c) 55%,#fff));box-shadow:0 6px 16px #0002;font-weight:600;text-shadow:0 1px 3px #0006}
:is(.cmx,#sf) .dots{display:flex;gap:10px;justify-content:center;margin:8px 0}:is(.cmx,#sf) .dots input{display:none}:is(.cmx,#sf) .dots i{display:block;width:30px;height:30px;border-radius:50%;background:var(--c);border:3px solid transparent;box-shadow:0 0 0 1px var(--bd)}:is(.cmx,#sf) .dots :checked+i{border-color:var(--card,#fff);box-shadow:0 0 0 2px var(--c)}
:is(.cmx,#sf).cm.bd{display:flex;flex-direction:column;overflow:hidden;padding:env(safe-area-inset-top) 0 0;background:linear-gradient(165deg,color-mix(in srgb,var(--c) 34%,var(--bg)),var(--bg) 75%)}
:is(.cmx,#sf).cm.bd>*{max-width:none}:is(.cmx,#sf) .bh{display:flex;align-items:center;gap:8px;padding:10px 12px}:is(.cmx,#sf) .bh h2{flex:1;margin:0;font-size:1.1em;text-align:right;color:var(--tx)}
:is(.cmx,#sf) .av{display:inline-grid;place-items:center;width:28px;height:28px;border-radius:50%;background:var(--ac2);color:var(--ac);font-size:.8em;font-weight:600;border:2px solid var(--card);margin-inline-start:-8px}
:is(.cmx,#sf) .cols{flex:1;min-height:0;display:flex;align-items:flex-start;gap:12px;overflow-x:auto;padding:4px 14px 14px;scroll-snap-type:x proximity;scroll-padding:14px}
:is(.cmx,#sf) .col{flex:none;width:min(80vw,290px);max-height:100%;display:flex;flex-direction:column;box-sizing:border-box;padding:10px;border-radius:22px;background:color-mix(in srgb,var(--card) 72%,var(--bg));border:1px solid var(--bd);scroll-snap-align:start}
:is(.cmx,#sf) .col h3{display:flex;align-items:center;gap:6px;margin:0 4px 8px}:is(.cmx,#sf) .col h3 span{flex:1}:is(.cmx,#sf) .col h3 small{color:var(--mut)}:is(.cmx,#sf) .col h3 button{border:0;background:none;margin:0;padding:0 6px}
:is(.cmx,#sf) .kl{flex:1;min-height:12px;overflow-y:auto;display:flex;flex-direction:column;gap:8px}
:is(.cmx,#sf) .kc{flex:none;cursor:pointer;background:var(--card);border:1px solid var(--bd);border-radius:16px;padding:10px 12px;box-shadow:0 2px 6px #0000000f;overflow-wrap:anywhere;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;transition:transform .12s}
:is(.cmx,#sf) .kc:active{transform:scale(.98)}:is(.cmx,#sf) .sortable-ghost{opacity:.35}:is(.cmx,#sf) .sortable-drag{transform:rotate(3deg)}
:is(.cmx,#sf) .lbs{display:flex;gap:4px;margin-bottom:6px}:is(.cmx,#sf) .lbs i{width:34px;height:7px;border-radius:9px;background:var(--c)}
:is(.cmx,#sf) .bg{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-top:8px;font-size:.76em;color:var(--mut)}:is(.cmx,#sf) .bg .sp{flex:1}
:is(.cmx,#sf) .chip{padding:2px 8px;border-radius:99px;background:var(--ac2)}:is(.cmx,#sf) .chip.late{background:#c0392b;color:#fff}:is(.cmx,#sf) .chip.ok{background:#4c9a6a;color:#fff}
:is(.cmx,#sf) .col input{margin:8px 0 0}
:is(.cmx,#sf) .kc .cv{display:block;width:calc(100% + 24px);margin:-10px -12px 8px;aspect-ratio:16/9;object-fit:cover;border-radius:15px 15px 0 0;background:var(--ac2);pointer-events:none}
:is(.cmx,#sf) .addc{display:flex;align-items:center;gap:6px;margin-top:8px}:is(.cmx,#sf) .addc input{flex:1;min-width:0;margin:0}:is(.cmx,#sf) .addc [data-c="join"]{width:auto!important;padding:0 14px!important;font-size:.9em!important;border-radius:999px!important;background:var(--ac)!important}
:is(.cmx,#sf) .addc button{flex:none;width:40px;height:40px;margin:0;padding:0;border-radius:50%;border:0;background:var(--c);color:#fff;font-size:1.2em}
:is(.cmx,#sf) .sheet .cvb{display:block;width:100%;aspect-ratio:16/9;object-fit:cover;border-radius:18px;margin:8px 0}
:is(.cmx,#sf) .upl{display:inline-block;cursor:pointer;margin:6px 3px;padding:8px 16px;border-radius:999px;background:var(--ac2);border:1px solid var(--bd)}
:is(.cmx,#sf) .shade{position:fixed;inset:0;z-index:5;max-width:none;background:#0006;display:flex;align-items:flex-end;justify-content:center}
:is(.cmx,#sf) .sheet{width:100%;max-width:640px;max-height:90%;overflow-y:auto;overscroll-behavior:contain;box-sizing:border-box;padding:14px 16px calc(20px + env(safe-area-inset-bottom));border-radius:28px 28px 0 0;background:var(--bg);animation:cm-up .25s cubic-bezier(.2,.8,.2,1)}
@keyframes cm-up{from{transform:translateY(40px);opacity:0}}
:is(.cmx,#sf) .sheet textarea{display:block;width:100%;box-sizing:border-box;min-height:80px;padding:11px 16px;font:inherit;font-size:16px;border-radius:18px;border:1px solid var(--bd);background:var(--card);color:inherit}
:is(.cmx,#sf) .sheet h3{margin:14px 0 4px}:is(.cmx,#sf) .pick button{opacity:.5}:is(.cmx,#sf) .pick button.on{opacity:1;box-shadow:0 0 0 2px var(--ac)}:is(.cmx,#sf) .pick .lb{width:44px;height:28px;background:var(--c)}
:is(.cmx,#sf) .ck{display:flex;align-items:center;gap:8px}:is(.cmx,#sf) .ck button{margin:0;border:0;background:none;padding:6px}:is(.cmx,#sf) .ck span{flex:1}:is(.cmx,#sf) .ck .av{flex:none;margin:0}:is(.cmx,#sf) .ck.done span{text-decoration:line-through;color:var(--mut)}
:is(.cmx,#sf) .bar{height:6px;border-radius:9px;background:var(--ac2)}:is(.cmx,#sf) .bar i{display:block;height:100%;border-radius:9px;background:var(--ac);transition:width .25s}
:is(.cmx,#sf) .col h3{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}:is(.cmx,#sf) .cols.dragging{scroll-snap-type:none}:is(.cmx,#sf) .cols.dragging .kl{min-height:72px}
:is(.cmx,#sf) .shh{position:sticky;top:-14px;z-index:1;display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:-14px -16px 6px;padding:18px 16px 8px;background:var(--bg);touch-action:none}
:is(.cmx,#sf) .shh:before{content:'';position:absolute;top:7px;left:50%;width:40px;height:5px;margin-left:-20px;border-radius:9px;background:var(--bd)}:is(.cmx,#sf) .shh b{flex:1;color:var(--mut);font-size:.85em}:is(.cmx,#sf) .shh button{margin:0}
:is(.cmx,#sf) .sheet textarea{overflow:hidden;resize:none}:is(.cmx,#sf) .ro{white-space:pre-wrap;overflow-wrap:anywhere}:is(.cmx,#sf) .sheet select{font-size:16px}:is(.cmx,#sf) .ck small{color:var(--mut);display:block;font-size:.72em}
@media(min-width:700px){:is(.cmx,#sf) .shade{align-items:center}:is(.cmx,#sf) .sheet{border-radius:28px;max-height:86%}}`;
/* تصميم اللوحات */
css.textContent+=`:is(.cmx,#sf).cm button{margin:0;line-height:1.3}
:is(.cmx,#sf).cm .card{border-radius:14px;padding:12px}
:is(.cmx,#sf) .gr{grid-template-columns:repeat(auto-fill,minmax(155px,1fr));align-items:start}
:is(.cmx,#sf) .gr button{height:auto;min-height:118px;justify-content:flex-start;gap:6px;padding:12px;border-radius:6px;background:var(--card);color:var(--tx);text-shadow:none;border-top:6px solid var(--c);box-shadow:0 1px 2px #0002,0 8px 18px #0001}
:is(.cmx,#sf) .gr b{font-size:1.02em}:is(.cmx,#sf) .gr span{display:block;font-size:.8em;font-weight:400;color:var(--mut);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
:is(.cmx,#sf).cm.bd{background:linear-gradient(160deg,var(--c),color-mix(in srgb,var(--c) 68%,#000))}
:is(.cmx,#sf) .bh{background:#0003;color:#fff}:is(.cmx,#sf) .bh h2{color:#fff;text-align:start}
:is(.cmx,#sf) .bh>button{border:0;border-radius:8px;background:#ffffff2e;color:#fff;padding:7px 12px}
:is(.cmx,#sf).cm.bd>#sf-m{color:#fff;text-align:center}
:is(.cmx,#sf) .cols{gap:10px;padding-top:10px}
:is(.cmx,#sf) .col{width:min(78vw,280px);padding:8px;border:0;border-radius:12px;background:color-mix(in srgb,var(--bg) 94%,var(--tx));box-shadow:0 2px 8px #0003}
:is(.cmx,#sf) .col h3{font-size:.95em;margin:2px 4px 8px;text-align:start}:is(.cmx,#sf) .col h3 button{border:0;background:none;width:32px}
:is(.cmx,#sf) .kc{border-radius:8px;border:0;padding:9px 10px;box-shadow:0 1px 2px #0003;text-align:start;line-height:1.45}
:is(.cmx,#sf) .kc .cv{border-radius:8px 8px 0 0;margin:-9px -10px 8px;width:calc(100% + 20px)}
:is(.cmx,#sf) .lbs i{width:38px;height:6px}
:is(.cmx,#sf) .col input{border-radius:8px;border:1px solid transparent;background:transparent;margin:0;font-size:16px}
:is(.cmx,#sf) .col input:focus{background:var(--card)}
:is(.cmx,#sf) .addc{margin-top:6px}:is(.cmx,#sf).cm .addc button{width:36px;height:36px;border-radius:8px}
:is(.cmx,#sf) .sheet{border-radius:16px 16px 0 0}:is(.cmx,#sf) .sheet button,:is(.cmx,#sf) .upl{border-radius:8px}`;
document.head.appendChild(css);
var e=function(s){return String(s==null?'':s).replace(/[&<>"']/g,function(x){return'&#'+x.charCodeAt(0)+';'})};
css.textContent+=`:is(.cmx,#sf).cm:not(.bd)>*{max-width:960px;margin-inline:auto}:is(.cmx,#sf).cm:not(.bd) h2{text-align:start}
:is(.cmx,#sf) .cmst{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-bottom:12px}
:is(.cmx,#sf) .cmst div{background:var(--card);border:1px solid var(--bd);border-radius:14px;padding:10px 4px;text-align:center;font-size:.74em;color:var(--mut)}
:is(.cmx,#sf) .cmst b{display:block;font-size:1.8em;color:var(--tx)}:is(.cmx,#sf) .cmst .warn b{color:#c0392b}
:is(.cmx,#sf) details.card summary{cursor:pointer;font-weight:600}
:is(.cmx,#sf) .today .ti{display:flex;justify-content:space-between;gap:8px;width:100%;box-sizing:border-box;border:0;border-bottom:1px solid var(--bd);border-radius:0;background:none;padding:10px 2px;text-align:start}
:is(.cmx,#sf) .today small{color:var(--mut)}
:is(.cmx,#sf) .pg{display:block;height:5px;border-radius:9px;background:var(--ac2);margin-top:auto;width:100%;overflow:hidden}:is(.cmx,#sf) .pg i{display:block;height:100%;background:var(--c)}
:is(.cmx,#sf) .tools{display:flex;gap:6px;align-items:center;padding:8px 12px 0;overflow-x:auto;flex:none}
:is(.cmx,#sf) .tools input{flex:1 0 130px;max-width:280px;margin:0;border-radius:8px;border:0;padding:8px 12px;font-size:16px;background:var(--card)}
:is(.cmx,#sf).cm .tools button{flex:none;border:0;border-radius:8px;padding:8px 12px;background:#ffffff2e;color:#fff}
:is(.cmx,#sf).cm .tools button.on{background:#fff;color:#222}
:is(.cmx,#sf) .col h3 .plus{font-size:1.3em}
:is(.cmx,#sf) .kc{content-visibility:auto;contain-intrinsic-size:auto 90px}:is(.cmx,#sf) .kc.lt{box-shadow:inset 0 3px #c0392b,0 1px 2px #0003}:is(.cmx,#sf) .kc[hidden]{display:none}
:is(.cmx,#sf) .av{background:hsl(var(--h,100) 45% 82%);color:#222}
@media(min-width:800px){:is(.cmx,#sf) .col{width:auto;flex:1 0 250px;max-width:340px}:is(.cmx,#sf) .cmst b{font-size:2.2em}}`;
var Q='',FL='all';
function day(){return new Date().toLocaleDateString('en-CA')}
function isDone(x,ls){return x.done||(ls||[]).some(function(l){return l.id==x.list_id&&/^(تم|done)/i.test(l.name.replace(/[\u064B-\u0652]/g,''))})}
function filt(){var d=cur();if(!d||!box)return;var t=day(),u=A.uid(),q=Q.trim().toLowerCase();
 box.querySelectorAll('.kc').forEach(function(k){var x=d.cards.find(function(v){return v.id==k.dataset.id});if(!x)return;
  k.hidden=!((!q||x.title.toLowerCase().indexOf(q)>=0)&&(FL=='all'||(FL=='mine'&&x.members.indexOf(u)>=0)||(FL=='late'&&x.due&&x.due<t&&!isDone(x,d.lists))||(FL=='today'&&x.due==t)))});
 box.querySelectorAll('[data-fl]').forEach(function(b){b.classList.toggle('on',b.dataset.fl==FL)})}
function dash(open){var now=new Date(),t=day(),iso=function(d){return d.toLocaleDateString('en-CA')},n=[],i,cal='';
 for(i=0;i<7;i++){var d=new Date(now);d.setDate(d.getDate()+i);n.push({d:d,n:open.filter(function(x){return x.due==iso(d)}).length})}
 var max=Math.max.apply(null,n.map(function(x){return x.n}))||1,first=new Date(now.getFullYear(),now.getMonth(),1).getDay(),len=new Date(now.getFullYear(),now.getMonth()+1,0).getDate();
 ['ح','ن','ث','ر','خ','ج','س'].forEach(function(w){cal+='<span class="wd">'+w+'</span>'});
 for(i=0;i<first;i++)cal+='<span></span>';
 for(i=1;i<=len;i++){var k=iso(new Date(now.getFullYear(),now.getMonth(),i));cal+='<span class="'+(k==t?'now':open.some(function(x){return x.due==k})?'due':'')+'">'+i+'</span>'}
 return wcard('مهام الأسبوع','<div class="wk">'+n.map(function(x,i){return'<div'+(i?'':' class="now"')+'><i style="height:'+(8+x.n/max*58)+'px"></i>'+x.d.toLocaleDateString('ar',{weekday:'narrow'})+'</div>'}).join('')+'</div>')
 +wcard('تقويم المجموعات','<small>'+now.toLocaleDateString('ar',{month:'long',year:'numeric'})+'</small><div class="cmcal">'+cal+'</div>')}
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
function av(d,id){return'<span class="av" data-av="'+e(id)+'" style="--h:'+(parseInt(String(id).slice(0,4),16)%360||90)+'" title="'+e(who(d,id))+'">'+e(who(d,id).charAt(0))+'</span>'}

async function loadBoards(){var S=A.SB,store=D,r=await Promise.all([S.from('boards').select('*').order('created_at'),S.from('board_cards').select('board_id,list_id,title,done,due').order('pos').limit(1000),S.from('board_lists').select('id,name'),S.from('board_members').select('board_id,user_id'),S.from('board_activity').select('*').order('created_at',{ascending:false}).limit(6)]);
 var l=ok(r[0]);if(store!==D)return;D.boards=l;D.peek=r[1].data||[];D.pl=r[2].data||[];D.mm=r[3].data||[];D.ac=r[4].data||[];
 var draw=function(){if(!bid&&box.isConnected)paint()};draw();
 var ids=D.mm.concat(D.ac).map(function(x){return x.user_id}).concat(A.uid()).filter(function(v,i,a){return v&&a.indexOf(v)==i});
 var pf=await S.from('profiles').select('id,name').in('id',ids);if(store!==D)return;D.pf={};(pf.data||[]).forEach(function(p){D.pf[p.id]=p.name});draw()}
var seq=0;
async function loadBoard(){var id=bid,S=A.SB,n=++seq;
 var r=await Promise.all([S.from('boards').select('*').eq('id',id).maybeSingle(),S.from('board_lists').select('*').eq('board_id',id).order('pos'),S.from('board_cards').select('*').eq('board_id',id).order('pos'),S.from('board_members').select('*').eq('board_id',id),S.from('board_comments').select('*').eq('board_id',id).order('created_at'),S.from('board_events').select('*').eq('board_id',id)]);
 var b=ok(r[0]);if(!b){delete D.b[id];if(bid==id){bid=cid=null;paint();await loadBoards()}return}
 var ms=ok(r[3]),roles={};ms.forEach(function(m){roles[m.user_id]=m.role||'editor'});
 var d={b:b,lists:ok(r[1]),cards:ok(r[2]),members:ms.map(function(m){return m.user_id}),roles:roles,role:b.owner==A.uid()?'owner':roles[A.uid()]||'editor',com:ok(r[4]),occ:ok(r[5]),people:{}};
 ok(await S.from('profiles').select('id,name,username').in('id',d.members)).forEach(function(p){d.people[p.id]=p});
 if(n!==seq)return;D.b[id]=d;var show=function(){if(bid==id){paint();var ch=$('cm-chat');if(ch){ch.innerHTML=msgs(d);down()}}};show();
 var need=d.cards.concat({cover:b.bg}),miss=need.some(function(c){return c.cover&&c.cover[0]!='#'&&!(U[c.cover]&&U[c.cover].t>Date.now())});
 if(miss){await covers(need);if(n===seq)show()}}
function reload(){return bid?loadBoard():loadBoards()}

var BK='board-covers',U={};
async function covers(cards){var need=cards.map(function(c){return c.cover}).filter(function(p){return p&&p[0]!='#'&&!(U[p]&&U[p].t>Date.now())});
 if(!need.length)return;var r=await A.SB.storage.from(BK).createSignedUrls(need,3600);
 (r.data||[]).forEach(function(x){if(x.signedUrl)U[x.path]={url:x.signedUrl,t:Date.now()+3300000}})}
function img(c,cls){var u=c.cover&&U[c.cover];return u?'<img class="'+cls+'" alt="" draggable="false" src="'+e(u.url)+'">':''}
async function shrink(file){var im=new Image(),src=URL.createObjectURL(file);try{im.src=src;await im.decode();
 var k=Math.min(1,900/Math.max(im.naturalWidth,im.naturalHeight)),v=document.createElement('canvas');v.width=Math.round(im.naturalWidth*k);v.height=Math.round(im.naturalHeight*k);v.getContext('2d').drawImage(im,0,0,v.width,v.height);
 return await new Promise(function(res,rej){v.toBlob(function(b){b?res(b):rej(new Error('تعذّر قراءة الصورة'))},'image/jpeg',.82)})}finally{URL.revokeObjectURL(src)}}
function drop(p){if(p&&p[0]!='#')A.SB.storage.from(BK).remove([p]).catch(function(){})}
async function setCover(file){var c=card(),b=bid;if(!c||!file)return;say('جارٍ رفع الصورة…');
 var old=c.cover,path=b+'/'+c.id+'-'+Date.now()+'.jpg';
 ok(await A.SB.storage.from(BK).upload(path,await shrink(file),{contentType:'image/jpeg'}));
 var r=await A.SB.from('board_cards').update({cover:path}).eq('id',c.id);if(r.error){drop(path);ok(r)}
 drop(old);await loadBoard()}

function typingIn(a){return a&&a.closest&&a.closest('.cmx')&&a.matches('textarea,select,input:not([type=radio]):not([type=checkbox]):not([type=file])')}
function paint(force){
 if(drag||(typingIn(document.activeElement)&&!force)){dirty=true;return}dirty=false;
 if(view=='groups'||box.querySelector('.cmx'))render()}

var TINT=['#5f9e7e','#dd7f5f','#9678a8','#e0a32a','#5f9296'],ART='<svg viewBox="0 0 400 120" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><rect width="400" height="120" fill="#f6b98a"/><circle cx="205" cy="62" r="44" fill="#fbdc8e"/><path d="M0 92L70 34l48 40 30-18 62 52H0z" fill="#a99cbf"/><path d="M190 108l82-62 40 34 32-28 56 42v26H190z" fill="#d98f99"/><path d="M0 88q60-22 130 4t150-4 120 6v26H0z" fill="#8fb3a5"/><path d="M0 108q90-26 200-2t200-10v24H0z" fill="#4f8079"/><path d="M26 108l9-30 9 30zm18 4l8-24 8 24zm312-6l9-32 9 32z" fill="#1f4f4a"/></svg>';
function nm(id){return(D.pf||{})[id]||'عضو'}
function face(id){return'<span class="av" data-av="'+e(id)+'" style="--h:'+(parseInt(String(id).slice(0,4),16)%360||90)+'">'+e(nm(id).charAt(0))+'</span>'}
function panel(t,b){return'<section class="card pn"><h3>'+t+'</h3>'+b+'</section>'}
css.textContent+=`:is(.cmx,#sf) .cmhero>img{display:block;width:100%;height:140px;object-fit:cover}
:is(.cmx,#sf) .pick-hero{position:absolute;top:8px;inset-inline-end:8px;display:flex;gap:6px}:is(.cmx,#sf) .pick-hero label,:is(.cmx,#sf) .pick-hero button{cursor:pointer;margin:0;padding:6px 10px;border-radius:9px;border:1px solid var(--bd);background:var(--card);color:var(--tx);font-size:.78em}
@media(min-width:800px){:is(.cmx,#sf) .cmhero>img{height:200px}}`;
function hero(){try{return localStorage.getItem('cm-hero')||''}catch(x){return''}}
function heroImg(){var u=hero();return u.indexOf('data:image/')==0?'<img alt="" src="'+e(u)+'">':ART}
async function setHero(file){var blob=await shrink(file),url=await new Promise(function(res,rej){var r=new FileReader();r.onload=function(){res(r.result)};r.onerror=rej;r.readAsDataURL(blob)});
 try{localStorage.setItem('cm-hero',url)}catch(x){return say('الصورة كبيرة على مساحة الجهاز، جرّبي صورة أصغر.')}paint()}
css.textContent+=`:is(.cmx,#sf).cm.bd.pic{background:linear-gradient(#0003,#0003),var(--pic) center/cover no-repeat}
:is(.cmx,#sf).cm .vs{flex:none;display:block;margin:8px 12px 0;padding:10px 14px;border-radius:14px;border:1px solid var(--bd);background:var(--card);color:var(--tx);text-align:start;white-space:pre-wrap;overflow-wrap:anywhere;max-height:84px;overflow:hidden}
:is(.cmx,#sf).cm .sheet #cm-vs{min-height:160px;overflow-y:auto;resize:vertical}:is(.cmx,#sf).cm.pic>#sf-m:not(:empty){background:var(--card);align-self:center;border-radius:9px;padding:2px 10px}`;
function vision(d){var own=d.role=='owner',b=d.b;
 return'<h3>🌟 الرؤية</h3>'+(own?'<textarea id="cm-vs" data-f="vision" maxlength="4000" placeholder="رؤيتكم للمستقبل، أفكار، أو أي نص">'+e(b.vision||'')+'</textarea>':'<p class="ro">'+e(b.vision||'لم تُكتب بعد.')+'</p>')
 +(own?'<h3>خلفية اللوحة</h3><label class="upl">🖼 '+(b.bg?'تغيير الصورة':'اختيار صورة')+'<input type="file" accept="image/*" data-bg hidden></label>'+(b.bg?btn('nobg','إزالة الصورة',''):''):'')}
async function setBg(file){var id=bid,d=cur();if(!d||!file)return;say('جارٍ رفع الصورة…');
 var old=d.b.bg,path=id+'/bg-'+Date.now()+'.jpg';ok(await A.SB.storage.from(BK).upload(path,await shrink(file),{contentType:'image/jpeg'}));
 var r=await A.SB.from('boards').update({bg:path}).eq('id',id);if(r.error){drop(path);ok(r)}drop(old);await loadBoard()}
css.textContent+=`:is(.cmx,#sf).cm .gc{display:grid;grid-template-columns:auto minmax(0,1fr) auto auto;align-items:center;gap:8px 12px;width:100%;box-sizing:border-box;margin:0 0 10px;padding:12px;border:1px solid var(--bd);border-inline-start:5px solid var(--g);border-radius:16px;background:color-mix(in srgb,var(--g) 9%,var(--card));color:var(--tx);font:inherit;text-align:start;cursor:pointer;box-shadow:var(--sh);transition:transform .15s}
:is(.cmx,#sf).cm .gc:active{transform:scale(.97)}:is(.cmx,#sf).cm .gc:focus-visible{outline:2px solid var(--g);outline-offset:2px}@media(hover:hover){:is(.cmx,#sf).cm .gc:hover{transform:translateY(-2px)}}
:is(.cmx,#sf).cm .gi{display:grid;place-items:center;width:44px;height:44px;border-radius:13px;background:var(--g);color:#fff;font-size:1.3em;font-weight:700}
:is(.cmx,#sf).cm .gt b{display:block;font-size:1.05em;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}:is(.cmx,#sf).cm .gt small{display:block;color:var(--mut);font-size:.78em}
:is(.cmx,#sf).cm .gp{font-weight:700}:is(.cmx,#sf).cm .ga{font-size:1.5em;color:var(--mut)}
:is(.cmx,#sf).cm .gb{grid-column:1/-1;height:8px;border-radius:9px;background:color-mix(in srgb,var(--g) 22%,var(--card));overflow:hidden}:is(.cmx,#sf).cm .gb i{display:block;height:100%;background:var(--g);border-radius:9px}`;
var BGC=['#627061','#3f7d74','#4f6d8a','#6b5b8a','#8a5a6d','#d87f93','#c27c4e','#d4a72c'];
function isPic(v){return!!v&&v[0]!='#'}
function tone(c){return'color-mix(in srgb,'+c+' 32%,var(--card))'}
css.textContent+=`:is(.cmx,#sf).cm .sheet .bgc{display:flex;flex-wrap:wrap;gap:10px;margin:10px 0}:is(.cmx,#sf).cm .sheet .bgc button{width:44px;height:44px;padding:0;margin:0;border-radius:12px;border:1px solid var(--bd);cursor:pointer}:is(.cmx,#sf).cm .sheet .bgc button[aria-pressed=true]{box-shadow:0 0 0 3px var(--tx)}`;
function wcard(title,body,cls){return'<div class="c cmx cm'+(cls?' '+cls:'')+'"><h2>'+title+'</h2>'+body+'</div>'}
function boardsHtml(){
 var head='<div id="sf-m" role="status"></div>';
 if(!CU)return wcard('المجموعات','<p>سجّلي الدخول لتظهر مجموعاتك.</p><button type="button" class="st" data-t="friends">تسجيل الدخول</button>')+head;
 var l=D.boards,cs=D.peek||[],t=day(),open=cs.filter(function(x){return!isDone(x,D.pl)}),late=open.filter(function(x){return x.due&&x.due<t}),done=cs.length-open.length,
 names={};(l||[]).forEach(function(b){names[b.id]=b.name});
 function stat(i,ic,label,v){return'<div style="--k:'+TINT[i]+'"><i>'+ic+'</i>'+label+'<b>'+(l?v:'…')+'</b></div>'}
 var prj=(l||[]).map(function(b){var x=cs.filter(function(v){return v.board_id==b.id}),n=x.filter(function(v){return isDone(v,D.pl)}).length,p=x.length?Math.round(n/x.length*100):0,m=(D.mm||[]).filter(function(v){return v.board_id==b.id}).length;
  return'<button type="button" class="gc" data-c="open" data-id="'+b.id+'" style="--g:'+e(b.color||COL[0])+'"><span class="gi">'+e(Array.from(String(b.name).trim())[0]||'؟')+'</span><span class="gt"><b>'+e(b.name)+'</b><small>👥 '+m+' · '+(x.length?'✓ '+n+' من '+x.length+' مهام':'لا مهام بعد')+'</small></span><span class="gp">'+p+'%</span><span class="ga">‹</span><span class="gb"><i style="width:'+p+'%"></i></span></button>'}).join('');
 var dl=open.filter(function(x){return x.due&&names[x.board_id]}).sort(function(a,b){return a.due<b.due?-1:1}).slice(0,5).map(function(x){var d=new Date(x.due+'T00:00');
  return'<button type="button" class="row" data-c="open" data-id="'+x.board_id+'"><span class="dt'+(x.due<t?' late':'')+'"><small>'+d.toLocaleDateString('ar',{month:'short'})+'</small><b>'+d.getDate()+'</b></span><span class="n">'+e(x.title)+'<small>'+(x.due<t?'متأخرة · ':'')+e(names[x.board_id])+'</small></span></button>'}).join('');
 var people=(D.mm||[]).map(function(x){return x.user_id}).filter(function(v,i,a){return a.indexOf(v)==i}).slice(0,6).map(function(id){var n=(D.mm||[]).filter(function(x){return x.user_id==id}).length;return'<div class="row">'+face(id)+'<span class="n">'+e(nm(id))+'</span><small>'+n+' مجموعة</small></div>'}).join('');
 var K={add:'أضاف بطاقة',del:'حذف بطاقة',move:'نقل بطاقة',done:'أنجز',undone:'أعاد فتح',com:'علّق',file:'أرفق ملفًا'};
 var act=(D.ac||[]).map(function(x){return'<div class="row">'+face(x.user_id)+'<span class="n">'+e(nm(x.user_id))+'<small>'+(K[x.kind]||'')+(x.title?' · '+e(x.title):'')+'</small></span><small>'+new Date(x.created_at).toLocaleDateString('ar',{day:'numeric',month:'short'})+'</small></div>'}).join('');
 var none=function(s){return'<p><small>'+(l?s:'…')+'</small></p>'},me=(D.pf||{})[A.uid()]||'';
 var vis=(l||[]).filter(function(b){return b.vision}).map(function(b){return'<button type="button" class="row" data-c="open" data-id="'+b.id+'"><span class="n">'+e(b.name)+'<small>'+e(b.vision)+'</small></span></button>'}).join('');
 return head
 +'<div class="c cmx cm cmhero">'+heroImg()+'<span class="pick-hero"><label>🖼 تغيير الصورة<input type="file" accept="image/*" data-hero hidden></label>'+(hero()?btn('heroreset','الأصلية',''):'')+'</span><h2>لوحة الفريق</h2><p>أهلًا '+e(me)+'، هذا ما يحدث في مجموعاتك اليوم.</p></div>'
 +wcard('ملخص المجموعات','<div class="cmst">'+stat(0,'▣','المجموعات',(l||[]).length)+stat(1,'☐','مهام مفتوحة',open.length)+stat(2,'!','متأخرة',late.length)+stat(3,'✓','منجزة',done)+'</div>')
 +wcard('تقدم المشاريع',prj||none('أنشئي مجموعتك الأولى من الأسفل.'))
 +wcard('🌟 الرؤى',vis||none('افتحي مجموعة واضغطي «الرؤية» لكتابتها.'))
 +wcard('المواعيد القادمة',dl||none('لا مواعيد بعد.'))
 +wcard('أعضاء الفريق',people||none('ادعي أعضاء من داخل المجموعة.'))
 +wcard('آخر النشاط',act||none('لا نشاط بعد.'))
 +dash(open)
 +wcard('＋ مجموعة جديدة','<input id="cm-n" data-enter="new" maxlength="60" placeholder="اسم المجموعة الجديدة"><div class="dots">'+COL.map(function(col,i){return'<label style="--c:'+col+'"><input type="radio" name="cm-c" value="'+col+'"'+((NC?col==NC:!i)?' checked':'')+'><i></i></label>'}).join('')+'</div><div style="text-align:center">'+btn('new','＋ إنشاء مجموعة','','p')+'</div>')
 +wcard('الانضمام بدعوة','<div class="addc"><input id="cm-j" data-enter="join" dir="ltr" placeholder="الصقي رابط الدعوة هنا" autocapitalize="none" autocorrect="off">'+btn('join','انضمام','')+'</div>')}

function cardHtml(d,c){var done=c.checklist.filter(function(x){return x.d}).length,n=d.com.filter(function(x){return x.card_id==c.id}).length,late=c.due&&c.due<new Date().toLocaleDateString('en-CA');
 return'<div class="kc'+(late&&!c.done?' lt':'')+'" data-c="card" data-id="'+c.id+'">'+img(c,'cv')+(c.labels.length?'<div class="lbs">'+c.labels.map(function(i){return'<i style="--c:'+LB[i]+'"></i>'}).join('')+'</div>':'')+e(c.title)+(c.body?'<small class="ds">'+e(c.body)+'</small>':'')
 +'<div class="bg">'+(c.body&&!c.sub?'<span>☰</span>':'')+(c.due?'<span class="chip'+(c.done?' ok':late?' late':'')+'">🕒 '+new Date(c.due+'T00:00').toLocaleDateString('ar',{day:'numeric',month:'short'})+'</span>':'')+(c.checklist.length?'<span class="chip'+(done==c.checklist.length?' ok':'')+'">☑ '+done+'/'+c.checklist.length+'</span>':'')+(n?'<span>💬 '+n+'</span>':'')+'<span class="sp"></span><span>'+c.members.filter(function(m){return d.people[m]}).map(function(m){return av(d,m)}).join('')+'</span></div></div>'}

css.textContent+=`:is(.cmx,#sf) .sum{display:grid;grid-template-columns:repeat(4,1fr);flex:none;margin:8px 12px 0;padding:8px 4px;border-radius:14px;border:1px solid var(--bd);background:var(--card);text-align:center;font-size:.72em;color:var(--mut)}:is(.cmx,#sf) .sum b{display:block;font-size:1.6em;color:var(--tx)}:is(.cmx,#sf) .sum .warn b{color:#c0392b}
:is(.cmx,#sf) .col h3 .av{margin:0;flex:none}:is(.cmx,#sf) .col .pp{height:5px;border-radius:9px;background:var(--ac2);margin:-2px 4px 10px;overflow:hidden}:is(.cmx,#sf) .col .pp i{display:block;height:100%;background:var(--ac)}`;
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
 return'<div class="bh"><button type="button" data-c="home" data-back aria-label="رجوع">→</button><h2>'+e(d.b.name)+'</h2>'+btn('team',d.members.slice(0,3).map(function(m){return av(d,m)}).join('')+(d.role=='owner'?' مشاركة':' الأعضاء'))+btn('set','⚙️<span class="sr"> إعدادات</span>','')+'</div><div class="tools">'+(W(d)&&d.lists.length&&V!='people'?btn('plus','＋ مهمة',d.lists[0].id,'new'):'')+'<input id="cm-q" type="search" placeholder="ابحثي عن مهمة" value="'+e(Q)+'">'+[['all','الكل'],['mine','مهامي'],['today','اليوم'],['late','متأخرة']].map(function(f){return'<button type="button" data-fl="'+f[0]+'">'+f[1]+'</button>'}).join('')+btn('view',V=='people'?'▦ حسب القوائم':'👥 حسب الأشخاص','')+btn('vision','🌟 الرؤية','')+btn('chat','💬 دردشة','')+btn('occ','🎉 المناسبات','')+btn('time','📅 الخط الزمني','')+'</div>'+(d.b.vision?btn('vision','🌟 '+e(d.b.vision),'','vs'):'')+'<div id="sf-m" role="status">'+(W(d)?'':'👁 مشاهدة فقط')+'</div>'
 +summary(d)+'<div class="cols" data-hscroll data-sc="cols">'+(V=='people'?peopleCols(d):d.lists.map(function(l){var cs=d.cards.filter(function(c){return c.list_id==l.id});
  return'<section class="col" data-col="'+l.id+'"><h3><span>'+e(l.name)+' <small>'+cs.length+'</small></span>'+(W(d)?btn('plus','＋',l.id,'plus')+btn('lmenu','⋯',l.id):'')+'</h3><div class="kl" data-list="'+l.id+'" data-sc="'+l.id+'">'+cs.map(function(c){return cardHtml(d,c)}).join('')+'</div>'+(W(d)?'<div class="addc"><input id="cm-a'+l.id+'" data-enter="add" data-id="'+l.id+'" maxlength="200" enterkeyhint="done" placeholder="أضيفي بطاقة"><button type="button" data-c="addbtn" data-id="'+l.id+'" aria-label="إضافة بطاقة">＋</button></div>':'')+'</section>'}).join('')
 +(W(d)?'<section class="col"><input id="cm-l" data-enter="list" maxlength="60" enterkeyhint="done" placeholder="＋ قائمة جديدة"></section>':''))+'</div>'}

function comments(d,c){return d.com.filter(function(x){return x.card_id==c.id}).map(function(x){var mine=x.user_id==A.uid()||d.role=='owner';
 return'<div class="ck">'+av(d,x.user_id)+'<span><small>'+e(who(d,x.user_id))+(x.created_at?' · '+new Date(x.created_at).toLocaleString('ar',{day:'numeric',month:'short',hour:'numeric',minute:'2-digit'}):'')+'</small>'+e(x.body)+'</span>'+(W(d)&&mine?btn('delcom','✕',x.id):'')+'</div>'}).join('')}
function team(d){var own=d.role=='owner',h='';
 if(own)h+='<section class="tm"><h3>🔗 رابط دعوة</h3><label>صلاحية المدعو'+roleSel('cm-sr',SR,'صلاحية الدعوة')+'</label>'+btn('mklink','إنشاء رابط','','p wide')
  +(LINK?'<input id="cm-ln" dir="ltr" readonly value="'+e(LINK)+'">'+btn('sharelink','⤴ مشاركة الرابط','','p wide')+'<small>صالح 7 أيام. كل من يملكه يستطيع الانضمام.</small>':'')+btn('revoke','إلغاء كل الروابط','','link')+'</section>';
 h+='<section class="tm"><h3>👥 الأعضاء ('+d.members.length+')</h3>'+d.members.map(function(m){var o=m==d.b.owner,ed=own&&!o;return'<div class="mrow">'+av(d,m)+'<span class="nm">'+e(who(d,m))+(ed?'':'<small>'+(o?'المالكة':RN[d.roles[m]])+'</small>')+'</span>'+(ed?roleSel('cm-r'+m,d.roles[m],'صلاحية '+who(d,m)).replace('<select','<select data-role="'+e(m)+'"')+btn('kick','✕',m,'x'):o?'<em>👑</em>':'')+'</div>'}).join('')+'</section>';
 return h+(own?'<section class="tm"><h3>＋ إضافة من أصدقائي</h3><div id="cm-fr">'+(FR||'…')+'</div></section>':'')}
function settings(d){if(d.role!='owner')return'<small>تعديل المجموعة لمالكتها فقط.</small>'+btn('leave','مغادرة المجموعة','','danger wide');var b=d.b;
 return'<section class="tm"><h3>✎ اسم المجموعة</h3><input id="cm-bn" data-f="bname" maxlength="60" value="'+e(b.name)+'"></section>'
 +'<section class="tm"><h3>🎨 لون المجموعة</h3><div style="display:flex;gap:8px;flex-wrap:wrap">'+COL.map(function(c){return'<button type="button" data-c="bcolor" data-id="'+c+'" aria-label="لون" style="width:36px;height:36px;border-radius:50%;padding:0;background:'+c+'!important;border:3px solid '+(b.color==c?'var(--tx)':'transparent')+'"></button>'}).join('')+'</div></section>'
 +'<section class="tm"><h3>🖼 صورة الخلفية</h3><label class="upl">'+(isPic(b.bg)?'تغيير الصورة':'اختيار صورة')+'<input type="file" accept="image/*" data-bg hidden></label>'+(isPic(b.bg)?btn('nobg','إزالة الصورة',''):'')+'</section>'
 +'<section class="tm"><h3>🎨 لون الخلفية</h3><small>بديل عن الصورة</small><div class="bgc">'+BGC.map(function(c){return'<button type="button" data-c="bgc" data-id="'+c+'" aria-label="لون خلفية '+c+'" aria-pressed="'+(b.bg==c)+'" style="background:'+tone(c)+'"></button>'}).join('')+'</div>'+(b.bg&&!isPic(b.bg)?btn('nobg','بدون لون',''):'')+'</section>'
 +'<section class="tm"><h3>🌟 الرؤية</h3><textarea id="cm-vs" data-f="vision" maxlength="4000" placeholder="رؤية المجموعة أو أي نص">'+e(b.vision||'')+'</textarea></section>'+btn('delb','حذف المجموعة','','danger wide')}
function roCard(d,c){var names=c.members.filter(function(m){return d.people[m]}).map(function(m){return who(d,m)}).join('، ');
 return img(c,'cvb')+'<h2 class="ro">'+e(c.title)+'</h2>'+(c.body?'<p class="ro">'+e(c.body)+'</p>':'')
 +(c.due?'<p>🕒 '+new Date(c.due+'T00:00').toLocaleDateString('ar',{day:'numeric',month:'long'})+(c.done?' ✓':'')+'</p>':'')+(names?'<p>👥 '+e(names)+'</p>':'')
 +(c.checklist.length?'<h3>قائمة المهام</h3>'+c.checklist.map(function(x){return'<div class="ck'+(x.d?' done':'')+'">'+(x.d?'☑':'☐')+'<span>'+e(x.t)+'</span></div>'}).join(''):'')
 +'<h3>التعليقات</h3>'+(comments(d,c)||'<small>لا تعليقات.</small>')}
function edit(d,c){var done=c.checklist.filter(function(x){return x.d}).length;
 return img(c,'cvb')+'<label class="upl">🖼 '+(c.cover?'تغيير الغلاف':'إضافة غلاف')+'<input id="cm-cv" type="file" accept="image/*" data-cover hidden></label>'+(c.cover?btn('nocover','إزالة الغلاف',''):'')+'<input id="cm-t" data-f="title" maxlength="200" value="'+e(c.title)+'"><textarea id="cm-b" data-f="body" maxlength="4000" placeholder="الوصف">'+e(c.body)+'</textarea>'
 +'<h3>القائمة</h3><select id="cm-mv" data-f="list_id">'+d.lists.map(function(l){return'<option value="'+l.id+'"'+(l.id==c.list_id?' selected':'')+'>'+e(l.name)+'</option>'}).join('')+'</select>'
 +'<h3>الملصقات</h3><div class="pick">'+LB.map(function(col,i){return'<button type="button" aria-label="ملصق '+(i+1)+'" class="lb'+(c.labels.indexOf(i)>=0?' on':'')+'" style="--c:'+col+'" data-c="label" data-id="'+i+'"></button>'}).join('')+'</div>'
 +'<h3>الأعضاء</h3><div class="pick">'+d.members.map(function(m){return btn('mem',e(who(d,m)),m,c.members.indexOf(m)>=0?'on':'')}).join('')+'</div>'
 +'<h3>الموعد</h3><input id="cm-d" type="date" data-f="due" value="'+e(c.due)+'">'+(c.due?btn('nodue','✕ إزالة التاريخ')+btn('done',c.done?'✓ منجزة':'تعليم كمنجزة',''):'')
 +'<h3>قائمة المهام</h3>'+(c.checklist.length?'<div class="bar"><i style="width:'+Math.round(done/c.checklist.length*100)+'%"></i></div>':'')+c.checklist.map(function(x,i){return'<div class="ck'+(x.d?' done':'')+'">'+btn('tick',x.d?'☑':'☐',i)+'<span>'+e(x.t)+'</span>'+btn('untick','✕',i)+'</div>'}).join('')+'<input id="cm-ck" data-enter="ck" maxlength="200" placeholder="＋ مهمة (ثم إدخال)">'
 +'<h3>التعليقات</h3>'+comments(d,c)+'<input id="cm-cm" data-enter="com" maxlength="1000" enterkeyhint="send" placeholder="اكتبي تعليقاً…">'
 +btn('delc','حذف البطاقة','')}
css.textContent+=`:is(.cmx,#sf) #cm-chat{display:flex;flex-direction:column;gap:6px;max-height:48vh;overflow-y:auto;overscroll-behavior:contain}
:is(.cmx,#sf) .msg{align-self:flex-start;max-width:85%;background:var(--card);border-radius:12px;padding:7px 11px;white-space:pre-wrap;overflow-wrap:anywhere}:is(.cmx,#sf) .msg.me{align-self:flex-end;background:var(--ac2)}
:is(.cmx,#sf) .msg small{display:block;font-size:.72em;color:var(--mut)}
:is(.cmx,#sf) .tl{border-inline-start:3px solid var(--c);padding-inline-start:12px;margin:8px 4px}:is(.cmx,#sf) .tl small{color:var(--mut)}:is(.cmx,#sf) .tl button{display:block;width:100%;text-align:start;border-radius:10px;margin:4px 0;background:var(--card)}
:is(.cmx,#sf) #cm-tm{font-size:3em;text-align:center;font-variant-numeric:tabular-nums;margin:12px 0}`;
css.textContent+=`:is(.cmx,#sf).cm.bd{background:var(--bg)}
:is(.cmx,#sf) .bh{background:var(--card);color:var(--tx);border-bottom:1px solid var(--bd)}:is(.cmx,#sf) .bh h2{color:var(--tx)}:is(.cmx,#sf) .bh h2:before{content:'';display:inline-block;width:10px;height:10px;border-radius:3px;background:var(--c);margin-inline-end:8px}
:is(.cmx,#sf) .bh>button,:is(.cmx,#sf).cm .tools button{background:var(--card);color:var(--tx);border:1px solid var(--bd);border-radius:10px;font-size:.88em}
:is(.cmx,#sf).cm .tools button.on{background:var(--ac2);border-color:var(--ac);color:var(--tx)}:is(.cmx,#sf).cm .tools button.new{background:var(--tx);color:var(--bg);border-color:var(--tx);font-weight:600}
:is(.cmx,#sf) .tools{padding-top:10px}:is(.cmx,#sf) .tools input{border:1px solid var(--bd);border-radius:10px}:is(.cmx,#sf).cm.bd>#sf-m{color:var(--mut)}
:is(.cmx,#sf) .col{background:color-mix(in srgb,var(--tx) 4%,var(--bg));box-shadow:none;border-radius:14px}
:is(.cmx,#sf) .kc{border:1px solid var(--bd);border-radius:12px;box-shadow:0 1px 3px #0000000f;padding:12px;font-weight:600}
:is(.cmx,#sf) .kc.lt{box-shadow:inset 0 3px #c0392b}:is(.cmx,#sf) .kc .ds{display:block;font-weight:400;font-size:.82em;color:var(--mut);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
:is(.cmx,#sf) .kc .bg{font-weight:400}:is(.cmx,#sf) .chip{border-radius:7px;background:transparent;border:1px solid var(--bd)}:is(.cmx,#sf) .lbs i{width:24px;height:5px}
:is(.cmx,#sf).cm .addc button{background:var(--ac);color:var(--on,#fff)}
:is(.cmx,#sf) .hi small{color:var(--mut)}:is(.cmx,#sf).cm:not(.bd) .hi h2{margin:2px 0 12px}
:is(.cmx,#sf) .cmst div{box-shadow:var(--sh);text-align:start;padding:10px}
:is(.cmx,#sf) .dash{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:12px}:is(.cmx,#sf) .gr{margin-bottom:14px}:is(.cmx,#sf) .dash>.card{margin:0;min-width:0;box-shadow:var(--sh);border-radius:18px}
:is(.cmx,#sf) .wk{display:flex;gap:5px;align-items:flex-end;height:90px;margin-top:10px}:is(.cmx,#sf) .wk div{flex:1;text-align:center;font-size:.68em;color:var(--mut)}:is(.cmx,#sf) .wk i{display:block;border-radius:99px;background:var(--ac3,var(--ac2));margin-bottom:4px}:is(.cmx,#sf) .wk .now i{background:var(--ac)}
:is(.cmx,#sf) .dash>.tk{background:color-mix(in srgb,var(--ac) 16%,var(--card));color:var(--tx);text-align:center}:is(.cmx,#sf) .tk #cm-tm{color:var(--tx)}:is(.cmx,#sf) .tk #cm-tm{font-size:2em;margin:14px 0}:is(.cmx,#sf).cm .tk button{background:var(--card);color:var(--tx);border:1px solid var(--bd);padding:7px 12px}:is(.cmx,#sf).cm .tk button:first-of-type{background:var(--ac);border-color:var(--ac);color:var(--on,#fff)}
:is(.cmx,#sf) .cmcal{display:grid;grid-template-columns:repeat(7,1fr);gap:2px;text-align:center;font-size:.72em;margin-top:8px}:is(.cmx,#sf) .cmcal span{width:26px;height:26px;justify-self:center;display:grid;place-items:center;border-radius:50%}:is(.cmx,#sf) .cmcal .wd{color:var(--mut)}:is(.cmx,#sf) .dash>.cc{order:2}:is(.cmx,#sf) .cmcal .due{background:var(--ac2);font-weight:700}:is(.cmx,#sf) .cmcal .now{background:var(--ac);color:var(--on,#fff)}
:is(.cmx,#sf) .wide{grid-column:1/-1}:is(.cmx,#sf) .today small{font-size:.8em}
@media(min-width:800px){:is(.cmx,#sf) .dash{grid-template-columns:repeat(2,1fr)}}`;
css.textContent+=`:is(.cmx,#sf) .cmhero{position:relative;border-radius:22px;overflow:hidden;box-shadow:var(--sh);margin-bottom:12px;background:var(--card)}:is(.cmx,#sf) .cmhero svg{display:block;width:100%;height:120px}:is(.cmx,#sf) .cmhero div{padding:10px 16px}:is(.cmx,#sf) .cmhero h2{margin:0}:is(.cmx,#sf) .cmhero p{margin:2px 0;color:var(--mut);font-size:.85em}
:is(.cmx,#sf) .cmst div{background:color-mix(in srgb,var(--k) 24%,var(--card));border:0;color:var(--tx);padding:10px 8px}:is(.cmx,#sf) .cmst i{display:grid;place-items:center;width:26px;height:26px;margin-bottom:6px;border-radius:50%;background:var(--k);color:#fff;font-style:normal}
:is(.cmx,#sf) .pns{display:grid;gap:10px;margin-bottom:12px;grid-template-columns:minmax(0,1fr)}:is(.cmx,#sf) .pn{margin:0;border-radius:18px;box-shadow:var(--sh);padding:12px 14px}:is(.cmx,#sf) .pn h3{margin:0 0 6px;font-size:1em}
:is(.cmx,#sf).cm .row{display:flex;align-items:center;gap:10px;width:100%;margin:0;padding:8px 2px;border:0;border-radius:10px;background:none;color:var(--tx);text-align:start;box-sizing:border-box}
:is(.cmx,#sf) .row .n{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}:is(.cmx,#sf) .row .n small{display:block;overflow:hidden;text-overflow:ellipsis}:is(.cmx,#sf) .row small{color:var(--mut);font-size:.76em}:is(.cmx,#sf) .row .av{margin:0;flex:none}
:is(.cmx,#sf) .track{flex:1.3;height:8px;border-radius:9px;background:var(--ac2);overflow:hidden}:is(.cmx,#sf) .track i{display:block;height:100%;border-radius:9px;animation:grow .7s cubic-bezier(.2,.8,.2,1)}@keyframes grow{from{width:0}}
:is(.cmx,#sf) .dt{flex:none;width:40px;padding:3px 0;border-radius:10px;background:var(--ac2);text-align:center;line-height:1.2}:is(.cmx,#sf) .dt small,:is(.cmx,#sf) .dt b{display:block}:is(.cmx,#sf) .dt.late{background:color-mix(in srgb,#c0392b 24%,var(--card))}
:is(.cmx,#sf) button.row:active,:is(.cmx,#sf) .cmst div:active{transform:scale(.98)}
@media(hover:hover){:is(.cmx,#sf) button.row:hover{background:var(--ac2)}:is(.cmx,#sf) .kc:hover{transform:translateY(-2px)}}
@media(min-width:800px){:is(.cmx,#sf) .pns{grid-template-columns:repeat(2,minmax(0,1fr))}:is(.cmx,#sf) .cmhero svg{height:170px}}
@media(prefers-reduced-motion:reduce){:is(.cmx,#sf) .track i{animation:none}}`;
function msgs(d){return d.com.filter(function(x){return!x.card_id}).map(function(x){return'<div class="msg'+(x.user_id==A.uid()?' me':'')+'"><small>'+e(who(d,x.user_id))+' · '+new Date(x.created_at).toLocaleTimeString('ar',{hour:'numeric',minute:'2-digit'})+'</small>'+e(x.body)+'</div>'}).join('')||'<small>لا رسائل بعد.</small>'}
function chat(d){return'<div id="cm-chat">'+msgs(d)+'</div>'+(W(d)?'<div class="addc"><input id="cm-msg" data-enter="msg" maxlength="1000" enterkeyhint="send" placeholder="اكتبي رسالة">'+btn('sendmsg','➤','')+'</div>':'')}
function down(){var el=$('cm-chat');if(el)el.scrollTop=el.scrollHeight}
function timeline(d){var last='',l=d.cards.filter(function(x){return x.due}).sort(function(a,b){return a.due<b.due?-1:1});
 return l.map(function(x){var h=x.due!=last?'<small>'+new Date(x.due+'T00:00').toLocaleDateString('ar',{weekday:'long',day:'numeric',month:'long'})+'</small>':'';last=x.due;return'<div class="tl">'+h+btn('card',(x.done?'✓ ':'')+e(x.title),x.id)+'</div>'}).join('')||'<small>أضيفي موعدًا لأي بطاقة لتظهر هنا.</small>'}
function sheet(d){var c=card(),head,body;
 if(cid=='team'){head=d.role=='owner'?'المشاركة':'الأعضاء';body=team(d)}
 else if(cid=='set'){head='إعدادات المجموعة';body=settings(d)}
 else if(cid=='vision'){head='الرؤية';body=vision(d)}
 else if(cid=='chat'){head='دردشة المجموعة';body=chat(d)}
 else if(cid=='occ'){head='مناسباتنا';body=occasions(d)}
 else if(cid=='time'){head='الخط الزمني';body=timeline(d)}
 else if(c){var l=d.lists.find(function(x){return x.id==c.list_id});head=l?l.name:'';body=W(d)?edit(d,c):roCard(d,c)}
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
 if(a!='open'&&a!='home'&&a!='close'&&a!='shade'&&a!='card'&&a!='team'&&a!='leave'&&a!='new'&&a!='chat'&&a!='time'&&a!='heroreset'&&a!='vision'&&a!='view'&&a!='side'&&a!='occ'&&a!='set'&&!W(d))return;
 if(a=='set'){blur();cid='set';return paint()}
 if(a=='bcolor'){ok(await S.from('boards').update({color:id}).eq('id',bid));d.b.color=id;return paint()}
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
 if(a=='bgc'){var prev=d.b.bg;if(isPic(prev)&&!confirm('استبدال صورة الخلفية باللون؟'))return;ok(await S.from('boards').update({bg:id}).eq('id',bid));drop(prev);return loadBoard()}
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
 if(a=='nodue')return patch({due:null});
  if(a=='done')return patch({done:!c.done});
 if(a=='tick')return patch({checklist:c.checklist.map(function(x,i){return i==id?{t:x.t,d:!x.d}:x})});
 if(a=='untick')return patch({checklist:c.checklist.filter(function(x,i){return i!=id})});
 if(a=='delc'){if(!confirm('حذف البطاقة؟'))return;ok(await S.from('board_cards').delete().eq('id',cid));drop(c.cover);cid=null;return loadBoard()}
 if(a=='lmenu'){var l=d.lists.find(function(x){return x.id==id}),nm=prompt('اسم القائمة (اتركيه فارغاً لحذفها)',l.name);if(nm===null)return;
  if(nm.trim())ok(await S.from('board_lists').update({name:nm.trim()}).eq('id',id));else{if(!confirm('حذف القائمة وكل بطاقاتها؟'))return;var cv=d.cards.filter(function(x){return x.list_id==id&&x.cover}).map(function(x){return x.cover});ok(await S.from('board_lists').delete().eq('id',id));cv.forEach(drop)}return loadBoard()}
 if(a=='invite'){ok(await S.from('board_members').insert({board_id:bid,user_id:id,role:SR}));await loadBoard();return friends()}
 if(a=='kick'){if(!confirm('إزالة هذا العضو؟'))return;ok(await S.from('board_members').delete().eq('board_id',bid).eq('user_id',id));await loadBoard();return friends()}
 if(a=='leave'){if(!confirm('مغادرة المجموعة؟'))return;ok(await S.from('board_members').delete().eq('board_id',bid).eq('user_id',A.uid()))}
 else if(a=='delb'){if(!confirm('حذف المجموعة نهائياً بكل ما فيها؟'))return;var cvs=d.cards.map(function(x){return x.cover}).concat(d.b.bg).filter(function(p){return p&&p[0]!='#'});if(cvs.length)await S.storage.from(BK).remove(cvs);ok(await S.from('boards').delete().eq('id',bid))}
 else return;
 delete D.b[bid];D.boards=(D.boards||[]).filter(function(x){return x.id!=bid});bid=cid=null;paint();return loadBoards()}
function run(a,id,el){act(a,id,el).catch(function(x){console.error(x);say('خطأ: '+x.message)})}

function bind(el){
 el.addEventListener('click',function(ev){var x=ev.target.closest('[data-c]');if(!x||!x.closest('.cmx')||ED)return;
  if(x.dataset.c=='shade'&&ev.target!==x)return;if(x.dataset.c!='heroreset')view='groups';run(x.dataset.c,x.dataset.id,x)});
 el.addEventListener('keydown',function(ev){var x=ev.target;if(ev.key=='Enter'&&!ev.isComposing&&x.dataset.enter&&x.closest('.cmx')){ev.preventDefault();view='groups';run(x.dataset.enter,x.dataset.id,x)}});
 el.addEventListener('change',function(ev){var x=ev.target;if(!/^(INPUT|SELECT|TEXTAREA)$/.test(x.tagName)||!x.closest('.cmx'))return;/* Sortable يرسل change أيضاً */var f=x.dataset.f,v=x.value.trim();
  if(x.name=='cm-c'){NC=x.value;return}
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
 el.addEventListener('input',function(ev){if(ev.target.id=='cm-b')grow();if(ev.target.id=='cm-q'){Q=ev.target.value;filt()}});
 el.addEventListener('click',function(ev){var f=ev.target.closest('[data-fl]');if(f){FL=f.dataset.fl;filt()}});
 var y0=null,sh=null;
 el.addEventListener('pointerdown',function(ev){var h=ev.target.closest('.shh');if(!h||ev.target.closest('button'))return;sh=h.parentNode;y0=ev.clientY;h.setPointerCapture(ev.pointerId)});
 el.addEventListener('pointermove',function(ev){if(y0!==null){sh.style.animation='none';sh.style.transform='translateY('+Math.max(0,ev.clientY-y0)+'px)'}});
 function up(ev){if(y0===null)return;var dy=ev.clientY-y0;y0=null;if(ev.type=='pointerup'&&dy>90)run('close');else sh.style.transform=''}
 el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up);
 el.addEventListener('focusout',function(){setTimeout(function(){if(dirty&&!typingIn(document.activeElement))paint()},150)})}

function fit(){var v=window.visualViewport;if(!v)return;var s=layer.querySelector('.shade');layer.style.top=s?v.offsetTop+'px':'';layer.style.height=s?v.height+'px':'';layer.style.bottom=s?'auto':''}
if(window.visualViewport){visualViewport.addEventListener('resize',fit);visualViewport.addEventListener('scroll',fit)}
css.textContent+=`
:is(.cmx,#sf).cm button,:is(.cmx,#sf).cm .kc{touch-action:manipulation;-webkit-tap-highlight-color:transparent}
:is(.cmx,#sf).cm.bd{overflow:hidden;animation:none}
:is(.cmx,#sf).cm .cols{overscroll-behavior:contain;-webkit-overflow-scrolling:touch}
:is(.cmx,#sf).cm .col{max-height:100%;min-height:0;box-shadow:none;border:1px solid var(--bd)}
:is(.cmx,#sf).cm .kl{overscroll-behavior:contain;-webkit-overflow-scrolling:touch;padding:2px;gap:6px}
:is(.cmx,#sf).cm .col h3{font-weight:600}:is(.cmx,#sf).cm .col h3 small{background:color-mix(in srgb,var(--tx) 8%,transparent);border-radius:6px;padding:1px 7px;margin-inline-start:4px}
:is(.cmx,#sf).cm .kc{flex:none;border-radius:8px;padding:10px 12px;font-weight:500;line-height:1.5;box-shadow:0 1px 2px #0000001a;transition:border-color .15s,box-shadow .15s,opacity .2s}
:is(.cmx,#sf).cm .kc[data-id^=tmp]{opacity:.55}
@media(hover:hover){:is(.cmx,#sf).cm .kc:hover{border-color:var(--ac);box-shadow:0 3px 10px #0000001f}}
:is(.cmx,#sf).cm .addc{flex:none;margin-top:6px}
:is(.cmx,#sf).cm .tools{scrollbar-width:none}:is(.cmx,#sf).cm .tools::-webkit-scrollbar{display:none}
`;
css.textContent+=`:is(.cmx,#sf) .shh .sdb{display:none}
@media(min-width:700px){:is(.cmx,#sf) .shh .sdb{display:inline-block}
:is(.cmx,#sf).cm .shade.dock{right:auto;width:min(380px,45vw);background:none;align-items:stretch}
:is(.cmx,#sf).cm .shade.dock .sheet{height:100%;max-height:100%;border-radius:0;animation:none;display:flex;flex-direction:column;box-shadow:4px 0 18px #0002}
:is(.cmx,#sf).cm .shade.dock #cm-chat{flex:1;min-height:0;max-height:none}
}
@media(max-width:699px){:is(.cmx,#sf).cm .shade.dock{right:0;width:auto}}`;
var OC={t:'',d:'',y:true};
function occNext(x){var t=day();if(!x.yearly||x.date>=t)return x.date;var y=+t.slice(0,4),f=function(y){var md=x.date.slice(5);if(md=='02-29'&&new Date(y,1,29).getMonth()!=1)md='02-28';return y+'-'+md};return f(y)>=t?f(y):f(y+1)}
function occasions(d){var t=day(),l=(d.occ||[]).slice().sort(function(a,b){var x=occNext(a),y=occNext(b),p=x<t,q=y<t;return p-q||x.localeCompare(y)});
 var rows=l.map(function(x){var n=occNext(x),k=Math.round((Date.parse(n)-Date.parse(t))/864e5),yr=+n.slice(0,4)-+x.date.slice(0,4);
  return'<div class="row"><span class="n">'+e(x.title)+'<small>'+new Date(n+'T12:00').toLocaleDateString('ar',{day:'numeric',month:'long',year:'numeric'})+(x.yearly?' · ↻ سنوياً'+(yr>0?' · الذكرى '+yr:''):'')+'</small></span><small>'+(k==0?'اليوم 🎉':k>0?'بعد '+k+' يوم':'مضت')+'</small>'+(W(d)?btn('occdel','✕',x.id):'')+'</div>'}).join('')||'<p>لا مناسبات بعد.</p>';
 return rows+(W(d)?'<h3>مناسبة جديدة</h3><input id="cm-ot" data-oc="t" maxlength="120" placeholder="اسم المناسبة" value="'+e(OC.t)+'"><input id="cm-od" data-oc="d" type="date" value="'+e(OC.d)+'"><label><input type="checkbox" id="cm-oy" data-oc="y"'+(OC.y?' checked':'')+'> تكرار سنوي</label>'+btn('occadd','حفظ المناسبة','','p')+btn('occlists','＋ قوائم: خططنا، إنجازاتنا، أحلامنا',''):'')}
document.addEventListener('input',function(ev){var k=ev.target.dataset&&ev.target.dataset.oc;if(k)OC[k]=k=='y'?ev.target.checked:ev.target.value});
css.textContent+=`:is(.cmx,#sf).cm .sheet label input[type=checkbox]{display:inline-block;width:auto;margin-inline-end:6px}`;
css.textContent+=`
/* أسلوب لوحة المهام */
:is(.cmx,#sf).cm.bd,:is(.cmx,#sf).cm.bd.pic{background:var(--card)}
:is(.cmx,#sf).cm.bd .bh{background:var(--card);color:var(--tx);border-bottom:1px solid var(--bd)}:is(.cmx,#sf).cm.bd .bh h2{color:var(--tx)}:is(.cmx,#sf).cm.bd .bh>button{background:var(--card);color:var(--tx);border:1px solid var(--bd)}
:is(.cmx,#sf).cm.bd .tools{padding-bottom:8px}:is(.cmx,#sf).cm.bd .tools button{background:var(--card);color:var(--tx);border:1px solid var(--bd)}:is(.cmx,#sf).cm.bd .tools button.on{background:color-mix(in srgb,var(--tx) 10%,var(--card))}:is(.cmx,#sf).cm.bd .tools button.new{background:var(--tx);color:var(--card)}:is(.cmx,#sf).cm.bd .tools input{border:1px solid var(--bd)}
:is(.cmx,#sf).cm.bd .col{background:color-mix(in srgb,var(--tx) 3%,var(--card));border:0;border-radius:10px}
:is(.cmx,#sf).cm.bd .col h3 span:before{content:'';display:inline-block;width:11px;height:11px;border-radius:50%;border:2px dotted #999;margin-inline-end:8px}
:is(.cmx,#sf).cm.bd .col:nth-child(2) h3 span:before{border-color:#d9a400}:is(.cmx,#sf).cm.bd .col:nth-child(3) h3 span:before{border-color:#3563d9}
:is(.cmx,#sf).cm.bd .kc{background:var(--card);font-size:.92em}:is(.cmx,#sf).cm.bd .kc .chip{border:0;background:color-mix(in srgb,var(--tx) 6%,transparent);padding:2px 8px}:is(.cmx,#sf).cm.bd .kc .chip.late{color:#c0392b;background:#c0392b1a}
:is(.cmx,#sf) .sortable-fallback{rotate:3deg;box-shadow:0 12px 28px #0003!important;opacity:1!important}
:is(.cmx,#sf) .sortable-ghost{opacity:.25}
@media(min-width:900px){:is(.cmx,#sf).cm.bd{padding-right:210px}:is(.cmx,#sf).cm.bd .tools{position:absolute;top:0;bottom:0;right:0;width:210px;box-sizing:border-box;flex-direction:column;align-items:stretch;overflow-y:auto;padding:14px 10px;background:color-mix(in srgb,var(--tx) 4%,var(--card));border-left:1px solid var(--bd)}
:is(.cmx,#sf).cm.bd .tools input{flex:none;max-width:none}:is(.cmx,#sf).cm.bd .tools button{text-align:start}:is(.cmx,#sf).cm.bd .tools button:not(.new):not(.on){border-color:transparent;background:transparent}}
`;
function listen(){if(rt||!CU||!SB.channel)return;rt=SB.channel('cm-'+Date.now());['boards','board_lists','board_cards','board_members','board_comments','board_events'].forEach(function(n){rt.on('postgres_changes',{event:'*',schema:'public',table:n},function(){clearTimeout(t);t=setTimeout(function(){if(view=='groups'||box.querySelector('.cmx'))reload().catch(function(){})},300)})});rt.subscribe()}
function fetchList(){if(loading||!CU)return;loading=true;loadBoards().catch(function(x){console.error(x)}).then(function(){loading=false})}
/* نقل ترتيب وإخفاء الودجات القديمة إلى تخطيط التطبيق (مرة واحدة) */
function migrate(){try{var o=JSON.parse(localStorage.getItem('cm-wid'));if(!o||(S.lay&&S.lay.groups))return;
 var map=function(k){return k=='hero'?'لوحة الفريق':k=='stats'?'ملخص المجموعات':k=='🌟 الرؤى'?'الرؤى':/[0-9٠-٩]/.test(k)?'تقويم المجموعات':k},hide={};
 Object.keys(o.h||{}).forEach(function(k){if(o.h[k])hide[map(k)]=true});S.lay=S.lay||{};S.lay.groups={order:(o.o||[]).map(map),hide:hide,names:{}};localStorage.removeItem('cm-wid');save()}catch(x){console.warn(x)}}
function enter(){migrate();listen();var tk=pend();if(tk&&CU)join(tk).catch(function(x){say('خطأ: '+x.message)});fetchList()}
function leave(){bid=cid=null;drag=dirty=false;Q='';FL='all';if(rt){SB.removeChannel(rt);rt=null}}
function groupsHtml(){
 if(CU&&!D.boards)setTimeout(fetchList);
 if(!bid||view!='groups')return boardsHtml();
 var d=cur();if(!d)return'<div id="cm-root" class="cmx cm bd"><div class="bh">'+btn('home','→','','')+'<h2>'+e(((D.boards||[]).find(function(x){return x.id==bid})||{}).name||'')+' …</h2></div><div id="sf-m" role="status"></div></div>';
 var pic=d.b.bg&&U[d.b.bg],tint=/^#[0-9a-f]{6}$/i.test(d.b.bg||'')?';background:'+tone(d.b.bg):'';
 var full=document.body.classList.contains('cm-full');return'<div id="cm-root" class="cmx cm bd'+(pic?' pic':'')+'" style="--c:'+e(d.b.color)+(pic?';--pic:url(&quot;'+e(pic.url)+'&quot;)':'')+tint+'"><button type="button" class="cm-fs" aria-label="'+(full?'إنهاء الشاشة الكاملة':'شاشة كاملة')+'">'+(full?'✕':'⛶')+'</button>'+boardHtml(d)+'</div>'}
css.textContent+=`
.cmx [data-c]{cursor:pointer}
#cm-root.cm.bd{position:relative;height:auto;min-height:60vh;overflow:hidden;border-radius:18px;border:1px solid var(--bd);padding:0 0 4px;margin:0}
#cm-root.cm.bd.pic{background:linear-gradient(#0003,#0003),var(--pic) center/cover no-repeat}
#cm-root.cm .cols{flex:none;align-items:flex-start}#cm-root.cm .col{max-height:none}
#cm-layer{position:fixed;inset:0;z-index:9002;pointer-events:none;color:var(--tx);direction:rtl}#cm-layer .shade{pointer-events:auto}
#v .cmx .row{display:flex;justify-content:flex-start}#v .cmx h2{text-align:start}
#v .cmhero>img,#v .cmhero svg{display:block;width:100%;border-radius:14px}#v .cmx .cmst{margin:0}
@media(max-width:600px){#v .cmx .cmst{grid-template-columns:repeat(2,1fr)}}
#v .cmx button.p{font:inherit;padding:9px 18px;border:0;border-radius:999px;background:var(--ac);color:var(--on,#fff);cursor:pointer}
@media(min-width:900px){#cm-root.cm.bd{padding-right:210px}}`;
/* الشاشة الكاملة للمجموعة: زر ⛶ أو ضغط مرتين */
css.textContent+=`
body.cm-full{overflow:hidden}
#cm-root.cm.bd .bh{padding-left:56px}
body.cm-full #cm-root.cm.bd{position:fixed;inset:0;z-index:9000;margin:0;border:0;border-radius:0;overflow:auto;overscroll-behavior:contain;background-color:var(--bg,#f2eee8);padding-top:env(safe-area-inset-top);padding-bottom:env(safe-area-inset-bottom)}
.cmx .cm-fs{position:absolute;top:calc(8px + env(safe-area-inset-top));left:8px;z-index:6;width:40px;height:40px;padding:0;margin:0;border-radius:12px;border:1px solid var(--bd);background:var(--card);color:var(--tx);font-size:1.2rem;cursor:pointer}`;
function setFull(on){document.body.classList.toggle('cm-full',!!on);var b=box.querySelector('.cm-fs');if(b){b.textContent=on?'✕':'⛶';b.setAttribute('aria-label',on?'إنهاء الشاشة الكاملة':'شاشة كاملة')}}
var tapT=0,openT=0;
box.addEventListener('click',function(ev){var now=Date.now(),full=document.body.classList.contains('cm-full');
 if(ev.target.closest('.cm-fs'))return setFull(!full);
 /* ضغطتان على اسم المجموعة: الأولى تفتحها والثانية تقع على اللوحة */
 if(ev.target.closest('.cmx [data-c="open"]')){openT=now;return}
 if(openT&&now-openT<600&&view=='groups'&&bid){openT=tapT=0;return setFull(true)}
 if(!ev.target.closest('#cm-root')||ev.target.closest('button,input,textarea,select,a,label,.kc,[data-c]')){tapT=0;return}
 if(now-tapT<350){tapT=0;setFull(!full)}else tapT=now});
document.addEventListener('keydown',function(ev){if(ev.key=='Escape'&&!cid)setFull(false)});
var oPage=pageHTML;pageHTML=function(v){return v==='groups'?groupsHtml():oPage(v)};
/* داخل اللوحة نفسها لا يوجد وضع ترتيب ودجات */
var oLay=applyLay;applyLay=function(){if(view==='groups'&&bid){ED=false;box.classList.remove('fr','rsz');edBar();return}oLay()};
function paintLayer(top){var d=view=='groups'&&bid&&cur(),h=d&&cid?sheet(d):'',had=layer.querySelector('.sheet');layer.innerHTML=h;var s=layer.querySelector('.sheet');if(s&&had){s.style.animation='none';s.scrollTop=top}fit()}
var rBase=render,last=view,shown=null;
render=function(){
 if(drag){dirty=true;return}
 var entering=view=='groups'&&last!='groups',leaving=view!='groups'&&last=='groups';last=view;
 var a=document.activeElement,fid=typingIn(a)&&a.id,pos=fid&&a.selectionStart,keep={},sc={},det=layer.querySelector('.sheet'),top=det?det.scrollTop:0;
 document.querySelectorAll('.cmx input[id],.cmx textarea[id]').forEach(function(x){if(x.type!='file'&&x.type!='checkbox'&&x.dataset.f==null)keep[x.id]=x.value});
 document.querySelectorAll('#v [data-sc]').forEach(function(x){sc[x.dataset.sc]=[x.scrollLeft,x.scrollTop]});
 if(leaving)leave();if(entering)enter();
 rBase.apply(this,arguments);
 if(!(view=='groups'&&bid))document.body.classList.remove('cm-full');
 paintLayer(top);
 var now=view=='groups'?bid:null;if(now&&now!==shown)requestAnimationFrame(function(){var r=$('cm-root');if(r)r.scrollIntoView({block:'start'})});shown=now;
 Object.keys(keep).forEach(function(id){var n=$(id);if(n&&keep[id])n.value=keep[id]});
 var f=fid&&$(fid);if(f){f.focus({preventScroll:true});try{if(pos!=null)f.setSelectionRange(pos,pos)}catch(x){}}
 if(view=='groups'&&bid&&cur()){if(W(cur()))sortable();grow();filt();box.querySelectorAll('[data-sc]').forEach(function(x){var s=sc[x.dataset.sc];if(s){x.scrollLeft=s[0];x.scrollTop=s[1]}})}};
layer.id='cm-layer';layer.className='cmx cm';document.body.appendChild(layer);bind(box);bind(layer);
document.addEventListener('keydown',function(ev){if(ev.key=='Escape'&&cid&&view=='groups')run('close')});
/* ضغط «المجموعات» في القائمة وأنتِ داخل لوحة يعيدك إلى الودجات */
document.addEventListener('click',function(ev){if(view=='groups'&&bid&&ev.target.closest('[data-t="groups"]')){bid=cid=null;fetchList()}},true);
/* عند تسجيل الدخول أو الخروج تُمسح بيانات الحساب السابق ويُعاد التحميل */
var who0=null;setInterval(function(){var u=CU&&CU.id||null;if(u===who0)return;who0=u;leave();D={boards:null,b:{}};if(view=='groups'){if(u)enter();render()}else{if(u)fetchList();if(box.querySelector('.cmx'))render()}},800);
/* ورقة المشاركة بتصميم بطاقات، ومنع تحرك الأوراق أفقياً على الهاتف */
css.textContent+=`
:is(.cmx,#sf).cm .sheet{overflow-x:hidden;touch-action:pan-y;overscroll-behavior:contain}
:is(.cmx,#sf).cm .sheet *{min-width:0;max-width:100%}
:is(.cmx,#sf).cm .sheet .pick{flex-wrap:wrap}
:is(.cmx,#sf).cm .sheet input[type=date]{-webkit-appearance:none;appearance:none;display:block;width:100%;height:46px}
:is(.cmx,#sf).cm .sheet .ck{width:auto;height:auto;border:0;border-radius:0;background:none;color:inherit;font-size:1em;line-height:1.4}
:is(.cmx,#sf) .tm{background:var(--card);border:1px solid var(--bd);border-radius:18px;padding:12px 14px;margin:0 0 12px}
:is(.cmx,#sf).cm .sheet .tm h3{margin:0 0 10px}
:is(.cmx,#sf) .tm label{display:block;font-size:.82em;color:var(--mut)}
:is(.cmx,#sf) .tm select{font:inherit;font-size:16px;height:40px;padding:0 10px;border-radius:12px;border:1px solid var(--bd);background:var(--bg);color:inherit}
:is(.cmx,#sf).cm .sheet .mrow select{flex:none;width:118px;margin:0}
:is(.cmx,#sf) .tm label select{display:block;width:100%;margin:4px 0 8px;height:46px}
:is(.cmx,#sf) .mrow{display:flex;align-items:center;gap:12px;min-height:56px}
:is(.cmx,#sf) .mrow+.mrow{border-top:1px solid var(--bd)}
:is(.cmx,#sf).cm .mrow .av{flex:none;width:40px;height:40px;margin:0;font-size:1em}
:is(.cmx,#sf) .mrow .nm{flex:1;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--tx)}
:is(.cmx,#sf) .mrow small{display:block;font-weight:400;font-size:.75em;color:var(--mut)}
:is(.cmx,#sf) .mrow em{font-style:normal}
:is(.cmx,#sf).cm .sheet button.x{flex:none;width:36px;height:36px;padding:0;margin:0;border:0;background:#c0392b14;color:#c0392b}
:is(.cmx,#sf).cm .sheet button.wide{display:block;width:100%;height:46px;margin:6px 0;border-radius:12px}
:is(.cmx,#sf).cm .sheet button.link{display:block;margin:4px auto 0;border:0;background:none;color:var(--mut);text-decoration:underline}
:is(.cmx,#sf).cm .sheet button.danger{background:transparent;border:1px solid #c0392b66;color:#c0392b}`;
})();
