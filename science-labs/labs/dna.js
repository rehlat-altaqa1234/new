window.LAB={slug:"dna",chapter:8,chapterName:"الثامن: الوراثة",lesson:"مادة الوراثة DNA",title:"مختبر DNA",icon:"🧬",
exps:[
{id:"model",kind:"lab",emoji:"🧬",title:"نموذج لجزيء DNA",
 goal:"تعملين نموذجًا لجزيء DNA، وتكملين الشريط المقابل بحسب قاعدة ازدواج القواعد النيتروجينية.",
 question:"كيف ترتبط القواعد النيتروجينية في شريطي DNA؟",
 mats:[["📄","أوراق"],["🖍️","أقلام ملونة"],["🖼️","شريط لصورة DNA"]],
 safety:[],
 steps:["ارسمي سُلّمًا طويلًا يمثل جانباه السكر والفوسفات.","اكتبي على أحد الجانبين تسلسلًا من القواعد النيتروجينية.","أكملي الشريط المقابل: A مع T، و G مع C.","لوّني كل قاعدة بلون مختلف، ثم قارني نموذجك بصورة DNA."],
 table:{cols:["الشريط الأول","الشريط المقابل"]},
 sim(el,api){const B={A:"#ef5350",T:"#ffd54f",G:"#42a5f5",C:"#66bb6a"},P={A:"T",T:"A",G:"C",C:"G"};const seq=shuffle("ATGCATGC".split(""));const ans=[];
  const draw=()=>{let s=`<rect x="20" y="10" width="14" height="${seq.length*34+6}" rx="6" fill="#c6a6ec" stroke="${OL}" stroke-width="2"/><rect x="366" y="10" width="14" height="${seq.length*34+6}" rx="6" fill="#f7a8d0" stroke="${OL}" stroke-width="2"/>`;
   seq.forEach((b,i)=>{const y=28+i*34;s+=`<rect x="34" y="${y-11}" width="150" height="22" rx="8" fill="${B[b]}" stroke="${OL}" stroke-width="2"/>`+T(110,y+6,b,16);
    if(ans[i])s+=`<rect x="216" y="${y-11}" width="150" height="22" rx="8" fill="${B[ans[i]]}" stroke="${OL}" stroke-width="2"/>`+T(290,y+6,ans[i],16)+`<line x1="184" y1="${y}" x2="216" y2="${y}" stroke="${OL}" stroke-width="2" stroke-dasharray="3 3"/>`;
    else if(i===ans.length)s+=`<rect x="216" y="${y-11}" width="150" height="22" rx="8" fill="#fff" stroke="#e46aa0" stroke-width="2" stroke-dasharray="5 4"/>`+T(290,y+6,"؟",16,"#e46aa0")});
   return svg(400,seq.length*34+24,s)};
  el.innerHTML=`<div id="v" style="max-width:420px;margin:auto"></div><div class="ctrl">${["A","T","G","C"].map(b=>`<button class="btn" style="background:${B[b]};color:#3d2433;font-size:20px;min-width:56px" data-b="${b}">${b}</button>`).join("")}</div>`;
  const v=el.querySelector("#v");v.innerHTML=draw();
  el.querySelectorAll("[data-b]").forEach(btn=>btn.onclick=()=>{const i=ans.length;if(i>=seq.length)return;if(btn.dataset.b===P[seq[i]]){ans.push(btn.dataset.b);api.ok();api.row([seq[i],ans[i]]);v.innerHTML=draw();api.note(`✓ ${seq[i]} يرتبط مع ${ans[i]}`);if(ans.length===seq.length){api.note("🧬 اكتمل نموذج DNA!");api.done()}}else{api.no();api.note(`القاعدة ${seq[i]} لا ترتبط مع ${btn.dataset.b}`)}})},
 hint:"اختاري القاعدة المكمّلة لكل قاعدة في الشريط الأول.",
 qs:[["إذا كان تسلسل أحد الشريطين A-T-G، فإن الشريط المقابل:",["T-A-C","A-T-G","G-C-A","C-G-T"],"A مع T، و T مع A، و G مع C."],
  ["يشبه شكل جزيء DNA:",["سلّمًا ملتويًا (حلزونًا مزدوجًا)","كرة","خطًّا مستقيمًا","مثلثًا"],"اكتشف شكله واطسون وكريك اعتمادًا على صور روزاليند فرانكلين."],
  ["يتكوّن جانبا سلّم DNA من:",["السكر والفوسفات","القواعد النيتروجينية","البروتينات","الدهون"],"أما الدرجات فمن أزواج القواعد النيتروجينية."]],
 conclusion:"جزيء DNA سلسلتان ملتويتان على هيئة سلّم، جانباه من السكر والفوسفات، ودرجاته أزواج من القواعد النيتروجينية: الأدينين مع الثايمين، والجوانين مع السايتوسين."},
{id:"protein",kind:"extra",emoji:"🔗",title:"من DNA إلى البروتين",
 goal:"تتتبعين خطوات صنع البروتين في الخلية.",
 question:"كيف تُترجم المعلومات الموجودة في الجين إلى بروتين؟",
 mats:[["🧬","بطاقة جين"],["✉️","بطاقة RNA الرسول"],["🚚","بطاقة RNA الناقل"],["🏭","بطاقة الرايبوسوم"]],
 safety:[],
 steps:["اقرئي بطاقات المراحل.","رتّبيها بحسب تسلسل صنع البروتين في الخلية."],
 table:{cols:["الترتيب","ماذا يحدث؟"]},
 sim(el,api){const S=["🧬 في النواة: ينفصل جزء من DNA (الجين)","✉️ يُنسخ الجين في صورة RNA الرسول","🚪 يخرج RNA الرسول من النواة إلى السيتوبلازم","🏭 يرتبط RNA الرسول بالرايبوسوم","🚚 يحمل RNA الناقل الأحماض الأمينية إلى الرايبوسوم","🔗 ترتبط الأحماض الأمينية معًا فيتكوّن البروتين"];let k=0;
  const r=()=>{el.innerHTML=`<div class="ctrl" style="flex-direction:column">${shuffle(S).map(s=>`<button class="btn ghost" style="width:min(520px,100%)" ${S.indexOf(s)<k?"disabled":""}>${s}</button>`).join("")}</div>`;
   el.querySelectorAll("button").forEach(b=>b.onclick=()=>{if(k>=S.length)return;if(b.textContent===S[k]){api.ok();api.row([k+1,S[k]]);k++;if(k===S.length){api.note("🎉 صُنع البروتين!");api.done()}r()}else{api.no();api.note("ليست هذه الخطوة التالية")}})};r()},
 qs:[["أين تُصنع البروتينات في الخلية؟",["في الرايبوسومات","في النواة","في الفجوة","في الجدار الخلوي"],"بمساعدة أنواع RNA الثلاثة."],
  ["نوع RNA الذي ينقل الرسالة من النواة إلى الرايبوسوم:",["RNA الرسول","RNA الناقل","RNA الرايبوسومي","DNA"],"يحمل نسخة من تعليمات الجين."]],
 conclusion:"يحمل الجين تعليمات صنع البروتين، فيُنسخ في صورة RNA رسول ينتقل إلى الرايبوسوم، ويحمل RNA الناقل الأحماض الأمينية فترتبط بالترتيب الصحيح مكوّنة البروتين."}
]};
