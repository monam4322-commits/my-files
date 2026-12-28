/* أصدقاء بوصلتي: حساب، بحث، طلبات، محادثة، ملفات، رسائل مستقبلية، اتصال */
(function(){
var chat=null,me=null,timer,box,uid,mode;
var css=document.createElement('style');
css.textContent=`#sf{position:fixed;inset:0;z-index:9001;overflow:auto;background:var(--bg,#eef0e9);color:var(--tx,#333);direction:rtl;font-family:inherit;padding:calc(14px + env(safe-area-inset-top)) 16px calc(24px + env(safe-area-inset-bottom))}
#sf>*{max-width:640px;margin-inline:auto}#sf h2{margin:4px auto 12px;color:var(--ac,#627061);text-align:center}#sf h3{margin:0 0 6px;font-size:1em;color:var(--ac,#627061)}
#sf .card{background:var(--card,#fff);border:1px solid var(--bd,#8883);border-radius:24px;padding:16px;margin-bottom:12px}
#sf input{display:block;width:100%;box-sizing:border-box;margin:6px 0;padding:11px 16px;font:inherit;font-size:16px;border-radius:999px;border:1px solid var(--bd,#8884);background:var(--bg,#fff);color:inherit}
#sf button{font:inherit;padding:8px 16px;margin:3px;border-radius:999px;border:1px solid var(--bd,#8884);background:var(--ac2,#dde0d8);color:var(--tx,#333)}
#sf button.p{background:var(--ac,#627061);color:var(--on,#fff)}
#sf .r{display:flex;flex-wrap:wrap;gap:10px;align-items:center;padding:10px 0;border-top:1px solid var(--bd,#8883)}#sf .r:first-of-type{border-top:0}#sf .r .n{flex:1;min-width:110px}#sf .r small{display:block;color:var(--mut,#777)}
#sf .a{position:relative;width:42px;height:42px;border-radius:50%;display:grid;place-items:center;background:var(--ac2,#dde0d8);color:var(--ac,#627061);font-weight:600}#sf .a.on:after{content:'';position:absolute;bottom:1px;left:1px;width:11px;height:11px;border-radius:50%;background:#4c9a6a;border:2px solid var(--card,#fff)}
#sf summary{cursor:pointer;color:var(--ac,#627061)}
#sf .m{width:fit-content;max-width:80%;margin:6px 0;padding:10px 14px;border-radius:20px;background:var(--card,#fff);border:1px solid var(--bd,#8883);white-space:pre-wrap;overflow-wrap:anywhere}#sf .m.me{margin-inline-start:auto;background:var(--ac2,#dde0d8)}#sf .m small{color:var(--mut,#777);font-size:.72em}
#sf .au{max-width:380px;margin-top:4vh;text-align:center;padding:28px 24px}#sf .au h2{margin:2px 0}#sf .au p{margin:0 0 16px;color:var(--mut,#777)}#sf .sf-star{color:var(--ac,#627061)}
#sf .tb{display:flex;background:var(--bg,#eee);border-radius:999px;padding:4px;margin-bottom:12px}#sf .tb button{flex:1;margin:0;border:0;background:none}#sf .tb button.p{background:var(--ac,#627061)}
#sf .au input{margin:10px 0;text-align:right}#sf .au>button.p{width:100%;margin:10px 0 6px;padding:12px}
#sf #sf-l{min-height:45vh}#sf .w{position:sticky;bottom:0}#sf .w input{margin:4px 0}`;
document.head.appendChild(css);
var main=document.querySelector('main.main');
if(main){var st=document.createElement('style');st.textContent='main.main{position:relative}#sf-top{position:absolute;top:12px;left:12px;z-index:20;display:flex;gap:6px;direction:ltr}#sf-top button{width:36px;height:36px;padding:0;display:grid;place-items:center;border-radius:50%;border:1px solid var(--bd,#8884);background:var(--card,#fff);color:var(--ac,#627061);cursor:pointer}#sf-top svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}';document.head.appendChild(st);
var top=document.createElement('div');top.id='sf-top';
top.innerHTML='<button type="button" data-v="all" aria-label="البحث عن أصدقاء" title="البحث عن أصدقاء"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg></button><button type="button" data-v="chats" aria-label="المحادثات" title="المحادثات"><svg viewBox="0 0 24 24"><path d="M4 5h16v11H9l-5 4z"/></svg></button>';
top.onclick=function(ev){var x=ev.target.closest('[data-v]');if(x)open(x.dataset.v)};main.appendChild(top)}
if(typeof NAV!=='undefined'){var at=NAV.findIndex(function(x){return x[0]=='letters'});if(at<0)at=NAV.length-2;NAV.splice(at+1,0,['friends','❧','الأصدقاء']);if(typeof render==='function')render()}
document.addEventListener('click',function(ev){if(ev.target.closest('[data-t="friends"]')){ev.stopPropagation();ev.preventDefault();open('join')}},true);
var RULE='اسم المستخدم من 3 إلى 20: أحرف إنجليزية أو أرقام أو _ أو .';
function handle(v){v=v.trim().replace(/^@+/,'').toLowerCase();return /^[a-z0-9_.]{3,20}$/.test(v)?v:''}
function $(i){return document.getElementById(i)}
function e(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return'&#'+c.charCodeAt(0)+';'})}
function b(a,t,id,p){return'<button'+(p?' class="p"':'')+' data-s="'+a+'" data-id="'+(id||'')+'">'+t+'</button>'}
function say(t){var m=$('sf-m');if(m)m.textContent=t}
function ok(r){if(r.error){say('خطأ: '+r.error.message);throw r.error}return r.data}
function head(t){return '<div>'+b('x','→ رجوع')+'</div>'+'<h2>'+t+'</h2><div id="sf-m" role="status"></div>'}
function open(m){mode=m||'all';if(!box){box=document.createElement('div');box.id='sf';document.body.appendChild(box);box.onclick=click}chat=null;home()}
function close(){clearInterval(timer);if(box)box.remove();box=null;chat=null}
function newPw(){box.innerHTML='<div>'+b('x','→ رجوع')+'</div><div class="card au"><div class="sf-star">✦</div><h2>كلمة مرور جديدة</h2><input id="sf-p" type="password" dir="ltr" autocomplete="new-password" placeholder="كلمة المرور الجديدة (8 أحرف على الأقل)"><input id="sf-p2" type="password" dir="ltr" autocomplete="new-password" placeholder="تأكيدها">'+b('setpw','حفظ','',1)+'<div id="sf-m" role="status"></div></div>'}
function auth(up){box.innerHTML='<div>'+b('x','→ رجوع')+'</div><div class="card au"><div class="sf-star">✦</div><h2>بُوصْلَتِي</h2><p>'+(up?'أنشئ حسابك وابدأ رحلتك':'أهلاً بعودتك')+'</p><div class="tb">'+b('t-in','تسجيل الدخول','',!up)+b('t-up','إنشاء حساب','',up)+'</div>'
 +(up?'<input id="sf-n" placeholder="الاسم العام" maxlength="40" autocomplete="name"><input id="sf-u" dir="ltr" placeholder="@username" maxlength="21" autocapitalize="none" autocorrect="off">':'')
 +'<input id="sf-e" type="email" dir="ltr" placeholder="البريد الإلكتروني" autocomplete="username"><input id="sf-p" type="password" dir="ltr" placeholder="كلمة المرور" autocomplete="'+(up?'new':'current')+'-password">'
 +(up?'<input id="sf-p2" type="password" dir="ltr" placeholder="تأكيد كلمة المرور" autocomplete="new-password">':'')
 +b(up?'up':'login',up?'إنشاء الحساب':'دخول','',1)+(up?'':b('forgot','نسيت كلمة المرور؟'))+'<div id="sf-m" role="status"></div></div>'}
async function home(){
 if(typeof SB==='undefined'||!SB)return box.innerHTML=head('تعذّر الاتصال');
 if(mode=='reset')return newPw();
 if(!CU)return auth(mode=='join');
 box.innerHTML=head('الأصدقاء')+'…';uid=CU.id;
 me=ok(await SB.from('profiles').select('*').eq('id',uid).single());
 var f=ok(await SB.from('friends').select('*')),ids=f.map(function(x){return x.a==uid?x.b:x.a});
 var p=ids.length?ok(await SB.from('profiles').select('id,name,username').in('id',ids)):[];
 var on=ids.length?ok(await SB.from('presence').select('*').in('id',ids)):[];
 if(!box||chat)return;
 function row(x){var o=x.a==uid?x.b:x.a,pr=p.find(function(q){return q.id==o})||{},n=pr.name||'',live=on.some(function(q){return q.id==o&&Date.now()-Date.parse(q.last_seen)<75000});
  var ok_=x.status=='accepted',inc=!ok_&&x.b==uid;
  return'<div class="r"><span class="a'+(live?' on':'')+'">'+e(n.charAt(0))+'</span><span class="n">'+e(n)+'<small dir="ltr">@'+e(pr.username)+'</small><small>'+(ok_?(live?'متصل الآن':'غير متصل'):inc?'يريد مصادقتك':'بانتظار الموافقة')+'</small></span><span>'+(ok_?b('chat','مراسلة',o,1)+b('del','حذف',o):inc?b('acc','قبول',o,1)+b('del','رفض',o):b('del','إلغاء',o))+'</span></div>'}
 function sec(t,l,none){return l.length||none?'<div class="card"><h3>'+t+'</h3>'+(l.map(row).join('')||'<p>'+none+'</p>')+'</div>':''}
 if(mode=='chats')return box.innerHTML=head('المحادثات')+sec('أصدقائي',f.filter(function(x){return x.status=='accepted'}),'لا محادثات بعد. أضيفي صديقاً من أيقونة البحث.');
 box.innerHTML=head('الأصدقاء')+'<div class="card"><input id="sf-q" placeholder="ابحث بالاسم أو @username" autocapitalize="none">'+b('find','بحث','',1)+b('inv','دعوة صديق')+'<div id="sf-r"></div></div>'
 +sec('طلبات الصداقة',f.filter(function(x){return x.status!='accepted'&&x.b==uid}))
 +sec('أصدقائي',f.filter(function(x){return x.status=='accepted'}),'لا أصدقاء بعد. أرسل دعوة أو ابحث بالاسم.')
 +sec('طلبات أرسلتها',f.filter(function(x){return x.status!='accepted'&&x.a==uid}))
 +'<details class="card"'+(me.name=='مستخدم'?' open':'')+'><summary>إعداداتي</summary><label>الاسم العام<input id="sf-n" value="'+e(me.name)+'" maxlength="40"></label><label>اسم المستخدم<input id="sf-u" dir="ltr" value="@'+e(me.username)+'" maxlength="21" autocapitalize="none" autocorrect="off"></label>'+b('name','حفظ')+b('vis',me.show_online?'اتصالي: ظاهر للأصدقاء':'اتصالي: مخفي')+b('pw','تغيير كلمة المرور')+'</details>'}
async function load(){
 var o=chat;if(!o||!CU)return;
 var d=ok(await SB.from('messages').select('*').or('and(sender.eq.'+uid+',receiver.eq.'+o+'),and(sender.eq.'+o+',receiver.eq.'+uid+')').order('id',{ascending:false}).limit(100)).reverse();
 var l=$('sf-l');if(!l||chat!=o)return;var h=d.map(function(m){return'<div class="m'+(m.sender==uid?' me':'')+'">'+(Date.parse(m.open_at)>Date.now()?'⏳ تُفتح '+e(new Date(m.open_at).toLocaleString('ar'))+'\n':'')+e(m.body)+(m.file?b('file','📎 '+e(m.fname),e(m.file)):'')+'<br><small>'+new Date(m.created_at).toLocaleString('ar')+'</small></div>'}).join('');
 if(l._h!==h){l._h=h;l.innerHTML=h;box.scrollTop=box.scrollHeight}}
async function click(ev){
 var t=ev.target.closest('[data-s]');if(!t)return;var a=t.dataset.s,id=t.dataset.id;
 try{
 if(a=='x'){if(chat){clearInterval(timer);chat=null;return home()}return close()}
 if(a=='t-in'||a=='t-up'){var em0=$('sf-e').value;auth(a=='t-up');$('sf-e').value=em0;return}
 if(a=='login'){var le=$('sf-e').value.trim(),lp=$('sf-p').value;if(!le||!lp)return say('أدخل البريد وكلمة المرور.');
  var lr=await SB.auth.signInWithPassword({email:le,password:lp});
  if(lr.error)return say(lr.error.code=='invalid_credentials'?'البريد أو كلمة المرور غير صحيحة.':lr.error.code=='email_not_confirmed'?'أكّد بريدك أولاً من الرسالة المرسلة إليك.':'تعذّر الدخول: '+lr.error.message);
  return setTimeout(home,300)}
 if(a=='forgot'){var fe=$('sf-e').value.trim();if(!fe)return say('اكتب بريدك في خانة البريد أولاً.');
  t.disabled=true;var fr=await SB.auth.resetPasswordForEmail(fe,{redirectTo:location.origin+location.pathname+'?reset=1'});t.disabled=false;
  return say(fr.error?'تعذّر الإرسال، حاول بعد قليل.':'إن كان البريد مسجّلاً فستصلك رسالة لتغيير كلمة المرور.')}
 if(a=='pw'){mode='reset';return newPw()}
 if(a=='setpw'){var np=$('sf-p').value;if(np.length<8)return say('8 أحرف على الأقل.');if(np!==$('sf-p2').value)return say('كلمتا المرور غير متطابقتين.');
  var se=await SB.auth.getSession();if(!se.data.session)return say('انتهت صلاحية الرابط. اطلب رسالة جديدة من «نسيت كلمة المرور».');
  var ur=await SB.auth.updateUser({password:np});if(ur.error)return say(ur.error.code=='same_password'?'اختر كلمة مختلفة عن السابقة.':'تعذّر الحفظ: '+ur.error.message);
  history.replaceState(null,'',location.pathname);$('sf-p').value=$('sf-p2').value='';return say('تم تغيير كلمة المرور ✓')}
 if(a=='up'){var n=$('sf-n').value.trim(),em=$('sf-e').value.trim(),p=$('sf-p').value;
  if(!n||!em||p.length<8)return say('أكمل الاسم والبريد، وكلمة المرور 8 أحرف على الأقل.');
  if(p!==$('sf-p2').value)return say('كلمتا المرور غير متطابقتين.');
  var un=handle($('sf-u').value);if(!un)return say(RULE);var tk=await SB.rpc('username_taken',{u:un});if(tk.data)return say('اسم المستخدم محجوز، اختر غيره.');
  t.disabled=true;var r=await SB.auth.signUp({email:em,password:p,options:{data:{name:n,username:un},emailRedirectTo:location.origin+location.pathname}});t.disabled=false;if(r.error)return say(/sending/i.test(r.error.message)?'تعذّر إرسال رسالة التأكيد. حاول لاحقاً.':'تعذّر إنشاء الحساب: '+r.error.message);
  if(r.data.user&&r.data.user.identities&&!r.data.user.identities.length)return say('هذا البريد مسجّل مسبقاً. استخدم «تسجيل الدخول».');
  return say(r.data.session?'تم إنشاء الحساب.':'أرسلنا رسالة تأكيد إلى بريدك. افتحها ثم سجّل الدخول.')}
 if(a=='name'){var v=$('sf-n').value.trim(),nu=handle($('sf-u').value);if(!v)return say('اكتب الاسم العام.');if(!nu)return say(RULE);
  var sv=await SB.from('profiles').update({name:v,username:nu}).eq('id',uid);if(sv.error&&sv.error.code=='23505')return say('اسم المستخدم محجوز.');ok(sv);return say('تم الحفظ')}
 if(a=='vis'){ok(await SB.from('profiles').update({show_online:!me.show_online}).eq('id',uid));await beat();return home()}
 if(a=='inv'){var u=location.origin+location.pathname+'#join';try{await navigator.clipboard.writeText(u);say('نُسخ الرابط')}catch(x){say(u)}return}
 if(a=='find'){var q=$('sf-q').value.trim(),at=q.charAt(0)=='@';q=q.replace(/^@+/,'');if(q.length<2)return say('اكتب حرفين على الأقل');
  var like='%'+q.replace(/[%_\\]/g,'\\$&')+'%',seen={},found=[];
  for(var col of at?['username']:['username','name']){ok(await SB.from('profiles').select('id,name,username').ilike(col,like).neq('id',uid).limit(20)).forEach(function(x){if(!seen[x.id]){seen[x.id]=1;found.push(x)}})}
  $('sf-r').innerHTML=found.map(function(x){return'<div class="r"><span class="a">'+e(x.name.charAt(0))+'</span><span class="n">'+e(x.name)+'<small dir="ltr">@'+e(x.username)+'</small></span>'+b('add','طلب صداقة',x.id,1)+'</div>'}).join('')||'لا نتائج';return}
 if(a=='add'){var r2=await SB.from('friends').insert({a:uid,b:id});if(r2.error&&r2.error.code=='23505')return say('يوجد طلب أو صداقة بينكما مسبقاً');ok(r2);return home()}
 if(a=='acc'){ok(await SB.from('friends').update({status:'accepted'}).eq('a',id).eq('b',uid));return home()}
 if(a=='del'){ok(await SB.from('friends').delete().or('and(a.eq.'+uid+',b.eq.'+id+'),and(a.eq.'+id+',b.eq.'+uid+')'));return home()}
 if(a=='chat'){chat=id;var nm=t.closest('.r').querySelector('.n').firstChild.textContent;box.innerHTML=head(e(nm))+'<div id="sf-l"></div><div class="card w"><input id="sf-t" placeholder="اكتب رسالتك" maxlength="4000">'+b('send','إرسال','',1)+'<details><summary>ملف أو رسالة للمستقبل</summary><input id="sf-f" type="file"><label>تُفتح في<input id="sf-d" type="datetime-local"></label></details></div>';await load();clearInterval(timer);timer=setInterval(function(){if(!document.hidden)load().catch(function(){})},5000);return}
 if(a=='back'){clearInterval(timer);chat=null;return home()}
 if(a=='send'){var tx=$('sf-t').value.trim(),f=$('sf-f').files[0],d=$('sf-d').value,m={receiver:chat,body:tx};
  if(!tx&&!f)return;if(f&&f.size>10485760)return say('الحد الأقصى للملف 10 ميغابايت');
  t.disabled=true;say('جارٍ الإرسال…');
  try{if(f){var path=uid+'/'+chat+'/'+Date.now()+'.'+(f.name.split('.').pop().replace(/[^a-z0-9]/gi,'')||'bin');ok(await SB.storage.from('chat').upload(path,f));m.file=path;m.fname=f.name}
   if(d)m.open_at=new Date(d).toISOString();ok(await SB.from('messages').insert(m));$('sf-t').value=$('sf-f').value=$('sf-d').value='';say('');await load()}finally{t.disabled=false}return}
 if(a=='file'){var s2=ok(await SB.storage.from('chat').createSignedUrl(id,600));var k=document.createElement('a');k.href=s2.signedUrl;k.target='_blank';k.rel='noopener';k.textContent='⬇️ افتح الملف';t.replaceWith(k)}
 }catch(x){console.error(x);say('خطأ: '+x.message)}}
async function beat(){
 if(typeof SB==='undefined'||!SB||!CU||document.hidden)return;
 var p=await SB.from('profiles').select('show_online').eq('id',CU.id).single();if(p.error)return;
 await SB.from('presence').upsert({id:CU.id,last_seen:p.data.show_online?new Date().toISOString():null})}
setInterval(beat,30000);setTimeout(beat,4000);document.addEventListener('visibilitychange',beat);
/* زر «إنشاء حساب» في الإعدادات يفتح النموذج ذا التأكيد */
document.addEventListener('click',function(ev){if(ev.target.closest('[data-a="su"]')){ev.stopPropagation();ev.preventDefault();open('join')}},true);
if(/[?&]reset=1/.test(location.search)||/type=recovery/.test(location.hash))setTimeout(function(){open('reset')},1500);
if(location.hash=='#join')setTimeout(function(){open('join')},1500);
})();
