window.LAB={slug:"genetics",chapter:8,chapterName:"الثامن: الوراثة",lesson:"علم الوراثة",title:"مختبر الاحتمالات الوراثية",icon:"🪙",
exps:[
{id:"coins",kind:"lab",emoji:"🪙",title:"الاحتمالات في توارث الصفات",
 goal:"تستعملين قطعتي نقد لتمثيل الأليلات، وتقارنين نتائج التجربة بتوقعات مربع بانيت.",
 question:"ما احتمالات الطرز الجينية للأبناء عند تزاوج أبوين طراز كل منهما Tt؟",
 mats:[["🪙","قطعتا نقد"],["🏷️","ملصقات T و t"],["📓","دفتر العلوم"],["✏️","قلم رصاص"]],
 safety:[],
 steps:["الصقي على أحد وجهي كل قطعة نقد الحرف T (طويل سائد)، وعلى الوجه الآخر t (قصير متنحٍّ). كل قطعة تمثل أحد الأبوين Tt.","ارمي القطعتين معًا وسجلي الطراز الجيني الناتج.","كرري الرمي 40 مرة على الأقل.","احسبي النسبة المئوية لكل طراز جيني، وقارنيها بمربع بانيت."],
 table:{cols:["الطراز الجيني","العدد","النسبة","الطراز الشكلي","المتوقع من مربع بانيت"]},
 sim(el,api){const c={TT:0,Tt:0,tt:0};let n=0;
  const coin=(x,a)=>`<circle cx="${x}" cy="70" r="44" fill="#ffe082" stroke="#c49000" stroke-width="5"/><circle cx="${x}" cy="70" r="34" fill="none" stroke="#c49000" stroke-width="2" stroke-dasharray="4 4"/>`+T(x,84,a,40,a==="T"?"#1fa391":"#e46aa0");
  const draw=(a,b)=>svg(400,140,coin(110,a||"T")+coin(290,b||"t")+T(200,78,"×",28));
  const upd=()=>{const pct=k=>n?Math.round(c[k]/n*100)+"%":"—";api.setRows([["TT",c.TT,pct("TT"),"طويل","25%"],["Tt",c.Tt,pct("Tt"),"طويل","50%"],["tt",c.tt,pct("tt"),"قصير","25%"]])};
  el.innerHTML=`<div id="v"></div><div style="text-align:center;font-weight:800">عدد الرميات: <span id="n">0</span></div><div class="ctrl"><button class="btn" id="one">🪙 ارمي مرة</button><button class="btn alt" id="ten">🪙×10 ارمي 10 مرات</button></div>`;
  const v=el.querySelector("#v");v.innerHTML=draw();
  const toss=()=>{const a=Math.random()<.5?"T":"t",b=Math.random()<.5?"T":"t";const g=(a==="T"&&b==="T")?"TT":(a==="t"&&b==="t")?"tt":"Tt";c[g]++;n++;v.innerHTML=draw(a,b);el.querySelector("#n").textContent=n;return g};
  el.querySelector("#one").onclick=()=>{const g=toss();upd();api.note("الطراز الجيني: "+g+(g==="tt"?" (قصير)":" (طويل)"));if(n>=40)api.done()};
  el.querySelector("#ten").onclick=async()=>{for(let i=0;i<10;i++){toss();await sleep(60)}upd();api.note("كلما زاد عدد الرميات اقتربت النتائج من 1 : 2 : 1");if(n>=40)api.done()}},
 hint:"ارمي 40 مرة على الأقل، ثم قارني النسب بمربع بانيت: TT = 25%، Tt = 50%، tt = 25%.",
 qs:[["احتمال ظهور نبات قصير (tt) من تزاوج Tt × Tt:",["25%","50%","75%","100%"],"مربع واحد من أربعة في مربع بانيت."],
  ["لماذا قد تختلف نتائج الرمي قليلًا عن توقعات مربع بانيت؟",["لأن الاحتمالات تتنبأ بالنتائج ولا تضمنها، وتقترب منها بزيادة عدد المحاولات","لأن مربع بانيت خطأ","لأن القطع النقدية مكسورة","لا تختلف أبدًا"],"كلما زادت العينة اقتربت النتائج من المتوقع."],
  ["نسبة الأبناء الطوال المتوقعة:",["75%","25%","50%","100%"],"TT و Tt و Tt كلها طويلة لأن T سائد."],
  ["تمثل كل قطعة نقد في هذه التجربة:",["أحد الأبوين وأليليه","الابن","الجين كاملًا","الكروموسومات كلها"],"كل أب يعطي الابن أليلًا واحدًا."]],
 conclusion:"يرث الابن أليلًا من كل أب، وتساعدنا الاحتمالات ومربع بانيت على التنبؤ بالطرز الجينية للأبناء؛ فعند تزاوج Tt × Tt تكون النسبة المتوقعة 1 TT : 2 Tt : 1 tt."},
{id:"punnett",kind:"extra",emoji:"🔲",title:"أكملي مربع بانيت",
 goal:"تكملين مربع بانيت لتزاوج أبوين، وتحسبين النسب المتوقعة.",
 question:"ما الطرز الجينية المتوقعة عند تزاوج Tt × tt؟",
 mats:[["📓","دفتر العلوم"],["📏","مسطرة"],["✏️","قلم رصاص"]],
 safety:[],
 steps:["ارسمي مربعًا مقسمًا إلى أربعة مربعات صغيرة.","اكتبي أليلي الأب الأول أعلى المربع، وأليلي الأب الثاني على جانبه.","املئي كل مربع صغير بأليل من كل أب."],
 table:{cols:["الخانة","الطراز الجيني"]},
 sim(el,api){const top=["T","t"],side=["t","t"];const cells=[[0,0],[1,0],[0,1],[1,1]];const fill={};
  const ans=(i,j)=>[top[i],side[j]].sort((a,b)=>a==="T"?-1:1).join("");
  const draw=()=>{let s=T(200,30,"Tt",22,"#1fa391")+T(30,160,"tt",22,"#e46aa0");top.forEach((a,i)=>s+=T(150+i*100,64,a,22));side.forEach((a,j)=>s+=T(84,128+j*90,a,22));
   cells.forEach(([i,j],k)=>{const x=100+i*100,y=80+j*90;s+=`<rect x="${x}" y="${y}" width="100" height="90" fill="${fill[k]?"#e3f7ef":"#fff"}" stroke="${OL}" stroke-width="2.5"/>`+T(x+50,y+54,fill[k]||"؟",26,fill[k]?"#1fa391":"#c9b6d8")});
   return svg(320,270,s)};
  let k=0;el.innerHTML=`<div id="v" style="max-width:360px;margin:auto"></div><div style="text-align:center;font-weight:800">الخانة رقم <span id="k">1</span></div><div class="ctrl">${["TT","Tt","tt"].map(g=>`<button class="btn ghost" data-g="${g}" style="font-size:20px">${g}</button>`).join("")}</div>`;
  const v=el.querySelector("#v");v.innerHTML=draw();
  el.querySelectorAll("[data-g]").forEach(b=>b.onclick=()=>{if(k>=4)return;const [i,j]=cells[k];if(b.dataset.g===ans(i,j)){fill[k]=b.dataset.g;api.ok();api.row([k+1,b.dataset.g]);k++;v.innerHTML=draw();el.querySelector("#k").textContent=Math.min(k+1,4);if(k===4){api.note("النتيجة: 50% Tt طويل، و50% tt قصير");api.done()}}else{api.no();api.note("خذي أليلًا من أعلى العمود وأليلًا من بداية الصف")}})},
 qs:[["عند تزاوج Tt × tt، نسبة الأبناء القصار:",["50%","25%","75%","0%"],"خانتان من أربع خانات tt."],
  ["الطراز الجيني الذي يحمل أليلين مختلفين مثل Tt يسمى:",["غير متماثل الجينات (هجين)","متماثل الجينات","طفرة","طرازًا شكليًّا"],"أما TT و tt فمتماثلا الجينات."]],
 conclusion:"مربع بانيت أداة تساعد على توقع احتمالات الطرز الجينية والشكلية للأبناء اعتمادًا على أليلات الأبوين."}
]};
