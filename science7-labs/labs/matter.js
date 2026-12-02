window.LAB={slug:"matter",chapter:4,chapterName:"الرابع: الذرات والعناصر والجدول الدوري",lesson:"تركيب المادة",title:"مختبر تركيب المادة",icon:"🥛",
exps:[
{id:"air",kind:"launch",emoji:"🥛",title:"ملاحظة المادة",
 goal:"تلاحظين أن الهواء مادة تشغل حيزًا، فتمنع الماء من الوصول إلى الورقة.",
 question:"هل الكأس التي تبدو فارغة فارغة فعلًا؟",
 mats:[["📄","ورقة نشاف (منديل) جافة"],["🥛","كأس زجاجية"],["🪣","وعاء عميق مملوء بالماء"]],
 safety:["💧 جففي الطاولة بعد التجربة"],
 steps:["ألصقي ورقة نشاف جافة في قاع الكأس من الداخل.","املئي وعاءً عميقًا بالماء.","اقلبي الكأس رأسًا على عقب، ثم ادفعيها رأسيًّا ببطء في الماء إلى أقصى عمق ممكن.","اسحبي الكأس من الماء ببطء، وأخرجي الورقة وافحصيها."],
 table:{cols:["طريقة إدخال الكأس","حالة الورقة","السبب"]},
 sim(el,api){let depth=0,tilted=false;const done={};
  const draw=()=>{let s=`<rect x="60" y="90" width="320" height="140" rx="10" fill="#b3e5fc" stroke="${OL}" stroke-width="3"/><rect x="60" y="80" width="320" height="10" fill="#e3f2fd"/>`;
   const y=20+depth;const wl=Math.max(0,Math.min(70,(y+90)-110));
   s+=`<g transform="rotate(${tilted?25:0} 220 ${y+45})"><path d="M180,${y} h80 l-6,90 h-68z" fill="#ffffff55" stroke="${OL}" stroke-width="3"/>`;
   if(depth>40)s+=`<rect x="188" y="${y+(tilted?20:70)}" width="64" height="${tilted?70:18}" fill="#4fc3f7" opacity=".85"/>`;
   s+=`<rect x="192" y="${y+4}" width="56" height="10" fill="${tilted&&depth>40?"#90caf9":"#fff"}" stroke="#bbb"/></g>`;
   return svg(440,240,s)};
  el.innerHTML=`<div id="v"></div><div class="ctrl"><button class="btn" id="d">⬇ ادفعي الكأس مقلوبة رأسيًّا</button><button class="btn alt" id="t">↘ أدخليها مائلة (للمقارنة)</button><button class="btn ghost" id="r">↺ من جديد</button></div>`;
  const v=el.querySelector("#v");v.innerHTML=draw();
  const go=async(tl)=>{tilted=tl;for(depth=0;depth<=110;depth+=10){v.innerHTML=draw();await sleep(40)}
   if(tl){done.t=["مائلة","مبللة","خرج الهواء فدخل الماء"];api.note("الكأس مائلة: خرجت فقاعات هواء ودخل الماء فابتلّت الورقة 💦")}else{done.d=["مقلوبة رأسيًّا","جافة","الهواء يشغل حيزًا داخل الكأس ويمنع دخول الماء"];api.note("الورقة بقيت جافة! الهواء داخل الكأس منع الماء 🎉")}
   api.setRows(Object.values(done));if(done.d&&done.t)api.done()};
  el.querySelector("#d").onclick=()=>go(false);el.querySelector("#t").onclick=()=>go(true);el.querySelector("#r").onclick=()=>{depth=0;tilted=false;v.innerHTML=draw()}},
 hint:"جرّبي الطريقتين وقارني حالة الورقة.",
 qs:[["لماذا بقيت الورقة جافة عند إدخال الكأس رأسيًّا؟",["لأن الهواء داخل الكأس يشغل حيزًا ويمنع دخول الماء","لأن الورقة مقاومة للماء","لأن الماء بارد","لأن الكأس مغلقة"],"الهواء مادة."],
  ["المادة هي:",["كل شيء له كتلة ويشغل حيزًا","كل ما نراه فقط","الأجسام الصلبة فقط","الضوء والصوت"],"الهواء مادة رغم أننا لا نراه."],
  ["ماذا حدث عند إمالة الكأس؟",["خرج الهواء في فقاعات ودخل الماء","بقيت الورقة جافة","انكسرت الكأس","لم يحدث شيء"],"عندما يخرج الهواء يحل الماء محله."]],
 conclusion:"الهواء مادة لها كتلة وتشغل حيزًا، فعندما ندخل الكأس مقلوبة في الماء يبقى الهواء محصورًا داخلها ويمنع الماء من الوصول إلى الورقة."},
{id:"atom",kind:"extra",emoji:"⚛️",title:"ابني نموذج الذرة",
 goal:"تبنين نماذج لذرات بعض العناصر، وتحددين عدد البروتونات والنيوترونات والإلكترونات.",
 question:"مِمّ تتكون الذرة؟",
 mats:[["🔴","كرات حمراء (بروتونات)"],["⚪","كرات رمادية (نيوترونات)"],["🔵","كرات زرقاء (إلكترونات)"],["🧵","خيوط للمستويات"]],
 safety:[],
 steps:["كوّني النواة من البروتونات والنيوترونات.","ضعي الإلكترونات حول النواة في مستويات الطاقة.","تحققي أن عدد الإلكترونات يساوي عدد البروتونات."],
 table:{cols:["العنصر","البروتونات","النيوترونات","الإلكترونات"]},
 sim(el,api){const E=[["الهيدروجين",1,0,1],["الهيليوم",2,2,2],["الليثيوم",3,4,3]];let k=0,p=0,n=0,e=0;
  const draw=()=>{let s=`<circle cx="160" cy="120" r="90" fill="none" stroke="#b39ddb" stroke-dasharray="4 4"/><circle cx="160" cy="120" r="50" fill="none" stroke="#b39ddb" stroke-dasharray="4 4"/>`;
   const nuc=[...Array(p).fill("p"),...Array(n).fill("n")];nuc.forEach((t,i)=>{const a=i*2.4,r=Math.sqrt(i)*8;s+=`<circle cx="${160+Math.cos(a)*r}" cy="${120+Math.sin(a)*r}" r="9" fill="${t==="p"?"#ef5350":"#b0bec5"}" stroke="${OL}" stroke-width="1.5"/>`});
   for(let i=0;i<e;i++){const R=i<2?50:90,cnt=i<2?Math.min(e,2):e-2,idx=i<2?i:i-2,a=idx/cnt*Math.PI*2;s+=`<circle cx="${160+Math.cos(a)*R}" cy="${120+Math.sin(a)*R}" r="8" fill="#42a5f5" stroke="${OL}" stroke-width="1.5"/>`}
   return svg(320,240,s)};
  const r=()=>{const x=E[k];el.innerHTML=`<div style="text-align:center;font-weight:800;font-size:19px">ابني ذرة <span style="color:var(--pink)">${x[0]}</span> (العدد الذري ${x[1]}، العدد الكتلي ${x[1]+x[2]})</div><div style="max-width:330px;margin:auto">${draw()}</div><div class="ctrl"><button class="btn" style="background:#ef5350" data-a="p">+ بروتون</button><button class="btn" style="background:#78909c" data-a="n">+ نيوترون</button><button class="btn" style="background:#42a5f5" data-a="e">+ إلكترون</button><button class="btn ghost" data-a="x">↺ مسح</button><button class="btn sun" data-a="c">✓ تحققي</button></div>`;
   el.querySelectorAll("[data-a]").forEach(b=>b.onclick=()=>{const a=b.dataset.a;if(a==="p"&&p<8)p++;if(a==="n"&&n<8)n++;if(a==="e"&&e<8)e++;if(a==="x")p=n=e=0;
    if(a==="c"){if(p===x[1]&&n===x[2]&&e===x[3]){api.ok();api.row([x[0],p,n,e]);k++;p=n=e=0;if(k===E.length){api.done();k=E.length-1;api.note("🎉 بنيتِ الذرات الثلاث");return}}else{api.no();api.note("البروتونات = العدد الذري، والنيوترونات = العدد الكتلي − العدد الذري، والإلكترونات = البروتونات")}}r()})};r()},
 qs:[["أين توجد البروتونات والنيوترونات؟",["في النواة","حول النواة","في السحابة الإلكترونية","خارج الذرة"],"والإلكترونات حول النواة."],
  ["عدد البروتونات في الذرة يحدد:",["نوع العنصر","لون الذرة","حجم الكأس","سرعة الإلكترون"],"وهو العدد الذري."]],
 conclusion:"تتكون الذرة من نواة فيها بروتونات موجبة ونيوترونات متعادلة، وتحيط بها إلكترونات سالبة يساوي عددها عدد البروتونات فتكون الذرة متعادلة."}
]};
