window.LAB={slug:"science",chapter:1,chapterName:"الأول: طبيعة العلم",lesson:"العلم وعملياته",title:"مختبر الجاذبية والفرضيات",icon:"✏️",
exps:[
{id:"drop",kind:"launch",emoji:"✏️",title:"لاحظي كيف تسرّع الجاذبية الأجسام",
 goal:"تلاحظين سقوط الأجسام بتأثير الجاذبية، وتختبرين: هل يسقط الجسم الأثقل أسرع؟",
 question:"أيهما أسرع سقوطًا: القلم المنفرد أم القلمان المربوطان معًا؟",
 mats:[["✏️","ثلاثة أقلام متماثلة غير مبرية"],["🎗️","شريط لاصق"],["📏","مسطرة مترية"]],
 safety:["✏️ أبعدي الأقلام عن الوجه"],
 steps:["خذي ثلاثة أقلام متماثلة غير مبرية.","اربطي قلمين منها معًا.","ارفعي الأقلام كلها إلى الارتفاع نفسه، ثم اتركيها تسقط معًا، ولاحظي ما يحدث.","توقعي قبل السقوط، ثم قارني توقعك بالنتيجة."],
 table:{cols:["المحاولة","توقعي","النتيجة"]},
 sim(el,api){let guess=null,trial=0;
  const draw=(t)=>{const y=20+Math.min(1,t)*150;let s=`<rect x="0" y="190" width="400" height="12" fill="#a1887f"/>`+T(330,24,"الارتفاع نفسه",13,"#8456cf")+`<line x1="40" y1="20" x2="360" y2="20" stroke="#d1c4e9" stroke-dasharray="5 5"/>`;
   s+=`<g transform="translate(120,${y})"><rect x="-4" y="0" width="8" height="40" rx="2" fill="#ffca28" stroke="${OL}" stroke-width="1.6"/></g>`+T(120,y-6,"قلم منفرد",11);
   s+=`<g transform="translate(260,${y})"><rect x="-9" y="0" width="8" height="40" rx="2" fill="#ffca28" stroke="${OL}" stroke-width="1.6"/><rect x="1" y="0" width="8" height="40" rx="2" fill="#ffca28" stroke="${OL}" stroke-width="1.6"/><rect x="-10" y="16" width="20" height="6" fill="#e46aa0"/></g>`+T(260,y-6,"قلمان مربوطان",11);
   return svg(400,205,s)};
  el.innerHTML=`<div id="v"></div><div class="ctrl"><b>توقعي:</b><button class="btn ghost" data-g="1">المنفرد أسرع</button><button class="btn ghost" data-g="2">المربوطان أسرع</button><button class="btn ghost" data-g="0">يصلان معًا</button></div><div class="ctrl"><button class="btn pink" id="go" disabled>⬇ اتركي الأقلام تسقط</button></div>`;
  const v=el.querySelector("#v");v.innerHTML=draw(0);const G={1:"المنفرد أسرع",2:"المربوطان أسرع",0:"يصلان معًا"};
  el.querySelectorAll("[data-g]").forEach(b=>b.onclick=()=>{guess=b.dataset.g;el.querySelector("#go").disabled=false;api.note("توقعك: "+G[guess]+" — اتركي الأقلام الآن")});
  el.querySelector("#go").onclick=async()=>{el.querySelector("#go").disabled=true;for(let t=0;t<=1.0001;t+=.1){v.innerHTML=draw(t);await sleep(60)}trial++;api.row([trial,G[guess],"وصلت الأقلام إلى الأرض معًا"]);api.note(guess==="0"?"✓ توقعك صحيح! وصلت معًا":"🤔 لاحظي: وصلت الأقلام معًا رغم اختلاف الكتلة");if(trial>=2)api.done();else api.note("كرري المحاولة مرة أخرى للتأكد 🔁")}},
 hint:"اختاري توقعك أولًا، ثم أسقطي الأقلام، وكرري المحاولة مرتين.",
 qs:[["أي الأقلام وصل إلى الأرض أولًا؟",["وصلت معًا تقريبًا","القلم المنفرد","القلمان المربوطان","لم تسقط"],"الجاذبية تسرّع الأجسام بالمعدل نفسه إذا أهملنا مقاومة الهواء."],
  ["لماذا استعملنا أقلامًا متماثلة؟",["لتكون الكتلة هي العامل الوحيد المختلف","لأنها أجمل","لأنها أرخص","لا يهم"],"نثبّت العوامل الأخرى."],
  ["لماذا كررنا المحاولة؟",["للتأكد من صحة النتائج","لتغيير النتيجة","لإضاعة الوقت","لأن الأولى ممنوعة"],"التكرار يزيد الثقة بالنتائج."]],
 conclusion:"تسحب الجاذبية الأجسام نحو الأرض وتسرّعها بالمعدل نفسه تقريبًا مهما اختلفت كتلتها، إذا أهملنا مقاومة الهواء."},
{id:"cans",kind:"lab",emoji:"🥤",title:"تكوين فرضية",
 goal:"تكوّنين فرضية حول سبب طفو علبة وغوص أخرى، ثم تختبرينها.",
 question:"لماذا تطفو علبة المشروب الخالي من السكر وتغوص العلبة المحلاة؟",
 mats:[["🪣","وعاء كبير فيه ماء"],["🥤","علبة مشروب محلى بالسكر"],["🥤","علبة مشروب خالٍ من السكر"],["⚖️","ميزان"]],
 safety:["💧 جففي ما ينسكب من الماء"],
 steps:["املئي وعاءً كبيرًا بالماء.","ضعي فيه علبة مغلقة من مشروب يحتوي على سكر، وعلبة أخرى مماثلة دون سكر، ولاحظي ما يحدث.","اكتبي فرضيات محتملة لتفسير ما لاحظتِ.","اختبري فرضيتك بقياس كتلة العلبتين."],
 table:{cols:["العلبة","طفت أم غاصت؟","الكتلة"]},
 sim(el,api){let stage=0;
  const draw=()=>{let s=`<rect x="40" y="70" width="320" height="130" rx="10" fill="#b3e5fc" stroke="${OL}" stroke-width="3"/>`;
   const can=(x,y,c,t)=>`<rect x="${x-18}" y="${y}" width="36" height="56" rx="6" fill="${c}" stroke="${OL}" stroke-width="2.4"/>`+T(x,y+34,t,10,"#fff");
   if(stage>=1){s+=can(130,140,"#c62828","محلى")+can(270,50,"#90a4ae","بلا سكر")}else s+=can(130,10,"#c62828","محلى")+can(270,10,"#90a4ae","بلا سكر");
   if(stage>=2)s+=`<rect x="92" y="96" width="76" height="26" rx="8" fill="#fff" stroke="${OL}" stroke-width="2"/><rect x="232" y="16" width="76" height="26" rx="8" fill="#fff" stroke="${OL}" stroke-width="2"/>`+T(130,114,"355 جم",13,"#c62828")+T(270,34,"340 جم",13,"#546e7a");
   return svg(400,205,s)};
  el.innerHTML=`<div id="v"></div><div class="ctrl"><button class="btn" id="put">⬇ ضعي العلبتين في الماء</button></div><div class="ctrl" id="hyp" style="display:none"><b>فرضيتك:</b><button class="btn ghost" data-h="ok">السكر يزيد كتلة العلبة المحلاة</button><button class="btn ghost" data-h="x">لون العلبة هو السبب</button><button class="btn ghost" data-h="y">العلبة الطافية فارغة</button></div><div class="ctrl"><button class="btn sun" id="w" disabled>⚖️ قيسي الكتلتين</button></div>`;
  const v=el.querySelector("#v");v.innerHTML=draw();
  el.querySelector("#put").onclick=()=>{stage=1;v.innerHTML=draw();el.querySelector("#put").disabled=true;el.querySelector("#hyp").style.display="flex";api.note("العلبة المحلاة غاصت، والخالية من السكر طفت! كوّني فرضية 💡")};
  el.querySelectorAll("[data-h]").forEach(b=>b.onclick=()=>{if(b.dataset.h==="ok"){api.ok();api.note("فرضية قابلة للاختبار ✓ اختبريها بالميزان");el.querySelector("#w").disabled=false}else{api.no();api.note("هذه الفرضية لا تفسر الملاحظة جيدًا؛ فالعلبتان مغلقتان ومتماثلتان")}});
  el.querySelector("#w").onclick=()=>{stage=2;v.innerHTML=draw();api.setRows([["المحلاة بالسكر","غاصت","355 جم"],["الخالية من السكر","طفت","340 جم"]]);api.note("✓ النتائج تؤيد فرضيتك: السكر المذاب يزيد الكتلة والكثافة");api.done()}},
 hint:"ضعي العلبتين، ثم اختاري فرضية واختبريها.",
 qs:[["الفرضية هي:",["تفسير محتمل يمكن اختباره","نتيجة مؤكدة","قانون علمي","رأي شخصي"],"تُختبر بالتجربة."],
  ["لماذا غاصت العلبة المحلاة؟",["لأن السكر المذاب زاد كتلتها وكثافتها","لأن لونها أحمر","لأنها أكبر","لأنها مفتوحة"],"كثافتها أصبحت أكبر من كثافة الماء."],
  ["إذا لم تؤيد النتائج فرضيتك فإنك:",["تكوّنين فرضية جديدة وتختبرينها","تغيّرين البيانات","تتوقفين","تخفين النتائج"],"هكذا يعمل العلماء."]],
 conclusion:"يكوّن العلماء فرضيات قابلة للاختبار لتفسير ملاحظاتهم، ثم يجرون التجارب ويجمعون البيانات ليقرروا هل تؤيد النتائج الفرضية أم لا."}
]};
