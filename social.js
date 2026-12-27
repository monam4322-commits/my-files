/* أصدقاء بوصلتي: حساب، بحث، طلبات، محادثة، ملفات، رسائل مستقبلية، اتصال */
(function(){
var chat=null,me=null,timer,box,uid;
var css=document.createElement('style');
css.textContent='#sf-b{position:fixed;left:12px;bottom:calc(84px + env(safe-area-inset-bottom));z-index:9000;width:48px;height:48px;border-radius:50%;border:0;font-size:22px;background:#6b5b95;color:#fff}#sf{position:fixed;inset:0;z-index:9001;overflow:auto;background:Canvas;color:CanvasText;color-scheme:light dark;padding:calc(12px + env(safe-area-inset-top)) 14px calc(20px + env(safe-area-inset-bottom));direction:rtl}#sf input{display:block;width:100%;box-sizing:border-box;margin:6px 0;padding:10px;font-size:16px}#sf button{padding:8px 12px;margin:3px;border-radius:10px}#sf .r{display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #8884;padding:6px 0}#sf .g{color:#2a9d5c}#sf .m{padding:8px 12px;margin:6px 0;border-radius:12px;background:#8882;width:fit-content;max-width:85%;white-space:pre-wrap;overflow-wrap:anywhere}#sf .me{margin-inline-start:auto;background:#6b5b9544}';
document.head.appendChild(css);
var btn=document.createElement('button');btn.id='sf-b';btn.textContent='👥';btn.setAttribute('aria-label','الأصدقاء');btn.onclick=open;document.body.appendChild(btn);
function $(i){return document.getElementById(i)}
function e(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return'&#'+c.charCodeAt(0)+';'})}
function b(a,t,id){return'<button data-s="'+a+'" data-id="'+(id||'')+'">'+t+'</button>'}
function say(t){var m=$('sf-m');if(m)m.textContent=t}
function ok(r){if(r.error){say('خطأ: '+r.error.message);throw r.error}return r.data}
function head(t){return b('x','✕ إغلاق')+'<h2>'+t+'</h2><div id="sf-m" role="status"></div>'}
function open(){if(!box){box=document.createElement('div');box.id='sf';document.body.appendChild(box);box.onclick=click}chat=null;home()}
function close(){clearInterval(timer);if(box)box.remove();box=null;chat=null}
function auth(){box.innerHTML=head('إنشاء حساب')+'<input id="sf-n" placeholder="اسمك (يظهر في البحث)" maxlength="40"><input id="sf-e" type="email" dir="ltr" placeholder="البريد الإلكتروني"><input id="sf-p" type="password" dir="ltr" autocomplete="new-password" placeholder="كلمة المرور (8 أحرف على الأقل)"><input id="sf-p2" type="password" dir="ltr" autocomplete="new-password" placeholder="تأكيد كلمة المرور">'+b('up','إنشاء الحساب')+'<hr><p>لديك حساب؟</p>'+b('login','تسجيل الدخول من الإعدادات')}
async function home(){
 if(!SB)return box.innerHTML=head('تعذّر الاتصال');
 if(!CU)return auth();
 box.innerHTML=head('الأصدقاء')+'…';uid=CU.id;
 me=ok(await SB.from('profiles').select('*').eq('id',uid).single());
 var f=ok(await SB.from('friends').select('*')),ids=f.map(function(x){return x.a==uid?x.b:x.a});
 var p=ids.length?ok(await SB.from('profiles').select('id,name').in('id',ids)):[];
 var on=ids.length?ok(await SB.from('presence').select('*').in('id',ids)):[];
 if(!box||chat)return;
 var rows=f.map(function(x){var o=x.a==uid?x.b:x.a,n=e((p.find(function(q){return q.id==o})||{}).name),live=on.some(function(q){return q.id==o&&Date.now()-Date.parse(q.last_seen)<75000});
  var act=x.status=='accepted'?b('chat','مراسلة',o)+b('del','حذف',o):x.b==uid?'طلب صداقة '+b('acc','قبول',o)+b('del','رفض',o):'بانتظار الموافقة '+b('del','إلغاء',o);
  return'<div class="r"><span>'+n+(live?' <b class="g">● متصل</b>':'')+'</span><span>'+act+'</span></div>'}).join('');
 box.innerHTML=head('الأصدقاء')+'<input id="sf-n" value="'+e(me.name)+'" maxlength="40">'+b('name','حفظ اسمي')+b('vis',me.show_online?'🟢 اتصالي ظاهر للأصدقاء':'⚪ اتصالي مخفي')+b('inv','🔗 نسخ رابط الدعوة')+'<input id="sf-q" placeholder="ابحث باسم الشخص">'+b('find','بحث')+'<div id="sf-r"></div><h3>قائمتي</h3>'+(rows||'<p>لا أصدقاء بعد.</p>')}
async function load(){
 var o=chat;if(!o||!CU)return;
 var d=ok(await SB.from('messages').select('*').or('and(sender.eq.'+uid+',receiver.eq.'+o+'),and(sender.eq.'+o+',receiver.eq.'+uid+')').order('id',{ascending:false}).limit(100)).reverse();
 var l=$('sf-l');if(!l||chat!=o)return;var h=d.map(function(m){return'<div class="m'+(m.sender==uid?' me':'')+'">'+(Date.parse(m.open_at)>Date.now()?'⏳ تُفتح '+e(new Date(m.open_at).toLocaleString('ar'))+'\n':'')+e(m.body)+(m.file?b('file','📎 '+e(m.fname),e(m.file)):'')+'<br><small>'+new Date(m.created_at).toLocaleString('ar')+'</small></div>'}).join('');
 if(l._h!==h){l._h=h;l.innerHTML=h;box.scrollTop=box.scrollHeight}}
async function click(ev){
 var t=ev.target.closest('[data-s]');if(!t)return;var a=t.dataset.s,id=t.dataset.id;
 try{
 if(a=='x')return close();
 if(a=='login'){close();view='settings';render();return}
 if(a=='up'){var n=$('sf-n').value.trim(),em=$('sf-e').value.trim(),p=$('sf-p').value;
  if(!n||!em||p.length<8)return say('أكمل الاسم والبريد، وكلمة المرور 8 أحرف على الأقل.');
  if(p!==$('sf-p2').value)return say('كلمتا المرور غير متطابقتين.');
  t.disabled=true;var r=await SB.auth.signUp({email:em,password:p,options:{data:{name:n},emailRedirectTo:location.origin+location.pathname}});t.disabled=false;ok(r);
  return say(r.data.session?'تم إنشاء الحساب.':'أرسلنا رسالة تأكيد إلى بريدك. افتحها ثم سجّل الدخول.')}
 if(a=='name'){var v=$('sf-n').value.trim();if(v){ok(await SB.from('profiles').update({name:v}).eq('id',uid));say('تم الحفظ')}return}
 if(a=='vis'){ok(await SB.from('profiles').update({show_online:!me.show_online}).eq('id',uid));await beat();return home()}
 if(a=='inv'){var u=location.origin+location.pathname+'#join';try{await navigator.clipboard.writeText(u);say('نُسخ الرابط')}catch(x){say(u)}return}
 if(a=='find'){var q=$('sf-q').value.trim();if(q.length<2)return say('اكتب حرفين على الأقل');var s=ok(await SB.from('profiles').select('id,name').ilike('name','%'+q.replace(/[%_\\]/g,'\\$&')+'%').neq('id',uid).limit(20));
  $('sf-r').innerHTML=s.map(function(x){return'<div class="r"><span>'+e(x.name)+'</span>'+b('add','طلب صداقة',x.id)+'</div>'}).join('')||'لا نتائج';return}
 if(a=='add'){var r2=await SB.from('friends').insert({a:uid,b:id});if(r2.error&&r2.error.code=='23505')return say('يوجد طلب أو صداقة بينكما مسبقاً');ok(r2);return home()}
 if(a=='acc'){ok(await SB.from('friends').update({status:'accepted'}).eq('a',id).eq('b',uid));return home()}
 if(a=='del'){ok(await SB.from('friends').delete().or('and(a.eq.'+uid+',b.eq.'+id+'),and(a.eq.'+id+',b.eq.'+uid+')'));return home()}
 if(a=='chat'){chat=id;box.innerHTML=head('محادثة خاصة')+b('back','→ رجوع')+'<div id="sf-l"></div><input id="sf-t" placeholder="اكتب رسالتك" maxlength="4000"><input id="sf-f" type="file"><label>رسالة للمستقبل (اختياري)<input id="sf-d" type="datetime-local"></label>'+b('send','إرسال');await load();clearInterval(timer);timer=setInterval(function(){if(!document.hidden)load().catch(function(){})},5000);return}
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
document.addEventListener('click',function(ev){if(ev.target.closest('[data-a="su"]')){ev.stopPropagation();ev.preventDefault();open()}},true);
if(location.hash=='#join')setTimeout(open,1500);
})();
