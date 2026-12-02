window.LAB={slug:"machines",chapter:2,chapterName:"الثاني: الحركة والقوى والآلات البسيطة",lesson:"الشغل والآلات البسيطة",title:"مختبر الآلات البسيطة",icon:"⚙️",
exps:[
{id:"pulley",kind:"lab",emoji:"🛞",title:"ملاحظة الفائدة الآلية للبكرات",
 goal:"تلاحظين كيف يقلل لفّ الحبل حول عصوين (نظام بكرات) القوة اللازمة لتقريبهما.",
 question:"كيف يتغير تأثير الشد كلما زاد عدد لفات الحبل؟",
 mats:[["🧹","عصوا مكنسة"],["🪢","حبل طوله 3 أمتار"],["👭","زميلتان"]],
 safety:["🪢 لا تلفي الحبل حول اليدين","🧹 حافظي على مسافة آمنة"],
 steps:["اربطي الحبل في منتصف إحدى العصوين، وتمسك زميلتان بالعصوين أفقيًّا.","لُفّي الحبل حول العصوين أربع مرات مع المحافظة على مسافة بينهما.","اسحبي طرف الحبل بينما تحاول الزميلتان إبقاء العصوين متباعدتين، ولاحظي ما يحدث.","كرري التجربة بلفّ الحبل ثماني لفات."],
 table:{cols:["عدد اللفات","القوة التي تبذلينها","قوة تقريب العصوين","الفائدة الآلية"]},
 sim(el,api){let wraps=0;const done={};
  const draw=(pull)=>{const gap=pull?60:120;let s=`<rect x="40" y="${40}" width="420" height="12" rx="6" fill="#8d6e63" stroke="${OL}" stroke-width="2"/><rect x="40" y="${40+gap}" width="420" height="12" rx="6" fill="#8d6e63" stroke="${OL}" stroke-width="2"/>`;
   for(let k=0;k<wraps;k++){const x=200+k*14;s+=`<path d="M${x},46 L${x+7},${46+gap}" stroke="#ffb300" stroke-width="3"/>`}
   if(wraps)s+=`<path d="M${200+wraps*14},${46+gap} q30,20 60,30" stroke="#ffb300" stroke-width="3" fill="none"/>`+T(300,gap+100,"✋ 50 نيوتن",13,"#e53935");
   return svg(500,gap+120,s)};
  el.innerHTML=`<div id="v"></div><div class="ctrl"><button class="btn" data-w="4">🪢 لُفّي 4 لفات</button><button class="btn alt" data-w="8">🪢 لُفّي 8 لفات</button><button class="btn pink" id="pull" disabled>✋ اسحبي الحبل</button></div>`;
  const v=el.querySelector("#v");v.innerHTML=draw();
  el.querySelectorAll("[data-w]").forEach(b=>b.onclick=()=>{wraps=+b.dataset.w;v.innerHTML=draw();el.querySelector("#pull").disabled=false;api.note(wraps+" لفات — اسحبي الحبل")});
  el.querySelector("#pull").onclick=async()=>{v.innerHTML=draw(true);const out=50*wraps;done[wraps]=[wraps,"50 نيوتن",out+" نيوتن",wraps];api.setRows(Object.values(done));api.note(`انضمت العصوان رغم مقاومة زميلتيك! القوة الناتجة نحو ${out} نيوتن`);if(Object.keys(done).length===2)api.done()}},
 hint:"جرّبي 4 لفات ثم 8 لفات، واسحبي الحبل في كل مرة.",
 qs:[["ماذا يحدث كلما زاد عدد لفات الحبل؟",["تقل القوة اللازمة لتقريب العصوين (تزداد الفائدة الآلية)","تزداد القوة اللازمة","لا يتغير شيء","ينقطع الحبل"],"كل لفة تعمل كبكرة إضافية."],
  ["الفائدة الآلية تساوي:",["القوة الناتجة ÷ القوة المبذولة","القوة المبذولة ÷ الناتجة","الشغل × الزمن","المسافة × الزمن"],"تبين كم مرة تضاعفت القوة."],
  ["مقابل تقليل القوة اللازمة في نظام البكرات فإنك:",["تسحبين الحبل مسافة أطول","تبذلين شغلًا أقل","لا تبذلين شغلًا","تقصرين المسافة"],"الآلة لا توفر الشغل."]],
 conclusion:"يزيد نظام البكرات الفائدة الآلية كلما زاد عدد الحبال الداعمة، فتقل القوة اللازمة لكنك تسحبين الحبل مسافة أطول؛ فالآلة تسهّل العمل ولا توفر الشغل."},
{id:"lever",kind:"extra",emoji:"⚖️",title:"الرافعة ونقطة الارتكاز",
 goal:"تكتشفين أثر موقع نقطة الارتكاز في القوة اللازمة لرفع حمل بالرافعة.",
 question:"أين نضع نقطة الارتكاز لنرفع الحمل بأقل قوة؟",
 mats:[["📏","مسطرة خشبية"],["✏️","قلم (نقطة ارتكاز)"],["📚","كتاب (الحمل)"]],
 safety:[],
 steps:["ضعي القلم تحت المسطرة ليكون نقطة الارتكاز.","ضعي الكتاب على أحد طرفي المسطرة.","اضغطي على الطرف الآخر لرفع الكتاب، وغيّري موقع نقطة الارتكاز."],
 table:{cols:["موقع نقطة الارتكاز","القوة اللازمة"]},
 sim(el,api){const P={near:["قريبة من الحمل",15],mid:["في المنتصف",30],far:["بعيدة عن الحمل",60]};const done={};
  const draw=(k)=>{const fx={near:140,mid:250,far:360}[k||"mid"];let s=`<path d="M${fx},170 l-16,26 h32z" fill="#8d6e63" stroke="${OL}" stroke-width="2"/><rect x="60" y="160" width="380" height="10" rx="4" fill="#d7a86e" stroke="${OL}" stroke-width="2"/>`+box(64,128,56,32,"#42a5f5",4,2)+T(92,150,"الحمل",12,"#fff");
   if(k)s+=`<path d="M420,100 v50" stroke="#e53935" stroke-width="5"/><path d="M412,146 l8,14 l8,-14z" fill="#e53935"/>`+T(420,92,P[k][1]+" نيوتن",14,"#e53935");return svg(500,205,s)};
  el.innerHTML=`<div id="v"></div><div class="ctrl">${Object.entries(P).map(([k,v])=>`<button class="btn ghost" data-k="${k}">نقطة الارتكاز ${v[0]}</button>`).join("")}</div>`;const v=el.querySelector("#v");v.innerHTML=draw();
  el.querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>{const k=b.dataset.k;v.innerHTML=draw(k);done[k]=[P[k][0],P[k][1]+" نيوتن"];api.setRows(Object.values(done));if(Object.keys(done).length===3){api.note("كلما اقتربت نقطة الارتكاز من الحمل قلّت القوة اللازمة");api.done()}})},
 qs:[["تقل القوة اللازمة لرفع الحمل عندما تكون نقطة الارتكاز:",["قريبة من الحمل","بعيدة عن الحمل","في الطرف الذي تضغطين عليه","لا يهم موقعها"],"تزداد ذراع القوة."],
  ["من أمثلة الرافعة:",["المقص والعتلة ولعبة الميزان","البرغي","المنحدر","البكرة"],"قضيب يدور حول نقطة ارتكاز."]],
 conclusion:"الرافعة قضيب يدور حول نقطة ارتكاز، وكلما اقتربت نقطة الارتكاز من الحمل قلت القوة اللازمة لرفعه وزادت الفائدة الآلية."}
]};
