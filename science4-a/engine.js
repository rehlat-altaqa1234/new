
/* ===== محرك ألعاب العلوم · إعداد أ. أفنان الطلحي ===== */
const LS=window.LESSON;
const CONFIG={teacher:"أ. أفنان الطلحي",school:"الابتدائية والمتوسطة الأولى بصخيبرة",lesson:LS.lesson};
const Q=LS.Q, ITEMS=LS.ITEMS, ITEM_MSG=LS.MSG;
const OK_MSG=LS.OK||[["إجابة صحيحة!","أضيفي جزءًا جديدًا 🌟"],["رائعة يا عالِمة!","إجابة دقيقة كالميزان ⚖️"],["أحسنتِ!","معلومة علمية متينة 💪"],["ممتازة!","فكرتك أضاءت التحدي 💡"],["إبداع!","هكذا يفكر العلماء 🔬"]];
const NO_MSG=LS.NO||[["لا بأس!","العلماء يتعلمون من كل محاولة 🔁"],["قريبة جدًا!","السؤال القادم لكِ 💪"],["محاولة شجاعة!","كل تجربة تقرّبك من الاكتشاف 🌱"]];
const DYES={pb:["#f7a8d0","#8ec5f5"],py:["#c79bea","#ffe27a"],tp:["#7fe0d0","#f7a8d0"],mr:["#ff9e9e","#b9a5f0"],rb:["#ffab91","#ffe082"],pp:["#f06292","#ba68c8"]};
const BODY=LS.BODY||["#cfe9ff","#e6d9ff","#ffd9ea","#d8f5ee","#fff0c9","#dff1ff"];
const H={OL,lighten,spark,tx,DYES,BODY};
function avatar(s,i){return `<svg viewBox="0 0 200 210" role="img" aria-label="${W.thing} ${dn(s)}">${LS.draw(s.look||{},i,H)}</svg>`;}
const IC=LS.IC;
const ic=id=>{const v=IC[id]||"⭐";return v.includes("<")?v:`<span class="emo">${v}</span>`;};
const W=Object.assign({part:"جزء",partA:"جزءًا",parts:"الأجزاء",hero:"العلوم",go:"ابدئي ✨"},LS.W);
W.pick=W.pick||`اختاري ${W.partA} واحدًا ل${W.myThing} 🌟`;
W.full=W.full||`اكتمل ${W.myThing.replace(/ك$/,"ك")}! خذي نجمة إضافية ⭐`;
W.hintSolo=W.hintSolo||`اختاري الإجابة؛ كل إجابة صحيحة تضيف ${W.partA} جديدًا ل${W.myThing} 🌟`;
W.hintGroup=W.hintGroup||`اختاري إجابة المجموعة، ثم اضغطي «+ إجابة صحيحة» تحت ${W.thing} المجموعة الفائزة`;
W.soloMode=W.soloMode||`طالبة واحدة تجيب، وكل إجابة صحيحة تضيف ${W.partA} ل${W.herThing} تلقائيًا`;
W.groupMode=W.groupMode||`من ٢ إلى ٦ مجموعات تتنافس، والمعلمة تمنح ${W.partA} للفائزة`;
W.reset=W.reset||`ستعود كل ${W.things} إلى البداية، ويبدأ العد من السؤال الأول.`;
W.step4h=W.step4h||`ابني ${W.thing}`;
W.owner=W.owner||`مالكة ${W.thing} 🏆`;
/* صور المراحل */
function stageLook(k){const L={};let n=0;for(const it of ITEMS){if(n>=k)break;if(it.lock&&L[it.lock]===undefined)continue;L[it.id]=it.colors?it.colors[n%it.colors.length]:true;n++;}return L;}
const DEFS='<defs><linearGradient id="gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe082"/><stop offset="1" stop-color="#e0a21c"/></linearGradient><linearGradient id="silver" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4f7f9"/><stop offset="1" stop-color="#9aa6ad"/></linearGradient><linearGradient id="rose" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbd3d6"/><stop offset="1" stop-color="#d27e88"/></linearGradient><filter id="soft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3"/></filter></defs>';
function svgStr(look,i){return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 210" width="200" height="210">${DEFS}${LS.draw(look,i,H)}</svg>`;}
const uri=(look,i)=>"data:image/svg+xml;charset=utf-8,"+encodeURIComponent(svgStr(look,i));
const N=ITEMS.length;
const IMG={logo:"img/moe.png",c00:uri({},0),c01:uri(stageLook(Math.ceil(N/3)),1),c02:uri(stageLook(Math.ceil(2*N/3)),2),c03:uri(stageLook(N),3),c10:uri(stageLook(Math.ceil(N/2)),4),c11:uri(stageLook(2),5),c12:uri(stageLook(N-2),1),c13:uri(stageLook(N),4)};
document.querySelectorAll("[data-img]").forEach(im=>im.src=IMG[im.dataset.img]);
document.querySelectorAll(".ttl").forEach(h=>h.innerHTML=`${LS.title[0]} <span>${LS.title[1]}</span>`);
document.title=`${LS.title[0]} ${LS.title[1]} · ألعاب العلوم`;
const LET=["أ","ب","ج","د"];
const ar=n=>Number(n).toLocaleString("ar-EG");
/* ===== الحالة ===== */
const KEY="sci4a-game-"+LS.slug;
function mkStudents(n){return Array.from({length:n},()=>({name:"",look:{},order:[],stars:0}));}
function fresh(){return{mode:null,n:6,q:0,ans:{},awarded:{},students:mkStudents(6),shuffle:Q.map(()=>shuffled([0,1,2,3]))};}
function shuffled(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
let S;
try{S=JSON.parse(localStorage.getItem(KEY))}catch(e){}
if(!S||!S.students||S.shuffle?.length!==Q.length)S=fresh();
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
const active=()=>S.mode==="solo"?S.students.slice(0,1):S.students.slice(0,S.n);
const dn=s=>{const i=S.students.indexOf(s);return s.name||(S.mode==="solo"?"البطلة":"المجموعة "+ar(i+1));};
const score=s=>s.order.length+s.stars;
const correctCount=()=>Object.values(S.ans).filter(v=>v===0).length;

/* ===== بطاقات الخلايا ===== */
const $=id=>document.getElementById(id);
function leaderIdx(){if(S.mode==="solo")return[];const A=active(),m=Math.max(...A.map(score));return m>0?A.map((s,i)=>score(s)===m?i:-1).filter(i=>i>=0):[];}
function renderHeader(){
  $("sub").innerHTML=`${CONFIG.lesson}${S.mode?`<span class="modeTag">${S.mode==="solo"?"تحدٍّ فردي":"تحدٍّ جماعي"}</span>`:""}`;
  $("hint").textContent=S.mode==="solo"
    ?W.hintSolo
    :W.hintGroup;
}
function renderStudents(popIdx){
  const A=active(),lead=leaderIdx();
  const el=$("students");el.className="students "+(S.mode==="solo"?"solo":"n"+A.length);
  el.innerHTML=A.map((s,i)=>`
   <article class="card ${lead.includes(i)?"lead":""}">
     ${lead.includes(i)?'<span class="crownTag">في الصدارة</span>':""}
     <input class="nameIn" data-name="${i}" value="${s.name.replace(/"/g,"&quot;")}" placeholder="${S.mode==="solo"?"اكتبي اسمك":"اسم المجموعة "+ar(i+1)}" aria-label="الاسم ${ar(i+1)}">
     <button class="mirror ${popIdx===i?"pop":""}" data-view="${i}" aria-label="عرض ${W.thing} ${dn(s)}">${avatar(s,i)}</button>
     <div class="chips">${ITEMS.map(it=>`<span class="${s.look[it.id]!==undefined?"on":""}" title="${it.name}">${ic(it.id)}</span>`).join("")}</div>
     <div class="score">${W.parts} <b>${ar(s.order.length)}</b>${s.stars?` · ⭐ ${ar(s.stars)}`:""}${S.mode==="solo"?` · الإجابات الصحيحة <b>${ar(correctCount())}</b>`:""}</div>
     ${S.mode==="solo"?`<p class="soloNote">اضغطي على صورتك لتغيير الألوان</p>`:`<button class="plus" data-earn="${i}">+ إجابة صحيحة</button>`}
   </article>`).join("");
}
$("students").addEventListener("input",e=>{const n=e.target.closest("[data-name]");if(!n)return;S.students[+n.dataset.name].name=n.value.trim();save();});
$("students").addEventListener("click",e=>{
  const v=e.target.closest("[data-view]"),p=e.target.closest("[data-earn]");
  if(p)openModal(+p.dataset.earn,true);
  else if(v)openModal(+v.dataset.view,false);
});

/* ===== الصالون ===== */
let M=null;
function openModal(i,token){M={i,token};renderModal();$("modal").hidden=false;}
function closeModal(){const i=M?.i;$("modal").hidden=true;M=null;renderStudents(i);}
function swatch(it,c){return DYES[c]?`linear-gradient(90deg,${DYES[c][0]} 50%,${DYES[c][1]} 50%)`:c;}
function renderModal(){
  const s=S.students[M.i],all=s.order.length>=ITEMS.length;
  let status;
  if(M.token&&!all)status=`<div class="status go">أحسنتِ يا ${dn(s)}! ${W.pick}</div>`;
  else if(M.token&&all)status=`<div class="status done">${W.full}</div>`;
  else if(M.used&&M.msg){const m=ITEM_MSG[M.msg];status=`<div class="msg"><span class="mi">${M.msg==="star"?ic(ITEMS[N-1].id):ic(M.msg)}</span><p>${m[0]}<small>${m[1]} يمكنك تغيير اللون ثم الضغط على «تم».</small></p></div>`;}
  else status=`<div class="status view">لتغيير الألوان فقط. ${W.part} الجديد يُكسب بإجابة صحيحة.</div>`;
  $("modal").innerHTML=`<div class="panel" role="dialog" aria-modal="true" aria-label="${W.thing} ${dn(s)}">
    <div><div class="bigMirror" id="bigM">${avatar(s,M.i)}</div></div>
    <div>
      <h2>${W.thing} ${dn(s)}</h2>
      <p class="sub">${W.parts}: ${ar(s.order.length)} من ${ar(ITEMS.length)}${s.stars?` · ⭐ ${ar(s.stars)}`:""}</p>
      ${status}
      <div class="tiles">${ITEMS.map(it=>{
        const done=s.look[it.id]!==undefined, pre=!it.lock||s.look[it.lock]!==undefined, avail=M.token&&!done&&!all&&pre;
        const cls=done?"done":avail?"avail":"locked", dis=!done&&!avail?"disabled":"";
        const sw=it.colors?`<div class="sw">${it.colors.map(c=>`<button style="background:${swatch(it,c)}" class="${s.look[it.id]===c?"sel":""}" data-item="${it.id}" data-c="${c}" aria-label="لون" ${dis}></button>`).join("")}</div>`:(!pre&&!done?`<div class="lk">🔒 بعد «${ITEMS.find(x=>x.id===it.lock).name}»</div>`:`<div class="sw"></div>`);
        return `<div class="tile ${cls}"><button class="ic" data-item="${it.id}" ${dis} aria-label="${it.name}">${ic(it.id)}</button><div class="tn">${it.name}</div>${sw}</div>`;
      }).join("")}</div>
      <div class="prow">
        ${M.token&&all?`<button class="btn gold" id="starBtn">⭐ نجمة إضافية</button>`:""}
        <button class="btn green" id="doneBtn">تم ✓</button>
        ${s.order.length||s.stars?`<button class="btn" id="undoBtn">تراجع عن آخر ${W.part}</button>`:""}
      </div>
    </div></div>`;
}
$("modal").addEventListener("click",e=>{
  if(e.target.id==="modal"||e.target.closest("#doneBtn"))return closeModal();
  const s=S.students[M.i];
  if(e.target.closest("#undoBtn")){
    if(s.stars)s.stars--;else{const last=s.order.pop();delete s.look[last];
      // إزالة ما يعتمد عليه
      ITEMS.forEach(it=>{if(it.lock===last&&s.look[it.id]!==undefined){delete s.look[it.id];s.order=s.order.filter(x=>x!==it.id);}});}
    save();renderModal();return;
  }
  if(e.target.closest("#starBtn")){s.stars++;M.token=false;M.used=true;M.msg="star";save();renderModal();burst();return;}
  const b=e.target.closest("[data-item]");if(!b||b.disabled)return;
  const it=ITEMS.find(x=>x.id===b.dataset.item);
  const done=s.look[it.id]!==undefined;
  const color=b.dataset.c||(it.colors?(s.look[it.id]||it.colors[0]):true);
  if(done){if(it.colors){s.look[it.id]=color;save();renderModal();}return;}
  if(!M.token)return;
  if(it.lock&&s.look[it.lock]===undefined)return;
  s.look[it.id]=color;s.order.push(it.id);M.token=false;M.used=true;M.msg=it.id;save();renderModal();burst();
});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&M)closeModal();});
function burst(){
  const box=$("bigM");if(!box)return;
  const b=document.createElement("div");b.className="burst";
  for(let k=0;k<14;k++){const i=document.createElement("i");const a=Math.random()*6.28,d=60+Math.random()*90;
    i.style.left="50%";i.style.top="45%";i.style.setProperty("--dx",Math.cos(a)*d+"px");i.style.setProperty("--dy",Math.sin(a)*d+"px");
    i.style.background=["#f2b630","#8456cf","#e94e8a","#1fa391"][k%4];b.appendChild(i);}
  box.appendChild(b);setTimeout(()=>b.remove(),1000);
}

/* ===== الأسئلة ===== */
function renderQ(){
  const n=S.q,q=Q[n],order=S.shuffle[n],picked=S.ans[n];
  $("qnum").textContent=`سؤال ${ar(n+1)} من ${ar(Q.length)}`;
  $("qbar").style.width=((n+1)/Q.length*100)+"%";
  $("qtext").textContent=q[0];
  $("opts").innerHTML=order.map((o,k)=>{
    let cls="";if(picked!==undefined){if(o===0)cls="ok";else if(o===picked)cls="no";}
    return `<button class="opt ${cls}" data-o="${o}" ${picked!==undefined?"disabled":""}><b>${LET[k]}</b><span>${q[1][o]}</span></button>`;
  }).join("");
  const ex=$("explain");
  if(picked!==undefined){ex.hidden=false;ex.innerHTML=(picked===0?"<strong>إجابة صحيحة! </strong>":"<strong>الإجابة الصحيحة: "+q[1][0]+". </strong>")+q[2];}
  else ex.hidden=true;
  $("prev").disabled=n===0;
  $("next").textContent=n===Q.length-1?"التتويج 🏆":"السؤال التالي ←";
}
$("opts").addEventListener("click",e=>{
  const b=e.target.closest(".opt");if(!b||b.disabled)return;
  const o=+b.dataset.o,ok=o===0;S.ans[S.q]=o;save();renderQ();toast(ok);
  if(S.mode==="solo"){
    renderStudents();
    if(ok&&!S.awarded[S.q]){S.awarded[S.q]=true;save();setTimeout(()=>openModal(0,true),1100);}
  }
});
$("next").onclick=()=>{if(S.q<Q.length-1){S.q++;save();renderQ();}else showWin();};
$("prev").onclick=()=>{if(S.q>0){S.q--;save();renderQ();}};

/* ===== الأصوات ===== */
const SND={applause:new Audio("snd/applause.mp3"),oh:new Audio("snd/oh.mp3")};
SND.applause.volume=.9;SND.oh.volume=.9;
let soundOn=true;try{soundOn=localStorage.getItem(KEY+"-sound")!=="0"}catch(_){}
function setSoundBtn(){$("soundBtn").textContent=soundOn?"🔊":"🔇";}
setSoundBtn();
$("soundBtn").onclick=()=>{soundOn=!soundOn;try{localStorage.setItem(KEY+"-sound",soundOn?"1":"0")}catch(_){};if(!soundOn)Object.values(SND).forEach(a=>a.pause());setSoundBtn();};
function play(a,delay=0){if(!soundOn)return;setTimeout(()=>{try{a.currentTime=0;a.play().catch(()=>{});}catch(_){}},delay);}
function cheer(ok){Object.values(SND).forEach(a=>{a.pause();});if(ok){play(SND.applause);}else play(SND.oh);}
let toastT;
function toast(ok){cheer(ok);
  const L=ok?OK_MSG:NO_MSG,m=L[Math.floor(Math.random()*L.length)];
  const t=$("toast");t.classList.toggle("wrong",!ok);
  $("toastImg").src=ok?IMG.c13:IMG.c00;$("toastT").textContent=m[0];$("toastS").textContent=m[1];
  t.classList.add("show");clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove("show"),3500);
}
$("toast").onclick=()=>$("toast").classList.remove("show");

/* ===== البداية: نوع التحدي ===== */
let pick=null;
function showIntro(){
  pick=S.mode;
  const blank={name:"",look:{},order:[],stars:0};
  $("introOv").innerHTML=`<div class="intro" role="dialog" aria-modal="true" aria-label="نوع التحدي">
    <h2>أهلًا بكِ في <span>${LS.title[0]} ${LS.title[1]}</span></h2>
    <div class="help"><div class="say">${W.help}</div><img src="${IMG.c00}" alt="" style="border-radius:16px"></div>
    <div class="modes">
      <button class="mode ${pick==="solo"?"sel":""}" data-mode="solo"><div class="mp"><img src="${IMG.c00}" alt=""><span class="ar">←</span><img src="${IMG.c03}" alt=""></div><b>تحدٍّ فردي</b><span>${W.soloMode}</span></button>
      <button class="mode ${pick==="group"?"sel":""}" data-mode="group"><div class="mp"><img src="${IMG.c10}" alt=""><img src="${IMG.c01}" alt=""><img src="${IMG.c12}" alt=""></div><b>تحدٍّ جماعي</b><span>${W.groupMode}</span></button>
    </div>
    <div class="setup" id="setup"></div>
    <p class="nwarn" id="nwarn"></p>
    <div class="prow" style="justify-content:center"><button class="btn green" id="goBtn" style="font-size:20px;padding:10px 34px">ابدئي التحدي ✓</button></div>
    <h3 class="howT">طريقة اللعب</h3>
    <div class="steps">
      <div class="step"><div class="pic"><img src="${IMG.c10}" alt=""></div><span class="n">١</span><h3>اختاري التحدي</h3><p>فردي أو جماعي، واكتبي الاسم تحت ${W.thing}.</p></div>
      <div class="step"><div class="pic"><img src="${IMG.c01}" alt=""></div><span class="n">٢</span><h3>أجيبي السؤال</h3><p>${ar(Q.length)} سؤالًا من صفحات الدرس، بأربعة خيارات.</p></div>
      <div class="step"><div class="pic"><img src="${IMG.c11}" alt=""></div><span class="n">٣</span><h3>إجابة صحيحة؟</h3><p>في الجماعي تضغط المعلمة «+ إجابة صحيحة» تحت ${W.thing} المجموعة الفائزة.</p></div>
      <div class="step"><div class="pic">${avatar(blank,0)}<span class="ar">←</span>${avatar({name:"",look:stageLook(Math.ceil(N/2)),order:[1],stars:0},0)}</div><span class="n">٤</span><h3>${W.step4h}</h3><p>${ITEMS.slice(0,4).map(x=>x.name).join(" ← ")}…</p></div>
      <div class="step"><div class="pic"><img src="${IMG.c13}" alt=""></div><span class="n">٥</span><h3>بطلة ${W.hero}</h3><p>اجمعي ${W.parts} الـ ${ar(ITEMS.length)}، ثم نجومًا إضافية، واحصلي على شهادة 🎓</p></div>
    </div>
  </div>`;
  $("introOv").hidden=false;renderSetup();
}
function renderSetup(){
  const box=$("setup");if(!box)return;
  if(!pick){box.innerHTML="";return;}
  const n=pick==="solo"?1:S.n;
  box.innerHTML=(pick==="group"?`<div class="countRow">عدد المجموعات: ${[2,3,4,5,6].map(k=>`<button class="${S.n===k?"sel":""}" data-n="${k}">${ar(k)}</button>`).join("")}</div>`:"")+
   `<div class="sgrid ${pick==="solo"?"solo":""}">${S.students.slice(0,n).map((s,i)=>`<label class="nslot ${s.name?"filled":""}" id="ns${i}">${avatar({name:s.name,look:{},order:[],stars:0},i)}<input class="nameIn" id="ni${i}" data-ni="${i}" value="${s.name.replace(/"/g,"&quot;")}" placeholder="${pick==="solo"?"اكتبي اسمك":"المجموعة "+ar(i+1)}" autocomplete="off"></label>`).join("")}</div>`;
}
$("introOv").addEventListener("click",e=>{
  const m=e.target.closest("[data-mode]");
  if(m){pick=m.dataset.mode;document.querySelectorAll(".mode").forEach(x=>x.classList.toggle("sel",x.dataset.mode===pick));$("nwarn").textContent="";renderSetup();return;}
  const c=e.target.closest("[data-n]");
  if(c){S.n=+c.dataset.n;save();renderSetup();return;}
  if(!e.target.closest("#goBtn"))return;
  if(!pick){$("nwarn").textContent="اختاري نوع التحدي أولًا: فردي أو جماعي";return;}
  if(pick==="solo"&&!S.students[0].name){$("nwarn").textContent=`اكتبي اسمك تحت ${W.thing}`;$("ni0")?.focus();return;}
  if(S.mode&&S.mode!==pick){S.students=mkStudents(6).map((x,i)=>({...x,name:S.students[i].name}));S.ans={};S.awarded={};S.q=0;}
  S.mode=pick;save();$("introOv").hidden=true;renderAll();
});
$("introOv").addEventListener("input",e=>{const n=e.target.closest("[data-ni]");if(!n)return;const i=+n.dataset.ni;S.students[i].name=n.value.trim();$("ns"+i).classList.toggle("filled",!!S.students[i].name);$("nwarn").textContent="";save();});
$("howBtn").onclick=showIntro;

/* ===== التتويج والشهادة ===== */
function showWin(){
  const A=active();
  const ranked=A.map((s,i)=>({s,i})).sort((a,b)=>score(b.s)-score(a.s));
  const conf=Array.from({length:40},(_,k)=>`<i style="left:${Math.random()*100}%;background:${["#f2b630","#8456cf","#e94e8a","#1fa391"][k%4]};animation-duration:${3+Math.random()*3}s;animation-delay:${-Math.random()*5}s"></i>`).join("");
  let pod,certs;
  if(S.mode==="solo"){
    const t=ranked[0];
    pod=`<div class="pod only"><div class="pm">${avatar(t.s,t.i)}</div><div class="nm">${dn(t.s)}</div><div class="blk" style="background:var(--gold);color:#3b2a00">أجبتِ صحيحًا عن ${ar(correctCount())} من ${ar(Q.length)}<br>${W.parts} ${ar(t.s.order.length)} من ${ar(ITEMS.length)}${t.s.stars?" · ⭐ "+ar(t.s.stars):""}</div></div>`;
    certs=`<button class="btn gold" data-cert="0" data-rank="9">🎓 شهادة ${dn(t.s)}</button>`;
  }else{
    const top=ranked.slice(0,3),order=[top[1],top[0],top[2]].filter(Boolean);
    pod=order.map(t=>{const r=top.indexOf(t);return `<div class="pod p${r+1}"><div class="pm">${avatar(t.s,t.i)}</div><div class="nm">${dn(t.s)}</div><div class="blk">${ar(score(t.s))}</div></div>`;}).join("");
    certs=top.map((t,r)=>`<button class="btn gold" data-cert="${t.i}" data-rank="${r}">🎓 شهادة ${dn(t.s)}</button>`).join("");
    if(ranked.length>3)pod+=`<p style="flex-basis:100%;margin:8px 0 0;color:var(--muted)">${ranked.slice(3).map(t=>`${dn(t.s)}: ${ar(score(t.s))}`).join(" · ")}</p>`;
  }
  $("winOv").innerHTML=`<div class="win">
    <div class="confetti">${conf}</div>
    <img class="side l" src="${IMG.c03}" alt="" style="border-radius:20px"><img class="side r" src="${IMG.c13}" alt="" style="border-radius:20px">
    <h2>${S.mode==="solo"?"بطلة":"بطلات"} <span>${W.hero}</span> لهذا اليوم</h2>
    <p style="margin:0;color:var(--muted)">${CONFIG.lesson}</p>
    <div class="podium">${pod}</div>
    <div class="certrow">${certs}</div>
    <div class="prow" style="justify-content:center;position:relative"><button class="btn green" id="closeWin">العودة للتحدي</button></div>
  </div>`;
  $("winOv").hidden=false;
}
$("winOv").addEventListener("click",e=>{const c=e.target.closest("[data-cert]");if(c){showCert(+c.dataset.cert,+c.dataset.rank);return;}if(e.target.id==="winOv"||e.target.closest("#closeWin"))$("winOv").hidden=true;});
const RANKS=["المركز الأول","المركز الثاني","المركز الثالث"];
function hijri(){try{return new Intl.DateTimeFormat("ar-SA-u-ca-islamic-umalqura",{day:"numeric",month:"long",year:"numeric"}).format(new Date());}catch(_){return "";}}
let curCert=0;
function certAvatar(s,i){
  const defs='<defs><linearGradient id="cgold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe082"/><stop offset="1" stop-color="#e0a21c"/></linearGradient><linearGradient id="csilver" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4f7f9"/><stop offset="1" stop-color="#9aa6ad"/></linearGradient><linearGradient id="crose" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbd3d6"/><stop offset="1" stop-color="#d27e88"/></linearGradient><filter id="csoft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3"/></filter></defs>';
  return avatar(s,i).replace(/url\(#(gold|silver|rose|soft)\)/g,(m,k)=>`url(#c${k})`).replace(/(<svg[^>]*>)/,`$1${defs}`).replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" width="200" height="210" ');
}
function showCert(i,r){curCert=i;
  const s=S.students[i],solo=S.mode==="solo";
  const what=solo?`لتميّزها في «مدينة العناصر الانتقالية» في ${CONFIG.lesson}،<br>وإجابتها إجابةً صحيحة عن ${ar(correctCount())} من ${ar(Q.length)} سؤالًا.`
    :`لتميّزها في تحدّي «مدينة العناصر الانتقالية» في ${CONFIG.lesson}،<br>وحصولها على ${RANKS[r]} بمجموع ${ar(score(s))} ${score(s)===1?"نقطة":"نقاط"}.`;
  $("certOv").innerHTML=`<div class="cert" role="dialog" aria-modal="true" aria-label="شهادة تميز">
    <div class="frame">
      <div class="top"><div><b>المملكة العربية السعودية</b><br>وزارة التعليم${CONFIG.school?"<br>"+CONFIG.school:""}</div><img src="${IMG.logo}" alt="وزارة التعليم" style="height:74px;width:auto"><div style="text-align:left">علوم<br>${hijri()}</div></div>
      <h2>${W.certTitle}</h2>
      <div class="body">تشكر معلمة العلوم <b style="color:var(--pink)">${CONFIG.teacher}</b><br>${solo?"الطالبة":(s.name?"المجموعة":"")}<span class="who">${dn(s)}</span>${W.certDid}${solo?"":`<br><small>${RANKS[r]} بمجموع ${ar(score(s))} ${score(s)===1?"نقطة":"نقاط"}</small>`}<br>مع تمنياتنا بدوام التألق والنجاح 🌟</div>
      <div><div class="pic">${certAvatar(s,i)}</div><span class="rank">${solo?W.owner:RANKS[r]}</span></div>
      <div class="sign"><div><b>معلمة المادة</b>${CONFIG.teacher}</div><div style="text-align:left"><b>التوقيع</b>..............................</div></div>
    </div>
    <div class="prow" style="justify-content:center;margin-top:12px"><button class="btn gold" id="saveCert">📥 حفظ الشهادة صورة</button><button class="btn green" id="closeCert">رجوع للتتويج</button></div>
  </div>`;
  $("certOv").hidden=false;
}
async function saveCert(btn){
  const f=document.querySelector("#certOv .frame");if(!f||!window.html2canvas)return;
  btn.disabled=true;const t=btn.textContent;btn.textContent="جارٍ الحفظ…";
  try{const c=await html2canvas(f,{scale:2,backgroundColor:"#fffdf8",useCORS:true});
    const a=document.createElement("a");a.download="شهادة-"+dn(S.students[curCert])+".png";a.href=c.toDataURL("image/png");document.body.appendChild(a);a.click();a.remove();btn.textContent="تم الحفظ ✓";}
  catch(err){btn.textContent="تعذّر الحفظ، صوّري الشاشة";}
  setTimeout(()=>{btn.textContent=t;btn.disabled=false;},2500);
}
$("certOv").addEventListener("click",e=>{if(e.target.closest("#saveCert")){saveCert(e.target.closest("#saveCert"));return;}if(e.target.id==="certOv"||e.target.closest("#closeCert"))$("certOv").hidden=true;});
$("crownBtn").onclick=showWin;
$("resetBtn").onclick=()=>$("confirmOv").hidden=false;
$("noReset").onclick=()=>$("confirmOv").hidden=true;
$("yesReset").onclick=()=>{S=fresh();save();$("confirmOv").hidden=true;renderAll();showIntro();};

function renderAll(){renderHeader();renderQ();renderStudents();}

/* ===== الواجهة التعريفية ===== */

(()=>{const c=$("cover"),abs=[[6,12],[90,10],[4,70],[92,62],[50,4],[20,90],[78,92]],F=LS.floats||["⚛","🔬","🧪"];
  abs.forEach(([x,y],k)=>{const d=document.createElement("div");d.className="ab";d.style.left=x+"%";d.style.top=y+"%";d.style.animationDelay=(-k*.8)+"s";const e=F[k%F.length];d.innerHTML=`<svg viewBox="0 0 40 40"><rect x="3" y="3" width="34" height="34" rx="6" fill="#fff" stroke="#8456cf" stroke-width="2.5"/><text x="20" y="${e.length>2?25:27}" font-size="${e.length>2?11:16}" text-anchor="middle" font-family="Arial" font-weight="900" fill="#8456cf">${e}</text></svg>`;c.appendChild(d);});})();
$("cvHelp").innerHTML=`<div class="say">${W.help}</div><img src="${IMG.c00}" alt="" style="border-radius:16px">`;
$("cvLesson").textContent=LS.title[1]&&LS.lessonName||LS.title.join(" ");
$("cvGo").textContent=W.go;
$("resetTxt").textContent=W.reset;
$("cvGo").onclick=()=>{$("cover").hidden=true;if(!S.mode)showIntro();};
renderAll();
