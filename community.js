/* المجموعات: لوحات على طريقة Trello، تُعرض داخل شاشة #sf نفسها.
   كل الأصناف تبدأ بـ k- حتى لا تتعارض مع تنسيقات التطبيق العامة. */
(function(){
var A,box,main,dlg,bid=null,cid=null,rt=null,t,tt,drag=false,dirty=false,sorts=[],seq=0,tmp=0;
var D={boards:null,b:{}},q='',flt={},searching=false,comp=null,draft={},hideDone=false,fr=null,msg='';
var COL=['#627061','#8a6a4f','#4f6d8a','#8a5a6d','#6b5b8a','#3f7d74'],LB=['#d9825f','#e0b44c','#6fa36b','#5b93c4','#9a7bbd','#d27390'];
var css=document.createElement('style');
css.textContent=`#sf.cm{touch-action:pan-x pan-y}#sf.cm>#k-main{max-width:720px}#sf>#k-dlg{display:contents}
#sf.cm.bd{display:flex;flex-direction:column;overflow:hidden;padding:env(safe-area-inset-top) 0 0;background:linear-gradient(165deg,color-mix(in srgb,var(--c) 38%,var(--bg)),var(--bg) 80%)}
#sf.cm.bd>#k-main{flex:1;min-height:0;display:flex;flex-direction:column;width:100%;max-width:none}
#sf .k-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:12px}
#sf .k-grid button{margin:0;height:104px;border-radius:18px;border:0;text-align:right;display:flex;flex-direction:column;justify-content:flex-end;padding:14px;color:#fff;background:linear-gradient(140deg,var(--c),color-mix(in srgb,var(--c) 55%,#fff));box-shadow:0 6px 16px #0002;font-weight:600;text-shadow:0 1px 3px #0006}
#sf .k-dots{display:flex;gap:10px;justify-content:center;margin:8px 0}#sf .k-dots input{display:none}#sf .k-dots i{display:block;width:30px;height:30px;border-radius:50%;background:var(--c);border:3px solid transparent;box-shadow:0 0 0 1px var(--bd)}#sf .k-dots :checked+i{border-color:var(--card,#fff);box-shadow:0 0 0 2px var(--c)}
#sf .k-top{display:flex;align-items:center;gap:4px;padding:8px 10px}#sf .k-top h2{flex:1;min-width:0;margin:0;font-size:1.1em;text-align:right;color:var(--tx);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#sf .k-top button{margin:0;padding:7px 11px}
#sf .k-find{padding:0 12px 6px}#sf .k-find input{margin:0 0 6px}
#sf .k-row{display:flex;flex-wrap:wrap;align-items:center;gap:6px}#sf .k-row button{margin:0;padding:6px 12px;font-size:.88em}#sf .k-row button.on{box-shadow:0 0 0 2px var(--ac)}
#sf .k-row .k-sw{width:44px;height:28px;padding:0;background:var(--c);opacity:.5}#sf .k-row .k-sw.on{opacity:1}#sf .k-row .k-sw.on:after{content:'✓';color:#fff}
#sf .k-av{display:inline-grid;place-items:center;flex:none;width:28px;height:28px;border-radius:50%;background:var(--ac2);color:var(--ac);font-size:.8em;font-weight:600;border:2px solid var(--card);margin-inline-start:-8px}
#sf .k-cols{flex:1;min-height:0;display:flex;align-items:flex-start;gap:12px;overflow-x:auto;padding:4px 14px 14px;scroll-snap-type:x proximity;scroll-padding:14px}#sf .k-cols.drag{scroll-snap-type:none}
#sf .k-col{flex:none;width:min(80vw,290px);max-height:100%;display:flex;flex-direction:column;box-sizing:border-box;padding:8px;border-radius:16px;background:color-mix(in srgb,var(--card) 70%,var(--bg));border:1px solid var(--bd);scroll-snap-align:start}
#sf .k-head{display:flex;align-items:center;gap:4px;margin:0 0 6px}#sf .k-head button{margin:0;border:0;background:none;padding:4px 8px}#sf .k-head .k-name{flex:1;min-width:0;text-align:right;font-weight:700;overflow-wrap:anywhere}#sf .k-head small{color:var(--mut)}
#sf .k-list{flex:0 1 auto;min-height:24px;overflow-y:auto;display:flex;flex-direction:column;gap:8px;padding:2px}
#sf .k-card{flex:none;cursor:pointer;background:var(--card);border:1px solid var(--bd);border-radius:12px;padding:10px 12px;box-shadow:0 1px 3px #0000001a;overflow-wrap:anywhere;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
#sf .sortable-ghost{opacity:.35}#sf .sortable-drag{transform:rotate(3deg);box-shadow:0 10px 24px #0003}
#sf .k-title{display:flex;align-items:flex-start;gap:8px}#sf .k-title span{flex:1;white-space:pre-wrap}#sf .k-title button{flex:none;width:22px;height:22px;margin:0;padding:0;border-radius:50%;border:2px solid var(--mut);background:none;font-size:12px;line-height:1;color:#fff}#sf .k-title button.on{background:#4c9a6a;border-color:#4c9a6a}
#sf .k-lbs{display:flex;gap:4px;margin-bottom:6px}#sf .k-lbs i{width:36px;height:7px;border-radius:9px;background:var(--c)}
#sf .k-meta{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-top:8px;font-size:.76em;color:var(--mut)}#sf .k-meta:empty{display:none}#sf .k-meta .k-sp{flex:1}
#sf .k-chip{padding:2px 8px;border-radius:6px;background:var(--ac2)}#sf .k-chip.late{background:#c0392b;color:#fff}#sf .k-chip.soon{background:#e0b44c;color:#3b2c00}#sf .k-chip.ok{background:#4c9a6a;color:#fff}
#sf .k-add{width:100%;margin:6px 0 0;border:0;background:none;text-align:right;color:var(--mut)}
#sf textarea{display:block;width:100%;box-sizing:border-box;margin:6px 0;padding:10px 14px;font:inherit;font-size:16px!important;line-height:1.5;border-radius:12px;border:1px solid var(--bd);background:var(--card);color:inherit;resize:none}
#sf.cm input{font-size:16px!important}
#sf .k-shade{position:absolute;inset:0;z-index:5;max-width:none;margin:0;background:#0007;display:flex;align-items:flex-end;justify-content:center}
#sf .sheet{width:100%;max-width:640px;max-height:92%;overflow-y:auto;overscroll-behavior:contain;box-sizing:border-box;padding:12px 16px calc(20px + env(safe-area-inset-bottom));border-radius:24px 24px 0 0;background:var(--bg);animation:k-up .25s cubic-bezier(.2,.8,.2,1)}
@keyframes k-up{from{transform:translateY(40px);opacity:0}}
#sf .sheet h3{margin:16px 0 6px}#sf .sheet .k-ttl{font-weight:700;min-height:44px}#sf .k-wide{display:block;width:100%;margin:6px 0;text-align:right}#sf .k-bad{color:#c0392b}
#sf .k-line{display:flex;align-items:flex-start;gap:8px;margin:6px 0}#sf .k-line>button{flex:none;margin:0;border:0;background:none;padding:4px 8px}#sf .k-line>span{flex:1;min-width:0;overflow-wrap:anywhere;white-space:pre-wrap}#sf .k-line>input{flex:1;min-width:0;margin:0}#sf .k-line.done>input{text-decoration:line-through;color:var(--mut)}#sf .k-line small{display:block;color:var(--mut);font-size:.75em}#sf .k-line .k-av{margin:0}
#sf .k-bar{height:6px;border-radius:9px;background:var(--ac2);margin:4px 0}#sf .k-bar i{display:block;height:100%;border-radius:9px;background:var(--ac);transition:width .25s}
#sf .k-toast{position:absolute;inset-inline:16px;bottom:calc(16px + env(safe-area-inset-bottom));z-index:9;margin:auto;max-width:420px;padding:10px 16px;border-radius:12px;background:var(--tx);color:var(--bg);text-align:center}`;
document.head.appendChild(css);

var e=function(s){return A.e(s)};
function $(i){return document.getElementById(i)}
function say(x){msg=x;var m=$('k-msg');if(m){m.textContent=x;m.hidden=!x}clearTimeout(tt);if(x)tt=setTimeout(function(){say('')},4000)}
function ok(r){if(r.error){var m=r.error.message;say(/board/.test(m)&&/exist|schema/.test(m)?'لم تُجهَّز قاعدة البيانات بعد: شغّلي ملف community.sql.':'خطأ: '+m);throw r.error}return r.data}
function btn(a,h,id,cls,label){return'<button type="button" data-c="'+a+'" data-id="'+e(id)+'"'+(cls?' class="'+cls+'"':'')+(label?' aria-label="'+label+'"':'')+'>'+h+'</button>'}
function cur(){return D.b[bid]}
function find(l,id){return l.find(function(x){return x.id==id})}
function card(id){var d=cur();return d&&find(d.cards,id===undefined?cid:id)}
function inList(d,id){return d.cards.filter(function(c){return c.list_id==id}).sort(function(a,b){return a.pos-b.pos})}
function next(l){return l.reduce(function(m,x){return Math.max(m,x.pos+1)},0)}
function who(d,id){return(d.people[id]||{}).name||'؟'}
function av(d,id){return'<span class="k-av" title="'+e(who(d,id))+'">'+e(who(d,id).charAt(0))+'</span>'}
function day(n){var x=new Date();x.setDate(x.getDate()+(n||0));return x.toLocaleDateString('en-CA')}
function dueState(c){return c.done?'ok':c.due<day()?'late':c.due<=day(1)?'soon':''}
function filtering(){return!!(q||flt.mine||flt.late||flt.label!=null)}
function shown(c){return(!q||(c.title+' '+(c.body||'')).toLowerCase().indexOf(q.toLowerCase())>=0)&&(!flt.mine||(c.members||[]).indexOf(A.uid())>=0)&&(!flt.late||(!!c.due&&!c.done&&c.due<day()))&&(flt.label==null||(c.labels||[]).indexOf(flt.label)>=0)}

async function loadBoards(){var l=ok(await A.SB.from('boards').select('*').order('created_at'));D.boards=l;if(!bid)paint()}
async function loadBoard(){var id=bid,S=A.SB,n=++seq;
 var r=await Promise.all([S.from('boards').select('*').eq('id',id).maybeSingle(),S.from('board_lists').select('*').eq('board_id',id).order('pos'),S.from('board_cards').select('*').eq('board_id',id).order('pos'),S.from('board_members').select('*').eq('board_id',id),S.from('board_comments').select('*').eq('board_id',id).order('created_at')]);
 var b=ok(r[0]);if(n!=seq)return;if(!b){delete D.b[id];if(bid==id){bid=cid=null;paint();await loadBoards()}return}
 var d={b:b,lists:ok(r[1]),cards:ok(r[2]),members:ok(r[3]).map(function(m){return m.user_id}),com:ok(r[4]),people:{}};
 d.cards.forEach(function(c){c.labels=c.labels||[];c.members=c.members||[];c.checklist=c.checklist||[]});
 ok(await S.from('profiles').select('id,name,username').in('id',d.members)).forEach(function(p){d.people[p.id]=p});
 if(n!=seq)return;D.b[id]=d;if(bid==id)paint()}
function reload(){return bid?loadBoard():loadBoards()}

/* force: رسم فوري بعد فعل من المستخدمة، مع استعادة حقل الكتابة */
function paint(force){
 if(!box||!box.isConnected||A.mode()!='groups'||!main.isConnected)return;
 var a=document.activeElement,typing=a&&main.contains(a)&&a.matches('input,textarea,select');
 if(drag||(typing&&!force)){dirty=true;return}dirty=false;
 var sc={},keep=typing&&a.id?{id:a.id,v:a.value,s:a.selectionStart,n:a.selectionEnd}:null,had=main.querySelector('.sheet');
 main.querySelectorAll('[data-sc]').forEach(function(x){sc[x.dataset.sc]=[x.scrollLeft,x.scrollTop]});
 sorts.forEach(function(s){s.destroy()});sorts=[];
 if(!bid){box.className='cm';box.style.removeProperty('--c');main.innerHTML=boardsHtml()}
 else{var d=cur();box.className='cm bd';
  if(!d){main.innerHTML='<div class="k-top">'+btn('home','→','','','رجوع').replace('<button','<button data-back')+'<h2>…</h2></div>';}
  else{box.style.setProperty('--c',d.b.color);main.innerHTML=boardHtml(d)+(cid?sheet(d):'');sortable()}}
 var sh=main.querySelector('.sheet');if(had&&sh)sh.style.animation='none';
 main.querySelectorAll('[data-sc]').forEach(function(x){var s=sc[x.dataset.sc];if(s){x.scrollLeft=s[0];x.scrollTop=s[1]}});
 main.querySelectorAll('textarea').forEach(grow);
 if(keep){var el=$(keep.id);if(el){if(el.type!='date'&&el.tagName!='SELECT')el.value=draft[keep.id]!==undefined?draft[keep.id]:keep.v;el.focus({preventScroll:true});try{el.setSelectionRange(keep.s,keep.n)}catch(x){}}}
 say(msg)}
function grow(x){x.style.height='auto';x.style.height=Math.min(x.scrollHeight+2,220)+'px'}

function boardsHtml(){var l=D.boards;
 return'<div><button data-s="x">→ رجوع</button></div><h2>المجموعات</h2>'
 +'<div class="card"><input id="cm-n" data-enter="new" maxlength="60" placeholder="اسم المجموعة الجديدة"><div class="k-dots">'+dots(COL[0])+'</div><div style="text-align:center">'+btn('new','＋ إنشاء مجموعة','','p')+'</div></div>'
 +(!l?'<p>…</p>':l.length?'<div class="k-grid">'+l.map(function(b){return'<button type="button" data-c="open" data-id="'+b.id+'" style="--c:'+e(b.color)+'">'+e(b.name)+'</button>'}).join('')+'</div>':'<p style="text-align:center;color:var(--mut)">لا مجموعات بعد. أنشئي الأولى.</p>')}
function dots(on){return COL.map(function(c){return'<label style="--c:'+c+'"><input type="radio" name="cm-c" value="'+c+'"'+(c==on?' checked':'')+'><i></i></label>'}).join('')}

function cardHtml(d,c){var done=c.checklist.filter(function(x){return x.d}).length,n=d.com.filter(function(x){return x.card_id==c.id}).length;
 return'<div class="k-card" data-c="card" data-id="'+c.id+'">'+(c.labels.length?'<div class="k-lbs">'+c.labels.map(function(i){return'<i style="--c:'+LB[i]+'"></i>'}).join('')+'</div>':'')
 +'<div class="k-title">'+btn('cdone',c.done?'✓':'',c.id,c.done?'on':'','منجزة')+'<span>'+e(c.title)+'</span></div>'
 +'<div class="k-meta">'+[(c.body?'<span>☰</span>':''),(c.due?'<span class="k-chip '+dueState(c)+'">🕒 '+new Date(c.due+'T00:00').toLocaleDateString('ar',{day:'numeric',month:'short'})+'</span>':''),(c.checklist.length?'<span class="k-chip'+(done==c.checklist.length?' ok':'')+'">☑ '+done+'/'+c.checklist.length+'</span>':''),(n?'<span>💬 '+n+'</span>':''),(c.members.length?'<span class="k-sp"></span><span>'+c.members.filter(function(m){return d.people[m]}).map(function(m){return av(d,m)}).join('')+'</span>':'')].join('')+'</div></div>'}

function swatches(on){return LB.map(function(col,i){return'<button type="button" aria-label="ملصق '+(i+1)+'" class="k-sw'+(on(i)?' on':'')+'" style="--c:'+col+'" data-c="label" data-id="'+i+'"></button>'}).join('')}
function composer(id,enter,ph){return'<textarea id="cm-a'+id+'" rows="2" data-enter="'+enter+'" data-id="'+id+'" data-draft maxlength="200" enterkeyhint="done" placeholder="'+ph+'">'+e(draft['cm-a'+id]||'')+'</textarea><div class="k-row">'+btn(enter,'إضافة',id,'p')+btn('nocomp','✕','','','إلغاء')+'</div>'}

function boardHtml(d){
 var h='<div class="k-top"><button type="button" data-c="home" data-back aria-label="رجوع">→</button><h2>'+e(d.b.name)+'</h2>'+btn('search',filtering()?'🔍•':'🔍','','','بحث وتصفية')+btn('team',d.members.slice(0,3).map(function(m){return av(d,m)}).join('')+' ＋','','','الأعضاء')+btn('bmenu','⋯','','','قائمة المجموعة')+'</div>';
 if(searching)h+='<div class="k-find"><input id="cm-q" data-draft value="'+e(q)+'" placeholder="ابحثي في البطاقات" enterkeyhint="search"><div class="k-row">'+btn('fmine','بطاقاتي','',flt.mine?'on':'')+btn('flate','متأخرة','',flt.late?'on':'')+LB.map(function(col,i){return'<button type="button" class="k-sw'+(flt.label===i?' on':'')+'" style="--c:'+col+'" data-c="flabel" data-id="'+i+'" aria-label="ملصق '+(i+1)+'"></button>'}).join('')+btn('fclear','مسح','')+'</div></div>';
 return h+'<div class="k-cols" data-hscroll data-sc="cols">'+d.lists.map(function(l){var cs=inList(d,l.id),v=cs.filter(shown);
  return'<section class="k-col" data-lid="'+l.id+'"><div class="k-head">'+btn('rename',e(l.name)+' <small>'+(filtering()?v.length+'/':'')+cs.length+'</small>',l.id,'k-name')+btn('lmenu','⋯',l.id,'','خيارات القائمة')+'</div><div class="k-list" data-list="'+l.id+'" data-sc="l'+l.id+'">'+v.map(function(c){return cardHtml(d,c)}).join('')+'</div>'+(comp===String(l.id)?composer(l.id,'add','عنوان البطاقة'):btn('comp','＋ أضيفي بطاقة',l.id,'k-add'))+'</section>'}).join('')
 +'<section class="k-col">'+(comp==='list'?composer('list','list','اسم القائمة'):btn('comp','＋ قائمة جديدة','list','k-add'))+'</section></div>'}

function wrap(body){return'<div class="k-shade" data-c="shade"><div class="sheet" data-sc="sheet"><button type="button" data-c="close" data-back>✕ إغلاق</button>'+body+'</div></div>'}
function sheet(d){var c=card();
 if(cid=='team'){var own=d.b.owner==A.uid();
  return wrap('<h3>الأعضاء</h3>'+d.members.map(function(m){return'<div class="k-line">'+av(d,m)+'<span>'+e(who(d,m))+(m==d.b.owner?' · المنشئ':'')+'</span>'+(own&&m!=d.b.owner?btn('kick','✕',m,'','إزالة'):'')+'</div>'}).join('')
   +(own?'<h3>إضافة من أصدقائي</h3><div class="k-row">'+(!fr?'…':fr.filter(function(x){return d.members.indexOf(x.id)<0}).map(function(x){return btn('invite','＋ '+e(x.name),x.id)}).join('')||'<small>لا يوجد أصدقاء لإضافتهم.</small>')+'</div>':''))}
 if(cid=='menu'){var o=d.b.owner==A.uid();
  return wrap((o?'<h3>اسم المجموعة</h3><input id="cm-bn" data-f="bname" maxlength="60" value="'+e(d.b.name)+'"><h3>اللون</h3><div class="k-dots">'+dots(d.b.color)+'</div>':'')+btn('refresh','↻ تحديث','','k-wide')+btn(o?'delb':'leave',o?'حذف المجموعة':'مغادرة المجموعة','','k-wide k-bad'))}
 if(!c){cid=null;return''}
 var done=c.checklist.filter(function(x){return x.d}).length,pc=c.checklist.length?Math.round(done/c.checklist.length*100):0,me=A.uid();
 return wrap('<textarea id="cm-t" class="k-ttl" rows="1" data-f="title" data-card="'+c.id+'" maxlength="200" enterkeyhint="done">'+e(c.title)+'</textarea>'
 +'<h3>في القائمة</h3><select id="cm-mv" data-f="list_id" data-card="'+c.id+'">'+d.lists.map(function(l){return'<option value="'+l.id+'"'+(l.id==c.list_id?' selected':'')+'>'+e(l.name)+'</option>'}).join('')+'</select>'
 +'<div class="k-row">'+btn('up','↑ أعلى القائمة')+btn('down','↓ أسفلها')+'</div>'
 +'<h3>الملصقات</h3><div class="k-row">'+swatches(function(i){return c.labels.indexOf(i)>=0})+'</div>'
 +'<h3>المكلَّفون</h3><div class="k-row">'+d.members.map(function(m){return btn('mem',e(who(d,m)),m,c.members.indexOf(m)>=0?'on':'')}).join('')+'</div>'
 +'<h3>الموعد</h3><input id="cm-d" type="date" data-f="due" data-card="'+c.id+'" value="'+e(c.due)+'"><div class="k-row">'+btn('today','اليوم')+btn('tomorrow','غداً')+(c.due?btn('nodue','إزالة الموعد'):'')+btn('done',c.done?'✓ منجزة':'تعليم كمنجزة','',c.done?'on':'')+'</div>'
 +'<h3>الوصف</h3><textarea id="cm-b" rows="3" data-f="body" data-card="'+c.id+'" maxlength="4000" placeholder="أضيفي وصفاً أدق…">'+e(c.body)+'</textarea>'
 +'<h3>قائمة المهام'+(c.checklist.length?' · '+pc+'%':'')+'</h3>'+(c.checklist.length?'<div class="k-bar"><i style="width:'+pc+'%"></i></div>'+(done?btn('hide',hideDone?'إظهار المنجزة ('+done+')':'إخفاء المنجزة'):''):'')
 +c.checklist.map(function(x,i){return hideDone&&x.d?'':'<div class="k-line'+(x.d?' done':'')+'">'+btn('tick',x.d?'☑':'☐',i,'','إنجاز')+'<input id="cm-i'+i+'" data-f="item" data-i="'+i+'" data-card="'+c.id+'" maxlength="200" value="'+e(x.t)+'">'+btn('untick','✕',i,'','حذف')+'</div>'}).join('')
 +'<div class="k-line"><input id="cm-ck" data-enter="ck" data-draft maxlength="200" enterkeyhint="done" placeholder="＋ مهمة" value="'+e(draft['cm-ck']||'')+'">'+btn('ck','إضافة','cm-ck')+'</div>'
 +'<h3>التعليقات</h3><div class="k-line"><input id="cm-cm" data-enter="com" data-draft maxlength="1000" enterkeyhint="send" placeholder="اكتبي تعليقاً…" value="'+e(draft['cm-cm']||'')+'">'+btn('com','إرسال','cm-cm')+'</div>'
 +d.com.filter(function(x){return x.card_id==c.id}).reverse().map(function(x){return'<div class="k-line">'+av(d,x.user_id)+'<span><small>'+e(who(d,x.user_id))+(x.created_at?' · '+new Date(x.created_at).toLocaleString('ar',{dateStyle:'medium',timeStyle:'short'}):'')+'</small>'+e(x.body)+'</span>'+(x.user_id==me&&x.id!=null?btn('delcom','✕',x.id,'','حذف التعليق'):'')+'</div>'}).join('')
 +'<h3>إجراءات</h3>'+btn('copy','⧉ نسخ البطاقة','','k-wide')+btn('delc','حذف البطاقة','','k-wide k-bad'))}

/* نافذة داخلية بدل prompt و confirm. ترجع القيمة أو null */
var answer=null;
function close_(v){var f=answer;answer=null;dlg.innerHTML='';if(f)f(v)}
function ask(title,opts){close_(null);
 dlg.innerHTML='<div class="k-shade" data-c="dno" style="z-index:7"><div class="sheet"><button type="button" data-c="dno" data-back>✕ إلغاء</button><h3>'+e(title)+'</h3>'
 +(opts.items?opts.items.map(function(x){return btn('dpick',x[1],x[0],'k-wide'+(x[2]?' k-bad':''))}).join(''):(opts.value!==undefined?'<input id="cm-in" maxlength="60" value="'+e(opts.value)+'">':'')+btn('dyes',opts.yes||'حفظ','','k-wide p'))+'</div></div>';
 var i=$('cm-in');if(i){i.focus();i.select()}
 return new Promise(function(r){answer=r})}

async function friends(){var u=A.uid(),S=A.SB;
 var f=ok(await S.from('friends').select('*').eq('status','accepted')).map(function(x){return x.a==u?x.b:x.a});
 fr=f.length?ok(await S.from('profiles').select('id,name').in('id',f)):[];paint()}

function sortable(){if(!window.Sortable||filtering())return;var cols=main.querySelector('.k-cols');
 var base={animation:180,delay:220,delayOnTouchOnly:true,forceFallback:true,fallbackTolerance:5,scroll:cols,bubbleScroll:true,
  onStart:function(){drag=true;cols.classList.add('drag');if(navigator.vibrate)navigator.vibrate(10)}};
 function done(){drag=false;cols.classList.remove('drag')}
 main.querySelectorAll('.k-list').forEach(function(el){sorts.push(new Sortable(el,Object.assign({},base,{group:'cm',draggable:'.k-card',emptyInsertThreshold:40,
  onEnd:function(v){done();var d=cur(),up=[];
   [v.from,v.to].filter(function(x,i,a){return a.indexOf(x)==i}).forEach(function(l){[].forEach.call(l.querySelectorAll('.k-card'),function(k,i){var c=find(d.cards,k.dataset.id);if(c&&(c.pos!=i||c.list_id!=l.dataset.list)){c.pos=i;c.list_id=find(d.lists,l.dataset.list).id;if(!c.tmp)up.push(A.SB.from('board_cards').update({pos:i,list_id:c.list_id}).eq('id',c.id))}})});
   setTimeout(paint,0);commit(up)}})))});
 sorts.push(new Sortable(cols,Object.assign({},base,{draggable:'.k-col[data-lid]',handle:'.k-head',
  onEnd:function(){done();var d=cur(),ids=[].map.call(cols.querySelectorAll('.k-col[data-lid]'),function(x){return x.dataset.lid});setTimeout(function(){order(d,ids)},0)}})))}
function order(d,ids){var up=[];ids.forEach(function(id,i){var l=find(d.lists,id);if(l.pos!=i){l.pos=i;up.push(A.SB.from('board_lists').update({pos:i}).eq('id',l.id))}});
 d.lists.sort(function(a,b){return a.pos-b.pos});paint(true);commit(up)}
function commit(up){Promise.all(up).then(function(r){r.forEach(ok)}).catch(function(){loadBoard().catch(function(){})})}

/* الحالة تتغير فوراً ثم تُحفظ؛ وعند الفشل نعيد التحميل من الخادم */
async function save(c,v){Object.assign(c,v);if(c.tmp)return;var r=await A.SB.from('board_cards').update(v).eq('id',c.id);if(r.error){await loadBoard();ok(r)}}
async function patch(v,c){c=c||card();if(!c)return;var p=save(c,v);paint(true);await p}

function field(x){var f=x.dataset.f,v=x.value.trim(),d=cur();if(!f||!d)return;
 if(f=='bname'){if(v&&v!=d.b.name){d.b.name=v;A.SB.from('boards').update({name:v}).eq('id',d.b.id).then(ok).catch(function(){})}return}
 var c=card(x.dataset.card),o={};if(!c)return;
 if(f=='item'){var i=+x.dataset.i,l=c.checklist.slice();if(!l[i]||!v||l[i].t==v)return;l[i]={t:v,d:l[i].d};o.checklist=l}
 else if(f=='title'){if(!v||v==c.title)return;o.title=v}
 else if(f=='body'){if(v==(c.body||''))return;o.body=v}
 else if(f=='due'){if(v==(c.due||''))return;o.due=v||null}
 else if(f=='list_id'){if(v==c.list_id)return;o.list_id=find(d.lists,v).id;o.pos=next(inList(d,v))}
 save(c,o).catch(function(){});
 /* لا نرسم أثناء الكتابة كي لا تضيع ضغطة الزر التالية */
 if(f=='list_id'||f=='due')paint(true)}

async function addCard(d,listId,text){var c={id:'tmp'+(++tmp),tmp:1,board_id:d.b.id,list_id:find(d.lists,listId).id,title:text,pos:next(inList(d,listId)),body:'',due:null,done:false,labels:[],members:[],checklist:[]};
 d.cards.push(c);paint(true);var el=main.querySelector('[data-list="'+listId+'"]');if(el)el.scrollTop=el.scrollHeight;
 var r=await A.SB.from('board_cards').insert({board_id:c.board_id,list_id:c.list_id,title:text,pos:c.pos}).select().single();
 if(r.error){d.cards=d.cards.filter(function(x){return x!=c});draft['cm-a'+listId]=text;paint(true);ok(r)}
 await loadBoard()}

async function act(a,id,el){var S=A.SB,d=cur(),c=card();
 if(a=='new'){var n=$('cm-n').value.trim();if(!n)return say('اكتبي اسم المجموعة.');var col=main.querySelector('[name="cm-c"]:checked').value;blur();
  var b=ok(await S.from('boards').insert({name:n,color:col}).select().single());
  ok(await S.from('board_lists').insert(['للتنفيذ','قيد العمل','تمّ'].map(function(x,i){return{board_id:b.id,name:x,pos:i}})));
  D.boards=(D.boards||[]).concat(b);return act('open',b.id)}
 if(a=='open'){bid=id;cid=comp=null;q='';flt={};searching=false;draft={};paint(true);return loadBoard()}
 if(a=='home'){blur();bid=cid=comp=null;paint();return loadBoards()}
 if(!d)return;
 if(a=='close'||a=='shade'){blur();cid=null;return paint()}
 if(a=='card'){if(c=card(id),c&&c.tmp)return;blur();cid=id;draft={};hideDone=false;return paint()}
 if(a=='bmenu'){cid='menu';return paint(true)}
 if(a=='team'){cid='team';paint(true);if(d.b.owner==A.uid())await friends();return}
 if(a=='refresh')return loadBoard();
 if(a=='search'){searching=!searching;if(!searching){q='';flt={}}paint(true);if(searching)$('cm-q').focus();return}
 if(a=='fmine'||a=='flate'){var k=a.slice(1);flt[k]=!flt[k];return paint(true)}
 if(a=='flabel'){flt.label=flt.label===+id?null:+id;return paint(true)}
 if(a=='fclear'){q='';flt={};delete draft['cm-q'];blur();return paint()}
 if(a=='comp'){comp=id;paint(true);var f=$('cm-a'+id);if(f)f.focus();return}
 if(a=='nocomp'){comp=null;blur();return paint()}
 if(a=='add'||a=='list'){var key='cm-a'+(a=='list'?'list':id),x=$(key),tx=x&&x.value.trim();if(!tx)return;x.value='';delete draft[key];x.focus();
  if(a=='add')return addCard(d,id,tx);
  comp=null;blur();ok(await S.from('board_lists').insert({board_id:bid,name:tx,pos:next(d.lists)}));return loadBoard()}
 if(a=='ck'||a=='com'){var inp=$(a=='ck'?'cm-ck':'cm-cm'),s=inp.value.trim(),on=cid;if(!s||!c)return;inp.value='';delete draft[inp.id];inp.focus();
  if(a=='ck')return patch({checklist:c.checklist.concat({t:s,d:false})});
  var r=await S.from('board_comments').insert({board_id:bid,card_id:on,body:s});if(r.error){draft['cm-cm']=s;paint(true);ok(r)}
  await loadBoard();return paint(true)}
 if(a=='cdone'){var k2=card(id);return k2&&patch({done:!k2.done},k2)}
 if(a=='rename'||a=='lmenu'){var l=find(d.lists,id),i=d.lists.indexOf(l);if(!l)return;
  var op=a=='rename'?'name':await ask(l.name,{items:[['card','＋ إضافة بطاقة'],['name','✎ إعادة التسمية'],['copy','⧉ نسخ القائمة']].concat(i>0?[['prev','→ نقلها لليمين']]:[],i<d.lists.length-1?[['nxt','← نقلها لليسار']]:[],[['del','حذف القائمة',1]])});
  if(op=='card')return act('comp',String(l.id));
  if(op=='name'){var nm=await ask('اسم القائمة',{value:l.name});if(!nm||!nm.trim())return;l.name=nm.trim();paint(true);ok(await S.from('board_lists').update({name:l.name}).eq('id',l.id))}
  if(op=='prev'||op=='nxt'){var ids=d.lists.map(function(z){return z.id}),j=i+(op=='prev'?-1:1);ids[i]=ids[j];ids[j]=l.id;return order(d,ids)}
  if(op=='copy'){var nl=ok(await S.from('board_lists').insert({board_id:bid,name:(l.name+' (نسخة)').slice(0,60),pos:next(d.lists)}).select().single()),cs=inList(d,l.id);
   if(cs.length)ok(await S.from('board_cards').insert(cs.map(function(z){return{board_id:bid,list_id:nl.id,title:z.title,body:z.body,pos:z.pos,due:z.due,done:z.done,labels:z.labels,members:z.members,checklist:z.checklist}})))}
  if(op=='del'){if(!await ask('حذف القائمة وكل بطاقاتها؟',{yes:'حذف'}))return;ok(await S.from('board_lists').delete().eq('id',l.id))}
  return op&&loadBoard()}
 if(a=='invite'){el.disabled=true;ok(await S.from('board_members').insert({board_id:bid,user_id:id}));return loadBoard()}
 if(a=='kick'){if(!await ask('إزالة هذا العضو؟',{yes:'إزالة'}))return;ok(await S.from('board_members').delete().eq('board_id',bid).eq('user_id',id));return loadBoard()}
 if(a=='leave'||a=='delb'){var gone=d.b.id;if(!await ask(a=='leave'?'مغادرة المجموعة؟':'حذف المجموعة نهائياً بكل ما فيها؟',{yes:a=='leave'?'مغادرة':'حذف'}))return;
  ok(a=='leave'?await S.from('board_members').delete().eq('board_id',gone).eq('user_id',A.uid()):await S.from('boards').delete().eq('id',gone));
  delete D.b[gone];D.boards=(D.boards||[]).filter(function(z){return z.id!=gone});bid=cid=null;paint(true);return loadBoards()}
 if(!c)return;
 if(a=='label'){var n2=+id;return patch({labels:c.labels.indexOf(n2)>=0?c.labels.filter(function(z){return z!=n2}):c.labels.concat(n2)})}
 if(a=='mem')return patch({members:c.members.indexOf(id)>=0?c.members.filter(function(z){return z!=id}):c.members.concat(id)});
 if(a=='done')return patch({done:!c.done});
 if(a=='today'||a=='tomorrow')return patch({due:day(a=='today'?0:1)});
 if(a=='nodue')return patch({due:null,done:false});
 if(a=='up'||a=='down'){var sib=inList(d,c.list_id).filter(function(z){return z!=c});say('نُقلت ✓');return patch({pos:a=='down'?next(sib):sib.reduce(function(m,z){return Math.min(m,z.pos-1)},0)})}
 if(a=='hide'){hideDone=!hideDone;return paint(true)}
 if(a=='tick')return patch({checklist:c.checklist.map(function(z,i){return i==id?{t:z.t,d:!z.d}:z})});
 if(a=='untick')return patch({checklist:c.checklist.filter(function(z,i){return i!=id})});
 if(a=='delcom'){if(!await ask('حذف التعليق؟',{yes:'حذف'}))return;if(!ok(await S.from('board_comments').delete().eq('id',id).select()).length)say('لا تملكين صلاحية حذفه.');return loadBoard()}
 if(a=='copy'){ok(await S.from('board_cards').insert({board_id:bid,list_id:c.list_id,title:(c.title+' (نسخة)').slice(0,200),body:c.body,pos:next(inList(d,c.list_id)),due:c.due,labels:c.labels,members:c.members,checklist:c.checklist}));say('نُسخت البطاقة ✓');return loadBoard()}
 if(a=='delc'){var del=c.id;if(!await ask('حذف البطاقة؟',{yes:'حذف'}))return;ok(await S.from('board_cards').delete().eq('id',del));d.cards=d.cards.filter(function(z){return z.id!=del});cid=null;paint(true);return loadBoard()}}
function run(a,id,el){act(a,id,el).catch(function(x){console.error(x);say('خطأ: '+x.message)})}
function blur(){var a=document.activeElement;if(a&&box.contains(a))a.blur()}

function bind(){if(box._cm)return;box._cm=1;
 box.addEventListener('click',function(ev){var x=ev.target.closest('[data-c]');if(!x||A.mode()!='groups')return;var a=x.dataset.c;
  if((a=='shade'||a=='dno')&&x.classList.contains('k-shade')&&ev.target!==x)return;
  if(a=='dno')return close_(null);
  if(a=='dpick')return close_(x.dataset.id);
  if(a=='dyes')return close_($('cm-in')?$('cm-in').value:true);
  run(a,x.dataset.id,x)});
 box.addEventListener('keydown',function(ev){var x=ev.target;if(ev.key!='Enter'||ev.isComposing||ev.shiftKey)return;
  if(x.id=='cm-in'){ev.preventDefault();return close_(x.value)}
  if(x.dataset.enter){ev.preventDefault();run(x.dataset.enter,x.dataset.id,x)}
  else if(x.id=='cm-t'||x.id=='cm-q'||x.dataset.f=='item'){ev.preventDefault();x.blur()}});
 box.addEventListener('input',function(ev){var x=ev.target;if(x.tagName=='TEXTAREA')grow(x);if(x.hasAttribute('data-draft'))draft[x.id]=x.value;
  if(x.id=='cm-q'){q=x.value.trim();paint(true)}});
 box.addEventListener('change',function(ev){var x=ev.target;
  if(x.name=='cm-c'&&bid&&cur()){var d=cur();d.b.color=x.value;box.style.setProperty('--c',x.value);A.SB.from('boards').update({color:x.value}).eq('id',bid).then(ok).catch(function(){});return}
  field(x)});
 box.addEventListener('focusout',function(){setTimeout(function(){if(dirty&&box&&box.isConnected)paint()},250)})}

window.SFC={
 show:function(api){A=api;box=A.box();bind();bid=cid=comp=null;drag=dirty=false;
  box.innerHTML='<div id="k-dlg"></div><div id="k-main"></div><div id="k-msg" class="k-toast" role="status" hidden></div>';
  dlg=$('k-dlg');main=$('k-main');msg='';paint();
  if(rt)A.SB.removeChannel(rt);rt=null;
  if(A.SB.channel){rt=A.SB.channel('cm-'+Date.now());['boards','board_lists','board_cards','board_members','board_comments'].forEach(function(n){rt.on('postgres_changes',{event:'*',schema:'public',table:n},function(){clearTimeout(t);t=setTimeout(function(){if(main.isConnected)reload().catch(function(){})},300)})});rt.subscribe()}
  loadBoards().catch(function(){})},
 stop:function(){if(rt){A.SB.removeChannel(rt);rt=null}close_(null);sorts=[];drag=dirty=false}};
})();
