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
#sf .r{cursor:pointer;display:flex;flex-wrap:wrap;gap:10px;align-items:center;padding:10px 0;border-top:1px solid var(--bd,#8883)}#sf .r:first-of-type{border-top:0}#sf .r .n{flex:1;min-width:110px}#sf .r small{display:block;color:var(--mut,#777)}
#sf .a{position:relative;width:42px;height:42px;border-radius:50%;display:grid;place-items:center;background:var(--ac2,#dde0d8);color:var(--ac,#627061);font-weight:600}#sf .a.on:after{content:'';position:absolute;bottom:1px;left:1px;width:11px;height:11px;border-radius:50%;background:#4c9a6a;border:2px solid var(--card,#fff)}
#sf summary{cursor:pointer;color:var(--ac,#627061)}
#sf .m{width:fit-content;max-width:80%;margin:6px 0;padding:10px 14px;border-radius:20px;background:var(--card,#fff);border:1px solid var(--bd,#8883);white-space:pre-wrap;overflow-wrap:anywhere}#sf .m.me{margin-inline-start:auto;background:var(--ac2,#dde0d8)}#sf .m small{color:var(--mut,#777);font-size:.72em}
#sf .au{max-width:380px;margin-top:4vh;text-align:center;padding:28px 24px}#sf .au h2{margin:2px 0}#sf .au p{margin:0 0 16px;color:var(--mut,#777)}#sf .sf-star{color:var(--ac,#627061)}
#sf .tb{display:flex;background:var(--bg,#eee);border-radius:999px;padding:4px;margin-bottom:12px}#sf .tb button{flex:1;margin:0;border:0;background:none}#sf .tb button.p{background:var(--ac,#627061)}
#sf .au input{margin:10px 0;text-align:right}#sf .au>button.p{width:100%;margin:10px 0 6px;padding:12px}
#sf.chat{display:flex;flex-direction:column;padding:env(safe-area-inset-top) 0 env(safe-area-inset-bottom);overflow:hidden}#sf.chat>*{width:100%;max-width:720px;box-sizing:border-box;flex:none}
#sf input[type=file][hidden]{display:none}
#sf.chat header{display:flex;align-items:center;gap:10px;padding:10px 12px;background:var(--card,#fff);border-bottom:1px solid var(--bd,#8883)}#sf.chat header .n{flex:1}#sf.chat header small{display:block;color:var(--mut,#777);font-size:.75em}
#sf.chat #sf-l{flex:1;min-height:0;overflow-y:auto;display:flex;flex-direction:column;padding:10px 12px}#sf .day{align-self:center;margin:10px 0;font-size:.75em;color:var(--mut,#777)}
#sf .m img{display:block;max-width:100%;max-height:260px;border-radius:14px}#sf .m .tm{display:block;text-align:left;opacity:.75}#sf .m.sk{background:none;border:0;font-size:3.4rem;padding:0 4px}#sf .m.sk .tm{font-size:.75rem}
#sf.chat footer{display:flex;align-items:center;gap:4px;padding:8px;background:var(--card,#fff)}#sf.chat footer button,#sf.chat footer label{flex:none;width:38px;height:38px;margin:0;padding:0;display:grid;place-items:center;border-radius:50%;border:0;background:none;color:var(--ac,#627061);cursor:pointer}#sf.chat footer button.p{background:var(--ac,#627061);color:var(--on,#fff)}#sf.chat footer svg{width:21px;height:21px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}#sf.chat footer input{flex:1;min-width:0;margin:0}
#sf.chat header .who{flex:1;display:flex;align-items:center;gap:10px;background:none;border:0;text-align:right;margin:0;padding:0}
#sf .a.big{width:96px;height:96px;font-size:2.4rem;margin:auto}#sf .li>button,#sf .li>label{display:block;width:100%;margin:0;padding:12px 4px;text-align:right;border:0;border-bottom:1px solid var(--bd,#8883);border-radius:0;background:none}#sf .li input[type=color]{width:44px;height:28px;padding:0;margin:0 8px;display:inline-block;vertical-align:middle;border-radius:8px}
#sf #sf-st img{width:100%;aspect-ratio:1;object-fit:contain}#sf-st .add{display:grid;place-items:center;font-size:1.6rem;border:1px dashed var(--bd,#8886);border-radius:12px;cursor:pointer}#sf-st{max-height:200px;overflow-y:auto}#sf .got{background:none;border:0;padding:0}#sf .m.sk img{width:150px;border-radius:0}
#sf .mn{border:0;background:none;padding:0 6px;margin:0}#sf .qt{display:block;border-inline-start:3px solid var(--ac,#627061);padding:2px 8px;margin-bottom:4px;font-size:.85em;opacity:.8;max-width:260px;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}#sf .fw{display:block}#sf-ac{display:flex;flex-wrap:wrap;align-items:center;gap:4px;padding:6px 10px;background:var(--card,#fff)}#sf-ac[hidden]{display:none}
#sf{touch-action:pan-y}#sf .m{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;transition:transform .12s}#sf .m img{-webkit-touch-callout:none}#sf #sf-pin{margin:0;border-radius:0;text-align:right;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;background:var(--card,#fff)}#sf #sf-pin[hidden]{display:none}
#sf-top button.new{position:relative}#sf-top button.new:after{content:'';position:absolute;top:4px;right:5px;width:9px;height:9px;border-radius:50%;background:#c0392b}
#sf-st,#sf-ex{padding:8px 12px;background:var(--card,#fff)}#sf-st:not([hidden]){display:grid;grid-template-columns:repeat(8,1fr)}#sf #sf-st button{border:0;background:none;font-size:1.7rem;padding:4px 0;margin:0}#sf-fn{padding:0 14px;font-size:.85em}#sf`;
document.head.appendChild(css);
var main=document.querySelector('main.main');
if(main){var st=document.createElement('style');st.textContent='main.main{position:relative}#sf-top{position:absolute;top:12px;left:12px;z-index:20;display:flex;gap:6px;direction:ltr}#sf-top button{width:36px;height:36px;padding:0;display:grid;place-items:center;border-radius:50%;border:1px solid var(--bd,#8884);background:var(--card,#fff);color:var(--ac,#627061);cursor:pointer}#sf-top svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}';document.head.appendChild(st);
var top=document.createElement('div');top.id='sf-top';
var ic={groups:['المجموعات','<path d="M4 4h16v16H4zM9 8v8M15 8v4"/>'],find:['البحث في تطبيقي','<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>'],all:['المحادثة','<path d="M4 5h16v11H9l-5 4z"/>'],ntf:['الإشعارات','<path d="M6 16V11a6 6 0 0112 0v5l2 2H4zM10 21h4"/>']};
top.innerHTML=Object.keys(ic).map(function(k){return'<button type="button" data-v="'+k+'" aria-label="'+ic[k][0]+'" title="'+ic[k][0]+'"><svg viewBox="0 0 24 24">'+ic[k][1]+'</svg></button>'}).join('');
top.onclick=function(ev){var x=ev.target.closest('[data-v]');if(x)open(x.dataset.v)};main.appendChild(top)}
if(typeof NAV!=='undefined'){var at=NAV.findIndex(function(x){return x[0]=='letters'});if(at<0)at=NAV.length-2;NAV.splice(at+1,0,['friends','❧','الأصدقاء'],['groups','▤','المجموعات']);if(typeof render==='function')render()}
document.addEventListener('click',function(ev){if(ev.target.closest('[data-t="friends"],[data-t="groups"]')){var k=ev.target.closest('[data-t]').dataset.t;ev.stopPropagation();ev.preventDefault();open(k=='groups'?'groups':'join')}},true);
var RULE='اسم المستخدم من 3 إلى 20: أحرف إنجليزية أو أرقام أو _ أو .';
function handle(v){v=v.trim().replace(/^@+/,'').toLowerCase();return /^[a-z0-9_.]{3,20}$/.test(v)?v:''}
function gsel(v){return'<select id="sf-g" aria-label="الجنس"><option value="">الجنس</option><option value="f"'+(v=='f'?' selected':'')+'>أنثى</option><option value="m"'+(v=='m'?' selected':'')+'>ذكر</option></select>'}
/* حسابي: الاسم العام يظهر بجانب الصورة، والقسم كله داخل الإعدادات */
var acc=null,busy=false;
var hide=document.createElement('style');hide.textContent='html.sf-male [data-ctab="period"],html.sf-male [data-g="zt"][data-v="qada"],html.sf-male period-tracker-module,html.sf-male period-hero-timer,html.sf-male period-timeline,html.sf-male #v [data-key]:has(period-tracker-module){display:none!important}header.hero p:has(#nEn:empty) .dv{display:none}input[data-sk="nAr"]{display:none}#sf-acc input,#sf-acc select,#sf select{display:block;width:100%;box-sizing:border-box;margin:6px 0 10px;padding:10px 14px;font:inherit;font-size:16px;border-radius:999px;border:1px solid var(--bd,#8884);background:var(--bg,#fff);color:var(--tx,#333)}';document.head.appendChild(hide);
async function sync(){
 if(busy||typeof SB==='undefined'||!SB)return;if(!CU){acc=null;document.documentElement.classList.remove('sf-male');return}
 busy=true;try{
  if(!acc||acc.id!=CU.id){var id=CU.id,p=await SB.from('profiles').select('*').eq('id',id).single(),pi=await SB.from('private_info').select('*').eq('user_id',id).maybeSingle(),sd=await SB.from('personal_seed').select('data').maybeSingle();
   if(p.error||pi.error||sd.error)return;acc={id:id,p:p.data,pi:pi.data||{},seed:sd.data&&sd.data.data}}
  document.documentElement.classList.toggle('sf-male',acc.pi.gender=='m');
  /* لا نكتب في بيانات التطبيق إلا بعد اكتمال المزامنة */
  if(SY.st=='ok'&&CU.id==acc.id&&S){var ch=false,nm=acc.p.name=='مستخدم'?'':acc.p.name;
   if(nm&&S.set.nAr!==nm){S.set.nAr=nm;ch=true}
   if(S.set.nEn===undefined){S.set.nEn=acc.seed?acc.seed.nEn:'';ch=true}
   if(acc.seed&&!S.period){S.period=acc.seed.period;ch=true}
   if(ch){save();if(typeof ap==='function')ap();render()}}
 }finally{busy=false}}
setInterval(function(){sync().catch(function(){});card()},1500);
var vEl=document.getElementById('v');if(vEl)new MutationObserver(function(){card()}).observe(vEl,{childList:true});
function cardOf(v,k){return v.querySelector('[data-key="'+k+'"]')||(typeof tt==='function'?v.querySelector('[data-key="'+tt(k)+'"]'):null)}
function arrange(v){
 var inp=v.querySelector('input[data-sk="tAr"]'),title=inp&&inp.parentNode,font=cardOf(v,'خط النصوص'),size=cardOf(v,'حجم النص');if(!title)return null;
 var na=title.querySelector('[data-sk="nAr"]');if(na&&na.previousElementSibling)na.previousElementSibling.style.display='none';
 if(font){var box2=font.querySelector('.fitbox')||font,sel=title.querySelector(':scope>select');
  if(sel){var lb=sel.previousElementSibling;if(lb)box2.appendChild(lb);box2.appendChild(sel)}
  if(size&&size.style.display!='none'){var sb=size.querySelector('.fitbox')||size,h=document.createElement('label');h.textContent=typeof tt==='function'?tt('حجم النص'):'حجم النص';box2.appendChild(h);var seg=sb.querySelector('.seg');if(seg){box2.appendChild(seg);size.style.display='none'}else h.remove()}}
 return title}
function card(){
 var v=document.getElementById('v');if(!v||typeof view==='undefined'||view!='settings')return;
 var title=arrange(v);if(!title||!acc||document.getElementById('sf-acc'))return;
 var c=document.createElement('div');c.id='sf-acc';
 c.innerHTML='<hr><b>حسابي</b><label>الاسم العام (يظهر بجانب صورتك)<input id="sf-an" maxlength="40" value="'+e(acc.p.name)+'"></label><label>اسم المستخدم<input id="sf-au" dir="ltr" maxlength="21" autocapitalize="none" value="@'+e(acc.p.username)+'"></label><label>يوم الميلاد<input id="sf-ab" type="date" value="'+e(acc.pi.birth)+'"></label>'+gsel(acc.pi.gender)+'<button type="button" class="st" id="sf-as">حفظ</button> <button type="button" class="st" id="sf-av">'+(acc.p.show_online?'اتصالي: ظاهر':'اتصالي: مخفي')+'</button> <button type="button" class="st" id="sf-pu">🔔 تفعيل إشعارات هذا الجهاز</button> <button type="button" class="st" id="sf-ap">تغيير كلمة المرور</button><div id="sf-am" role="status"></div>';
 title.appendChild(c);
 function msg(t){c.querySelector('#sf-am').textContent=t}
 c.querySelector('#sf-pu').onclick=function(){renew(msg)};
 c.querySelector('#sf-ap').onclick=function(){open('reset')};
 c.querySelector('#sf-av').onclick=async function(){var r=await SB.from('profiles').update({show_online:!acc.p.show_online}).eq('id',acc.id);if(r.error)return msg('تعذّر الحفظ');acc.p.show_online=!acc.p.show_online;this.textContent=acc.p.show_online?'اتصالي: ظاهر':'اتصالي: مخفي';beat()};
 c.querySelector('#sf-as').onclick=async function(){var n=c.querySelector('#sf-an').value.trim(),u=handle(c.querySelector('#sf-au').value),bd=c.querySelector('#sf-ab').value||null,g=c.querySelector('#sf-g').value||null;
  if(!n)return msg('اكتب الاسم العام.');if(!u)return msg(RULE);
  var r=await SB.from('profiles').update({name:n,username:u}).eq('id',acc.id);if(r.error)return msg(r.error.code=='23505'?'اسم المستخدم محجوز.':'تعذّر الحفظ');
  var r2=await SB.from('private_info').upsert({user_id:acc.id,birth:bd,gender:g});if(r2.error)return msg('تعذّر الحفظ');
  acc=null;await sync();msg('تم الحفظ ✓')}}
/* سجل الإشعارات التي وصلت هذا الجهاز */
function ntfList(){return new Promise(function(res){var q=indexedDB.open('sf-ntf',1);q.onupgradeneeded=function(){q.result.createObjectStore('n',{autoIncrement:true})};q.onerror=function(){res([])};q.onsuccess=function(){var r=q.result.transaction('n').objectStore('n').getAll();r.onsuccess=function(){res(r.result.reverse().slice(0,100))};r.onerror=function(){res([])}}})}
function seen(v){try{if(v)localStorage.setItem('sf-seen',v);return +localStorage.getItem('sf-seen')||0}catch(x){return 0}}
async function ntfPage(){var l=await ntfList();if(!box||mode!='ntf')return;seen(Date.now());dot();
 box.innerHTML=head('الإشعارات')+'<div class="card">'+(l.map(function(n){return'<div class="r"><span class="n">'+e(n.body)+'<small>'+new Date(n.t).toLocaleString('ar',{dateStyle:'medium',timeStyle:'short'})+'</small></span></div>'}).join('')||'<p>لا إشعارات بعد. يُسجَّل هنا كل إشعار يصل هذا الجهاز من الآن.</p>')+'</div>'}
async function dot(){var b=document.querySelector('#sf-top [data-v="ntf"]');if(!b)return;var l=await ntfList();b.classList.toggle('new',!!l.length&&l[0].t>seen())}
setInterval(dot,5000);setTimeout(dot,1000);
/* بحث في سجلاتي داخل التطبيق */
function norm2(x){return String(x).replace(/[\u064B-\u0652\u0670\u0640]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').toLowerCase()}
function place(k,sub){var lib={watch:['المشاهدة','watch'],series:['المشاهدة','watch'],books:['الكتب','books'],langs:['التعليم','education'],courses:['التعليم','education'],study:['التعليم','education'],quran:['ذِكر','quran'],sport:['الصحة','health'],food:['الصحة','health']};
 if(k=='lists'){if(sub=='cal:events')return['التقويم','calendar'];if(sub.indexOf('lib:')==0)return lib[sub.slice(4)]||(sub.indexOf('lib:pv')==0?['الصحة','health']:['القوائم','home']);return['المخطط','planner']}
 return{goals:['الأهداف','goals'],notes:['اليوميات','journal'],habits:['العادات','home'],letters:['رسائلي','letters'],health:['الصحة','health'],zikr:['ذِكر','quran'],qada:['قضاء رمضان','quran'],tasmi:['التسميع','quran'],study:['التعليم','education']}[k]}
function records(q){var out=[];q=norm2(q);
 Object.keys(S).forEach(function(k){if(!place(k,''))return;
  (function walk(v,sub,when,d){if(out.length>=60||d>7||v==null)return;
   if(typeof v=='string'){if(v.length<2000&&!/^(data:|https?:)/.test(v)&&norm2(v).indexOf(q)>=0){var p=place(k,sub);out.push({t:v,s:p[0],v:p[1],w:when})}return}
   if(typeof v!='object')return;var w=v.date||v.d;w=typeof w=='string'&&/^\d{4}-/.test(w)?w:when;
   Object.keys(v).forEach(function(n){var m=n.match(/\d{4}-\d{2}(-\d{2})?/);walk(v[n],k=='lists'&&d==0?n:sub,m?m[0]:w,d+1)})})(S[k],'','',0)});
 (S.habits||[]).forEach(function(h){if(norm2(h.n||'').indexOf(q)<0)return;var c=Object.keys(S.hlog||{}).filter(function(d){return S.hlog[d][h.id]}).length;out.forEach(function(o){if(o.t==h.n&&o.v=='home')o.w='أُنجزت '+c+' يوماً'})});
 return out}
function appSearch(){box.innerHTML=head('البحث في سجلاتي')+'<div class="card"><input id="sf-as2" placeholder="مثلاً: صلاة"></div><div class="card" id="sf-res" hidden></div>';
 $('sf-as2').oninput=function(){var q=this.value.trim(),el=$('sf-res');el.hidden=q.length<2;if(el.hidden)return;var r=records(q);
  el.innerHTML=r.map(function(x){return'<div class="r" data-s="go" data-id="'+x.v+'"><span class="n">'+e(x.t.slice(0,140))+'<small>'+e(x.s+(x.w?' · '+x.w:''))+'</small></span></div>'}).join('')||'<p>لا نتائج في سجلاتك.</p>'}}
function $(i){return document.getElementById(i)}
function e(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return'&#'+c.charCodeAt(0)+';'})}
function b(a,t,id,p){return'<button'+(p?' class="p"':'')+' data-s="'+a+'" data-id="'+(id||'')+'">'+t+'</button>'}
function say(t){var m=$('sf-m');if(m)m.textContent=t}
function ok(r){if(r.error){say('خطأ: '+r.error.message);throw r.error}return r.data}
function head(t){return '<div>'+b('x','→ رجوع')+'</div>'+'<h2>'+t+'</h2><div id="sf-m" role="status"></div>'}
function open(m){clearInterval(timer);mode=m||'all';if(!box){box=document.createElement('div');box.id='sf';document.body.appendChild(box);box.onclick=click}chat=null;home()}
function close(){clearInterval(timer);if(window.SFC)SFC.stop();if(rt){SB.removeChannel(rt);rt=null}if(box)box.remove();box=null;chat=null;applySide()}
function newPw(){box.innerHTML='<div>'+b('x','→ رجوع')+'</div><div class="card au"><div class="sf-star">✦</div><h2>كلمة مرور جديدة</h2><input id="sf-p" type="password" dir="ltr" autocomplete="new-password" placeholder="كلمة المرور الجديدة (8 أحرف على الأقل)"><input id="sf-p2" type="password" dir="ltr" autocomplete="new-password" placeholder="تأكيدها">'+b('setpw','حفظ','',1)+'<div id="sf-m" role="status"></div></div>'}
function auth(up){box.innerHTML='<div>'+b('x','→ رجوع')+'</div><div class="card au"><div class="sf-star">✦</div><h2>بُوصْلَتِي</h2><p>'+(up?'أنشئ حسابك وابدأ رحلتك':'أهلاً بعودتك')+'</p><div class="tb">'+b('t-in','تسجيل الدخول','',!up)+b('t-up','إنشاء حساب','',up)+'</div>'
 +(up?'<input id="sf-n" placeholder="الاسم العام" maxlength="40" autocomplete="name"><input id="sf-u" dir="ltr" placeholder="@username" maxlength="21" autocapitalize="none" autocorrect="off"><label>يوم الميلاد<input id="sf-bd" type="date"></label>'+gsel('')+'':'')
 +'<input id="sf-e" type="email" dir="ltr" placeholder="البريد الإلكتروني" autocomplete="username"><input id="sf-p" type="password" dir="ltr" placeholder="كلمة المرور" autocomplete="'+(up?'new':'current')+'-password">'
 +(up?'<input id="sf-p2" type="password" dir="ltr" placeholder="تأكيد كلمة المرور" autocomplete="new-password">':'')
 +b(up?'up':'login',up?'إنشاء الحساب':'دخول','',1)+(up?'':b('forgot','نسيت كلمة المرور؟'))+'<div id="sf-m" role="status"></div></div>'}
var FL={},MC={};
function flGet(k){if(FL[k])return FL[k];try{return localStorage.getItem(k)||''}catch(x){return''}}
function flSet(k,h){FL[k]=h;try{localStorage.setItem(k,h)}catch(x){}}
async function home(){if(box)box.className='';setTimeout(applySide);
 if(mode=='find')return appSearch();if(mode=='ntf')return ntfPage();
 if(typeof SB==='undefined'||!SB)return box.innerHTML=head('تعذّر الاتصال');
 if(mode=='reset')return newPw();
 if(!CU)return auth(mode=='join');
 uid=CU.id;if(mode=='groups')return groups();
 var m0=mode,fk='sf-fl-'+uid+'-'+m0,old=flGet(fk);box.innerHTML=old||head('الأصدقاء')+'…';
  var two=await Promise.all([SB.from('profiles').select('*').eq('id',uid).single(),SB.from('friends').select('*')]);
  me=ok(two[0]);
  var f=ok(two[1]),ids=f.map(function(x){return x.a==uid?x.b:x.a});
 var more=ids.length?await Promise.all([SB.from('profiles').select('id,name,username').in('id',ids),SB.from('presence').select('*').in('id',ids)]):null;
  var p=more?ok(more[0]):[],on=more?ok(more[1]):[];
  if(!box||chat||mode!==m0)return;
  function put(h){flSet(fk,h);var q=$('sf-q'),r=$('sf-r');if(h===old||(q&&q.value)||(r&&r.innerHTML))return;box.innerHTML=h}
 function row(x){var o=x.a==uid?x.b:x.a,pr=p.find(function(q){return q.id==o})||{},n=pr.name||'',live=on.some(function(q){return q.id==o&&Date.now()-Date.parse(q.last_seen)<75000});
  var ok_=x.status=='accepted',inc=!ok_&&x.b==uid;
  return'<div class="r"><span class="a'+(live?' on':'')+'">'+e(n.charAt(0))+'</span><span class="n">'+e(n)+'<small dir="ltr">@'+e(pr.username)+'</small><small>'+(ok_?(live?'متصل الآن':'غير متصل'):inc?'يريد مصادقتك':'بانتظار الموافقة')+'</small></span><span>'+(ok_?b('chat','مراسلة',o,1)+b('del','حذف',o):inc?b('acc','قبول',o,1)+b('del','رفض',o):b('del','إلغاء',o))+'</span></div>'}
 function sec(t,l,none){return l.length||none?'<div class="card"><h3>'+t+'</h3>'+(l.map(row).join('')||'<p>'+none+'</p>')+'</div>':''}
 if(mode=='chats')return put(head('المحادثات')+sec('أصدقائي',f.filter(function(x){return x.status=='accepted'}),'لا محادثات بعد. أضيفي صديقاً من أيقونة البحث.'));
 put(head('المحادثة')+'<div class="card"><input id="sf-q" placeholder="ابحث بالاسم أو @username" autocapitalize="none">'+b('find','بحث','',1)+b('inv','دعوة صديق')+b('push','🔔 تفعيل إشعارات هذا الجهاز')+'<div id="sf-r"></div></div>'
 +sec('طلبات الصداقة',f.filter(function(x){return x.status!='accepted'&&x.b==uid}))
 +sec('أصدقائي',f.filter(function(x){return x.status=='accepted'}),'لا أصدقاء بعد. أرسل دعوة أو ابحث بالاسم.')
 +sec('طلبات أرسلتها',f.filter(function(x){return x.status!='accepted'&&x.a==uid})))
  }
/* المجموعات في ملف مستقل يُحمَّل عند أول فتح */
function groups(){var go=function(){if(box&&mode=='groups')SFC.show({SB:SB,e:e,box:function(){return box},uid:function(){return uid},mode:function(){return mode}})};
 if(window.SFC)return go();box.innerHTML=head('المجموعات')+'…';var sc=document.createElement('script');sc.src='./community.js?v=17';sc.onload=go;sc.onerror=function(){say('تعذّر تحميل المجموعات')};document.head.appendChild(sc)}
var urls={},STK=['🌸','🌷','🌿','🍀','🌙','⭐','☀️','🌈','❤️','🤍','💚','🥰','😂','🥺','😴','🤲','👏','💪','🎉','🎂','☕','📚','✨','🐱'];
var P={};
function idb(mode,fn){return new Promise(function(res,rej){var q=indexedDB.open('sf-stk',1);q.onupgradeneeded=function(){q.result.createObjectStore('s',{autoIncrement:true})};q.onerror=rej;q.onsuccess=function(){var tx=q.result.transaction('s',mode),r=fn(tx.objectStore('s'));tx.oncomplete=function(){res(r.result)};tx.onerror=rej}})}
async function shrink(file){var im=await createImageBitmap(file),k=Math.min(1,384/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=im.width*k;c.height=im.height*k;c.getContext('2d').drawImage(im,0,0,c.width,c.height);return new Promise(function(r){c.toBlob(r,'image/png')})}
async function myStickers(){var box2=$('sf-my');if(!box2)return;var all=await idb('readonly',function(o){return o.getAll()}),keys=await idb('readonly',function(o){return o.getAllKeys()});P.stk={};
 box2.innerHTML=all.map(function(bl,i){P.stk[keys[i]]=bl;return b('my','<img alt="ملصق" src="'+URL.createObjectURL(bl)+'">',keys[i])}).join('')}
function key(k){return'sf-'+k+'-'+uid+'-'+chat}
function lget(k){try{return localStorage.getItem(key(k))||''}catch(x){return''}}
function lset(k,v){try{localStorage.setItem(key(k),v)}catch(x){}}
async function info(){
 clearInterval(timer);var pf=ok(await SB.from('prefs').select('*').eq('peer',chat).maybeSingle())||{};P.pf=pf;
 var d=ok(await SB.from('messages').select('*').or('and(sender.eq.'+uid+',receiver.eq.'+chat+'),and(sender.eq.'+chat+',receiver.eq.'+uid+')').order('id',{ascending:false}).limit(200));P.all=d;
 var files=d.filter(function(m){return m.file&&m.fname!='__sticker'});
 box.className='';setTimeout(applySide);box.innerHTML='<div>'+b('toc','→ المحادثة')+'</div><div class="card" style="text-align:center"><span class="a big">'+e(P.n.charAt(0))+'</span><h2>'+e(P.n)+'</h2><div dir="ltr">'+e(P.un)+'</div><small>'+(P.live?'متصل الآن':'غير متصل')+'</small></div><div id="sf-m" role="status"></div>'
 +'<div class="card li">'+b('mute',pf.muted?'🔕 الإشعارات مكتومة (تشغيل)':'🔔 كتم الإشعارات')+'<label>🎨 خلفية المحادثة<input id="sf-wp" type="color" value="'+(lget('wp')||'#eef0e9')+'"></label>'+b('nowp','الخلفية الافتراضية')+'</div>'
 +'<div class="card"><h3>🔍 بحث في المحادثة</h3><input id="sf-s" placeholder="كلمة من الرسالة"><div id="sf-sr"></div></div>'
 +'<div class="card li"><h3>📎 الوسائط والملفات ('+files.length+')</h3>'+files.slice(0,30).map(function(m){return b('file','📄 '+e(m.fname),e(m.file))}).join('')+'</div>'
 +'<div class="card"><h3>★ الرسائل المميزة</h3><div id="sf-sm"></div></div>'
 +'<div class="card li">'+b('clr','🧹 مسح المحادثة من جهازي')+b('unf','❌ حذف الصديق')+b('blk',pf.blocked?'إلغاء الحظر':'⛔ حظر')+'</div>';
 SB.from('stars').select('msg_id').then(function(r){var ids={};(r.data||[]).forEach(function(x){ids[x.msg_id]=1});var el=$('sf-sm');if(el)el.innerHTML=P.all.filter(function(m){return ids[m.id]}).map(function(m){return'<div>'+e(peek(m))+'</div>'}).join('')||'لا يوجد'});
 $('sf-wp').onchange=function(){lset('wp',this.value);say('حُفظت الخلفية')};
 $('sf-s').oninput=function(){var q=this.value.trim();$('sf-sr').innerHTML=q?P.all.filter(function(m){return m.body&&m.body.indexOf(q)>=0&&m.body.indexOf('[s]')!=0}).slice(0,20).map(function(m){return'<div class="r"><span class="n">'+e(m.body)+'<small>'+new Date(m.created_at).toLocaleDateString('ar')+'</small></span></div>'}).join('')||'لا نتائج':''}}
async function openChat(){box.className='chat';setTimeout(applySide);box.innerHTML=chatHtml(P.n,P.un,P.live);$('sf-l').style.background=lget('wp');
 $('sf-t').onkeydown=function(k){if(k.key=='Enter'&&!k.isComposing)box.querySelector('[data-s="send"]').click()};
 $('sf-f').onchange=function(){var f=this.files[0];$('sf-fn').textContent=f?'📎 '+f.name:''};
 $('sf-add').onchange=async function(){var f=this.files[0];if(!f)return;try{var bl=await shrink(f);await idb('readwrite',function(o){return o.add(bl)});await myStickers()}catch(x){say('تعذّر إضافة الصورة')}};
 P.reply=P.edit=null;P.stars={};var c0=MC[uid+chat],l0=$('sf-l');if(c0){l0.innerHTML=l0._h=c0.h;l0._last=c0.last;l0.scrollTop=l0.scrollHeight}live();myStickers().catch(function(){});await load();clearInterval(timer);timer=setInterval(function(){if(document.hidden||rtOk&&Date.now()-polled<20000)return;polled=Date.now();load().catch(function(){})},2500)}
var rt=null;
var rtOk=false,polled=0; function live(){rtOk=false;if(rt){SB.removeChannel(rt);rt=null}if(!chat||!SB.channel)return;rt=SB.channel('sf-'+Date.now()).on('postgres_changes',{event:'*',schema:'public',table:'messages'},function(){rtOk=true;load().catch(function(){})}).subscribe()}
function peek(m){return m?(m.fname=='__sticker'?'ملصق':m.body&&m.body.indexOf('[s]')==0?m.body.slice(3):m.body||'📎 '+(m.fname||'ملف')):'رسالة سابقة'}
function bar(h){var x=$('sf-ac');x.innerHTML=h;x.hidden=!h}
async function forward(m,to){
 var c={receiver:to,body:m.body,fwd:true};
 if(m.file){say('جارٍ التوجيه…');var su=ok(await SB.storage.from('chat').createSignedUrl(m.file,600)),bl=await (await fetch(su.signedUrl)).blob();c.file=uid+'/'+to+'/'+Date.now()+'.'+m.file.split('.').pop();c.fname=m.fname;ok(await SB.storage.from('chat').upload(c.file,bl))}
 ok(await SB.from('messages').insert(c));say('أُعيد التوجيه ✓');await load()}
/* إعادة تسجيل هذا الجهاز للإشعارات (يجب أن تكون بضغطة من المستخدم) */
var VAPID='BPcZU3ILNaFGgN4KrW2a3SZKkAq6dn2oyLA28hSCkbJwZKVxEzzXSC_fWSqj7Md6uKXFMWDdXHRzpTcoR-vy3kc';
async function renew(tell){
 try{if(!('PushManager' in window))return tell('أضيفي التطبيق إلى الشاشة الرئيسية وافتحيه من هناك.');
  if(await Notification.requestPermission()!='granted')return tell('اسمحي بالإشعارات من إعدادات الجهاز.');
  var reg=await navigator.serviceWorker.ready,old=await reg.pushManager.getSubscription();
  if(old){await SB.from('push_subs').delete().eq('endpoint',old.endpoint);await old.unsubscribe()}
  var k=atob(VAPID.replace(/-/g,'+').replace(/_/g,'/')+'='),sub=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:Uint8Array.from(k,function(c){return c.charCodeAt(0)})});
  var r=await SB.from('push_subs').upsert({endpoint:sub.endpoint,user_id:CU.id,sub:sub.toJSON(),tz:Intl.DateTimeFormat().resolvedOptions().timeZone});
  tell(r.error?'تعذّر الحفظ: '+r.error.message:'تم تسجيل هذا الجهاز ✓')
 }catch(x){tell('تعذّر التفعيل: '+x.message)}}
function icon(p){return'<svg viewBox="0 0 24 24">'+p+'</svg>'}
function chatHtml(n,un,live){return'<header>'+b('x','→')+'<button class="who" data-s="info"><span class="a'+(live?' on':'')+'">'+e(n.charAt(0))+'</span><span class="n">'+e(n)+'<small>'+(live?'متصل الآن':e(un))+'</small></span></button><button type="button" class="sdb" data-s="side" title="جانبية / ملء الشاشة" aria-label="جانبية أو ملء الشاشة">◧</button></header><div id="sf-m" role="status"></div><button id="sf-pin" data-s="jump" hidden></button><div id="sf-l"></div>'
 +'<div id="sf-st" hidden><label class="add">＋<input id="sf-add" type="file" accept="image/*" hidden></label><span id="sf-my" style="display:contents"></span>'+'</div><div id="sf-ex" hidden><label>تُفتح الرسالة في<input id="sf-d" type="datetime-local"></label></div><div id="sf-ac" hidden></div><div id="sf-fn"></div>'
 +'<footer><button data-s="tg" data-id="sf-st" aria-label="ملصقات">'+icon('<circle cx="12" cy="12" r="9"/><path d="M8 14q4 4 8 0M9 9v1M15 9v1"/>')+'</button><label aria-label="إرفاق ملف">'+icon('<path d="M8 12l6-6a3 3 0 014 4l-8 8a5 5 0 01-7-7l8-8"/>')+'<input id="sf-f" type="file" hidden></label><button data-s="tg" data-id="sf-ex" aria-label="رسالة للمستقبل">'+icon('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>')+'</button><input id="sf-t" placeholder="رسالة…" maxlength="4000" enterkeyhint="send"><button class="p" data-s="send" aria-label="إرسال">'+icon('<path d="M20 4L3 11l7 3 3 7z"/>')+'</button></footer>'}
async function load(){
 var o=chat;if(!o||!CU)return;
 var d=ok(await SB.from('messages').select('*').or('and(sender.eq.'+uid+',receiver.eq.'+o+'),and(sender.eq.'+o+',receiver.eq.'+uid+')').order('id',{ascending:false}).limit(100)).reverse();var since=lget('clr');if(since)d=d.filter(function(m){return m.created_at>since});P.msgs=d;var sr=await SB.from('stars').select('msg_id').in('msg_id',d.map(function(m){return m.id}));P.stars={};(sr.data||[]).forEach(function(x){P.stars[x.msg_id]=1});
 var pin=d.filter(function(m){return m.pinned}).pop(),pb=$('sf-pin');if(pb){pb.hidden=!pin;if(pin){pb.textContent='📌 '+peek(pin);pb.dataset.id=pin.id}}
 for(var m of d)if(m.file&&/\.(png|jpe?g|gif|webp)$/i.test(m.file)&&!urls[m.file]){var su=await SB.storage.from('chat').createSignedUrl(m.file,3600);if(su.data)urls[m.file]=su.data.signedUrl}
 var l=$('sf-l');if(!l||chat!=o)return;var day='';
 var h=d.map(function(m){var dt=new Date(m.created_at),k=dt.toLocaleDateString('ar',{day:'numeric',month:'long'}),sep=k!=day?'<div class="day">'+(day=k)+'</div>':'',st=(m.body||'').indexOf('[s]')==0&&STK.indexOf(m.body.slice(3))>=0;
  return sep+'<div class="m'+(m.sender==uid?' me':'')+(st||m.fname=='__sticker'?' sk':'')+'" data-mid="'+m.id+'">'+(m.fwd?'<small class="fw">↪ مُعاد توجيهها</small>':'')+(m.reply_to?'<div class="qt">'+e(peek(d.find(function(q){return q.id==m.reply_to})))+'</div>':'')+(Date.parse(m.open_at)>Date.now()?'<small>⏳ تُفتح '+e(new Date(m.open_at).toLocaleString('ar'))+'</small><br>':'')+(urls[m.file]&&m.fname=='__sticker'?'<button class="got" data-s="keep" data-id="'+e(m.file)+'"><img src="'+e(urls[m.file])+'" alt="ملصق"></button>':urls[m.file]?'<a href="'+e(urls[m.file])+'" target="_blank" rel="noopener"><img src="'+e(urls[m.file])+'" alt="'+e(m.fname)+'"></a>':m.file?b('file','📎 '+e(m.fname),e(m.file)):'')+e(st?m.body.slice(3):m.body)+'<small class="tm">'+dt.toLocaleTimeString('ar',{hour:'numeric',minute:'2-digit'})+''+(m.edited?' · معدّلة':'')+(P.stars[m.id]?' ★':'')+(m.pinned?' 📌':'')+'</small></div>'}).join('')||'<div class="day">ابدئي المحادثة</div>';
 if(l._h!==h){l._h=h;l.innerHTML=h;drawPend();var near=l._last!==(d.length&&d[d.length-1].id);l._last=d.length&&d[d.length-1].id;if(near)l.scrollTop=l.scrollHeight}MC[uid+o]={h:l._h,last:l._last};}
var pend=[],queue=Promise.resolve();
function drawPend(){var l=$('sf-l');if(!l)return;l.querySelectorAll('.pd').forEach(function(x){x.remove()});pend.forEach(function(p){if(p.m.receiver!==chat)return;var el=document.createElement('div');el.className='m me pd';el.textContent=p.m.body;var s=document.createElement('small');s.className='tm';s.textContent='🕓';el.appendChild(s);l.appendChild(el)})}
/* إرسال فوري: تظهر الرسالة حالاً وتُحفظ في الخلفية بالترتيب */
function quick(body){var d=$('sf-d').value,m={receiver:chat,body:body};if(P.reply)m.reply_to=P.reply;if(d)m.open_at=new Date(d).toISOString();
var p={m:m};pend.push(p);$('sf-t').value='';$('sf-d').value='';$('sf-ex').hidden=true;P.reply=null;bar('');say('');drawPend();var l=$('sf-l');l.scrollTop=l.scrollHeight;
queue=queue.then(async function(){try{ok(await SB.from('messages').insert(m));await load().catch(function(){})}catch(x){console.warn(x);if(chat===m.receiver){var t=$('sf-t');if(t)t.value=t.value?body+' '+t.value:body;say('تعذّر إرسال الرسالة، أعدناها إلى خانة الكتابة')}}finally{pend.splice(pend.indexOf(p),1);drawPend()}})}
/* يسأل عامل الخدمة: أي محادثة مفتوحة الآن؟ */
if(navigator.serviceWorker){navigator.serviceWorker.addEventListener('message',function(ev){if(ev.data&&ev.data.askChat&&ev.ports[0])ev.ports[0].postMessage(!document.hidden&&box&&chat?{id:chat,name:P.n}:null)});navigator.serviceWorker.startMessages()}
/* نُبلغ الخادم بالمحادثة المفتوحة حتى لا يرسل إشعاراتها */
var acPeer=null,acAt=0,acQ=Promise.resolve();
function activeChat(){if(!CU||!uid)return;var p=!document.hidden&&box&&chat?chat:null;if(p===acPeer&&(!p||Date.now()-acAt<20000))return;var old=acPeer;acPeer=p;acAt=Date.now();
acQ=acQ.then(async function(){var r=p?await SB.from('active_chat').upsert({user_id:uid,peer:p}):await SB.from('active_chat').delete().eq('user_id',uid).eq('peer',old);if(r.error){console.warn(r.error);acAt=0}}).catch(function(x){console.warn(x);acAt=0})}
setInterval(activeChat,1000);document.addEventListener('visibilitychange',activeChat);addEventListener('pagehide',activeChat);
/* المحادثة الجانبية على الآيباد واللابتوب */
function applySide(){var on=false;try{on=!!box&&box.classList.contains('chat')&&innerWidth>=700&&localStorage.getItem('sf-side')=='1'}catch(x){}if(box)box.classList.toggle('side',on);document.body.classList.toggle('sf-side',on)}
addEventListener('resize',applySide);
var sideCss=document.createElement('style');sideCss.textContent=`#sf.chat header .sdb{display:none;flex:none;background:none;border:0;font-size:1.3em;color:inherit;cursor:pointer}
@media(min-width:700px){#sf.chat header .sdb{display:block}
#sf.side{right:auto;width:min(380px,45vw);border-right:1px solid var(--bd,#8884);box-shadow:4px 0 18px #0002}
body.sf-side{padding-left:min(380px,45vw)!important;box-sizing:border-box}}`;document.head.appendChild(sideCss);
/* لمسة على الرسائل أو سحب للأسفل يغلق لوحة المفاتيح */
(function(){var x0,y0,list=null;
function close(){var a=document.activeElement;if(a&&a.matches('#sf input,#sf textarea'))a.blur()}
document.addEventListener('touchstart',function(ev){list=ev.target.closest&&ev.target.closest('#sf-l,#cm-chat');x0=ev.touches[0].clientX;y0=ev.touches[0].clientY},{passive:true});
document.addEventListener('touchmove',function(ev){if(!list)return;var t=ev.touches[0];if(t.clientY-y0>40&&Math.abs(t.clientX-x0)<t.clientY-y0){list=null;close()}},{passive:true});
document.addEventListener('touchend',function(ev){if(!list)return;var t=ev.changedTouches[0];list=null;if(Math.abs(t.clientX-x0)<10&&Math.abs(t.clientY-y0)<10&&!ev.target.closest('button,a,input,textarea,label'))close()},{passive:true});
})();
/* مناسبات المجموعات تظهر في التقويم */
var occAt=0,occUid=null;
window.SFOccLoad=async function(){if(!CU||!uid)return;occAt=Date.now();occUid=uid;var r=await SB.from('board_events').select('id,title,date,yearly');if(r.error)return console.warn(r.error);
var s=JSON.stringify(r.data);if(s===JSON.stringify(window.SFOCC))return;window.SFOCC=r.data;try{localStorage.setItem('sf-occ',s)}catch(x){}
var a=document.activeElement;if(document.querySelector('.cal-lay')&&!(a&&a.matches('input,textarea,select'))&&typeof render=='function')render()};
setInterval(function(){if(!CU){if(occUid){occUid=null;window.SFOCC=[];try{localStorage.removeItem('sf-occ')}catch(x){}}return}if(uid&&!document.hidden&&(occUid!==uid||Date.now()-occAt>60000))SFOccLoad().catch(function(x){console.warn(x)})},3000);
async function send(body,f,asSticker){
 var d=$('sf-d').value,m={receiver:chat,body:body};if(P.reply)m.reply_to=P.reply;
 if(f&&f.size>10485760)return say('الحد الأقصى للملف 10 ميغابايت');
 if(f){say('جارٍ الإرسال…');var path=uid+'/'+chat+'/'+Date.now()+'.'+(f.name.split('.').pop().replace(/[^a-z0-9]/gi,'')||'bin');ok(await SB.storage.from('chat').upload(path,f));m.file=path;m.fname=asSticker?'__sticker':f.name}
 if(d)m.open_at=new Date(d).toISOString();ok(await SB.from('messages').insert(m));say('');$('sf-d').value='';$('sf-ex').hidden=true;P.reply=null;bar('');await load()}
document.addEventListener('pointerdown',function(ev){if(!box||!$('sf-st')||ev.target.closest('#sf-st,#sf-ex,[data-s="tg"]'))return;$('sf-st').hidden=$('sf-ex').hidden=true});
async function click(ev){
 var t=ev.target.closest('[data-s]');
 if(!t){var row=ev.target.closest('.r');t=row&&row.querySelector('[data-s="chat"]')}if(!t)return;var a=t.dataset.s,id=t.dataset.id;if(a=='side'){try{localStorage.setItem('sf-side',localStorage.getItem('sf-side')=='1'?'':'1')}catch(x){}return applySide()}
 try{
 if(a=='go'){close();view=id;render();return}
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
  var bd=$('sf-bd').value,gd=$('sf-g').value;if(!bd||!gd)return say('اختر يوم الميلاد والجنس.');
  t.disabled=true;var r=await SB.auth.signUp({email:em,password:p,options:{data:{name:n,username:un,birth:bd,gender:gd},emailRedirectTo:location.origin+location.pathname}});t.disabled=false;if(r.error)return say(/sending/i.test(r.error.message)?'تعذّر إرسال رسالة التأكيد. حاول لاحقاً.':'تعذّر إنشاء الحساب: '+r.error.message);
  if(r.data.user&&r.data.user.identities&&!r.data.user.identities.length)return say('هذا البريد مسجّل مسبقاً. استخدم «تسجيل الدخول».');
  return say(r.data.session?'تم إنشاء الحساب.':'أرسلنا رسالة تأكيد إلى بريدك. افتحها ثم سجّل الدخول.')}
 if(a=='inv'){var u=location.origin+location.pathname+'#join';try{await navigator.clipboard.writeText(u);say('نُسخ الرابط')}catch(x){say(u)}return}
 if(a=='find'){var q=$('sf-q').value.trim(),at=q.charAt(0)=='@';q=q.replace(/^@+/,'');if(q.length<2)return say('اكتب حرفين على الأقل');
  var like='%'+q.replace(/[%_\\]/g,'\\$&')+'%',seen={},found=[];
  for(var col of at?['username']:['username','name']){ok(await SB.from('profiles').select('id,name,username').ilike(col,like).neq('id',uid).limit(20)).forEach(function(x){if(!seen[x.id]){seen[x.id]=1;found.push(x)}})}
  $('sf-r').innerHTML=found.map(function(x){return'<div class="r"><span class="a">'+e(x.name.charAt(0))+'</span><span class="n">'+e(x.name)+'<small dir="ltr">@'+e(x.username)+'</small></span>'+b('add','طلب صداقة',x.id,1)+'</div>'}).join('')||'لا نتائج';return}
 if(a=='add'){var r2=await SB.from('friends').insert({a:uid,b:id});if(r2.error&&r2.error.code=='23505')return say('يوجد طلب أو صداقة بينكما مسبقاً');ok(r2);return home()}
 if(a=='acc'){ok(await SB.from('friends').update({status:'accepted'}).eq('a',id).eq('b',uid));return home()}
 if(a=='del'){ok(await SB.from('friends').delete().or('and(a.eq.'+uid+',b.eq.'+id+'),and(a.eq.'+id+',b.eq.'+uid+')'));return home()}
 if(a=='chat'){chat=id;var r=t.closest('.r');P={n:r.querySelector('.n').firstChild.textContent,un:r.querySelector('.n small').textContent,live:!!r.querySelector('.a.on')};return await openChat()}
 if(a=='info')return await info();
 if(a=='toc')return await openChat();
 if(a=='my'){$('sf-st').hidden=true;return await send('',new File([P.stk[id]],'s.png',{type:'image/png'}),true)}
 if(a=='keep'){var bl=await (await fetch(urls[id])).blob();await idb('readwrite',function(o){return o.add(bl)});await myStickers();return say('حُفظ في ملصقاتك ✓')}
 if(a=='mute'||a=='blk'){if(a=='blk'&&!P.pf.blocked&&!confirm('حظر هذا الشخص؟'))return;
  var np={owner:uid,peer:chat,muted:!!P.pf.muted,blocked:!!P.pf.blocked};if(a=='mute')np.muted=!np.muted;else np.blocked=!np.blocked;ok(await SB.from('prefs').upsert(np));return await info()}
 if(a=='nowp'){lset('wp','');return say('أعيدت الخلفية الافتراضية')}
 if(a=='clr'){if(confirm('مسح الرسائل من هذا الجهاز؟')){lset('clr',new Date().toISOString());delete MC[uid+chat];return await openChat()}return}
 if(a=='unf'){if(!confirm('حذف الصديق؟'))return;ok(await SB.from('friends').delete().or('and(a.eq.'+uid+',b.eq.'+chat+'),and(a.eq.'+chat+',b.eq.'+uid+')'));chat=null;return home()}
 if(a=='noact'){if(P.edit){$('sf-t').value='';P.edit=null}P.reply=null;return bar('')}
 var msg=(P.msgs||[]).find(function(q){return q.id==id});
 if(a=='rep'){P.reply=Number(id);bar('<span class="qt">'+e(peek(msg))+'</span>'+b('noact','✕'));return $('sf-t').focus()}
 if(a=='fw'){var fr=ok(await SB.from('friends').select('*').eq('status','accepted')),ids=fr.map(function(x){return x.a==uid?x.b:x.a}),pp=ok(await SB.from('profiles').select('id,name').in('id',ids));P.fw=msg;
  return bar('<b>إلى:</b> '+pp.map(function(x){return b('fwto',e(x.name),x.id)}).join('')+b('noact','✕'))}
 if(a=='copy'){bar('');try{await navigator.clipboard.writeText(msg.body);say('نُسخت')}catch(x){say('تعذّر النسخ')}return}
 if(a=='pin'){bar('');ok(await SB.rpc('pin_msg',{m:msg.id,v:!msg.pinned}));return await load()}
 if(a=='star'){bar('');ok(P.stars[id]?await SB.from('stars').delete().eq('msg_id',id):await SB.from('stars').insert({msg_id:Number(id)}));return await load()}
 if(a=='edit'){P.edit=msg.id;P.reply=null;bar('<span class="qt">تعديل الرسالة</span>'+b('noact','✕'));$('sf-t').value=msg.body;return $('sf-t').focus()}
 if(a=='jump'){var el=box.querySelector('[data-mid="'+id+'"]');if(el)el.scrollIntoView({block:'center'});return}
 if(a=='fwto'){bar('');return await forward(P.fw,id)}
 if(a=='push'){t.disabled=true;await renew(say);t.disabled=false;return}
 if(a=='tg'){var el=$(id),h=el.hidden;$('sf-st').hidden=$('sf-ex').hidden=true;el.hidden=!h;return}
 if(a=='stk'){$('sf-st').hidden=true;return await send('[s]'+id)}
 if(a=='back'){clearInterval(timer);chat=null;return home()}
 if(a=='send'){var tx=$('sf-t').value.trim(),f=$('sf-f').files[0];if(!tx&&!f)return;
  if(P.edit){ok(await SB.from('messages').update({body:tx,edited:true}).eq('id',P.edit));P.edit=null;$('sf-t').value='';bar('');return await load()}
  if(!f&&tx){quick(tx);return}   t.disabled=true;try{await send(tx,f);$('sf-t').value=$('sf-f').value='';$('sf-fn').textContent=''}finally{t.disabled=false}return}
 if(a=='file'){var s2=ok(await SB.storage.from('chat').createSignedUrl(id,600));var k=document.createElement('a');k.href=s2.signedUrl;k.target='_blank';k.rel='noopener';k.textContent='⬇️ افتح الملف';t.replaceWith(k)}
 }catch(x){console.error(x);say('خطأ: '+x.message)}}
async function beat(){
 if(typeof SB==='undefined'||!SB||!CU||document.hidden)return;
 var p=await SB.from('profiles').select('show_online').eq('id',CU.id).single();if(p.error)return;
 await SB.from('presence').upsert({id:CU.id,last_seen:p.data.show_online?new Date().toISOString():null})}
setInterval(beat,30000);setTimeout(beat,4000);document.addEventListener('visibilitychange',beat);
/* زر «إنشاء حساب» في الإعدادات يفتح النموذج ذا التأكيد */
document.addEventListener('click',function(ev){if(ev.target.closest('[data-a="su"]')){ev.stopPropagation();ev.preventDefault();open('join')}},true);
/* الإيماءات: سحب لليمين = رجوع، سحب رسالة لليسار = رد، ضغط مطوّل = خيارات */
var g=null,press=null;
function menu(id){var m=(P.msgs||[]).find(function(q){return q.id==id});if(!m)return;var st=m.body&&m.body.indexOf('[s]')==0;
 bar(b('rep','↩ رد',id)+b('fw','↪ توجيه',id)+(m.body&&!st?b('copy','⧉ نسخ',id):'')+b('pin',m.pinned?'📌 إلغاء التثبيت':'📌 تثبيت',id)+(m.sender==uid&&m.body&&!st?b('edit','✎ تعديل',id):'')+b('star',(P.stars||{})[id]?'☆ إزالة النجمة':'★ نجمة',id)+b('noact','✕'))}
/* إيماءات المحادثة: سحب الرسالة لليسار = رد، وسحب الشاشة لليمين = رجوع */
var eatTap=0;
function still(el){if(el){el.style.transition='';el.style.transform='';el.classList.remove('rp');el.style.removeProperty('--p')}}
function canScroll(el,dy){for(;el&&el!==box.parentNode;el=el.parentElement){var room=el.scrollHeight-el.clientHeight;
  if(room>1&&/auto|scroll/.test(getComputedStyle(el).overflowY)&&(dy>0?el.scrollTop>0:el.scrollTop<room-1))return true}return false}
document.addEventListener('touchstart',function(ev){clearTimeout(press);g=null;if(!box||!box.contains(ev.target)||ev.touches.length!=1)return;
 if(box.classList.contains('cm'))return;
 var p=ev.touches[0],m=ev.target.closest('.m[data-mid]');
 /* لوحة المجموعة تُمرَّر أفقياً، فالرجوع فيها من حافة الشاشة اليسرى فقط */
 if(ev.target.closest('[data-hscroll]')&&p.clientX>28)return;
 g={x:p.clientX,y:p.clientY,ly:p.clientY,t:Date.now(),lx:p.clientX,lt:Date.now(),v:0,m:m,axis:'',dx:0,field:!!ev.target.closest('input,select,#sf-st')};
 if(m)press=setTimeout(function(){if(g&&g.m&&!g.axis){g=null;eatTap=Date.now()+600;menu(m.dataset.mid)}},450)},{passive:true});
document.addEventListener('touchmove',function(ev){if(!g||!box)return;var p=ev.touches[0],dx=p.clientX-g.x,dy=p.clientY-g.y,step=p.clientY-g.ly;g.ly=p.clientY;var now=Date.now();if(now>g.lt){g.v=(p.clientX-g.lx)/(now-g.lt);g.lx=p.clientX;g.lt=now}
 if(!g.axis){if(Math.abs(dx)<8&&Math.abs(dy)<8){if(ev.cancelable&&!g.field&&!canScroll(ev.target,step))ev.preventDefault();return}
  clearTimeout(press);g.axis=!g.field&&Math.abs(dx)>Math.abs(dy)?(dx<0&&g.m?'reply':dx>0?'back':'none'):'y'}
 if(g.axis=='y'){if(ev.cancelable&&!canScroll(ev.target,step))ev.preventDefault();return}
 if(g.axis=='none')return;
 if(ev.cancelable)ev.preventDefault();
 if(g.axis=='reply'){g.dx=Math.min(0,dx);var x=Math.max(g.dx,-64)+Math.min(0,g.dx+64)*.2;
  g.m.style.transition='none';g.m.style.transform='translateX('+x+'px)';g.m.style.setProperty('--p',Math.min(1,-g.dx/44));
  var on=g.dx<-44;if(on&&!g.m.classList.contains('rp')&&navigator.vibrate)navigator.vibrate(10);g.m.classList.toggle('rp',on)}
 else{g.dx=Math.max(0,dx);box.style.animation='none';box.style.transition='none';box.style.transform='translate3d('+g.dx+'px,0,0)';box.style.boxShadow='-12px 0 28px #0003'}},{passive:false});
function end(ev){clearTimeout(press);var s=g;g=null;if(!s||!box||!s.axis||s.axis=='y'||s.axis=='none')return;
 eatTap=Date.now()+350;var fast=Math.abs(s.dx)/(Date.now()-s.t)>.45&&Math.abs(s.dx)>25,cancel=ev.type=='touchcancel';
 if(s.axis=='reply'){still(s.m);if(!cancel&&(s.dx<-44||fast)){P.reply=Number(s.m.dataset.mid);P.edit=null;var q=(P.msgs||[]).find(function(x){return x.id==P.reply});bar('<span class="qt">'+e(peek(q))+'</span>'+b('noact','✕'));$('sf-t').focus()}return}
 var el=box,flick=s.v>.3&&s.dx>20;
 if(cancel||s.v<-.2||(s.dx<innerWidth*.22&&!flick)){el.style.transition='transform .18s cubic-bezier(.2,.8,.2,1)';el.style.transform='';el.style.boxShadow='';return}
 eatTap=0;goBack(el,s.dx)}
/* تُعرض الشاشة السابقة فوراً، وتنزلق فوقها نسخة من الحالية */
function goBack(el,from){
 var back=el.querySelector('.sheet [data-back]')||el.querySelector('[data-back],[data-s="toc"],[data-s="x"]');if(!back)return still(el);
 if(document.activeElement&&el.contains(document.activeElement))document.activeElement.blur();
 var ghost=el.cloneNode(true),ys=[].map.call(el.querySelectorAll('#sf-l,[data-sc]'),function(x){return[x.scrollLeft,x.scrollTop]}),top=el.scrollTop;
 ghost.style.cssText+=';z-index:9002;pointer-events:none;animation:none';
 el.style.transition=el.style.transform=el.style.boxShadow='';back.click();document.body.appendChild(ghost);
 ghost.scrollTop=top;[].forEach.call(ghost.querySelectorAll('#sf-l,[data-sc]'),function(x,i){x.scrollLeft=ys[i][0];x.scrollTop=ys[i][1]});
 var ms=Math.max(90,Math.round(190*(1-from/innerWidth))),ease='cubic-bezier(.25,.8,.35,1)';
 if(box&&box.animate)box.animate([{transform:'translateX(-18%)'},{transform:'none'}],{duration:ms,easing:ease});
 if(ghost.animate){ghost.style.transform='translateX(100%)';ghost.animate([{transform:'translateX('+from+'px)'},{transform:'translateX(100%)'}],{duration:ms,easing:ease});setTimeout(function(){ghost.remove()},ms)}else ghost.remove()}
document.addEventListener('touchend',end,{passive:true});
document.addEventListener('touchcancel',end,{passive:true});
document.addEventListener('click',function(ev){if(!box||!box.contains(ev.target))return;
 if(Date.now()<eatTap){ev.preventDefault();ev.stopPropagation();return}
 if(ev.target.closest('button,input,select,a,label'))return;
 var r=ev.target.closest('.r'),c=r&&r.querySelector('[data-s="chat"]');if(c)c.click()},true);
document.addEventListener('keydown',function(ev){if(ev.key=='Enter'&&!ev.isComposing&&ev.target.id=='sf-q'){var f=box.querySelector('[data-s="find"]');if(f)f.click();ev.target.blur()}});
/* تثبيت الخلفية، وضبط المحادثة على ارتفاع الشاشة مع لوحة المفاتيح */
var maxH={};
function kbOpen(v){var w=innerWidth,a=document.activeElement;maxH[w]=Math.max(maxH[w]||0,innerHeight,v.height);
  return !!(box&&a&&box.contains(a)&&a.matches('input:not([type=file]):not([type=color]),textarea')&&maxH[w]-v.height>120)}
function fit(){var v=window.visualViewport;document.documentElement.classList.toggle('sf-open',!!box);document.documentElement.classList.toggle('sf-kb',!!v&&kbOpen(v)&&box.classList.contains('chat'));if(!box||!v)return;
 var l=$('sf-l'),low=l&&l.scrollHeight-l.scrollTop-l.clientHeight<80;
 box.style.top=v.offsetTop+'px';box.style.height=v.height+'px';box.style.bottom='auto';if(low)l.scrollTop=l.scrollHeight}
new MutationObserver(fit).observe(document.body,{childList:true});
if(window.visualViewport){visualViewport.addEventListener('resize',fit);visualViewport.addEventListener('scroll',fit)}
document.addEventListener('focusin',function(){setTimeout(fit,80);setTimeout(fit,350)});
document.addEventListener('focusout',function(){setTimeout(fit,80)});
/* زر الإرسال لا يغلق لوحة المفاتيح */
document.addEventListener('mousedown',function(ev){if(box&&ev.target.closest('#sf [data-s="send"]'))ev.preventDefault()});
var look=document.createElement('style');look.textContent=`html.sf-kb,html.sf-kb body{background:var(--bg,#eef0e9)}
html.sf-kb body>*:not(#sf){visibility:hidden}
html.sf-kb #sf.chat{padding-bottom:0;animation:none}
html.sf-open,html.sf-open body{overflow:hidden;overscroll-behavior:none}
#sf{overscroll-behavior:contain;-webkit-overflow-scrolling:touch;animation:sf-in .22s ease-out}
@keyframes sf-in{from{opacity:0}to{opacity:1}}
#sf.chat #sf-l{overscroll-behavior:contain}
#sf .m{position:relative;line-height:1.55;border-radius:18px;box-shadow:0 1px 2px #0000000f;margin:3px 0;transition:transform .2s cubic-bezier(.2,.8,.2,1);border-end-end-radius:6px}
#sf .m.me{border-end-end-radius:18px;border-end-start-radius:6px}
#sf .m:before,#sf .m:after{content:'';position:absolute;right:-40px;top:50%;width:32px;height:32px;margin-top:-16px;border-radius:50%;opacity:0;pointer-events:none}
#sf .m:before{background:color-mix(in srgb,var(--ac,#627061) 16%,var(--card,#fff));opacity:var(--p,0);transform:scale(calc(.6 + var(--p,0)*.4))}
#sf .m:after{background:var(--ac,#627061);-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M9 7l-5 5 5 5M4 12h9a7 7 0 017 7'/%3E%3C/svg%3E") center/17px no-repeat;mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M9 7l-5 5 5 5M4 12h9a7 7 0 017 7'/%3E%3C/svg%3E") center/17px no-repeat;opacity:var(--p,0);transform:translateX(calc((1 - var(--p,0))*8px))}
#sf .m.rp:before{background:var(--ac,#627061);transform:scale(1.08);transition:transform .18s cubic-bezier(.3,1.8,.5,1),background .12s}
#sf .m.rp:after{background:var(--on,#fff)}
#sf.chat header{box-shadow:0 1px 6px #0000000d;position:relative;z-index:1}
#sf.chat footer{border-top:1px solid var(--bd,#8883);gap:6px}
#sf .card{box-shadow:0 2px 12px #0000000a}
#sf input{transition:border-color .15s,box-shadow .15s}#sf input:focus{outline:0;border-color:var(--ac,#627061);box-shadow:0 0 0 3px #62706126}
#sf button{transition:transform .1s,opacity .1s;touch-action:manipulation}#sf button:active{transform:scale(.95);opacity:.8}
#sf .r{border-radius:14px;padding:12px 4px;transition:background .15s}#sf .r:active{background:#8881}
@media(prefers-reduced-motion:reduce){#sf,#sf *{animation:none!important;transition:none!important}}`;
document.head.appendChild(look);
document.addEventListener('contextmenu',function(ev){var m=box&&ev.target.closest('.m[data-mid]');if(m){ev.preventDefault();menu(m.dataset.mid)}});
/* إن رُفعت نسخة أحدث يُعاد تحميل التطبيق عند العودة إليه */
var tag=document.querySelector('script[src*="social.js"]'),mine=tag&&tag.getAttribute('src');
document.addEventListener('visibilitychange',function(){if(document.hidden||box||!mine)return;fetch(location.pathname,{cache:'no-store'}).then(function(r){return r.text()}).then(function(h){var m=h.match(/\.\/social\.js\?v=\d+/);if(m&&m[0]!==mine)location.reload()}).catch(function(){})});
if(/[?&]reset=1/.test(location.search)||/type=recovery/.test(location.hash))setTimeout(function(){open('reset')},1500);
if(location.hash=='#join')setTimeout(function(){open('join')},1500);
/* من لم يسجّل الدخول تظهر له واجهة إنشاء الحساب أولًا، وبعد الدخول تُغلق ليرى صفحته */
(function(){var has;try{has=!!localStorage.getItem('sb-iltgeenknteeguhsipgs-auth-token')}catch(x){has=true}
 if(has||typeof SB==='undefined'||!SB||/type=recovery|[?&]reset=1|#join/.test(location.search+location.hash))return;
 open('join');
 var sub=SB.auth.onAuthStateChange(function(ev,s){if(!s)return;sub.data.subscription.unsubscribe();setTimeout(close,0)})})();
/* رابط دعوة لوحة: يُحفظ الرمز حتى يكتمل تسجيل الدخول */
function boardLink(){var m=location.hash.match(/^#board=([0-9a-f-]{36})$/i);if(!m)return;try{localStorage.setItem('cm-join',m[1])}catch(x){}history.replaceState(null,'',location.pathname+location.search);setTimeout(function(){open('groups')},1500)}
boardLink();window.addEventListener('hashchange',boardLink);
})();
