window.LAB={slug:"periodic",chapter:4,chapterName:"الرابع: الجدول الدوري",lesson:"مقدمة في الجدول الدوري",title:"مختبر تصميم الجدول الدوري",icon:"🧩",
exps:[
{id:"shapes",kind:"launch",emoji:"🧩",title:"صممي جدولًا دوريًّا",
 goal:"تنظمين مجموعة من الأشكال في جدول حسب خصائصها، كما نظّم مندليف العناصر.",
 question:"كيف يمكن تنظيم الأشياء في جدول بحيث تتشابه خصائص كل عمود؟",
 mats:[["📄","ورق أبيض"],["🟥","قصاصات ورق بأشكال وألوان مختلفة"]],
 safety:[],
 steps:["تأملي القصاصات، وحددي الخصائص التي تختلف فيها (الشكل والحجم).","رتبي القصاصات في جدول: كل عمود للشكل نفسه، وكل صف للحجم نفسه.","لاحظي الخانة الفارغة، وتوقعي صفات القصاصة المفقودة."],
 table:{cols:["الخانة","القصاصة"]},
 sim(el,api){const SH=["circle","square","tri"],NM={circle:"دائرة",square:"مربع",tri:"مثلث"},SZ=[1,2,3],SN=["صغير","متوسط","كبير"],COL={circle:"#ef5350",square:"#42a5f5",tri:"#66bb6a"};
  const all=[];SZ.forEach((z,r)=>SH.forEach((h,c)=>all.push({h,z,r,c})));const missing=all[7];const pieces=shuffle(all.filter(p=>p!==missing));const placed={};let cur=null;
  const shp=(p,x,y)=>{const s=7+p.z*6;return p.h==="circle"?`<circle cx="${x}" cy="${y}" r="${s}" fill="${COL[p.h]}" stroke="${OL}" stroke-width="2"/>`:p.h==="square"?`<rect x="${x-s}" y="${y-s}" width="${2*s}" height="${2*s}" rx="2" fill="${COL[p.h]}" stroke="${OL}" stroke-width="2"/>`:`<path d="M${x},${y-s} L${x+s},${y+s} L${x-s},${y+s}z" fill="${COL[p.h]}" stroke="${OL}" stroke-width="2"/>`};
  const draw=()=>{let s="";SH.forEach((h,c)=>s+=T(100+c*90,22,NM[h],14));SN.forEach((n,r)=>s+=T(28,74+r*80,n,13,OL,800,"middle"));
   all.forEach(p=>{const x=100+p.c*90,y=70+p.r*80,k=p.r+","+p.c;s+=`<rect x="${x-40}" y="${y-36}" width="80" height="72" rx="10" fill="${placed[k]?"#fff":"#f3eafa"}" stroke="#c9b6d8" stroke-width="2" data-k="${k}" style="cursor:pointer"/>`;if(placed[k])s+=shp(placed[k],x,y);else if(p===missing&&Object.keys(placed).length===8)s+=T(x,y+8,"؟",26,"#e46aa0")});
   return svg(350,320,s)};
  const render=()=>{el.innerHTML=`<div style="display:flex;flex-wrap:wrap;gap:10px;justify-content:center;align-items:center"><div id="v" style="width:350px;max-width:100%"></div><div style="max-width:300px"><div style="font-weight:800;text-align:center">القصاصات</div><div style="display:flex;flex-wrap:wrap;gap:4px;justify-content:center">${pieces.map((p,i)=>placed[p.r+","+p.c]===p?"":`<button class="btn ghost" data-i="${i}" style="padding:2px;${cur===i?"border-color:#e46aa0;background:#fdeef5":""}">${svg(60,60,shp(p,30,30))}</button>`).join("")}</div></div></div>
   ${Object.keys(placed).length===8?`<div class="ctrl"><b>توقعي القصاصة المفقودة:</b><button class="btn alt" data-g="0">مثلث متوسط</button><button class="btn alt" data-g="1">مربع كبير</button><button class="btn alt" data-g="2">مربع متوسط</button></div>`:""}`;
   el.querySelector("#v").innerHTML=draw();
   el.querySelectorAll("[data-i]").forEach(b=>b.onclick=()=>{cur=+b.dataset.i;render();api.note("اختاري الخانة المناسبة في الجدول")});
   el.querySelectorAll("#v [data-k]").forEach(r=>r.onclick=()=>{if(cur===null)return;const p=pieces[cur];const k=r.getAttribute("data-k");if(k===p.r+","+p.c){placed[k]=p;api.ok();api.row([`صف ${SN[p.r]} · عمود ${NM[p.h]}`,`${NM[p.h]} ${SN[p.r]}`]);cur=null;render()}else{api.no();api.note("الأعمدة حسب الشكل، والصفوف حسب الحجم")}});
   el.querySelectorAll("[data-g]").forEach(b=>b.onclick=()=>{if(b.dataset.g==="2"){placed[missing.r+","+missing.c]=missing;render();api.note("🎉 توقعتِ القصاصة المفقودة كما تنبأ مندليف بالعناصر غير المكتشفة!");api.row(["الخانة الفارغة","مربع متوسط (توقّع)"]);api.done()}else{api.no();api.note("انظري إلى عمود الخانة الفارغة وصفّها")}})};render()},
 hint:"اختاري قصاصة، ثم اضغطي على خانتها في الجدول.",
 qs:[["لماذا استطعتِ توقع القصاصة المفقودة؟",["لأن الخصائص تتكرر بنمط منتظم في الصفوف والأعمدة","بالصدفة","لأنها ظاهرة","لأن الجدول عشوائي"],"تكرار الخصائص بانتظام هو أساس الجدول الدوري."],
  ["رتّب مندليف العناصر في جدوله حسب:",["تزايد الكتلة الذرية","تزايد العدد الذري","الحروف الأبجدية","اللون"],"وترك فراغات لعناصر لم تُكتشف."],
  ["رتّب موزلي العناصر حسب:",["تزايد العدد الذري","تزايد الكتلة الذرية","حجم الذرة","تاريخ الاكتشاف"],"وهو أساس الجدول الدوري الحديث."],
  ["الصفوف الأفقية في الجدول الدوري تسمى:",["الدورات","المجموعات","العائلات","الأعمدة"],"والأعمدة تسمى المجموعات."]],
 conclusion:"ينظم الجدول الدوري العناصر في دورات (صفوف) ومجموعات (أعمدة) تتشابه عناصرها في الخصائص؛ وبسبب تكرار الخصائص بانتظام استطاع مندليف التنبؤ بعناصر لم تكن مكتشفة."},
{id:"pens",kind:"lab",emoji:"🖊️",title:"تصميم جدول دوري للأدوات الكتابية",
 goal:"تصنفين أقلام الحبر وأقلام الرصاص في نموذج جدول دوري حسب صفاتها.",
 question:"كيف نصنّف الأشياء في أعمدة وصفوف حسب صفاتها المتكررة؟",
 mats:[["🖊️","أقلام حبر"],["✏️","أقلام رصاص"],["📄","ورق أبيض"]],
 safety:[],
 steps:["اجمعي أقلام الحبر والرصاص من طالبات الصف.","حددي صفات تصنفينها بها، مثل النوع واللون والطول.","رتّبيها في جدول: كل عمود لنوع ولون واحد، وكل صف لطول واحد."],
 table:{cols:["القلم","العمود (النوع واللون)","الصف (الطول)"]},
 sim(el,api){const C=[["✏️","رصاص"],["🖊️","حبر أزرق"],["🖍️","حبر أحمر"]],L=["قصير","طويل"];const items=shuffle(C.flatMap((c,ci)=>L.map((l,li)=>({c:ci,l:li}))));let k=0;
  const r=()=>{if(k>=items.length){el.innerHTML=`<div style="text-align:center;font-size:36px">✏️🖊️🖍️</div><div style="text-align:center;font-weight:800">صمّمتِ جدولك الدوري!</div>`;api.done();return}const it=items[k];
   el.innerHTML=`<div style="text-align:center;font-size:${it.l?54:34}px">${C[it.c][0]}</div><div style="text-align:center;font-weight:800">${C[it.c][1]} · ${L[it.l]}</div>
   <table class="data" style="max-width:420px;margin:8px auto"><tr><th></th>${C.map(c=>`<th>${c[0]} ${c[1]}</th>`).join("")}</tr>${L.map((l,li)=>`<tr><th>${l}</th>${C.map((c,ci)=>`<td><button class="btn ghost" data-c="${ci}" data-l="${li}" style="margin:0;padding:4px 10px">ضعيه هنا</button></td>`).join("")}</tr>`).join("")}</table>`;
   el.querySelectorAll("[data-c]").forEach(b=>b.onclick=()=>{if(+b.dataset.c===it.c&&+b.dataset.l===it.l){api.ok();api.row([C[it.c][0],C[it.c][1],L[it.l]]);k++;r()}else{api.no();api.note("العمود حسب النوع واللون، والصف حسب الطول")}})};r()},
 qs:[["في جدولك، الأقلام في العمود نفسه تشبه:",["عناصر المجموعة الواحدة التي تتشابه خصائصها","عناصر الدورة الواحدة","العناصر المشعة","الغازات النبيلة فقط"],"المجموعة عمود تتشابه عناصره."],
  ["تتغير خصائص العناصر في الدورة الواحدة:",["تدريجيًّا من اليسار إلى اليمين","فجأة","لا تتغير","عشوائيًّا"],"من الفلزات إلى أشباه الفلزات ثم اللافلزات."]],
 conclusion:"كما رتبتِ الأقلام في أعمدة متشابهة الصفات وصفوف متدرجة، يرتب الجدول الدوري العناصر في مجموعات متشابهة الخصائص ودورات تتدرج فيها الخصائص."}
]};
