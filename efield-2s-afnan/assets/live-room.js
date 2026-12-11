/* غرفة الحصة الحية: تبادل الرسائل بين لوحة المعلمة وآيبادات المجموعات (بدون تسجيل) */
const ROOM={
  prefix:'afnan-efd-',
  topic(code){return this.prefix+String(code).trim()},
  async send(code,msg){try{await fetch('https://ntfy.sh/'+this.topic(code),{method:'POST',body:JSON.stringify(msg)});return true}catch(e){return false}},
  async history(code,since='3h'){try{const r=await fetch(`https://ntfy.sh/${this.topic(code)}/json?poll=1&since=${since}`);const t=await r.text();
      return t.split('\n').filter(Boolean).map(l=>{try{const o=JSON.parse(l);return o.event==='message'?Object.assign(JSON.parse(o.message),{_time:o.time}):null}catch(e){return null}}).filter(Boolean)}catch(e){return []}},
  listen(code,onMsg,onState){let es;const open=()=>{es=new EventSource(`https://ntfy.sh/${this.topic(code)}/sse`);
      es.onopen=()=>onState&&onState(true);es.onerror=()=>{onState&&onState(false)};
      es.onmessage=e=>{try{const o=JSON.parse(e.data);if(o.event==='message')onMsg(JSON.parse(o.message))}catch(err){}}};open();return ()=>es&&es.close()}
};
const GROUPS=[{id:'P',n:'مجموعة الموجبة',c:'#B03A2E'},{id:'N',n:'مجموعة السالبة',c:'#2F6FD6'},{id:'F',n:'مجموعة فاراداي',c:'#8E44AD'},{id:'C',n:'مجموعة كولوم',c:'#E67E22'},{id:'L',n:'مجموعة الخطوط',c:'#2E9E5B'},{id:'V',n:'مجموعة فان دي جراف',c:'#D4A72C'}];
const QS=[
 {"m": "s6_rad_p", "q": "حول هذه الشحنة الموجبة تتجه خطوط المجال:", "o": ["نحوها", "مبتعدة عنها", "دائرية", "لا توجد خطوط"], "a": 1, "why": "تنتشر شعاعيًا إلى الخارج."},
 {"m": "s6_eq_b", "q": "هذه العلاقة تحسب:", "o": ["القوة", "شدة المجال الكهربائي", "الشحنة", "المسافة"], "a": 1, "why": "E = F/q′ ووحدتها N/C."},
 {"m": "s6_gauge", "q": "وحدة قياس ما يقيسه هذا المقياس (E):", "o": ["N/C", "C", "N", "J"], "a": 0, "why": "نيوتن لكل كولوم."},
 {"m": "s6_dipole_b", "q": "في هذا النمط تخرج الخطوط من:", "o": ["السالبة", "الموجبة", "المنتصف", "لا تخرج"], "a": 1, "why": "وتدخل في السالبة."},
 {"m": "s6_uniform", "q": "المجال بين لوحين متوازيين مشحونين يكون:", "o": ["منعدمًا", "منتظمًا", "دائريًا", "متقاطعًا"], "a": 1, "why": "خطوطه متوازية ومتساوية التباعد."},
 {"m": "s6_sphere_ch", "q": "يجمع مولّد فان دي جراف الشحنات على:", "o": ["القاعدة", "الحزام فقط", "القبة الفلزية", "الأرض"], "a": 2, "why": "وينقلها إليها حزام متحرك."}];
function scoreOf(ok,sec){return ok?10+Math.max(0,5-Math.floor(sec/6)):0}
