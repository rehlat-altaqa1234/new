window.LAB={slug:"volcanoes",chapter:2,chapterName:"الثاني: تغيرات الأرض",lesson:"البراكين",title:"مختبر البراكين",icon:"🌋",
exps:[
{id:"erupt",kind:"lab",emoji:"🌋",title:"نموذج للثوران البركاني",
 goal:"تعملين نموذجًا يبيّن دور الضغط في دفع الصهارة إلى سطح الأرض.",
 question:"ما القوى التي تدفع الصهارة إلى الخروج من البركان؟",
 mats:[["🍮","جيلاتين أحمر"],["🛍️","كيس بلاستيكي ذاتي الإحكام"],["📌","دبوس"]],
 safety:["📌 تعاملي مع الدبوس بحذر","🧤 نفّذي التجربة فوق صينية"],
 steps:["املئي الكيس البلاستيكي إلى نصفه بالجيلاتين الأحمر، ثم أغلقيه بإحكام.","اثقبي الكيس بالدبوس ثقبًا صغيرًا في أعلاه.","اضغطي على الكيس من أسفله ضغطًا متزايدًا، ولاحظي ما يحدث."],
 table:{cols:["جزء النموذج","يمثّل في البركان"]},
 sim(el,api){let p=0,er=false;
  const draw=()=>{let s=`<path d="M60,220 L200,${90-p*0.2} L300,${90-p*0.2} L440,220z" fill="#bcaaa4" stroke="${OL}" stroke-width="3"/>`;
   s+=`<path d="M120,220 q130,-${40+p*1.2} 260,0z" fill="#e53935" opacity=".9" stroke="${OL}" stroke-width="2"/>`;
   s+=`<rect x="243" y="${100-p*0.2}" width="14" height="${110}" fill="#ef5350" opacity="${p/100}"/>`;
   if(er){for(let i=0;i<9;i++)s+=`<circle cx="${250+Math.cos(i)*40*(1+i%3)}" cy="${60-i*5}" r="${7+i%3*3}" fill="#e53935" stroke="${OL}" stroke-width="1.5"/>`;s+=T(250,26,"ثوران! 🌋",20,"#c62828")}
   s+=`<rect x="20" y="20" width="22" height="200" rx="11" fill="#fff" stroke="${OL}" stroke-width="2"/><rect x="24" y="${216-p*1.92}" width="14" height="${p*1.92}" rx="7" fill="${p>80?"#e53935":"#ffb300"}"/>`+T(31,236,"الضغط",13);
   return svg(500,245,s)};
  el.innerHTML=`<div id="v"></div><div class="ctrl"><button class="btn pink" id="sq">✊ اضغطي على الكيس</button><button class="btn ghost" id="rs" disabled>↺ من جديد</button></div>`;
  const v=el.querySelector("#v");v.innerHTML=draw();
  el.querySelector("#sq").onclick=()=>{if(er)return;p=Math.min(100,p+20);if(p>=100){er=true;api.note("خرج الجيلاتين بقوة من الثقب! 🌋");api.setRows([["الجيلاتين","الصهارة"],["الكيس البلاستيكي","القشرة الأرضية"],["ثقب الدبوس","فوهة البركان"],["ضغط اليد","ضغط الغازات والصخور على الصهارة"]]);el.querySelector("#rs").disabled=false;api.done()}else api.note("الضغط يزداد… "+p+"%");v.innerHTML=draw()};
  el.querySelector("#rs").onclick=()=>{p=0;er=false;el.querySelector("#rs").disabled=true;v.innerHTML=draw();api.note("أعيدي المحاولة")}},
 hint:"اضغطي على الكيس عدة مرات حتى يرتفع الضغط.",
 qs:[["ماذا يمثل الجيلاتين في النموذج؟",["الصهارة","القشرة الأرضية","الغازات","الفوهة"],"الصهارة صخور منصهرة تحت سطح الأرض."],
  ["ماذا يمثل ثقب الدبوس؟",["فوهة البركان","الصهارة","الحمم الباردة","الرماد"],"تخرج منه الصهارة إلى السطح."],
  ["لماذا تندفع الصهارة إلى السطح؟",["لأنها أقل كثافة من الصخور المحيطة وتحتوي غازات مضغوطة","لأنها أثقل من الصخور","بسبب الرياح","بسبب المطر"],"الضغط وقلة الكثافة يدفعانها إلى أعلى."]],
 conclusion:"تتجمع الصهارة تحت سطح الأرض، ويزداد ضغط الغازات والصخور عليها، فتندفع عبر الشقوق والفوهة إلى السطح مسببة ثوران البركان."},
{id:"types",kind:"extra",emoji:"⛰️",title:"أشكال البراكين",
 goal:"تصنفين البراكين حسب شكلها وطريقة ثورانها.",
 question:"كيف تختلف أشكال البراكين؟",
 mats:[["🖼️","بطاقات صور البراكين"],["📓","دفتر العلوم"]],
 safety:[],
 steps:["اقرئي وصف كل بركان.","اختاري شكل البركان المناسب للوصف."],
 table:{cols:["الوصف","شكل البركان"]},
 sim(el,api){const C=[["قاعدته واسعة جدًّا وجوانبه قليلة الانحدار، تتدفق منه حمم سائلة بهدوء","البركان الدرعي"],["صغير شديد الانحدار، يتكوّن من قطع صخرية ورماد يتراكم حول الفوهة","البركان المخروطي (مخروط الرماد)"],["كبير يتكون من طبقات متبادلة من الحمم والرماد، وثورانه قد يكون عنيفًا","البركان المركب"]];
  const opts=C.map(c=>c[1]);let k=0;const r=()=>{if(k>=C.length){el.innerHTML=`<div style="text-align:center;font-size:44px">⛰️🌋🗻</div>`;api.done();return}
   el.innerHTML=`<div style="text-align:center;font-weight:800;font-size:18px;margin:8px">${C[k][0]}</div><div class="ctrl">${shuffle(opts).map(o=>`<button class="btn ghost" data-o="${o}">${o}</button>`).join("")}</div>`;
   el.querySelectorAll("[data-o]").forEach(b=>b.onclick=()=>{if(k>=C.length)return;if(b.dataset.o===C[k][1]){api.ok();api.row(C[k]);k++;setTimeout(r,400)}else{api.no();api.note("حاولي مرة أخرى")}})};r()},
 qs:[["البركان الذي تتدفق منه الحمم بهدوء وله قاعدة واسعة:",["الدرعي","المخروطي","المركب","لا يوجد"],"الحمم السائلة تنتشر لمسافات بعيدة."]],
 conclusion:"تختلف أشكال البراكين باختلاف نوع الصهارة وطريقة ثورانها: درعية، ومخروطية، ومركبة."}
]};
