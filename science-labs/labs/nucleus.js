window.LAB={slug:"nucleus",chapter:3,chapterName:"الثالث: تركيب الذرة",lesson:"النواة",title:"مختبر عمر النصف",icon:"☢️",
exps:[
{id:"half",kind:"inq",emoji:"🪙",title:"عمر النصف",
 goal:"تعملين نموذجًا لعمر النصف باستعمال القطع النقدية، وترسمين العلاقة بين عدد الذرات المتبقية وعدد فترات عمر النصف.",
 question:"كيف يتغير عدد الذرات المشعة غير المتحللة مع مرور الزمن؟",
 mats:[["🪙","100 قطعة نقدية معدنية"],["📊","ورق رسم بياني"],["✏️","قلم رصاص"],["📦","صندوق صغير"]],
 safety:["🪙 لا ترمي القطع النقدية بعيدًا"],
 steps:["احسبي عدد القطع النقدية وسجليه؛ كل قطعة تمثل ذرة مشعة لم تتحلل.","ارمي القطع معًا، ثم أبعدي القطع التي استقرت على وجه الكتابة (تحللت).","احسبي القطع المتبقية (وجه الصورة) وسجليها؛ هذه فترة عمر نصف واحدة.","كرري الخطوتين حتى لا يبقى إلا قطعة أو لا يبقى شيء.","ارسمي بيانيًّا عدد القطع المتبقية مقابل عدد مرات الرمي."],
 table:{cols:["رقم الرمية","القطع المتبقية"]},
 sim(el,api){let left=100;const hist=[100];
  const graph=()=>{let s=`<line x1="40" y1="200" x2="390" y2="200" stroke="${OL}" stroke-width="2"/><line x1="40" y1="20" x2="40" y2="200" stroke="${OL}" stroke-width="2"/>`+T(215,232,"عدد فترات عمر النصف",13)+`<text x="12" y="110" font-family="Almarai" font-size="12" font-weight="800" fill="${OL}" text-anchor="middle" transform="rotate(-90 12 110)">القطع المتبقية</text>`;
   for(let v=0;v<=100;v+=25)s+=T(30,204-v*1.8,v,11)+`<line x1="40" y1="${200-v*1.8}" x2="390" y2="${200-v*1.8}" stroke="#eee"/>`;
   s+=`<polyline points="${hist.map((v,i)=>`${40+i*42},${200-v*1.8}`).join(" ")}" fill="none" stroke="#e46aa0" stroke-width="3"/>`+hist.map((v,i)=>`<circle cx="${40+i*42}" cy="${200-v*1.8}" r="5" fill="#8456cf"/>`+T(40+i*42,214,i,11)).join("");
   return svg(400,240,s)};
  const coins=(r)=>{let s="";for(let i=0;i<100;i++){const x=20+(i%20)*18,y=20+Math.floor(i/20)*20;const alive=i<left;s+=`<circle cx="${x}" cy="${y}" r="7" fill="${alive?"#ffd54f":"#eceff1"}" stroke="${alive?"#c49000":"#cfd8dc"}" stroke-width="1.5"/>`}return svg(380,120,s)};
  el.innerHTML=`<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:8px"><div><div id="c"></div><div style="text-align:center;font-weight:800">المتبقي: <span id="l">100</span> قطعة</div></div><div id="g"></div></div><div class="ctrl"><button class="btn" id="toss">🪙 ارمي القطع</button></div>`;
  const C=el.querySelector("#c"),G=el.querySelector("#g");C.innerHTML=coins();G.innerHTML=graph();api.row([0,100]);
  el.querySelector("#toss").onclick=()=>{if(left<=0)return;let k=0;for(let i=0;i<left;i++)if(Math.random()<.5)k++;left=k;hist.push(left);api.row([hist.length-1,left]);C.innerHTML=coins();G.innerHTML=graph();el.querySelector("#l").textContent=left;
   api.note(`بقي ${left} قطعة (نحو النصف) ⬇`);if(left<=1||hist.length>8){el.querySelector("#toss").disabled=true;api.note("📉 لاحظي: يتناقص العدد إلى النصف تقريبًا في كل فترة عمر نصف");api.done()}}},
 hint:"كل رمية تمثل فترة عمر نصف واحدة.",
 qs:[["ماذا تمثل القطع التي استقرت على وجه الكتابة؟",["الذرات التي تحللت","الذرات غير المتحللة","الإلكترونات","النيوترونات"],"تُبعد لأنها تحولت إلى عنصر آخر."],
  ["بعد فترتي عمر نصف لعينة فيها 100 ذرة مشعة، يبقى تقريبًا:",["25 ذرة","50 ذرة","0 ذرة","75 ذرة"],"100 ← 50 ← 25."],
  ["هل يمكن أن نتنبأ بأي ذرة ستتحلل في الفترة التالية؟",["لا، لكن يمكن التنبؤ بأن نحو نصفها سيتحلل","نعم بدقة","نعم دائمًا الذرات الأكبر","لا يتحلل شيء"],"التحلل الإشعاعي عشوائي للذرة الواحدة لكنه منتظم للعدد الكبير."],
  ["عمر النصف هو:",["الزمن اللازم لتحلل نصف ذرات العينة المشعة","نصف عمر العالِم","زمن تحلل العينة كلها","زمن تكوّن العنصر"],"لكل نظير مشع عمر نصف ثابت."]],
 conclusion:"تتحلل الذرات المشعة عشوائيًّا، لكن نصف ذرات العينة يتحلل تقريبًا في كل فترة عمر نصف، فيتناقص عدد الذرات المتبقية: 100 ← 50 ← 25 ← 12…"},
{id:"iso",kind:"extra",emoji:"🔬",title:"النظائر وعدد النيوترونات",
 goal:"تحسبين عدد النيوترونات في نظائر بعض العناصر.",
 question:"بماذا تختلف نظائر العنصر الواحد؟",
 mats:[["📋","الجدول الدوري"],["🧮","آلة حاسبة"]],
 safety:[],
 steps:["اقرئي العدد الذري والعدد الكتلي لكل نظير.","احسبي عدد النيوترونات = العدد الكتلي − العدد الذري.","اختاري الإجابة الصحيحة."],
 table:{cols:["النظير","العدد الذري","العدد الكتلي","النيوترونات"]},
 sim(el,api){const I=[["الكربون-12",6,12],["الكربون-14",6,14],["الهيدروجين-1",1,1],["الهيدروجين-3 (التريتيوم)",1,3],["اليورانيوم-238",92,238]];let k=0;
  const r=()=>{if(k>=I.length){el.innerHTML=`<div style="text-align:center;font-size:40px">⚛️</div>`;api.done();return}const [nm,z,a]=I[k];const ans=a-z;const opts=shuffle([ans,a,z,ans+2].filter((v,i,s)=>s.indexOf(v)===i));
   el.innerHTML=`<div style="text-align:center;font-size:24px;font-weight:800">${nm}</div><div style="text-align:center">العدد الذري ${z} · العدد الكتلي ${a}</div><div style="text-align:center;margin-top:6px">كم نيوترونًا في النواة؟</div><div class="ctrl">${opts.map(o=>`<button class="btn ghost" data-o="${o}" style="font-size:20px;min-width:70px">${o}</button>`).join("")}</div>`;
   el.querySelectorAll("[data-o]").forEach(b=>b.onclick=()=>{if(+b.dataset.o===ans){api.ok();api.row([nm,z,a,ans]);k++;setTimeout(r,350)}else{api.no();api.note("النيوترونات = العدد الكتلي − العدد الذري")}})};r()},
 qs:[["تختلف نظائر العنصر الواحد في:",["عدد النيوترونات","عدد البروتونات","العدد الذري","نوع العنصر"],"لذلك يختلف عددها الكتلي."],
  ["يُستعمل الكربون-14 في:",["تقدير عمر بقايا المخلوقات الحية القديمة","صناعة الحديد","تحلية المياه","شاشات التلفاز"],"يسمى التأريخ بالكربون المشع."]],
 conclusion:"نظائر العنصر الواحد لها العدد نفسه من البروتونات وأعداد مختلفة من النيوترونات، ونحسب النيوترونات بطرح العدد الذري من العدد الكتلي."}
]};
