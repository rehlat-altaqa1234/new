window.LAB={slug:"models",chapter:1,chapterName:"الأول: طبيعة العلم",lesson:"النماذج العلمية",title:"مختبر النماذج",icon:"🌍",
exps:[
{id:"kinds",kind:"extra",emoji:"🧩",title:"صنّفي النماذج العلمية",
 goal:"تميّزين بين أنواع النماذج العلمية: المادية والحاسوبية والفكرية.",
 question:"ما نوع كل نموذج من هذه النماذج؟",
 mats:[["🌍","مجسم الكرة الأرضية"],["💻","حاسوب"],["📓","دفتر العلوم"]],
 safety:[],
 steps:["اقرئي وصف النموذج.","حدّدي نوعه: مادي، أو حاسوبي، أو فكري.","سجلي تصنيفك في الجدول."],
 table:{cols:["النموذج","نوعه"]},
 sim(el,api){const C=[["🌍 مجسّم الكرة الأرضية","مادي"],["🌪️ برنامج يتنبأ بمسار الأعاصير","حاسوبي"],["⚛️ تصوّر العالِم لشكل الذرة","فكري"],["🧫 خلية مصنوعة من الصلصال","مادي"],["✈️ محاكاة طيران على الحاسوب","حاسوبي"],["💡 فكرة أن الضوء ينتقل في خطوط مستقيمة","فكري"],["🌉 مجسّم صغير لجسر","مادي"]];let k=0;const o=shuffle(C);
  const r=()=>{if(k>=o.length){el.innerHTML=`<div style="text-align:center;font-size:40px">🧩</div><div style="text-align:center;font-weight:800">صنّفتِ النماذج كلها!</div>`;api.done();return}
   el.innerHTML=`<div style="text-align:center;font-size:24px;font-weight:800;margin:8px">${o[k][0]}</div><div class="ctrl"><button class="btn" data-v="مادي">🧱 نموذج مادي</button><button class="btn alt" data-v="حاسوبي">💻 نموذج حاسوبي</button><button class="btn pink" data-v="فكري">💡 نموذج فكري</button></div>`;
   el.querySelectorAll("[data-v]").forEach(b=>b.onclick=()=>{if(k>=o.length)return;if(b.dataset.v===o[k][1]){api.ok();api.row(o[k]);k++;setTimeout(r,350)}else{api.no();api.note("فكّري: هل يمكن لمسه؟ هل يعمل بالحاسوب؟ أم هو فكرة؟")}})};r()},
 qs:[["لماذا يستعمل العلماء النماذج؟",["لدراسة أشياء كبيرة جدًّا أو صغيرة جدًّا أو خطيرة أو بعيدة","لتزيين المختبر","لأنها أغلى","لتجنب التفكير"],"النماذج تقرّب الفهم."],
  ["من حدود النماذج:",["لا تمثل الشيء الحقيقي تمثيلًا كاملًا","أنها دقيقة تمامًا","لا تتغير","لا فائدة منها"],"النموذج تبسيط للواقع."]],
 conclusion:"النموذج العلمي تمثيل لشيء أو حدث، وقد يكون ماديًّا أو حاسوبيًّا أو فكريًّا، ويساعد العلماء على فهم العالم وتفسيره، لكنه لا يطابق الشيء الحقيقي تمامًا."},
{id:"scale",kind:"extra",emoji:"🗺️",title:"نموذج بمقياس رسم",
 goal:"تستعملين مقياس الرسم لحساب المسافات الحقيقية من نموذج (خريطة).",
 question:"كيف نحوّل المسافة على النموذج إلى مسافة حقيقية؟",
 mats:[["🗺️","خريطة"],["📏","مسطرة"],["🧮","آلة حاسبة"]],
 safety:[],
 steps:["اقرئي مقياس الرسم: كل 1 سم على الخريطة = 50 كم في الواقع.","قيسي المسافة بين المدينتين على الخريطة بالمسطرة.","اضربي المسافة على الخريطة في 50 لتحصلي على المسافة الحقيقية."],
 table:{cols:["المسافة على الخريطة","المسافة الحقيقية"]},
 sim(el,api){const Q=[2,5,8,3];let k=0;
  const r=()=>{if(k>=Q.length){api.done();el.innerHTML=`<div style="text-align:center;font-size:40px">🗺️✓</div>`;return}const cm=Q[k],ans=cm*50;const opts=shuffle([ans,cm+50,ans*2,cm*5]);
   el.innerHTML=svg(400,90,`<line x1="40" y1="45" x2="${40+cm*40}" y2="45" stroke="${OL}" stroke-width="3" stroke-dasharray="6 4"/><circle cx="40" cy="45" r="8" fill="#e46aa0"/><circle cx="${40+cm*40}" cy="45" r="8" fill="#1fa391"/>`+T(40+cm*20,30,cm+" سم",15,"#8456cf"))+`<div style="text-align:center;font-weight:800">1 سم = 50 كم · المسافة الحقيقية؟</div><div class="ctrl">${opts.map(o=>`<button class="btn ghost" data-o="${o}">${o} كم</button>`).join("")}</div>`;
   el.querySelectorAll("[data-o]").forEach(b=>b.onclick=()=>{if(+b.dataset.o===ans){api.ok();api.row([cm+" سم",ans+" كم"]);k++;r()}else{api.no();api.note("اضربي "+cm+" × 50")}})};r()},
 qs:[["إذا كان 1 سم = 50 كم، فإن 4 سم تمثل:",["200 كم","54 كم","12.5 كم","400 كم"],"4 × 50 = 200"],
  ["مقياس الرسم في النموذج يبين:",["العلاقة بين أبعاد النموذج والأبعاد الحقيقية","لون النموذج","عمر النموذج","وزن النموذج"],"يجعل النموذج دقيقًا."]],
 conclusion:"تستعمل النماذج مقياس رسم يربط أبعادها بالأبعاد الحقيقية، فنستطيع حساب المسافات والأحجام الحقيقية بدقة."}
]};
