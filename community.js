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
#sf .cl{flex:1;min-height:12px;overflow-y:auto;display:flex;flex-direction:column;gap:8px}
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
#sf .col h3{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}#sf .cols.dragging{scroll-snap-type:none}#sf .cols.dragging .cl{min-height:72px}
#sf .shh{position:sticky;top:-14px;z-index:1;display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:-14px -16px 6px;padding:18px 16px 8px;background:var(--bg);touch-action:none}
#sf .shh:before{content:'';position:absolute;top:7px;left:50%;width:40px;height:5px;margin-left:-20px;border-radius:9px;background:var(--bd)}#sf .shh b{flex:1;color:var(--mut);font-size:.85em}#sf .shh button{margin:0}
#sf .sheet textarea{overflow:hidden;resize:none}#sf .ro{white-space:pre-wrap;overflow-wrap:anywhere}#sf .sheet select{font-size:16px}#sf .ck small{color:var(--mut);display:block;font-size:.72em}
@media(min-width:700px){#sf .shade{align-items:center}#sf .sheet{border-radius:28px;max-height:86%}}`;
document.head.appendChild(css);
var e=function(s){return A.e(s)};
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
function av(d,id){return'<span class="av" title="'+e(who(d,id))+'">'+e(who(d,id).charAt(0))+'</span>'}

async function loadBoards(){var l=ok(await A.SB.from('boards').select('*').order('created_at'));D.boards=l;if(!bid&&box.isConnected)paint()}
async function loadBoard(){var id=bid,S=A.SB;
 var r=await Promise.all([S.from('boards').select('*').eq('id',id).maybeSingle(),S.from('board_lists').select('*').eq('board_id',id).order('pos'),S.from('board_cards').select('*').eq('board_id',id).order('pos'),S.from('board_members').select('*').eq('board_id',id),S.from('board_comments').select('*').eq('board_id',id).order('created_at')]);
 var b=ok(r[0]);if(!b){delete D.b[id];if(bid==id){bid=cid=null;paint();await loadBoards()}return}
 var ms=ok(r[3]),roles={};ms.forEach(function(m){roles[m.user_id]=m.role||'editor'});
 var d={b:b,lists:ok(r[1]),cards:ok(r[2]),members:ms.map(function(m){return m.user_id}),roles:roles,role:b.owner==A.uid()?'owner':roles[A.uid()]||'editor',com:ok(r[4]),people:{}};
 ok(await S.from('profiles').select('id,name,username').in('id',d.members)).forEach(function(p){d.people[p.id]=p});
 await covers(d.cards);D.b[id]=d;if(bid==id)paint()}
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

function paint(){
 if(!box||!box.isConnected||A.mode()!='groups')return;
 var a=document.activeElement;if(drag||(a&&box.contains(a)&&a.matches('input,textarea,select'))){dirty=true;return}dirty=false;
 var sc={};box.querySelectorAll('[data-sc]').forEach(function(x){sc[x.dataset.sc]=[x.scrollLeft,x.scrollTop]});
 var had=box.querySelector('.sheet');
 if(!bid){box.className='cm';box.style.removeProperty('--c');box.innerHTML=boardsHtml()}
 else{var d=cur();box.className='cm bd';
  if(!d){box.innerHTML='<div class="bh">'+btn('home','→','','')+'<h2>…</h2></div><div id="sf-m" role="status"></div>';return}
  box.style.setProperty('--c',d.b.color);box.innerHTML=boardHtml(d)+(cid?sheet(d):'');if(W(d))sortable();grow()}
 if(had&&box.querySelector('.sheet'))box.querySelector('.sheet').style.animation='none';
 box.querySelectorAll('[data-sc]').forEach(function(x){var s=sc[x.dataset.sc];if(s){x.scrollLeft=s[0];x.scrollTop=s[1]}})}

function boardsHtml(){var l=D.boards;
 return'<div><button data-s="x">→ رجوع</button></div><h2>المجموعات</h2><div id="sf-m" role="status"></div>'
 +'<div class="card"><input id="cm-n" data-enter="new" maxlength="60" placeholder="اسم المجموعة الجديدة"><div class="dots">'+COL.map(function(c,i){return'<label style="--c:'+c+'"><input type="radio" name="cm-c" value="'+c+'"'+(i?'':' checked')+'><i></i></label>'}).join('')+'</div><div style="text-align:center">'+btn('new','＋ إنشاء مجموعة','','p')+'</div></div>'
 +'<div class="card"><div class="addc"><input id="cm-j" data-enter="join" dir="ltr" placeholder="الصقي رابط الدعوة هنا" autocapitalize="none" autocorrect="off">'+btn('join','انضمام','')+'</div></div>'
 +(!l?'<p>…</p>':l.length?'<div class="gr">'+l.map(function(b){return'<button type="button" data-c="open" data-id="'+b.id+'" style="--c:'+e(b.color)+'">'+e(b.name)+'</button>'}).join('')+'</div>':'<p style="text-align:center;color:var(--mut)">لا مجموعات بعد. أنشئي الأولى.</p>')}

function cardHtml(d,c){var done=c.checklist.filter(function(x){return x.d}).length,n=d.com.filter(function(x){return x.card_id==c.id}).length,late=c.due&&c.due<new Date().toLocaleDateString('en-CA');
 return'<div class="kc" data-c="card" data-id="'+c.id+'">'+img(c,'cv')+(c.labels.length?'<div class="lbs">'+c.labels.map(function(i){return'<i style="--c:'+LB[i]+'"></i>'}).join('')+'</div>':'')+e(c.title)
 +'<div class="bg">'+(c.body?'<span>☰</span>':'')+(c.due?'<span class="chip'+(c.done?' ok':late?' late':'')+'">🕒 '+new Date(c.due+'T00:00').toLocaleDateString('ar',{day:'numeric',month:'short'})+'</span>':'')+(c.checklist.length?'<span class="chip'+(done==c.checklist.length?' ok':'')+'">☑ '+done+'/'+c.checklist.length+'</span>':'')+(n?'<span>💬 '+n+'</span>':'')+'<span class="sp"></span><span>'+c.members.filter(function(m){return d.people[m]}).map(function(m){return av(d,m)}).join('')+'</span></div></div>'}

function boardHtml(d){
 return'<div class="bh"><button type="button" data-c="home" data-back>→</button><h2>'+e(d.b.name)+'</h2>'+btn('team',d.members.slice(0,3).map(function(m){return av(d,m)}).join('')+(d.role=='owner'?' مشاركة':' الأعضاء'))+'</div><div id="sf-m" role="status">'+(W(d)?'':'👁 مشاهدة فقط')+'</div>'
 +'<div class="cols" data-hscroll data-sc="cols">'+d.lists.map(function(l){var cs=d.cards.filter(function(c){return c.list_id==l.id});
  return'<section class="col" data-col="'+l.id+'"><h3><span>'+e(l.name)+' <small>'+cs.length+'</small></span>'+(W(d)?btn('lmenu','⋯',l.id):'')+'</h3><div class="cl" data-list="'+l.id+'" data-sc="'+l.id+'">'+cs.map(function(c){return cardHtml(d,c)}).join('')+'</div>'+(W(d)?'<div class="addc"><input id="cm-a'+l.id+'" data-enter="add" data-id="'+l.id+'" maxlength="200" enterkeyhint="done" placeholder="أضيفي بطاقة"><button type="button" data-c="addbtn" data-id="'+l.id+'" aria-label="إضافة بطاقة">＋</button></div>':'')+'</section>'}).join('')
 +(W(d)?'<section class="col"><input id="cm-l" data-enter="list" maxlength="60" enterkeyhint="done" placeholder="＋ قائمة جديدة"></section>':'')+'</div>'}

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
function sheet(d){var c=card(),head,body;
 if(cid=='team'){head=d.role=='owner'?'المشاركة':'الأعضاء';body=team(d)}
 else if(c){var l=d.lists.find(function(x){return x.id==c.list_id});head=l?l.name:'';body=W(d)?edit(d,c):view(d,c)}
 else{cid=null;return''}
 return'<div class="shade" data-c="shade"><div class="sheet" role="dialog" aria-modal="true" data-sc="sheet"><div class="shh"><b>'+e(head)+'</b><button type="button" data-c="close" data-back>✕ إغلاق</button></div>'+body+'</div></div>'}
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
 box.querySelectorAll('.cl').forEach(function(el){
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
async function act(a,id,el){var S=A.SB,d=cur(),c=card();
 if(a=='join'){var tx0=$('cm-j').value;blur();return join(tx0)}
 if(a!='open'&&a!='home'&&a!='close'&&a!='shade'&&a!='card'&&a!='team'&&a!='leave'&&a!='new'&&!W(d))return;
 if(a=='delcom'){ok(await S.from('board_comments').delete().eq('id',id));return loadBoard()}
 if(a=='mklink'){var inv=ok(await S.from('board_invites').insert({board_id:bid,role:SR}).select().single());LINK=location.origin+location.pathname+'#board='+inv.token;return paint()}
 if(a=='sharelink'){if(navigator.share)return navigator.share({title:d.b.name,url:LINK}).catch(function(){});await navigator.clipboard.writeText(LINK);return say('نُسخ الرابط.')}
 if(a=='revoke'){ok(await S.from('board_invites').delete().eq('board_id',bid));LINK='';paint();return say('أُلغيت الروابط.')}
 if(a=='addbtn'){el=$('cm-a'+id);if(!el.value.trim())return el.focus();a='add'}
 if(a=='nocover'){var old=c.cover;await patch({cover:null});return drop(old)}
 if(a=='new'){var n=$('cm-n').value.trim();if(!n)return say('اكتبي اسم المجموعة.');var col=box.querySelector('[name="cm-c"]:checked').value;blur();
  var b=ok(await S.from('boards').insert({name:n,color:col}).select().single());
  ok(await S.from('board_lists').insert(['للتنفيذ','قيد العمل','تمّ'].map(function(x,i){return{board_id:b.id,name:x,pos:i}})));
  D.boards=(D.boards||[]).concat(b);bid=b.id;paint();return loadBoard()}
 if(a=='open'){bid=id;cid=null;paint();return loadBoard()}
 if(a=='home'){blur();bid=cid=null;paint();return loadBoards()}
 if(a=='close'||a=='shade'){blur();cid=null;return paint()}
 if(a=='card'){cid=id;return paint()}
 if(a=='team'){cid='team';LINK=FR='';paint();if(d.role=='owner')await friends();return}
 if(a=='add'||a=='list'||a=='ck'||a=='com'){var tx=el.value.trim();if(!tx)return;el.value='';
  if(a=='add')ok(await S.from('board_cards').insert({board_id:bid,list_id:id,title:tx,pos:next(d.cards.filter(function(x){return x.list_id==id}))}));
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
 else if(a=='delb'){if(!confirm('حذف المجموعة نهائياً بكل ما فيها؟'))return;var cvs=d.cards.map(function(x){return x.cover}).filter(Boolean);if(cvs.length)await S.storage.from(BK).remove(cvs);ok(await S.from('boards').delete().eq('id',bid))}
 else return;
 delete D.b[bid];D.boards=(D.boards||[]).filter(function(x){return x.id!=bid});bid=cid=null;paint();return loadBoards()}
function run(a,id,el){act(a,id,el).catch(function(x){console.error(x);say('خطأ: '+x.message)})}

function bind(){if(box._cm)return;box._cm=1;
 box.addEventListener('click',function(ev){var x=ev.target.closest('[data-c]');if(!x||A.mode()!='groups')return;
  if(x.dataset.c=='shade'&&ev.target!==x)return;run(x.dataset.c,x.dataset.id,x)});
 box.addEventListener('keydown',function(ev){var x=ev.target;if(ev.key=='Enter'&&!ev.isComposing&&x.dataset.enter){ev.preventDefault();run(x.dataset.enter,x.dataset.id,x)}});
 box.addEventListener('change',function(ev){var x=ev.target,f=x.dataset.f,v=x.value.trim();
  if(x.hasAttribute('data-cover')){var file=x.files[0];x.blur();setCover(file).catch(function(z){console.error(z);say('تعذّر رفع الصورة: '+z.message)});return}
  if(x.id=='cm-sr'){SR=x.value;LINK='';x.blur();paint();friends().catch(function(){});return}
  if(x.dataset.role){var m=x.dataset.role,rv=x.value;x.blur();A.SB.from('board_members').update({role:rv}).eq('board_id',bid).eq('user_id',m).then(function(r){ok(r);return loadBoard()}).then(friends).catch(function(){});return}
  if(!f||!W(cur()))return;
  if(f=='bname'){if(v)A.SB.from('boards').update({name:v}).eq('id',bid).then(function(r){ok(r);cur().b.name=v});return}
  if(f=='title'&&!v)return;var o={};o[f]=f=='due'?v||null:v;var c=card();if(!c)return;
  if(f=='list_id')o.pos=next(cur().cards.filter(function(q){return q.list_id==v}));
  setTimeout(function(){patch(o,c).catch(function(z){say('تعذّر الحفظ: '+z.message)})},0)});
 box.addEventListener('input',function(ev){if(ev.target.id=='cm-b')grow()});
 document.addEventListener('keydown',function(ev){if(ev.key=='Escape'&&cid&&box.isConnected&&A.mode()=='groups')run('close')});
 var y0=null,sh=null;
 box.addEventListener('pointerdown',function(ev){var h=ev.target.closest('.shh');if(!h||ev.target.closest('button'))return;sh=h.parentNode;y0=ev.clientY;h.setPointerCapture(ev.pointerId)});
 box.addEventListener('pointermove',function(ev){if(y0!==null){sh.style.animation='none';sh.style.transform='translateY('+Math.max(0,ev.clientY-y0)+'px)'}});
 function up(ev){if(y0===null)return;var dy=ev.clientY-y0;y0=null;if(ev.type=='pointerup'&&dy>90)run('close');else sh.style.transform=''}
 box.addEventListener('pointerup',up);box.addEventListener('pointercancel',up);
 box.addEventListener('focusout',function(){setTimeout(function(){if(dirty)paint()},150)})}

window.SFC={
 show:function(api){A=api;box=A.box();bind();bid=cid=null;paint();
  if(rt)A.SB.removeChannel(rt);
  if(A.SB.channel){rt=A.SB.channel('cm-'+Date.now());['boards','board_lists','board_cards','board_members','board_comments'].forEach(function(n){rt.on('postgres_changes',{event:'*',schema:'public',table:n},function(){clearTimeout(t);t=setTimeout(function(){if(box.isConnected)reload().catch(function(){})},300)})});rt.subscribe()}
  var tk=pend();if(tk)join(tk).catch(function(x){say('خطأ: '+x.message)});loadBoards().catch(function(){})},
 stop:function(){if(rt){A.SB.removeChannel(rt);rt=null}drag=dirty=false}};
})();
