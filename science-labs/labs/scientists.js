window.LAB={slug:"scientists",chapter:1,chapterName:"الأول: طبيعة العلم",lesson:"عمل العلماء",title:"مختبر الطريقة العلمية",icon:"🧻",
exps:[
{id:"towels",kind:"lab",emoji:"🧻",title:"مقارنة امتصاص أوراق التنشيف",
 goal:"تستخدمين الطرائق العلمية لتقويم ثلاثة أنواع من أوراق التنشيف، وتحديد أكثرها امتصاصًا للماء.",
 question:"أي أنواع أوراق التنشيف يمتص ماءً أكثر؟",
 mats:[["🧻","ثلاثة أنواع من أوراق التنشيف"],["✂️","مقص"],["💧","قطّارة"],["🥛","ماء"],["📏","مسطرة"]],
 safety:["✂️ استعملي المقص بحذر","🚫 لا تتذوقي أي مادة"],
 steps:["ارسمي جدول بيانات كالجدول في الأسفل.","قصّي قطعة مربعة طول ضلعها 5 سم من كل نوع من أوراق التنشيف.","ضعي قطرات الماء واحدة واحدة في مركز المربع حتى يتشبع ولا يمتص المزيد.","سجلي عدد القطرات لكل نوع.","كرري التجربة ثلاث مرات لكل نوع واحسبي المتوسط."],
 table:{cols:["المحاولة","النوع أ","النوع ب","النوع ج"]},
 sim(el,api){const CAP={a:[9,10,9],b:[17,16,18],c:[25,26,24]};const N={a:"أ",b:"ب",c:"ج"};let trial=0,drops={a:0,b:0,c:0},done={a:false,b:false,c:false};const res=[];
  const view=()=>{let s="";["a","b","c"].forEach((k,i)=>{const x=90+i*200,cap=CAP[k][Math.min(trial,2)],f=Math.min(1,drops[k]/cap);
    s+=`<rect x="${x-60}" y="50" width="120" height="120" rx="8" fill="${["#fff8e1","#f3e5f5","#e3f2fd"][i]}" stroke="${OL}" stroke-width="3"/>`+
    `<circle cx="${x}" cy="110" r="${8+f*50}" fill="#4fc3f7" opacity="${.25+f*.45}"/>`+(done[k]?`<circle cx="${x}" cy="186" r="6" fill="#4fc3f7"/>${T(x+24,192,"تسرّب!",12,"#0277bd")}`:"")+
    T(x,36,"النوع "+N[k],16)+T(x,116,drops[k],22,"#01579b")}); return svg(600,205,s)};
  el.innerHTML=`<div style="text-align:center;font-weight:800">المحاولة <span id="tr">1</span> من 3</div><div id="v"></div><div class="ctrl"><button class="btn" data-k="a">💧 قطرة على أ</button><button class="btn alt" data-k="b">💧 قطرة على ب</button><button class="btn pink" data-k="c">💧 قطرة على ج</button></div>`;
  const v=el.querySelector("#v");v.innerHTML=view();
  el.querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>{const k=b.dataset.k;if(done[k])return;drops[k]++;if(drops[k]>CAP[k][trial]){done[k]=true;drops[k]=CAP[k][trial];api.note(`النوع ${N[k]} تشبّع بعد ${drops[k]} قطرة`);}v.innerHTML=view();
   if(done.a&&done.b&&done.c){res.push([trial+1,drops.a,drops.b,drops.c]);api.row([trial+1,drops.a,drops.b,drops.c]);trial++;
    if(trial<3){setTimeout(()=>{drops={a:0,b:0,c:0};done={a:false,b:false,c:false};el.querySelector("#tr").textContent=trial+1;v.innerHTML=view();api.note("محاولة جديدة بقطع جديدة 🧻")},700)}
    else{const av=k=>Math.round(res.reduce((s,r)=>s+r[k],0)/3);api.row(["المتوسط",av(1),av(2),av(3)]);api.note("🏆 النوع ج الأكثر امتصاصًا، ثم ب، ثم أ");el.querySelectorAll("[data-k]").forEach(x=>x.disabled=true);api.done()}}})},
 hint:"اضغطي على أزرار القطرات حتى يتشبع كل مربع ويتسرّب الماء.",
 qs:[["لماذا قصصنا مربعات متساوية المساحة (5 سم × 5 سم) من كل نوع؟",["لتبقى العوامل الأخرى ثابتة فتكون المقارنة عادلة","لتوفير الورق فقط","لأن المربع أجمل","لا يهم المقاس"],"المساحة متغير ثابت؛ لو اختلفت لما عرفنا سبب الاختلاف."],
  ["المتغير المستقل في هذه التجربة:",["نوع ورق التنشيف","عدد القطرات","حجم القطرة","مساحة المربع"],"هو العامل الذي غيّرناه عمدًا."],
  ["المتغير التابع في هذه التجربة:",["عدد قطرات الماء الممتصة","نوع الورق","المسطرة","المقص"],"هو ما نقيسه ويتأثر بالمتغير المستقل."],
  ["لماذا كررنا التجربة ثلاث مرات؟",["لنحصل على نتائج أكثر دقة وموثوقية","لأن المرة الأولى ممنوعة","لنضيع الوقت","لأن الورق انتهى"],"التكرار يقلل أثر الأخطاء العشوائية."]],
 conclusion:"تساعدنا الطريقة العلمية على الإجابة عن الأسئلة بطريقة منظمة: نحدد المتغير المستقل والتابع، ونثبت العوامل الأخرى، ونكرر المحاولات، ثم نحلل البيانات ونستنتج."},
{id:"steps",kind:"extra",emoji:"🪜",title:"رتّبي خطوات الطريقة العلمية",
 goal:"ترتبين خطوات حل مشكلة بطريقة علمية.",
 question:"ما الترتيب الصحيح لخطوات الطريقة العلمية؟",
 mats:[["📓","دفتر العلوم"],["✏️","قلم"]],
 safety:[],
 steps:["اقرئي بطاقات الخطوات.","اضغطي على البطاقات بالترتيب الصحيح من الأولى إلى الأخيرة."],
 table:{cols:["الترتيب","الخطوة"]},
 sim(el,api){const S=["❓ حدّدي المشكلة","📚 اجمعي المعلومات","💡 كوّني فرضية","🧪 اختبري الفرضية بتجربة","📊 حلّلي البيانات","✅ استخلصي النتائج","📢 تواصلي بنتائجك"];let k=0;
  const draw=()=>{el.innerHTML=`<div class="ctrl">${shuffle(S).map(s=>`<button class="btn ghost" style="font-size:17px" ${S.indexOf(s)<k?"disabled":""}>${s}</button>`).join("")}</div>`;
   el.querySelectorAll("button").forEach(b=>b.onclick=()=>{if(k>=S.length)return;if(b.textContent===S[k]){api.ok();api.row([k+1,S[k]]);k++;b.disabled=true;b.style.background="#e3f7ef";if(k===S.length){api.note("🎉 رتبتِ الخطوات كلها!");api.done()}else api.note("الخطوة التالية؟")}else{api.no();api.note("ليست هذه الخطوة التالية 🙂")}})};draw()},
 qs:[["التخمين المبني على المعرفة والملاحظة يسمى:",["الفرضية","النتيجة","البيانات","النظرية"],"تُختبر الفرضية بالتجربة."],
  ["إذا لم تؤيد نتائج التجربة الفرضية، فإن العالِم:",["يراجع فرضيته ويختبرها من جديد","يغيّر البيانات","يتوقف عن البحث","يعدّ التجربة بلا فائدة"],"حتى النتائج غير المتوقعة تضيف معرفة جديدة."]],
 conclusion:"يتبع العلماء خطوات منظمة لحل المشكلات تبدأ بتحديد المشكلة وتنتهي بالتواصل بالنتائج، وقد يعيدون بعض الخطوات أكثر من مرة."}
]};
