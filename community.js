/* المجموعات: لوحات على طريقة Trello، تُعرض داخل شاشة #sf نفسها */
(function(){
var rt2=null,KIND={add:'أضاف بطاقة',del:'حذف بطاقة',move:'نقل',done:'أنجز',undone:'أعاد فتح',com:'علّق على',file:'أرفق ملفاً في'},A,box,bid=null,cid=null,rt=null,t,drag=false,dirty=false,q='',fm=false,fl=null,D={boards:null,b:{}};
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
#sf .shade{position:fixed;inset:0;z-index:5;max-width:none;background:#0006;display:flex;align-items:flex-end;justify-content:center}
#sf .sheet{width:100%;max-width:640px;max-height:90%;overflow-y:auto;overscroll-behavior:contain;box-sizing:border-box;padding:14px 16px calc(20px + env(safe-area-inset-bottom));border-radius:28px 28px 0 0;background:var(--bg);animation:cm-up .25s cubic-bezier(.2,.8,.2,1)}
@keyframes cm-up{from{transform:translateY(40px);opacity:0}}
#sf .sheet textarea{display:block;width:100%;box-sizing:border-box;min-height:80px;padding:11px 16px;font:inherit;font-size:16px;border-radius:18px;border:1px solid var(--bd);background:var(--card);color:inherit}
#sf .sheet h3{margin:14px 0 4px}#sf .pick button{opacity:.5}#sf .pick button.on{opacity:1;box-shadow:0 0 0 2px var(--ac)}#sf .pick .lb{width:44px;height:28px;background:var(--c)}
#sf .ck{display:flex;align-items:center;gap:8px}#sf .ck button{margin:0;border:0;background:none;padding:6px}#sf .ck span{flex:1}#sf .ck.done span{text-decoration:line-through;color:var(--mut)}
#sf .bar{height:6px;border-radius:9px;background:var(--ac2)}#sf .bar i{display:block;height:100%;border-radius:9px;background:var(--ac);transition:width .25s}`;
css.textContent+=`
#sf .gr button.app{background:var(--ac);color:var(--on,#fff);text-shadow:none}
#sf .tools{display:flex;gap:8px;align-items:center;overflow-x:auto;flex:none;padding:0 14px 8px}
#sf .tools input{flex:1;min-width:130px;margin:0}
#sf .tools button{flex:none;margin:0;padding:6px 12px}#sf .tools button.on{background:var(--ac);color:var(--on,#fff)}
#sf .tools .lf{width:30px;height:22px;padding:0;border:2px solid transparent;border-radius:8px;background:var(--c)}#sf .tools .lf.on{background:var(--c);border-color:var(--tx)}
#sf .prog{display:flex;align-items:center;gap:8px;flex:none;padding:0 16px 8px;font-size:.78em;color:var(--mut)}#sf .prog .bar{flex:1}
#sf .kc[hidden]{display:none}#sf #cm-tpl{display:block;width:100%;margin:8px 0}`;
css.textContent+=`#sf .ck a{flex:1;color:var(--ac);overflow-wrap:anywhere;text-align:right}#sf .ck img{width:52px;height:52px;object-fit:cover;border-radius:12px}#sf .ck small{color:var(--mut)}`;
document.head.appendChild(css);
var TPL={basic:['عام',['للتنفيذ','قيد العمل','تمّ']],study:['دراسة',['المواد','أدرسها الآن','للمراجعة','تمّ']],project:['مشروع',['أفكار','للتنفيذ','قيد العمل','مراجعة','تمّ']],content:['محتوى',['أفكار','بحث','كتابة','تدقيق','مجدول','منشور']]};
/* المظهر خاص بكل مستخدم على جهازه: '' = ثيم التطبيق، group = لون المجموعة، أو لون مختار */
function look(id){try{return localStorage.getItem('cm-th-'+id)||''}catch(x){return''}}
function color(b){var v=look(b.id);return v=='group'?b.color:COL.indexOf(v)>=0?v:'var(--ac)'}
function filter(){var d=cur();if(!d)return;var u=A.uid(),n=q.trim().toLowerCase();box.querySelectorAll('.kc').forEach(function(k){var c=d.cards.find(function(x){return x.id==k.dataset.id});
 k.hidden=!!c&&((n&&(c.title+' '+(c.body||'')).toLowerCase().indexOf(n)<0)||(fm&&c.members.indexOf(u)<0)||(fl!==null&&c.labels.indexOf(fl)<0))})}
var e=function(s){return A.e(s)};
function $(i){return document.getElementById(i)}
function say(x){var m=$('sf-m');if(m)m.textContent=x}
function ok(r){if(r.error){say(/board/.test(r.error.message)&&/exist|schema/.test(r.error.message)?'لم تُجهَّز قاعدة البيانات بعد: شغّلي ملف community.sql.':'خطأ: '+r.error.message);throw r.error}return r.data}
function btn(a,h,id,cls){return'<button type="button" data-c="'+a+'" data-id="'+e(id)+'"'+(cls?' class="'+cls+'"':'')+'>'+h+'</button>'}
function cur(){return D.b[bid]}
function card(){var d=cur();return d&&d.cards.find(function(c){return c.id==cid})}
function who(d,id){return(d.people[id]||{}).name||'؟'}
function av(d,id){return'<span class="av" title="'+e(who(d,id))+'">'+e(who(d,id).charAt(0))+'</span>'}

async function loadBoards(){var l=ok(await A.SB.from('boards').select('*').order('created_at'));D.boards=l;if(!bid&&box.isConnected)paint()}
async function loadBoard(){var id=bid,S=A.SB;
 var r=await Promise.all([S.from('boards').select('*').eq('id',id).maybeSingle(),S.from('board_lists').select('*').eq('board_id',id).order('pos'),S.from('board_cards').select('*').eq('board_id',id).order('pos'),S.from('board_members').select('*').eq('board_id',id),S.from('board_comments').select('*').eq('board_id',id).order('created_at')]);
 var b=ok(r[0]);if(!b){delete D.b[id];if(bid==id){bid=cid=null;paint();await loadBoards()}return}
 var d={b:b,lists:ok(r[1]),cards:ok(r[2]),members:ok(r[3]).map(function(m){return m.user_id}),com:ok(r[4]),people:{}};
 ok(await S.from('profiles').select('id,name,username').in('id',d.members)).forEach(function(p){d.people[p.id]=p});
 var x=await Promise.all([S.from('board_files').select('*').eq('board_id',id).order('created_at'),S.from('board_activity').select('*').eq('board_id',id).order('created_at',{ascending:false}).limit(50)]);
 d.noX=!!(x[0].error||x[1].error);d.files=x[0].data||[];d.log=x[1].data||[];
 if(d.files.length){var sg=await S.storage.from('board-files').createSignedUrls(d.files.map(function(f){return f.path}),3600);(sg.data||[]).forEach(function(u,i){d.files[i].url=u.signedUrl})}
 D.b[id]=d;if(bid==id)paint()}
function reload(){return bid?loadBoard():loadBoards()}

function paint(){
 if(!box||!box.isConnected||A.mode()!='groups')return;
 var a=document.activeElement;if(drag||(a&&box.contains(a)&&a.matches('input,textarea,select'))){dirty=true;return}dirty=false;
 var sc={};box.querySelectorAll('[data-sc]').forEach(function(x){sc[x.dataset.sc]=[x.scrollLeft,x.scrollTop]});
 var had=box.querySelector('.sheet');
 if(!bid){box.className='cm';box.style.removeProperty('--c');box.innerHTML=boardsHtml()}
 else{var d=cur();box.className='cm bd';
  if(!d){box.innerHTML='<div class="bh">'+btn('home','→','','')+'<h2>…</h2></div><div id="sf-m" role="status"></div>';return}
  box.style.setProperty('--c',color(d.b));box.innerHTML=boardHtml(d)+(cid?sheet(d):'');sortable();filter()}
 if(had&&box.querySelector('.sheet'))box.querySelector('.sheet').style.animation='none';
 box.querySelectorAll('[data-sc]').forEach(function(x){var s=sc[x.dataset.sc];if(s){x.scrollLeft=s[0];x.scrollTop=s[1]}})}

function boardsHtml(){var l=D.boards;
 return'<div><button data-s="x">→ رجوع</button></div><h2>المجموعات</h2><div id="sf-m" role="status"></div>'
 +'<div class="card"><input id="cm-n" data-enter="new" maxlength="60" placeholder="اسم المجموعة الجديدة"><div class="dots">'+COL.map(function(c,i){return'<label style="--c:'+c+'"><input type="radio" name="cm-c" value="'+c+'"'+(i?'':' checked')+'><i></i></label>'}).join('')+'</div><div style="text-align:center">'+'<select id="cm-tpl" aria-label="قالب المجموعة">'+Object.keys(TPL).map(function(k){return'<option value="'+k+'">قالب: '+TPL[k][0]+'</option>'}).join('')+'</select>'+btn('new','＋ إنشاء مجموعة','','p')+'</div></div>'
 +(!l?'<p>…</p>':l.length?'<div class="gr">'+l.map(function(b){return'<button type="button" data-c="open" data-id="'+b.id+'"'+(color(b)=='var(--ac)'?' class="app"':'')+' style="--c:'+e(color(b))+'">'+e(b.name)+'</button>'}).join('')+'</div>':'<p style="text-align:center;color:var(--mut)">لا مجموعات بعد. أنشئي الأولى.</p>')}

function cardHtml(d,c){var done=c.checklist.filter(function(x){return x.d}).length,n=d.com.filter(function(x){return x.card_id==c.id}).length,fc=d.files.filter(function(x){return x.card_id==c.id}).length,late=c.due&&c.due<new Date().toLocaleDateString('en-CA');
 return'<div class="kc" data-c="card" data-id="'+c.id+'">'+(c.labels.length?'<div class="lbs">'+c.labels.map(function(i){return'<i style="--c:'+LB[i]+'"></i>'}).join('')+'</div>':'')+e(c.title)
 +'<div class="bg">'+(c.body?'<span>☰</span>':'')+(c.due?'<span class="chip'+(c.done?' ok':late?' late':'')+'">🕒 '+new Date(c.due+'T00:00').toLocaleDateString('ar',{day:'numeric',month:'short'})+'</span>':'')+(c.checklist.length?'<span class="chip'+(done==c.checklist.length?' ok':'')+'">☑ '+done+'/'+c.checklist.length+'</span>':'')+(n?'<span>💬 '+n+'</span>':'')+(fc?'<span>📎 '+fc+'</span>':'')+'<span class="sp"></span><span>'+c.members.filter(function(m){return d.people[m]}).map(function(m){return av(d,m)}).join('')+'</span></div></div>'}

function boardHtml(d){
 var last=d.lists.length?d.lists[d.lists.length-1].id:null,n=d.cards.length,k=d.cards.filter(function(c){return c.done||c.list_id==last}).length,pc=n?Math.round(k/n*100):0;
 return'<div class="bh"><button type="button" data-c="home" data-back>→</button><h2>'+e(d.b.name)+'</h2>'+btn('team',d.members.slice(0,4).map(function(m){return av(d,m)}).join('')+' ＋')+btn('log','🕘','')+btn('theme','🎨','')+'</div><div id="sf-m" role="status"></div>'
 +'<div class="prog"><span>الإنجاز '+k+'/'+n+'</span><div class="bar"><i style="width:'+pc+'%"></i></div><span>'+pc+'%</span></div>'
 +'<div class="tools" data-hscroll data-sc="tools"><input id="cm-q" type="search" placeholder="بحث…" aria-label="ابحثي في البطاقات" value="'+e(q)+'">'+btn('fm','بطاقاتي','',fm?'on':'')+LB.map(function(col,i){return'<button type="button" aria-label="تصفية بالملصق '+(i+1)+'" class="lf'+(fl===i?' on':'')+'" style="--c:'+col+'" data-c="fl" data-id="'+i+'"></button>'}).join('')+'</div>'
 +'<div class="cols" data-hscroll data-sc="cols">'+d.lists.map(function(l){var cs=d.cards.filter(function(c){return c.list_id==l.id});
  return'<section class="col"><h3><span>'+e(l.name)+' <small>'+cs.length+'</small></span>'+btn('lmenu','⋯',l.id)+'</h3><div class="cl" data-list="'+l.id+'" data-sc="'+l.id+'">'+cs.map(function(c){return cardHtml(d,c)}).join('')+'</div><input id="cm-a'+l.id+'" data-enter="add" data-id="'+l.id+'" maxlength="200" enterkeyhint="done" placeholder="＋ أضيفي بطاقة"></section>'}).join('')
 +'<section class="col"><input id="cm-l" data-enter="list" maxlength="60" enterkeyhint="done" placeholder="＋ قائمة جديدة"></section></div>'}

function sheet(d){var body,c=card();
 if(cid=='team'){var own=d.b.owner==A.uid();
  body='<h3>الأعضاء</h3>'+d.members.map(function(m){return'<div class="ck">'+av(d,m)+'<span>'+e(who(d,m))+(m==d.b.owner?' · المنشئ':'')+'</span>'+(own&&m!=d.b.owner?btn('kick','✕',m):'')+'</div>'}).join('')
  +(own?'<h3>إضافة من أصدقائي</h3><div id="cm-fr">…</div><h3>اسم المجموعة</h3><input id="cm-bn" data-f="bname" maxlength="60" value="'+e(d.b.name)+'">'+btn('delb','حذف المجموعة'):btn('leave','مغادرة المجموعة'))}
 else if(cid=='log'){body='<h3>سجل النشاط</h3>'+(d.noX?'<p>شغّلي ملف community_files.sql أولاً.</p>':d.log.map(function(x){return'<div class="ck">'+av(d,x.user_id)+'<span>'+e(who(d,x.user_id))+' '+(KIND[x.kind]||'')+': '+e(x.title)+'<br><small>'+new Date(x.created_at).toLocaleString('ar',{day:'numeric',month:'short',hour:'numeric',minute:'2-digit'})+'</small></span></div>'}).join('')||'<small>لا نشاط بعد.</small>')}
 else if(cid=='theme'){var v=look(bid);
  body='<h3>مظهر المجموعة (يظهر لكِ وحدك)</h3><div class="pick">'+[['','ثيم التطبيق'],['group','لون المجموعة']].map(function(x){return btn('look',x[1],x[0],v==x[0]?'on':'')}).join('')+COL.map(function(col,i){return'<button type="button" aria-label="لون '+(i+1)+'" class="lb'+(v==col?' on':'')+'" style="--c:'+col+'" data-c="look" data-id="'+col+'"></button>'}).join('')+'</div>'}
 else if(c){var done=c.checklist.filter(function(x){return x.d}).length;
  body='<input id="cm-t" data-f="title" maxlength="200" value="'+e(c.title)+'"><textarea id="cm-b" data-f="body" maxlength="4000" placeholder="الوصف">'+e(c.body)+'</textarea>'
  +'<h3>القائمة</h3><select id="cm-mv" data-f="list_id">'+d.lists.map(function(l){return'<option value="'+l.id+'"'+(l.id==c.list_id?' selected':'')+'>'+e(l.name)+'</option>'}).join('')+'</select>'
  +'<h3>الملصقات</h3><div class="pick">'+LB.map(function(col,i){return'<button type="button" aria-label="ملصق '+(i+1)+'" class="lb'+(c.labels.indexOf(i)>=0?' on':'')+'" style="--c:'+col+'" data-c="label" data-id="'+i+'"></button>'}).join('')+'</div>'
  +'<h3>الأعضاء</h3><div class="pick">'+d.members.map(function(m){return btn('mem',e(who(d,m)),m,c.members.indexOf(m)>=0?'on':'')}).join('')+'</div>'
  +'<h3>الموعد</h3><input id="cm-d" type="date" data-f="due" value="'+e(c.due)+'">'+(c.due?btn('done',c.done?'✓ منجزة':'تعليم كمنجزة'):'')
  +'<h3>قائمة المهام</h3>'+(c.checklist.length?'<div class="bar"><i style="width:'+Math.round(done/c.checklist.length*100)+'%"></i></div>':'')+c.checklist.map(function(x,i){return'<div class="ck'+(x.d?' done':'')+'">'+btn('tick',x.d?'☑':'☐',i)+'<span>'+e(x.t)+'</span>'+btn('untick','✕',i)+'</div>'}).join('')+'<input id="cm-ck" data-enter="ck" maxlength="200" placeholder="＋ مهمة (ثم إدخال)">'
  +'<h3>المرفقات</h3>'+d.files.filter(function(x){return x.card_id==c.id}).map(function(x){var u=e(x.url||'');return'<div class="ck">'+(u&&/\.(png|jpe?g|gif|webp)$/i.test(x.path)?'<img src="'+u+'" alt="">':'📎')+'<a href="'+u+'" target="_blank" rel="noopener">'+e(x.name)+'</a>'+btn('delf','✕',x.id)+'</div>'}).join('')+(d.noX?'<small>شغّلي ملف community_files.sql أولاً.</small>':'<input id="cm-f" type="file" data-f="file" aria-label="إضافة مرفق (حتى 5 ميغابايت)">')
  +'<h3>التعليقات</h3>'+d.com.filter(function(x){return x.card_id==c.id}).map(function(x){return'<div class="ck">'+av(d,x.user_id)+'<span>'+e(x.body)+'</span></div>'}).join('')+'<input id="cm-cm" data-enter="com" maxlength="1000" enterkeyhint="send" placeholder="اكتبي تعليقاً…">'
  +btn('delc','حذف البطاقة')}
 else{cid=null;return''}
 return'<div class="shade" data-c="shade"><div class="sheet" data-sc="sheet"><button type="button" data-c="close" data-back>✕ إغلاق</button>'+body+'</div></div>'}

async function friends(){var d=cur(),u=A.uid(),S=A.SB;
 var f=ok(await S.from('friends').select('*').eq('status','accepted')).map(function(x){return x.a==u?x.b:x.a}).filter(function(i){return d.members.indexOf(i)<0});
 var p=f.length?ok(await S.from('profiles').select('id,name').in('id',f)):[],el=$('cm-fr');
 if(el)el.innerHTML=p.map(function(x){return btn('invite','＋ '+e(x.name),x.id)}).join('')||'<small>لا يوجد أصدقاء لإضافتهم.</small>'}

function sortable(){if(!window.Sortable)return;box.querySelectorAll('.cl').forEach(function(el){
 new Sortable(el,{group:'cm',animation:180,delay:220,delayOnTouchOnly:true,forceFallback:true,fallbackOnBody:false,scroll:box.querySelector('.cols'),bubbleScroll:true,
  onStart:function(){drag=true;if(navigator.vibrate)navigator.vibrate(10)},
  onEnd:function(v){drag=false;var d=cur(),up=[];
   [v.from,v.to].filter(function(x,i,a){return a.indexOf(x)==i}).forEach(function(l){[].forEach.call(l.children,function(k,i){var c=d.cards.find(function(q){return q.id==k.dataset.id});if(c&&(c.pos!=i||c.list_id!=l.dataset.list)){c.pos=i;c.list_id=l.dataset.list;up.push(A.SB.from('board_cards').update({pos:i,list_id:c.list_id}).eq('id',c.id))}})});
   d.cards.sort(function(a,b){return a.pos-b.pos});paint();
   Promise.all(up).then(function(r){r.forEach(ok)}).catch(function(){loadBoard()})}})})}

async function upload(el){var f=el.files[0],S=A.SB,b=bid,c=cid;if(!f)return;el.blur();
 if(f.size>5242880)return say('الملف أكبر من 5 ميغابايت.');say('جارٍ الرفع…');
 var ext=(f.name.match(/\.[A-Za-z0-9]{1,8}$/)||[''])[0].toLowerCase(),path=b+'/'+c+'/'+Date.now()+'-'+Math.random().toString(36).slice(2,8)+ext;
 ok(await S.storage.from('board-files').upload(path,f));
 var r=await S.from('board_files').insert({board_id:b,card_id:c,name:f.name.slice(-200),path:path});
 if(r.error){await S.storage.from('board-files').remove([path]);ok(r)}
 await loadBoard()}
/* حذف ملفات التخزين قبل حذف البطاقة أو القائمة أو المجموعة */
async function drop(test){var p=cur().files.filter(test).map(function(f){return f.path});if(p.length)ok(await A.SB.storage.from('board-files').remove(p))}
function blur(){var a=document.activeElement;if(a&&box.contains(a))a.blur()}
async function patch(v){var c=card();if(!c)return;Object.assign(c,v);paint();ok(await A.SB.from('board_cards').update(v).eq('id',c.id))}
function next(l){return l.reduce(function(m,x){return Math.max(m,x.pos+1)},0)}
async function act(a,id,el){var S=A.SB,d=cur(),c=card();
 if(a=='new'){var n=$('cm-n').value.trim();if(!n)return say('اكتبي اسم المجموعة.');var col=box.querySelector('[name="cm-c"]:checked').value,tpl=TPL[$('cm-tpl').value][1];blur();
  var b=ok(await S.from('boards').insert({name:n,color:col}).select().single());
  ok(await S.from('board_lists').insert(tpl.map(function(x,i){return{board_id:b.id,name:x,pos:i}})));
  D.boards=(D.boards||[]).concat(b);bid=b.id;paint();return loadBoard()}
 if(a=='log'){cid='log';paint();return loadBoard()}
 if(a=='delf'){if(!confirm('حذف المرفق؟'))return;await drop(function(f){return f.id==id});ok(await S.from('board_files').delete().eq('id',id));return loadBoard()}
 if(a=='theme'){cid='theme';return paint()}
 if(a=='look'){try{localStorage.setItem('cm-th-'+bid,id)}catch(x){}return paint()}
 if(a=='fm'){fm=!fm;return paint()}
 if(a=='fl'){fl=fl===+id?null:+id;return paint()}
 if(a=='open'){q='';fm=false;fl=null;bid=id;cid=null;paint();return loadBoard()}
 if(a=='home'){blur();bid=cid=null;paint();return loadBoards()}
 if(a=='close'||a=='shade'){blur();cid=null;return paint()}
 if(a=='card'){cid=id;return paint()}
 if(a=='team'){cid='team';paint();if(d.b.owner==A.uid())await friends();return}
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
 if(a=='delc'){if(!confirm('حذف البطاقة؟'))return;await drop(function(f){return f.card_id==cid});ok(await S.from('board_cards').delete().eq('id',cid));cid=null;return loadBoard()}
 if(a=='lmenu'){var l=d.lists.find(function(x){return x.id==id}),nm=prompt('اسم القائمة (اتركيه فارغاً لحذفها)',l.name);if(nm===null)return;
  if(nm.trim())ok(await S.from('board_lists').update({name:nm.trim()}).eq('id',id));else{if(!confirm('حذف القائمة وكل بطاقاتها؟'))return;var gone=d.cards.filter(function(q){return q.list_id==id}).map(function(q){return String(q.id)});await drop(function(f){return gone.indexOf(String(f.card_id))>=0});ok(await S.from('board_lists').delete().eq('id',id))}return loadBoard()}
 if(a=='invite'){ok(await S.from('board_members').insert({board_id:bid,user_id:id}));await loadBoard();return friends()}
 if(a=='kick'){if(!confirm('إزالة هذا العضو؟'))return;ok(await S.from('board_members').delete().eq('board_id',bid).eq('user_id',id));await loadBoard();return friends()}
 if(a=='leave'){if(!confirm('مغادرة المجموعة؟'))return;ok(await S.from('board_members').delete().eq('board_id',bid).eq('user_id',A.uid()))}
 else if(a=='delb'){if(!confirm('حذف المجموعة نهائياً بكل ما فيها؟'))return;await drop(function(){return true});ok(await S.from('boards').delete().eq('id',bid))}
 else return;
 delete D.b[bid];D.boards=(D.boards||[]).filter(function(x){return x.id!=bid});bid=cid=null;paint();return loadBoards()}
function run(a,id,el){act(a,id,el).catch(function(x){console.error(x);say('خطأ: '+x.message)})}

function bind(){if(box._cm)return;box._cm=1;
 box.addEventListener('click',function(ev){var x=ev.target.closest('[data-c]');if(!x||A.mode()!='groups')return;
  if(x.dataset.c=='shade'&&ev.target!==x)return;run(x.dataset.c,x.dataset.id,x)});
 box.addEventListener('input',function(ev){if(ev.target.id=='cm-q'&&A.mode()=='groups'){q=ev.target.value;filter()}});
 box.addEventListener('keydown',function(ev){var x=ev.target;if(ev.key=='Enter'&&!ev.isComposing&&x.dataset.enter){ev.preventDefault();run(x.dataset.enter,x.dataset.id,x)}});
 box.addEventListener('change',function(ev){var x=ev.target,f=x.dataset.f,v=x.value.trim();if(!f)return;
  if(f=='file'){upload(x).catch(function(z){console.error(z);say('خطأ: '+z.message)});return}
  if(f=='bname'){if(v)A.SB.from('boards').update({name:v}).eq('id',bid).then(function(r){ok(r);cur().b.name=v});return}
  if(f=='title'&&!v)return;var o={};o[f]=f=='due'?v||null:v;var c=card();if(!c)return;
  if(f=='list_id')o.pos=next(cur().cards.filter(function(q){return q.list_id==v}));
  setTimeout(function(){patch(o).catch(function(){})},0)});
 box.addEventListener('focusout',function(){setTimeout(function(){if(dirty)paint()},150)})}

window.SFC={
 show:function(api){A=api;box=A.box();bind();bid=cid=null;paint();
  if(rt)A.SB.removeChannel(rt);
  if(A.SB.channel){rt=A.SB.channel('cm-'+Date.now());['boards','board_lists','board_cards','board_members','board_comments'].forEach(function(n){rt.on('postgres_changes',{event:'*',schema:'public',table:n},function(){clearTimeout(t);t=setTimeout(function(){if(box.isConnected)reload().catch(function(){})},300)})});rt.subscribe();
   if(rt2)A.SB.removeChannel(rt2);rt2=A.SB.channel('cmx-'+Date.now());['board_files','board_activity'].forEach(function(n){rt2.on('postgres_changes',{event:'INSERT',schema:'public',table:n},function(){clearTimeout(t);t=setTimeout(function(){if(box.isConnected)reload().catch(function(){})},300)})});rt2.subscribe()}
  loadBoards().catch(function(){})},
 stop:function(){if(rt2){A.SB.removeChannel(rt2);rt2=null}if(rt){A.SB.removeChannel(rt);rt=null}drag=dirty=false}};
})();
