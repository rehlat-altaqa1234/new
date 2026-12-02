window.LAB={slug:"quakes",chapter:2,chapterName:"الثاني: تغيرات الأرض",lesson:"الزلازل",title:"مختبر الزلازل",icon:"🏚️",
exps:[
{id:"build",kind:"launch",emoji:"🏢",title:"مبانٍ تقاوم الزلازل",
 goal:"تبنين نماذج مبانٍ من المكعبات، وتختبرين أيها يصمد أكثر عند اهتزاز الأرض.",
 question:"ما تصميم المبنى الذي يقاوم الاهتزازات أكثر؟",
 mats:[["🧱","مكعبات خشبية"],["📦","قطعة كرتون"],["🪑","طاولة"],["🎗️","شريط مطاطي كبير"]],
 safety:["🧱 أبعدي يديك عن المكعبات المتساقطة"],
 steps:["ضعي قطعة الكرتون على الطاولة، وابني فوقها نموذج مبنى من المكعبات.","حرّكي الكرتون حركة خفيفة إلى الأمام والخلف لتمثيل الزلزال، ثم حركة أقوى.","كرّري ذلك بتصاميم مختلفة للمبنى، وسجّلي ما يحدث لكل تصميم."],
 table:{cols:["التصميم","اهتزاز خفيف","اهتزاز قوي"]},
 sim(el,api){const D={tall:["برج طويل نحيف",[1,0]],wide:["مبنى قصير عريض",[1,1]],band:["برج مربوط بالشريط المطاطي",[1,1]]};let sel="tall";const tried={};
  const draw=(shift,fall)=>{let s=`<rect x="40" y="200" width="420" height="16" fill="#a1887f" stroke="${OL}" stroke-width="2.5" transform="translate(${shift},0)"/>`;
   const cube=(x,y,c)=>`<rect x="${x}" y="${y}" width="34" height="30" rx="3" fill="${c}" stroke="${OL}" stroke-width="2"/>`;
   let g="";const cols=["#ffcc80","#f48fb1","#b39ddb","#80deea","#c5e1a5","#fff59d"];
   if(sel==="tall")for(let i=0;i<6;i++)g+=cube(233,170-i*30,cols[i]);
   if(sel==="wide")for(let r=0;r<2;r++)for(let c=0;c<3;c++)g+=cube(199+c*34,170-r*30,cols[r*3+c]);
   if(sel==="band"){for(let i=0;i<6;i++)g+=cube(216+(i%2)*17,170-i*30,cols[i]);g+=`<rect x="212" y="24" width="76" height="176" rx="6" fill="none" stroke="#e53935" stroke-width="4" stroke-dasharray="8 5"/>`}
   s+=`<g transform="translate(${shift},0) rotate(${fall?(sel==="tall"?62:0):shift/3} 250 200)">${g}</g>`;return svg(500,225,s)};
  el.innerHTML=`<div class="ctrl">${Object.entries(D).map(([k,v])=>`<button class="btn ghost" data-d="${k}">${v[0]}</button>`).join("")}</div><div id="v"></div><div class="ctrl"><button class="btn" id="s1">〰️ اهتزاز خفيف</button><button class="btn pink" id="s2">💥 اهتزاز قوي</button></div>`;
  const v=el.querySelector("#v");v.innerHTML=draw(0);
  el.querySelectorAll("[data-d]").forEach(b=>b.onclick=()=>{if(busy)return;sel=b.dataset.d;v.innerHTML=draw(0);api.note("التصميم: "+D[sel][0])});
  let busy=false;const shake=async strong=>{if(busy)return;busy=true;const amp=strong?26:9;for(let i=0;i<10;i++){v.innerHTML=draw(i%2?amp:-amp);await sleep(70)}
   const ok=D[sel][1][strong?1:0];v.innerHTML=draw(0,!ok);api.note(ok?"✓ صمد المبنى":"💥 سقط المبنى!");
   tried[sel]=tried[sel]||["",""];tried[sel][strong?1:0]=ok?"صمد ✓":"سقط ✗";
   api.setRows(Object.entries(tried).map(([k,r])=>[D[k][0],r[0]||"—",r[1]||"—"]));
   busy=false;if(Object.keys(tried).length===3&&Object.values(tried).every(r=>r[0]&&r[1]))api.done()};
  el.querySelector("#s1").onclick=()=>shake(false);el.querySelector("#s2").onclick=()=>shake(true)},
 hint:"اختاري تصميمًا، ثم جرّبي الاهتزاز الخفيف والقوي لكل تصميم من التصاميم الثلاثة.",
 qs:[["أي التصاميم سقط عند الاهتزاز القوي؟",["البرج الطويل النحيف","المبنى القصير العريض","البرج المربوط","لم يسقط أي منها"],"قاعدته ضيقة ومركز ثقله مرتفع."],
  ["لماذا صمد المبنى القصير العريض؟",["لأن قاعدته عريضة ومركز ثقله منخفض","لأنه ملوّن","لأنه أخف","لأنه لم يهتز"],"القاعدة العريضة تزيد الثبات."],
  ["ماذا يمثل ربط البرج بالشريط المطاطي؟",["تقوية المباني لتتماسك أجزاؤها عند الزلازل","زيادة وزن المبنى","تزيين المبنى","زيادة الاهتزاز"],"يستعمل المهندسون دعامات وروابط لتقوية المباني."]],
 conclusion:"تصميم المبنى يؤثر في قدرته على مقاومة الزلازل؛ فالقاعدة العريضة والروابط التي تمسك أجزاءه تقلل من خطر انهياره."},
{id:"faults",kind:"lab",emoji:"🍬",title:"نموذج الصدوع بحلوى التوفي",
 goal:"تعملين نموذجًا يبيّن أثر القوى في الصخور، وكيف تتكسر مكوّنة صدوعًا.",
 question:"ماذا يحدث للصخور عند تعرضها لقوى الشد والضغط والقص؟",
 mats:[["🍬","ثلاث قطع حلوى توفي"],["🧻","مناديل"]],
 safety:["🚫 لا تأكلي الحلوى في المختبر"],
 steps:["انزعي أغلفة ثلاث قطع من حلوى التوفي.","أمسكي القطعة الأولى من طرفيها واسحبيهما ببطء في اتجاهين متعاكسين (شد).","ادفعي طرفي القطعة الثانية نحو الداخل (ضغط).","حرّكي طرفي القطعة الثالثة أفقيًّا باتجاهين متعاكسين (قص)، وسجّلي ملاحظاتك."],
 table:{cols:["القوة","ماذا حدث لقطعة الحلوى؟","نوع الصدع الناتج"]},
 sim(el,api){const F={pull:["الشد ↔","استطالت ثم انقطعت، وانزلق جزء إلى الأسفل","صدع عادي"],push:["الضغط →←","انضغطت وارتفع جزء فوق الآخر","صدع معكوس"],shear:["القص ⇅","انزلق الجزءان أفقيًّا بجوار بعضهما","صدع جانبي (انزلاقي)"]};const done={};
  const draw=(k,p)=>{let s="";const y=90;
   if(!k){s+=`<rect x="120" y="${y}" width="260" height="50" rx="10" fill="#d7a86e" stroke="${OL}" stroke-width="3"/>`}
   if(k==="pull"){const g=p*40;s+=`<rect x="${120-g}" y="${y+p*10}" width="130" height="50" rx="10" fill="#d7a86e" stroke="${OL}" stroke-width="3"/><rect x="${250+g}" y="${y}" width="130" height="50" rx="10" fill="#d7a86e" stroke="${OL}" stroke-width="3"/>`+T(250,40,"قوة الشد",20,"#e53935")+`<path d="M180,34 h-60 m0,0 l10,-7 m-10,7 l10,7 M320,34 h60 m0,0 l-10,-7 m10,7 l-10,7" stroke="#e53935" stroke-width="4" fill="none"/>`}
   if(k==="push"){const g=p*24;s+=`<rect x="${120+g}" y="${y}" width="140" height="50" rx="10" fill="#d7a86e" stroke="${OL}" stroke-width="3"/><rect x="${240-g}" y="${y-p*26}" width="140" height="50" rx="10" fill="#c4935a" stroke="${OL}" stroke-width="3"/>`+T(250,40,"قوة الضغط",20,"#1e88e5")+`<path d="M110,34 h60 m0,0 l-10,-7 m10,7 l-10,7 M390,34 h-60 m0,0 l10,-7 m-10,7 l10,7" stroke="#1e88e5" stroke-width="4" fill="none"/>`}
   if(k==="shear"){const g=p*30;s+=`<rect x="${120+g}" y="${y}" width="260" height="24" rx="8" fill="#d7a86e" stroke="${OL}" stroke-width="3"/><rect x="${120-g}" y="${y+26}" width="260" height="24" rx="8" fill="#c4935a" stroke="${OL}" stroke-width="3"/>`+T(250,40,"قص: انزلاق أفقي",20,"#8456cf")}
   return svg(500,190,s)};
  el.innerHTML=`<div id="v"></div><div class="ctrl"><button class="btn pink" data-f="pull">⟷ قوة الشد</button><button class="btn" data-f="push">→← قوة الضغط</button><button class="btn alt" data-f="shear">⇅ قوة القص</button></div>`;
  const v=el.querySelector("#v");v.innerHTML=draw();
  el.querySelectorAll("[data-f]").forEach(b=>b.onclick=async()=>{const k=b.dataset.f;for(let i=0;i<=10;i++){v.innerHTML=draw(k,i/10);await sleep(60)}api.note("💡 "+F[k][1]+" ← "+F[k][2]);done[k]=1;api.setRows(Object.keys(done).map(x=>F[x]));if(Object.keys(done).length===3)api.done()})},
 qs:[["قوة الشد تسبب في الصخور:",["صدعًا عاديًّا","صدعًا معكوسًا","صدعًا جانبيًّا","لا شيء"],"تسحب الصخور فينزلق جزء منها إلى أسفل."],
  ["قوة الضغط تسبب:",["صدعًا معكوسًا","صدعًا عاديًّا","صدعًا جانبيًّا","بركانًا"],"تدفع الصخور فيرتفع جزء فوق الآخر."],
  ["لماذا تنثني الحلوى أولًا ثم تتكسر؟",["لأن الصخور تتحمل القوى إلى حد معين ثم تنكسر فجأة","لأنها ساخنة","لأنها لا تتأثر بالقوى","لأن اللون تغير"],"تتراكم الطاقة ثم تتحرر فجأة فيحدث الزلزال."]],
 conclusion:"عندما تتعرض الصخور لقوى الشد أو الضغط أو القص فإنها تنثني ثم تنكسر عند تجاوز حد مرونتها، فتتكون الصدوع وتتحرر الطاقة على هيئة زلزال."}
]};
