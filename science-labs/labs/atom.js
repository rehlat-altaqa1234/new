window.LAB={slug:"atom",chapter:3,chapterName:"الثالث: تركيب الذرة",lesson:"نماذج الذرة",title:"مختبر نماذج الذرة",icon:"⚛️",
exps:[
{id:"hidden",kind:"launch",emoji:"🔍",title:"كشف ما لا نراه",
 goal:"تستنتجين شكل جسم مخفي دون رؤيته، كما استنتج العلماء تركيب الذرة دون أن يروها.",
 question:"كيف يمكن معرفة شكل شيء لا نستطيع رؤيته؟",
 mats:[["🟤","قطع من الصلصال"],["🔩","قطع معدنية صغيرة"],["🪥","أعواد تنظيف الأسنان"]],
 safety:["🪥 لا توجهي الأعواد نحو زميلاتك"],
 steps:["تخبئ زميلتك قطعة معدنية داخل كرة من الصلصال دون أن تريها.","اغرسي عود الأسنان في الصلصال في أماكن مختلفة، وسجلي أين يصطدم بجسم صلب.","استعملي ملاحظاتك لتستنتجي شكل القطعة المخفية."],
 table:{cols:["عدد الوخزات","الاصطدامات","استنتاجك"]},
 sim(el,api){const SH={"مربع":[[3,3],[3,4],[4,3],[4,4]],"خط طويل":[[1,3],[2,3],[3,3],[4,3],[5,3],[6,3]],"حرف L":[[2,2],[2,3],[2,4],[2,5],[3,5],[4,5]]};const keys=Object.keys(SH);const sec=keys[Math.floor(Math.random()*3)];const set=new Set(SH[sec].map(p=>p.join()));let pokes=0,hits=0;const seen={};
  const draw=()=>{let s=`<circle cx="160" cy="160" r="150" fill="#bcaaa4" stroke="${OL}" stroke-width="3"/>`;for(let i=0;i<8;i++)for(let j=0;j<8;j++){const x=34+i*36,y=34+j*36;const k=i+","+j;if((x-160)**2+(y-160)**2>140**2)continue;
    s+=`<circle cx="${x}" cy="${y}" r="${seen[k]?9:6}" fill="${seen[k]===2?"#e53935":seen[k]===1?"#fff":"#a1887f"}" stroke="${OL}" stroke-width="${seen[k]?2:0.6}" data-k="${k}" style="cursor:pointer"/>`}
   return svg(320,320,s)};
  el.innerHTML=`<div id="v" style="max-width:340px;margin:auto"></div><div style="text-align:center">🔴 اصطدم بجسم صلب · ⚪ لم يصطدم</div><div class="ctrl" id="g">${keys.map(k=>`<button class="btn alt" data-s="${k}">الشكل: ${k}</button>`).join("")}</div>`;
  const v=el.querySelector("#v");const bind=()=>{v.innerHTML=draw();v.querySelectorAll("[data-k]").forEach(c=>c.onclick=()=>{const k=c.dataset.k;if(seen[k])return;pokes++;const h=set.has(k);seen[k]=h?2:1;if(h)hits++;bind();api.note(`وخزة رقم ${pokes}: ${h?"🔴 اصطدم بجسم صلب!":"⚪ لا شيء"}`)})};bind();
  el.querySelectorAll("[data-s]").forEach(b=>b.onclick=()=>{if(pokes<6){api.note("اجمعي ملاحظات أكثر أولًا (6 وخزات على الأقل) 🔍");return}if(b.dataset.s===sec){Object.keys(SH[sec].reduce((o,p)=>(o[p.join()]=1,o),{})).forEach(k=>seen[k]=2);bind();api.row([pokes,hits,"القطعة على شكل "+sec+" ✓"]);api.note("🎉 استنتاج صحيح دون أن تريها!");api.done()}else{api.no();api.note("الملاحظات لا تؤيد هذا الشكل، اجمعي بيانات أكثر")}})},
 hint:"اضغطي على النقاط لوخز الصلصال، ثم اختاري الشكل الذي تؤيده ملاحظاتك.",
 qs:[["كيف استنتجتِ شكل القطعة المخفية؟",["من أماكن اصطدام العود بالجسم الصلب (ملاحظات غير مباشرة)","برؤيتها مباشرة","بالتخمين فقط","بوزن الصلصال"],"هذه طريقة العلماء في دراسة الذرة."],
  ["كيف يشبه هذا النشاط تجربة رذرفورد؟",["قذف رذرفورد رقائق الذهب بجسيمات ألفا واستنتج وجود النواة من ارتداد بعضها","رأى رذرفورد الذرة بالمجهر","وزن رذرفورد الذرة","لا يشبهها"],"ارتداد الجسيمات يشبه اصطدام العود بالقطعة الصلبة."],
  ["كلما زاد عدد الوخزات فإن استنتاجك يصبح:",["أدق","أقل دقة","لا يتغير","مستحيلًا"],"البيانات الأكثر تعطي صورة أوضح."]],
 conclusion:"يستطيع العلماء استنتاج تركيب أشياء لا يرونها من خلال الملاحظات غير المباشرة، وهكذا تطور نموذج الذرة من دالتون إلى طومسون ورذرفورد ثم بور والسحابة الإلكترونية."},
{id:"build",kind:"lab",emoji:"⚛️",title:"نموذج للذرة",
 goal:"تعملين نموذجًا لذرة عنصر، وتحددين عدد البروتونات والنيوترونات والإلكترونات فيها.",
 question:"مِمّ تتكون ذرة الأكسجين؟",
 mats:[["📄","ورق غير مسطر"],["🔴","أوراق ملونة دائرية الشكل"],["🩹","مادة لاصقة"]],
 safety:[],
 steps:["ارسمي دائرة صغيرة في وسط الورقة تمثل النواة.","اصنعي البروتونات والنيوترونات من الأوراق الملونة، وضعيها في النواة.","ضعي الإلكترونات في الفراغ حول النواة.","تحققي أن عدد الإلكترونات يساوي عدد البروتونات."],
 table:{cols:["العنصر","البروتونات","النيوترونات","الإلكترونات","العدد الكتلي"]},
 sim(el,api){const E=[["الهيليوم",2,2,2],["الكربون",6,6,6],["الأكسجين",8,8,8]];let k=0,p=0,n=0,e=0;
  const draw=()=>{let s=`<circle cx="160" cy="140" r="120" fill="none" stroke="#b39ddb" stroke-width="1.5" stroke-dasharray="4 4"/><circle cx="160" cy="140" r="70" fill="none" stroke="#b39ddb" stroke-width="1.5" stroke-dasharray="4 4"/>`;
   const nuc=[];for(let i=0;i<p;i++)nuc.push("p");for(let i=0;i<n;i++)nuc.push("n");
   nuc.forEach((t,i)=>{const a=i*2.4,r=Math.sqrt(i)*7;s+=`<circle cx="${160+Math.cos(a)*r}" cy="${140+Math.sin(a)*r}" r="8" fill="${t==="p"?"#ef5350":"#b0bec5"}" stroke="${OL}" stroke-width="1.5"/>`});
   for(let i=0;i<e;i++){const ring=i<2?70:120,cnt=i<2?Math.min(e,2):e-2,idx=i<2?i:i-2;const a=idx/cnt*Math.PI*2+(i<2?0:.3);s+=`<circle cx="${160+Math.cos(a)*ring}" cy="${140+Math.sin(a)*ring}" r="7" fill="#42a5f5" stroke="${OL}" stroke-width="1.5"/>`}
   return svg(320,280,s)};
  const r=()=>{const el0=E[k];el.innerHTML=`<div style="text-align:center;font-weight:800;font-size:20px">ابني ذرة <span style="color:var(--pink)">${el0[0]}</span> <small style="color:#6b5a66">(العدد الذري ${el0[1]}، العدد الكتلي ${el0[1]+el0[2]})</small></div><div id="v" style="max-width:340px;margin:auto"></div>
   <div class="ctrl"><button class="btn" style="background:#ef5350" data-a="p">+ بروتون</button><button class="btn" style="background:#78909c" data-a="n">+ نيوترون</button><button class="btn" style="background:#42a5f5" data-a="e">+ إلكترون</button><button class="btn ghost" data-a="x">↺ مسح</button><button class="btn sun" data-a="c">✓ تحققي</button></div><div style="text-align:center">بروتونات ${p} · نيوترونات ${n} · إلكترونات ${e}</div>`;
   el.querySelector("#v").innerHTML=draw();
   el.querySelectorAll("[data-a]").forEach(b=>b.onclick=()=>{const a=b.dataset.a;if(a==="p"&&p<10)p++;if(a==="n"&&n<10)n++;if(a==="e"&&e<10)e++;if(a==="x"){p=n=e=0}
    if(a==="c"){if(p===el0[1]&&n===el0[2]&&e===el0[3]){api.ok();api.row([el0[0],p,n,e,p+n]);api.note("✓ ذرة "+el0[0]+" صحيحة!");k++;p=n=e=0;if(k===E.length){api.done();k=E.length-1;return}}else{api.no();api.note(p!==el0[1]?"عدد البروتونات يساوي العدد الذري":n!==el0[2]?"النيوترونات = العدد الكتلي − العدد الذري":"عدد الإلكترونات يساوي عدد البروتونات في الذرة المتعادلة")}}
    r()})};r()},
 hint:"العدد الذري = عدد البروتونات، والعدد الكتلي = البروتونات + النيوترونات.",
 qs:[["كم إلكترونًا في ذرة الأكسجين المتعادلة؟",["8","16","6","2"],"عدد الإلكترونات يساوي عدد البروتونات."],
  ["أين تتركز معظم كتلة الذرة؟",["في النواة","في السحابة الإلكترونية","في الإلكترونات","في الفراغ"],"البروتونات والنيوترونات أثقل كثيرًا من الإلكترونات."],
  ["في نموذج بور تتحرك الإلكترونات في:",["مستويات طاقة محددة حول النواة","داخل النواة","كرة موجبة","مكان ثابت"],"المستوى الأول يتسع لإلكترونين فقط."]],
 conclusion:"تتكون الذرة من نواة صغيرة فيها بروتونات موجبة ونيوترونات متعادلة، وتحيط بها إلكترونات سالبة يساوي عددها عدد البروتونات فتكون الذرة متعادلة."}
]};
