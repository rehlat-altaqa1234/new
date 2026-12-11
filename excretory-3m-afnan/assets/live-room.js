/* غرفة الحصة الحية: تبادل الرسائل بين لوحة المعلمة وآيبادات المجموعات (بدون تسجيل) */
const ROOM={
  prefix:'afnan-exc-',
  topic(code){return this.prefix+String(code).trim()},
  async send(code,msg){try{await fetch('https://ntfy.sh/'+this.topic(code),{method:'POST',body:JSON.stringify(msg)});return true}catch(e){return false}},
  async history(code,since='3h'){try{const r=await fetch(`https://ntfy.sh/${this.topic(code)}/json?poll=1&since=${since}`);const t=await r.text();
      return t.split('\n').filter(Boolean).map(l=>{try{const o=JSON.parse(l);return o.event==='message'?Object.assign(JSON.parse(o.message),{_time:o.time}):null}catch(e){return null}}).filter(Boolean)}catch(e){return []}},
  listen(code,onMsg,onState){let es;const open=()=>{es=new EventSource(`https://ntfy.sh/${this.topic(code)}/sse`);
      es.onopen=()=>onState&&onState(true);es.onerror=()=>{onState&&onState(false)};
      es.onmessage=e=>{try{const o=JSON.parse(e.data);if(o.event==='message')onMsg(JSON.parse(o.message))}catch(err){}}};open();return ()=>es&&es.close()}
};
const GROUPS=[{id:'K',n:'مجموعة الكلية',c:'#B03A2E'},{id:'N',n:'مجموعة النيفرون',c:'#D4A72C'},{id:'U',n:'مجموعة الحالب',c:'#8E44AD'},{id:'B',n:'مجموعة المثانة',c:'#E67E22'},{id:'S',n:'مجموعة الجلد',c:'#2E9E5B'},{id:'L',n:'مجموعة الرئة',c:'#2F6FD6'}];
const QS=[
 {"m": "s4_06", "q": "هذان العضوان على شكل حبّة الفاصولياء يرشّحان الدم. ما هما؟", "o": ["الرئتان", "الكليتان", "المثانتان", "الحالبان"], "a": 1, "why": "يمرّ الدم كله عبرهما في نحو 5 دقائق."},
 {"m": "s4_07", "q": "في كل كلية أكثر من مليون من هذه الوحدات الأنبوبية. ماذا تُسمّى؟", "o": ["الخملات", "النيفرونات", "الحويصلات", "الشعيرات"], "a": 1, "why": "النيفرون وحدة الترشيح."},
 {"m": "s4_09", "q": "هذان الأنبوبان ينقلان البول من الكليتين. إلى أين؟", "o": ["الإحليل", "المثانة", "المعدة", "الوريد"], "a": 1, "why": "المثانة تخزّن البول."},
 {"m": "s4_08", "q": "هذا العضو العضلي المرن يخزّن البول. كم يتسع؟", "o": ["50 مل", "400 – 600 مل", "2 لتر", "10 مل"], "a": 1, "why": "ثم يخرج البول عبر الإحليل."},
 {"m": "s2_16", "q": "في الترشيح الأول يبقى في الدم ولا يُرشَّح:", "o": ["الماء", "السكر", "البروتينات وخلايا الدم", "الأملاح"], "a": 2, "why": "والماء والسكر والأملاح والفضلات تُرشَّح."},
 {"m": "s2_20", "q": "عند العمل في حرارة عالية يزيد فقد الماء عن طريق:", "o": ["البول", "الجلد (العرق)", "البراز", "الكليتين"], "a": 1, "why": "فتقل كمية البول."}];
function scoreOf(ok,sec){return ok?10+Math.max(0,5-Math.floor(sec/6)):0}
