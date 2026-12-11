/* غرفة الحصة الحية: تبادل الرسائل بين لوحة المعلمة وآيبادات المجموعات (بدون تسجيل) */
const ROOM={
  prefix:'afnan-dig-',
  topic(code){return this.prefix+String(code).trim()},
  async send(code,msg){try{await fetch('https://ntfy.sh/'+this.topic(code),{method:'POST',body:JSON.stringify(msg)});return true}catch(e){return false}},
  async history(code,since='3h'){try{const r=await fetch(`https://ntfy.sh/${this.topic(code)}/json?poll=1&since=${since}`);const t=await r.text();
      return t.split('\n').filter(Boolean).map(l=>{try{const o=JSON.parse(l);return o.event==='message'?Object.assign(JSON.parse(o.message),{_time:o.time}):null}catch(e){return null}}).filter(Boolean)}catch(e){return []}},
  listen(code,onMsg,onState){let es;const open=()=>{es=new EventSource(`https://ntfy.sh/${this.topic(code)}/sse`);
      es.onopen=()=>onState&&onState(true);es.onerror=()=>{onState&&onState(false)};
      es.onmessage=e=>{try{const o=JSON.parse(e.data);if(o.event==='message')onMsg(JSON.parse(o.message))}catch(err){}}};open();return ()=>es&&es.close()}
};
const GROUPS=[{id:'P',n:'مجموعة البروتينات',c:'#B4622E'},{id:'C',n:'مجموعة الكربوهيدرات',c:'#D4A72C'},{id:'F',n:'مجموعة الدهون',c:'#8E44AD'},{id:'V',n:'مجموعة الفيتامينات',c:'#2E9E5B'},{id:'M',n:'مجموعة الأملاح',c:'#5D6D7E'},{id:'W',n:'مجموعة الماء',c:'#2F6FD6'}];
const QS=[
 {"m": "s3_11", "q": "اللسان والأسنان أمامكِ يقطّعان الطعام ويخلطانه. ما نوع هذا الهضم؟", "o": ["ميكانيكي", "كيميائي", "امتصاص", "إخراج"], "a": 0, "why": "تقطيع الطعام وخلطه هضم ميكانيكي."},
 {"m": "s3_12", "q": "هذا الأنبوب العضلي ينقل الطعام بالحركة الدودية، ولا يحدث فيه هضم. ما هو؟", "o": ["المعدة", "المريء", "الأمعاء الدقيقة", "القصبة الهوائية"], "a": 1, "why": "طوله 25 سم تقريبًا."},
 {"m": "s3_13", "q": "يختلط فيه الطعام بحمض الهيدروكلوريك والإنزيمات فيتكوّن الكيموس. ما هو؟", "o": ["الكبد", "المعدة", "الفم", "الأمعاء الغليظة"], "a": 1, "why": "المعدة كيس عضلي يتمدد عند دخول الطعام."},
 {"m": "s1_06", "q": "الخملات التي تكتشفها الطالبة تزيد مساحة سطح الامتصاص في:", "o": ["المعدة", "المريء", "الأمعاء الدقيقة", "الفم"], "a": 2, "why": "ومنها تنتقل المواد الغذائية إلى الدم."},
 {"m": "s3_10", "q": "الحليب والجبن غنيان بملح معدني يبني العظام والأسنان. ما هو؟", "o": ["الحديد", "الكالسيوم", "اليود", "الصوديوم"], "a": 1, "why": "ويحتاج إلى فيتامين (د) لامتصاصه."},
 {"m": "s3_06", "q": "يشكّل نحو 70% من كتلة الجسم، ونحتاج إلى لترين منه يوميًا. ما هو؟", "o": ["البروتين", "الدهون", "الماء", "النشا"], "a": 2, "why": "تذوب فيه المواد الغذائية لتستفيد منها الخلايا."}];
function scoreOf(ok,sec){return ok?10+Math.max(0,5-Math.floor(sec/6)):0}
