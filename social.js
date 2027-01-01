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
#sf .m img{display:block;max-width:100%;max-height:260px;border-radius:14px}#sf .m .tm{display:block;text-align:left;opacity:.75;background:none;border:0;border-radius:0;box-shadow:none;padding:0;margin:2px 0 0;font-size:.64rem;line-height:1.3}#sf .m.sk{background:none;border:0;font-size:3.4rem;padding:0 4px}#sf .m.sk .tm{font-size:.75rem}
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
top.innerHTML='<button type="button" data-a="tb" data-t="settings" aria-label="الإعدادات" title="الإعدادات"><svg viewBox="0 0 24 24" style="fill:currentColor;stroke:none"><path fill-rule="evenodd" d="M9.90 1.20A11 11 0 0 1 14.10 1.20A2.6 2.6 0 0 0 18.15 2.88A11 11 0 0 1 21.12 5.85A2.6 2.6 0 0 0 22.80 9.90A11 11 0 0 1 22.80 14.10A2.6 2.6 0 0 0 21.12 18.15A11 11 0 0 1 18.15 21.12A2.6 2.6 0 0 0 14.10 22.80A11 11 0 0 1 9.90 22.80A2.6 2.6 0 0 0 5.85 21.12A11 11 0 0 1 2.88 18.15A2.6 2.6 0 0 0 1.20 14.10A11 11 0 0 1 1.20 9.90A2.6 2.6 0 0 0 2.88 5.85A11 11 0 0 1 5.85 2.88A2.6 2.6 0 0 0 9.90 1.20ZM16 12A4 4 0 1 0 8 12A4 4 0 1 0 16 12Z"/></svg></button>'+Object.keys(ic).map(function(k){return'<button type="button" data-v="'+k+'" aria-label="'+ic[k][0]+'" title="'+ic[k][0]+'"><svg viewBox="0 0 24 24">'+ic[k][1]+'</svg></button>'}).join('');
top.onclick=function(ev){var x=ev.target.closest('[data-v]');if(!x)return;if(x.dataset.v=='groups')return showGroups();open(x.dataset.v)};main.appendChild(top)}
if(typeof NAV!=='undefined'){var at=NAV.findIndex(function(x){return x[0]=='letters'});if(at<0)at=NAV.length-2;NAV.splice(at+1,0,['friends','❧','الأصدقاء'],['groups','▤','المجموعات']);if(typeof render==='function')render()}
document.addEventListener('click',function(ev){if(ev.target.closest('[data-t="friends"]')){ev.stopPropagation();ev.preventDefault();open('join')}},true);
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

 if(font){var box2=font.querySelector('.fitbox')||font;
  if(size&&size.style.display!='none'){var sb=size.querySelector('.fitbox')||size,h=document.createElement('label');h.textContent=typeof tt==='function'?tt('حجم النص'):'حجم النص';box2.appendChild(h);var seg=sb.querySelector('.seg');if(seg){box2.appendChild(seg);size.style.display='none'}else h.remove()}}
 return title}
function card(){
 var v=document.getElementById('v');if(!v||typeof view==='undefined'||view!='settings')return;
 var title=arrange(v);if(!title||!acc||document.getElementById('sf-acc'))return;
 var c=document.createElement('div');c.id='sf-acc';c.className='c';
 c.innerHTML='<h2>حسابي</h2><label>الاسم العام (يظهر بجانب صورتك)<input id="sf-an" maxlength="40" value="'+e(acc.p.name)+'"></label><label>اسم المستخدم<input id="sf-au" dir="ltr" maxlength="21" autocapitalize="none" value="@'+e(acc.p.username)+'"></label><label>يوم الميلاد<input id="sf-ab" type="date" value="'+e(acc.pi.birth)+'"></label>'+gsel(acc.pi.gender)+'<button type="button" class="st" id="sf-as">حفظ</button> <button type="button" class="st" id="sf-av">'+(acc.p.show_online?'اتصالي: ظاهر':'اتصالي: مخفي')+'</button> <button type="button" class="st" id="sf-pu" hidden>🔔 تفعيل إشعارات هذا الجهاز</button> <button type="button" class="st" id="sf-ap">تغيير كلمة المرور</button><div id="sf-am" role="status"></div>';
 v.appendChild(c);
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
function close(){clearInterval(timer);typingOff();if(rt){SB.removeChannel(rt);rt=null}if(box)box.remove();box=null;chat=null;applySide()}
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
 if(!box)return;
 if(mode=='find')return appSearch();if(mode=='ntf')return ntfPage();
 if(typeof SB==='undefined'||!SB)return box.innerHTML=head('تعذّر الاتصال');
 if(mode=='reset')return newPw();
 if(!CU)return auth(mode=='join');
 uid=CU.id;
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
  if(ok_)return'<div class="r wa" data-s="chat" data-id="'+e(o)+'"><span class="a'+(live?' on':'')+'" data-av="'+e(o)+'">'+e(n.charAt(0))+'</span><span class="n">'+e(n)+'<small class="un" dir="ltr">@'+e(pr.username)+'</small><small class="pv">'+(live?'متصل الآن':'اضغط لبدء المحادثة')+'</small></span><span class="mt"><time></time><i></i></span></div>';
  return'<div class="r"><span class="a'+(live?' on':'')+'" data-av="'+e(o)+'">'+e(n.charAt(0))+'</span><span class="n">'+e(n)+'<small dir="ltr">@'+e(pr.username)+'</small><small>'+(ok_?(live?'متصل الآن':'غير متصل'):inc?'يريد مصادقتك':'بانتظار الموافقة')+'</small></span><span>'+(ok_?b('chat','مراسلة',o,1)+b('del','حذف',o):inc?b('acc','قبول',o,1)+b('del','رفض',o):b('del','إلغاء',o))+'</span></div>'}
 setTimeout(inbox);
 function sec(t,l,none){return l.length||none?'<div class="card"><h3>'+t+'</h3>'+(l.map(row).join('')||'<p>'+none+'</p>')+'</div>':''}
 if(mode=='chats')return put(head('المحادثات')+sec('أصدقائي',f.filter(function(x){return x.status=='accepted'}),'لا محادثات بعد. أضيفي صديقاً من أيقونة البحث.'));
 put(head('المحادثة')+'<div class="card"><input id="sf-q" placeholder="ابحث بالاسم أو @username" autocapitalize="none">'+b('find','بحث','',1)+b('inv','دعوة صديق')+'<div id="sf-r"></div></div>'
 +sec('طلبات الصداقة',f.filter(function(x){return x.status!='accepted'&&x.b==uid}))
 +sec('أصدقائي',f.filter(function(x){return x.status=='accepted'}),'لا أصدقاء بعد. أرسل دعوة أو ابحث بالاسم.')
 +sec('طلبات أرسلتها',f.filter(function(x){return x.status!='accepted'&&x.a==uid})))
  }
/* قائمة المحادثات بأسلوب واتساب: آخر رسالة ووقتها وعدد غير المقروء */
function seenKey(o){return'sf-seen-'+uid+'-'+o}
function setSeen(o,id){try{if(id>+(localStorage.getItem(seenKey(o))||0))localStorage.setItem(seenKey(o),id)}catch(x){}}
var inboxing=false,IB={};
async function inbox(){
 if(inboxing||!box||chat||document.hidden||!box.querySelector('.r.wa'))return;inboxing=true;
 try{/* فحص خفيف كل 4 ثوانٍ، والتنزيل الكامل عند التغيير فقط (أو كل دقيقة) */
  var q=function(c){return SB.from('messages').select(c).or('sender.eq.'+uid+',receiver.eq.'+uid).order('id',{ascending:false}).limit(300)};
  var p=await q('id,read_at,edited'),sig=p.error?null:JSON.stringify(p.data);
  if(!sig||IB.uid!==uid||IB.sig!==sig||Date.now()-IB.t>60000){var f=await q('*');if(f.error)return;IB={uid:uid,sig:sig,data:f.data,t:Date.now()}}
  if(!box||chat)return;
  var rows=[].slice.call(box.querySelectorAll('.r.wa')),info={};
  IB.data.forEach(function(m){var o=m.sender==uid?m.receiver:m.sender,x=info[o]||(info[o]={last:m,got:[]});if(m.receiver==uid)x.got.push(m)});
  rows.forEach(function(el){var o=el.dataset.id,x=info[o];if(!x){el._id=0;return}var seen=null;try{seen=localStorage.getItem(seenKey(o))}catch(z){}
   /* أول مرة قبل تفعيل read_at: نعتبر القديم مقروءاً */
   if(seen===null&&!('read_at' in x.last)){setSeen(o,x.last.id);seen=x.last.id}
   var c=x.got.filter(function(m){return!m.read_at&&Date.parse(m.created_at)>Date.parse('2026-12-29T12:00:00Z')&&m.id>+(seen||0)}).length,m=x.last,d=new Date(m.created_at),now=new Date();
   el._id=m.id;el.classList.toggle('new',c>0);
   el.querySelector('.pv').textContent=(m.sender==uid?'أنت: ':'')+peek(m);
   el.querySelector('time').textContent=d.toDateString()==now.toDateString()?d.toLocaleTimeString('ar',{hour:'numeric',minute:'2-digit'}):d.toLocaleDateString('ar',{day:'numeric',month:'short'});
   el.querySelector('.mt i').textContent=c?(c>99?'99+':c):''});
  var sorted=rows.slice().sort(function(a,b){return(b._id||0)-(a._id||0)});
  if(sorted.some(function(el,i){return el!==rows[i]}))sorted.forEach(function(el){el.parentNode.appendChild(el)})
 }finally{inboxing=false}}
setInterval(function(){inbox().catch(function(){})},4000);
var waCss=document.createElement('style');waCss.textContent='#sf .r.wa{flex-wrap:nowrap;gap:12px;padding:10px 6px;border:0;border-radius:16px}#sf .r.wa+.r.wa{box-shadow:0 -1px 0 color-mix(in srgb,currentColor 9%,transparent)}#sf .r.wa .a{flex:none;width:52px;height:52px}#sf .r.wa .n{min-width:0;font-weight:600}#sf .r.wa .un{display:none}#sf .r.wa .pv{font-weight:400;font-size:.85em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:2px}#sf .r.wa .mt{flex:none;display:flex;flex-direction:column;align-items:flex-end;gap:6px;min-width:52px}#sf .r.wa time{font-size:.72em;color:var(--mut,#777)}#sf .r.wa i{font-style:normal;min-width:22px;height:22px;border-radius:11px;box-sizing:border-box;padding:0 6px;background:#25D366;color:#fff;font-size:.75em;font-weight:700;display:grid;place-items:center}#sf .r.wa i:empty{visibility:hidden}#sf .r.wa.new time{color:#1fa855;font-weight:700}#sf .r.wa.new .pv{color:inherit;font-weight:600}'
/* إنشاء الحساب: خانات متساوية (خانة التاريخ في iOS تخرج عن العرض) */
+'#sf .au input,#sf .au select{display:block;width:100%;min-width:0;max-width:100%;box-sizing:border-box;height:50px;margin:0 0 10px;padding:0 18px;line-height:normal;text-align:right;border-radius:14px}#sf .au input[type=date]{-webkit-appearance:none;appearance:none}#sf .au input[type=date]::-webkit-date-and-time-value{text-align:right;margin:0}#sf .au label{display:block;text-align:right;font-size:.85em;color:var(--mut,#777);margin:0}#sf .au label input{margin-top:4px;color:var(--tx,#333);font-size:16px}#sf .au>button.p{height:50px;border-radius:14px}#sf .au .sf-avd{border:1px solid var(--bd,#8884);border-radius:14px;background:var(--bg,#fff);margin:0 0 4px;padding:0 12px}#sf .au .sf-avd summary{height:48px;line-height:48px;cursor:pointer;text-align:right}#sf .au .sf-avd .avg>small{display:none}';
document.head.appendChild(waCss);
/* المجموعات في ملف مستقل يُحمَّل عند أول فتح */
function showGroups(){if(box)close();view='groups';render();window.scrollTo(0,0)}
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
 box.className='';setTimeout(applySide);box.innerHTML='<div>'+b('toc','→ المحادثة')+'</div><div class="card" style="text-align:center"><span class="a big" data-av="'+chat+'">'+e(P.n.charAt(0))+'</span><h2>'+e(P.n)+'</h2><div dir="ltr">'+e(P.un)+'</div><small>'+(P.live?'متصل الآن':'غير متصل')+'</small></div><div id="sf-m" role="status"></div>'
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
 P.reply=P.edit=null;P.stars={};var c0=MC[uid+chat],l0=$('sf-l');if(c0){l0.innerHTML=l0._h=c0.h;l0._last=c0.last;l0.scrollTop=l0.scrollHeight}live();myStickers().catch(function(){});await load();clearInterval(timer);timer=setInterval(function(){if(document.hidden||rtOk&&Date.now()-polled<20000)return;polled=Date.now();load(true).catch(function(){})},2500)}
var rt=null;
var rtOk=false,polled=0; function live(){typingOn();rtOk=false;if(rt){SB.removeChannel(rt);rt=null}if(!chat||!SB.channel)return;rt=SB.channel('sf-'+Date.now()).on('postgres_changes',{event:'*',schema:'public',table:'messages'},function(){rtOk=true;load().catch(function(){})}).subscribe()}
/* «جاري الكتابة»: بث لحظي لا يُحفظ في قاعدة البيانات */
var tc=null,tcPeer=null,typT=0,sentT=0;
function typingOn(){if(!SB.channel||!chat)return;if(tc&&tcPeer===chat)return;typingOff();tcPeer=chat;var peer=chat;
 tc=SB.channel('typing-'+[uid,peer].sort().join('-')).on('broadcast',{event:'typing'},function(m){var d=m.payload||{};if(d.from===peer&&chat===peer)showTyping(d.on)}).subscribe()}
function typingOff(){clearTimeout(typT);if(tc){SB.removeChannel(tc);tc=null}sentT=0}
function sendTyping(on){if(!tc||!tc.send||tcPeer!==chat||(on&&Date.now()-sentT<1500))return;sentT=on?Date.now():0;tc.send({type:'broadcast',event:'typing',payload:{from:uid,on:on}})}
function showTyping(on){clearTimeout(typT);var l=$('sf-l'),x=$('sf-typing');if(!on){if(x)x.remove();return}if(!l)return;
 if(!x){var near=l.scrollHeight-l.scrollTop-l.clientHeight<80;x=document.createElement('div');x.id='sf-typing';x.className='m';x.setAttribute('aria-label','جاري الكتابة');x.innerHTML='جاري الكتابة<i></i><i></i><i></i>';l.appendChild(x);if(near)l.scrollTop=l.scrollHeight}
 typT=setTimeout(function(){showTyping(false)},3500)}
document.addEventListener('input',function(ev){if(ev.target.id=='sf-t'&&box&&chat)sendTyping(!!ev.target.value.trim())});
/* الصحّان والتفاعلات */
var RX=['❤️','👍','😂','😮','😢','🙏'];
function ticks(m){return m.sender==uid?'<span class="tk'+(m.read_at?' rd':'')+'" title="'+(m.read_at?'قُرئت':'أُرسلت')+'">✓✓</span>':''}
function reacts(m){var v=Object.values(m.reactions||{});if(!v.length)return'';var c={};v.forEach(function(x){c[x]=(c[x]||0)+1});
 return'<span class="rx">'+Object.keys(c).map(function(k){return e(k)+(c[k]>1?' '+c[k]:'')}).join(' ')+'</span>'}
var marking=false;
async function markRead(o,d){if(marking||document.hidden||!d.some(function(m){return m.receiver==uid&&m.sender==o&&!m.read_at}))return;marking=true;try{await SB.rpc('mark_read',{p_peer:o})}finally{marking=false}}
async function react(id,em){var m=(P.msgs||[]).find(function(q){return q.id==id});if(!m)return;var v=(m.reactions||{})[uid]===em?'':em;
 if(v)lset('rx',v);var r=await SB.rpc('react_msg',{p_id:+id,p_emoji:v});if(r.error)return say('تعذّر حفظ التفاعل');await load()}
var lastTap={id:'',t:0};
document.addEventListener('click',function(ev){if(!box||!chat||!ev.target.closest||Date.now()<eatTap)return;
 var x=ev.target.closest('#sf-l .rx');if(x)return menu(x.parentNode.dataset.mid);
 var f=ev.target.closest('#sf-l .pd.fail');if(f)return retry();
 var m=ev.target.closest('#sf-l .m[data-mid]');if(!m||ev.target.closest('a,button'))return;
 var now=Date.now();if(lastTap.id===m.dataset.mid&&now-lastTap.t<350){lastTap.t=0;react(m.dataset.mid,lget('rx')||'❤️')}else lastTap={id:m.dataset.mid,t:now}});
document.addEventListener('change',function(ev){if(ev.target.id!='sf-emo')return;var v=ev.target.value.trim(),g=window.Intl&&Intl.Segmenter?Array.from(new Intl.Segmenter().segment(v),function(q){return q.segment}):Array.from(v);
 if(g.length&&/\p{Extended_Pictographic}|\p{Regional_Indicator}/u.test(g[0])){var id=ev.target.dataset.id;bar('');react(id,g[0])}else ev.target.value=''});
document.addEventListener('visibilitychange',function(){if(!document.hidden&&box&&chat)load().catch(function(){})});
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
function chatHtml(n,un,live){return'<header>'+b('x','→')+'<button class="who" data-s="info"><span class="a'+(live?' on':'')+'" data-av="'+chat+'">'+e(n.charAt(0))+'</span><span class="n">'+e(n)+'<small>'+(live?'متصل الآن':e(un))+'</small></span></button><button type="button" class="sdb" data-s="side" title="جانبية / ملء الشاشة" aria-label="جانبية أو ملء الشاشة">◧</button></header><div id="sf-m" role="status"></div><button id="sf-pin" data-s="jump" hidden></button><div id="sf-l"></div>'
 +'<div id="sf-st" hidden><label class="add">＋<input id="sf-add" type="file" accept="image/*" hidden></label><span id="sf-my" style="display:contents"></span>'+'</div><div id="sf-ex" hidden><label>تُفتح الرسالة في<input id="sf-d" type="datetime-local"></label></div><div id="sf-ac" hidden></div><div id="sf-fn"></div>'
 +'<footer><button data-s="tg" data-id="sf-st" aria-label="ملصقات">'+icon('<circle cx="12" cy="12" r="9"/><path d="M8 14q4 4 8 0M9 9v1M15 9v1"/>')+'</button><label aria-label="إرفاق ملف">'+icon('<path d="M8 12l6-6a3 3 0 014 4l-8 8a5 5 0 01-7-7l8-8"/>')+'<input id="sf-f" type="file" hidden></label><button data-s="tg" data-id="sf-ex" aria-label="رسالة للمستقبل">'+icon('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>')+'</button><input id="sf-t" placeholder="رسالة…" maxlength="4000" enterkeyhint="send"><button class="p" data-s="send" aria-label="إرسال">'+icon('<path d="M20 4L3 11l7 3 3 7z"/>')+'</button></footer>'}
var LS={};
function msgSig(d){return JSON.stringify(d.map(function(m){return[m.id,m.read_at,m.edited,m.pinned,m.reactions]}))}
async function load(light){
 var o=chat;if(!o||!CU)return;
 var mine='and(sender.eq.'+uid+',receiver.eq.'+o+'),and(sender.eq.'+o+',receiver.eq.'+uid+')';
 /* المؤقّت الدوري: إن لم يتغير شيء لا نعيد تنزيل الرسائل */
 if(light===true&&LS.k===uid+o&&Date.now()-LS.t<60000){var p=await SB.from('messages').select('id,read_at,edited,pinned,reactions').or(mine).order('id',{ascending:false}).limit(100);if(!p.error&&msgSig(p.data)===LS.sig)return}
 var d=ok(await SB.from('messages').select('*').or(mine).order('id',{ascending:false}).limit(100)),sig=msgSig(d);d.reverse();var since=lget('clr');if(since)d=d.filter(function(m){return m.created_at>since});P.msgs=d;var sr=await SB.from('stars').select('msg_id').in('msg_id',d.map(function(m){return m.id}));P.stars={};(sr.data||[]).forEach(function(x){P.stars[x.msg_id]=1});
 var pin=d.filter(function(m){return m.pinned}).pop(),pb=$('sf-pin');if(pb){pb.hidden=!pin;if(pin){pb.textContent='📌 '+peek(pin);pb.dataset.id=pin.id}}
 for(var m of d)if(m.file&&/\.(png|jpe?g|gif|webp)$/i.test(m.file)&&!urls[m.file]){var su=await SB.storage.from('chat').createSignedUrl(m.file,3600);if(su.data)urls[m.file]=su.data.signedUrl}
 var l=$('sf-l');if(!l||chat!=o)return;var day='';
 var h=d.map(function(m){var dt=new Date(m.created_at),k=dt.toLocaleDateString('ar',{day:'numeric',month:'long'}),sep=k!=day?'<div class="day">'+(day=k)+'</div>':'',st=(m.body||'').indexOf('[s]')==0&&STK.indexOf(m.body.slice(3))>=0;
  return sep+'<div class="m'+(m.sender==uid?' me':'')+(st||m.fname=='__sticker'?' sk':'')+'" data-mid="'+m.id+'">'+(m.fwd?'<small class="fw">↪ مُعاد توجيهها</small>':'')+(m.reply_to?'<div class="qt">'+e(peek(d.find(function(q){return q.id==m.reply_to})))+'</div>':'')+(Date.parse(m.open_at)>Date.now()?'<small>⏳ تُفتح '+e(new Date(m.open_at).toLocaleString('ar'))+'</small><br>':'')+(urls[m.file]&&m.fname=='__sticker'?'<button class="got" data-s="keep" data-id="'+e(m.file)+'"><img src="'+e(urls[m.file])+'" alt="ملصق"></button>':urls[m.file]?'<a href="'+e(urls[m.file])+'" target="_blank" rel="noopener"><img src="'+e(urls[m.file])+'" alt="'+e(m.fname)+'"></a>':m.file?b('file','📎 '+e(m.fname),e(m.file)):'')+e(st?m.body.slice(3):m.body)+'<small class="tm">'+dt.toLocaleTimeString('ar',{hour:'numeric',minute:'2-digit'})+''+(m.edited?' · معدّلة':'')+ticks(m)+(P.stars[m.id]?' ★':'')+(m.pinned?' 📌':'')+'</small>'+reacts(m)+'</div>'}).join('')||'<div class="day">ابدئي المحادثة</div>';
 if(!document.hidden)d.forEach(function(m){if(m.sender==o)setSeen(o,m.id)});
 LS=document.hidden?{}:{k:uid+o,sig:sig,t:Date.now()};
 markRead(o,d).catch(function(x){console.warn(x)});
 if(l._h!==h){if(d.length&&l._last!==d[d.length-1].id&&d[d.length-1].sender==o)showTyping(false);var ty=$('sf-typing');l._h=h;l.innerHTML=h;drawPend();if(ty)l.appendChild(ty);var near=l._last!==(d.length&&d[d.length-1].id);l._last=d.length&&d[d.length-1].id;if(near)l.scrollTop=l.scrollHeight}MC[uid+o]={h:l._h,last:l._last};}
var pend=[],queue=Promise.resolve(),pendUid=null;
/* غير المرسلة تبقى بصح واحدة، محفوظة على الجهاز حتى تُرسل */
function savePend(){try{localStorage.setItem('sf-pend-'+uid,JSON.stringify(pend.map(function(p){return{m:p.m,t:p.t}})))}catch(x){}}
function loadPend(){if(pendUid===uid)return;pendUid=uid;try{pend=(JSON.parse(localStorage.getItem('sf-pend-'+uid))||[]).map(function(x){return{m:x.m||x,t:x.t,fail:true}})}catch(x){pend=[]}}
function drawPend(){loadPend();var l=$('sf-l');if(!l)return;l.querySelectorAll('.pd').forEach(function(x){x.remove()});pend.forEach(function(p){if(p.m.receiver!==chat||(!p.fail&&p.t&&(P.msgs||[]).some(function(x){return x.sender===uid&&x.body===p.m.body&&Date.parse(x.created_at)>p.t-5000})))return;var el=document.createElement('div');el.className='m me pd'+(p.fail?' fail':'');el.textContent=p.m.body;var s=document.createElement('small');s.className='tm';s.textContent=(p.fail?'لم تُرسل · اضغط لإعادة المحاولة ':'')+'✓';el.appendChild(s);l.appendChild(el)})}
/* هل وصلت فعلاً رغم انقطاع الرد؟ */
async function arrived(p){if(!p.t)return false;var r=await SB.from('messages').select('body,created_at').eq('sender',uid).eq('receiver',p.m.receiver).order('id',{ascending:false}).limit(20);if(r.error)throw r.error;
 return(r.data||[]).some(function(x){return x.body===p.m.body&&Date.parse(x.created_at)>p.t-60000})}
function push(p){var again=p.fail;p.fail=false;queue=queue.then(async function(){var who=uid;if(!CU||CU.id!==who||pend.indexOf(p)<0)return;
 try{if(!again||!await arrived(p)){var r=await SB.from('messages').insert(p.m);if(r.error)throw r.error}say('');pend.splice(pend.indexOf(p),1);savePend();await load().catch(function(){})}catch(x){console.warn(x);p.fail=true}drawPend()})}
function retry(){if(!CU)return;loadPend();pend.filter(function(p){return p.fail}).forEach(push);drawPend()}
window.addEventListener('online',retry);
/* إرسال فوري: تظهر الرسالة حالاً وتُحفظ في الخلفية بالترتيب */
function quick(body){var d=$('sf-d').value,m={receiver:chat,body:body};if(P.reply)m.reply_to=P.reply;if(d)m.open_at=new Date(d).toISOString();
loadPend();if(pend.some(function(q){return !q.fail&&q.m.receiver===m.receiver&&q.m.body===m.body})){$('sf-t').value='';return}var p={m:m,t:Date.now()};pend.push(p);savePend();$('sf-t').value='';$('sf-d').value='';$('sf-ex').hidden=true;P.reply=null;bar('');say('');sendTyping(false);push(p);drawPend();var l=$('sf-l');l.scrollTop=l.scrollHeight}
/* يسأل عامل الخدمة: أي محادثة مفتوحة الآن؟ */
if(navigator.serviceWorker){navigator.serviceWorker.addEventListener('message',function(ev){if(ev.data&&ev.data.askChat&&ev.ports[0])ev.ports[0].postMessage(!document.hidden&&box&&chat?{id:chat,name:P.n}:null)});navigator.serviceWorker.startMessages()}
/* نُبلغ الخادم بالمحادثة المفتوحة حتى لا يرسل إشعاراتها */
var acPeer=null,acAt=0,acQ=Promise.resolve();
function activeChat(){if(!CU||!uid)return;var p=!document.hidden&&box&&chat?chat:null;if(p===acPeer&&(!p||Date.now()-acAt<20000))return;var old=acPeer;acPeer=p;acAt=Date.now();
acQ=acQ.then(async function(){var r=p?await SB.from('active_chat').upsert({user_id:uid,peer:p}):await SB.from('active_chat').delete().eq('user_id',uid).eq('peer',old);if(r.error){console.warn(r.error);acAt=0}}).catch(function(x){console.warn(x);acAt=0})}
setInterval(activeChat,1000);document.addEventListener('visibilitychange',activeChat);addEventListener('pagehide',activeChat);
/* المحادثة الجانبية على الآيباد واللابتوب */
function applySide(){var on=false;try{on=!!box&&box.classList.contains('chat')&&innerWidth>=700&&localStorage.getItem('sf-side')=='1'}catch(x){}if(box)box.classList.toggle('side',on);document.body.classList.toggle('sf-side',on);if(typeof fit=='function'&&box)fit()}
addEventListener('resize',applySide);
var sideCss=document.createElement('style');sideCss.textContent=`#sf.chat header .sdb{display:none;flex:none;background:none;border:0;font-size:1.3em;color:inherit;cursor:pointer}
@media(min-width:700px){#sf.chat header .sdb{display:block}
#sf.side{right:auto;width:min(380px,45vw);border-right:1px solid var(--bd,#8884);box-shadow:4px 0 18px #0002}
body.sf-side{padding-left:min(380px,45vw)!important;box-sizing:border-box}}`;document.head.appendChild(sideCss);
/* المحادثة الجانبية: اسحبي شريطها العلوي إلى اليمين أو اليسار */
function dockRight(){try{return localStorage.getItem('sf-dockr')=='1'}catch(x){return false}}
document.body.classList.toggle('sf-dockr',dockRight());
sideCss.textContent+=`@media(min-width:700px){
#sf.chat.side header,#cm-layer .shade.dock .shh{touch-action:none;cursor:grab;user-select:none;-webkit-user-select:none}
body.sf-dockr #sf.side{right:0;left:auto;border-right:0;border-left:1px solid var(--bd,#8884);box-shadow:-4px 0 18px #0002}
body.sf-dockr.sf-side{padding-left:0!important;padding-right:min(380px,45vw)!important}
body:has(#cm-layer .shade.dock){padding-left:min(380px,45vw)!important;box-sizing:border-box}
body.sf-dockr:has(#cm-layer .shade.dock){padding-left:0!important;padding-right:min(380px,45vw)!important}
body:has(#cm-layer .shade.dock) :is(.main,#v,#cm-root){min-width:0!important}
body.sf-side .main,body.sf-side #v{min-width:0!important}
body.sf-dockr #cm-layer .shade.dock{right:0;left:auto}
body.sf-dockr #cm-layer .shade.dock .sheet{box-shadow:-4px 0 18px #0002}}`;
(function(){var d=null;
document.addEventListener('pointerdown',function(ev){d=null;if(innerWidth<700||!ev.target.closest||ev.target.closest('button:not(.who),input,label,a'))return;
 var h=ev.target.closest('#sf.chat.side header,#cm-layer .shade.dock .shh');if(!h)return;var el=h.closest('.sheet')||h.closest('#sf');d={el:el,x:ev.clientX,id:ev.pointerId}},true);
document.addEventListener('pointermove',function(ev){if(d&&ev.pointerId===d.id)d.el.style.transform='translateX('+(ev.clientX-d.x)+'px)'},true);
function drop(ev){if(!d||ev.pointerId!==d.id)return;var el=d.el,dx=ev.clientX-d.x;d=null;el.style.transform='';if(ev.type!='pointerup'||Math.abs(dx)<60)return;eatTap=Date.now()+400;
 var right=dx>0;try{localStorage.setItem('sf-dockr',right?'1':'')}catch(x){}document.body.classList.toggle('sf-dockr',right)}
document.addEventListener('pointerup',drop,true);document.addEventListener('pointercancel',drop,true)})();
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
var sending=false;
async function send(body,f,asSticker){if(sending)return;sending=true;try{await send1(body,f,asSticker)}finally{sending=false}}
async function send1(body,f,asSticker){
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
  $('sf-r').innerHTML=found.map(function(x){return'<div class="r"><span class="a" data-av="'+x.id+'">'+e(x.name.charAt(0))+'</span><span class="n">'+e(x.name)+'<small dir="ltr">@'+e(x.username)+'</small></span>'+b('add','طلب صداقة',x.id,1)+'</div>'}).join('')||'لا نتائج';return}
 if(a=='add'){var r2=await SB.from('friends').insert({a:uid,b:id});if(r2.error&&r2.error.code=='23505')return say('يوجد طلب أو صداقة بينكما مسبقاً');ok(r2);return home()}
 if(a=='acc'){ok(await SB.from('friends').update({status:'accepted'}).eq('a',id).eq('b',uid));return home()}
 if(a=='del'){ok(await SB.from('friends').delete().or('and(a.eq.'+uid+',b.eq.'+id+'),and(a.eq.'+id+',b.eq.'+uid+')'));return home()}
 if(a=='chat'){chat=id;var r=t.closest('.r');P={n:r.querySelector('.n').firstChild.textContent,un:r.querySelector('.n small').textContent,live:!!r.querySelector('.a.on')};return await openChat()}
 if(a=='info')return await info();
 if(a=='toc')return await openChat();if(a=='rx'){var q=id.split(':');bar('');return await react(q[0],q[1])}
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
 bar('<span class="rxp">'+RX.map(function(k){return b('rx',k,id+':'+k)}).join('')+'<input id="sf-emo" data-id="'+id+'" maxlength="16" placeholder="＋" aria-label="إيموجي آخر"></span>'+b('rep','↩ رد',id)+b('fw','↪ توجيه',id)+(m.body&&!st?b('copy','⧉ نسخ',id):'')+b('pin',m.pinned?'📌 إلغاء التثبيت':'📌 تثبيت',id)+(m.sender==uid&&m.body&&!st?b('edit','✎ تعديل',id):'')+b('star',(P.stars||{})[id]?'☆ إزالة النجمة':'★ نجمة',id)+b('noact','✕'))}
/* إيماءات المحادثة: سحب الرسالة لليسار = رد، وسحب الشاشة لليمين = رجوع */
var eatTap=0;
function still(el){if(el){el.style.transition='';el.style.transform='';el.classList.remove('rp');el.style.removeProperty('--p')}}
function canScroll(el,dy){for(;el&&el!==box.parentNode;el=el.parentElement){var room=el.scrollHeight-el.clientHeight;
  if(room>1&&/auto|scroll/.test(getComputedStyle(el).overflowY)&&(dy>0?el.scrollTop>0:el.scrollTop<room-1))return true}return false}
document.addEventListener('touchstart',function(ev){clearTimeout(press);g=null;if(!box||!box.contains(ev.target)||ev.touches.length!=1)return;
 if(box.classList.contains('cm')||(box.classList.contains('side')&&ev.target.closest('header')))return;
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
function fit(){var v=window.visualViewport;document.documentElement.classList.toggle('sf-open',!!box&&!box.classList.contains('side'));document.documentElement.classList.toggle('sf-kb',!!v&&kbOpen(v)&&box.classList.contains('chat')&&!box.classList.contains('side'));if(!box||!v)return;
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
look.textContent+=`
#sf #sf-l .m{position:relative;touch-action:manipulation}
#sf .tk{margin-inline-start:6px;letter-spacing:-3px;padding-right:3px;color:var(--mut,#777);direction:ltr;display:inline-block}#sf .tk.rd{color:#1e90ff}
#sf .rx{position:absolute;bottom:-11px;inset-inline-end:10px;background:var(--card,#fff);border:1px solid var(--bd,#8883);border-radius:999px;padding:0 6px;font-size:.85rem;line-height:1.6;cursor:pointer;white-space:nowrap}
#sf #sf-l .m:has(.rx){margin-bottom:16px}
#sf .rxp{display:flex;flex-basis:100%;justify-content:center;align-items:center;gap:2px}#sf .rxp button{border:0;background:none;font-size:1.5rem;padding:2px 5px;margin:0}
#sf .rxp input{width:40px;height:36px;margin:0;padding:0;text-align:center;border-radius:50%}
#sf .pd.fail{cursor:pointer}
#sf #sf-typing{color:var(--mut,#777);font-size:.85em;flex:none}#sf-typing i{display:inline-block;width:6px;height:6px;margin-inline-start:4px;border-radius:50%;background:currentColor;animation:sf-dot 1.2s infinite ease-in-out}#sf-typing i:nth-child(2){animation-delay:.2s}#sf-typing i:nth-child(3){animation-delay:.4s}
@keyframes sf-dot{0%,60%,100%{transform:translateY(0);opacity:.35}30%{transform:translateY(-5px);opacity:1}}`;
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
function boardLink(){var m=location.hash.match(/^#board=([0-9a-f-]{36})$/i);if(!m)return;try{localStorage.setItem('cm-join',m[1])}catch(x){}history.replaceState(null,'',location.pathname+location.search);setTimeout(showGroups,1500)}
boardLink();window.addEventListener('hashchange',boardLink);
})();
