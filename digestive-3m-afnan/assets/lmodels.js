// مجسّمات دروس الأجهزة (three.js) – ملصقات ثلاثية الأبعاد ومسارات وجسيمات
import {THREE,glow,label} from './arcore.js';
export {THREE,glow,label};
const LD=new THREE.TextureLoader();
/* ملصق مجسّم: وجه أمامي وخلفي مع إطار مضيء */
export function card(url,h=3){
  const g=new THREE.Group();
  const front=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({transparent:true,alphaTest:.04,side:THREE.FrontSide}));
  const back=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({transparent:true,alphaTest:.04,side:THREE.BackSide,color:0xd8d8d8}));
  back.position.z=-.03;g.add(front,back);
  LD.load(url,t=>{t.colorSpace=THREE.SRGBColorSpace;const a=t.image.width/t.image.height;[front,back].forEach(m=>{m.material.map=t;m.material.needsUpdate=true;m.scale.set(h*a,h,1)})});
  front.scale.set(h,h,1);back.scale.set(h,h,1);
  g.userData.base=h;return g;
}
/* مسار متعرّج بين الملصقات تتحرك فيه كرة (لقمة / قطرة) */
export function journey(urls,{color=0xC98B4E,tube=0xf2a7a0,size=1.6}={}){
  const g=new THREE.Group(),pts=[],cards=[];const n=urls.length;
  urls.forEach((u,i)=>{const y=3.2-i*(6.4/(n-1)),x=(i%2?1.7:-1.7);const c=card(u,size);c.position.set(x,y,0);g.add(c);cards.push(c);pts.push(new THREE.Vector3(x*.55,y,.35))});
  const curve=new THREE.CatmullRomCurve3(pts);
  g.add(new THREE.Mesh(new THREE.TubeGeometry(curve,140,.09,10),new THREE.MeshStandardMaterial({color:tube,roughness:.55,transparent:true,opacity:.85})));
  const ball=new THREE.Mesh(new THREE.SphereGeometry(.3,28,18),new THREE.MeshStandardMaterial({color,roughness:.5,metalness:.1}));g.add(ball);
  const gl=glow(0xfff3c4,1.6,.7);g.add(gl);
  let t=0,target=null,speed=.08;
  g.userData={cards,tick(dt){if(target!==null){t+=(target-t)*Math.min(1,dt*2.5)}else{t=(t+dt*speed)%1}const p=curve.getPointAt(Math.min(.999,Math.max(0,t)));ball.position.copy(p);gl.position.copy(p);ball.scale.setScalar(1-.45*t);
      cards.forEach((c,i)=>{const near=Math.abs(i/(n-1)-t)<.09;const s=near?1.18:1;c.scale.lerp(new THREE.Vector3(s,s,s),dt*4)})},
    goto(i){target=i/(n-1)},free(){target=null}};
  return g;
}
/* حلقة من الملصقات تدور حول المركز؛ focus(i) يقدّم أحدها */
export function ring(urls,R=3,size=1.7){
  const g=new THREE.Group(),cards=urls.map((u,i)=>{const c=card(u,size);g.add(c);return c});let ang=0,focus=-1;
  g.userData={cards,tick(dt){ang+=dt*.35;cards.forEach((c,i)=>{const a=ang+i*2*Math.PI/cards.length;const f=i===focus;const tx=f?0:Math.sin(a)*R,tz=f?2.2:Math.cos(a)*R-1,ty=f?.2:Math.sin(a*2)*.3;c.position.lerp(new THREE.Vector3(tx,ty,tz),dt*3);c.rotation.y=f?0:a*.15;const s=f?1.6:1;c.scale.lerp(new THREE.Vector3(s,s,s),dt*3)})},
    focus(i){focus=i}};
  return g;
}
/* جسيمات تتدفق عبر عضو: كل نوع {c,r,pass,ret} – pass: يعبر المرشّح، ret: نسبة ما يعود إلى الدم */
export function filterFlow(url,types){
  const g=new THREE.Group();const k=card(url,2.6);g.add(k);
  const P=[];const geo=new THREE.SphereGeometry(1,14,10);
  for(let i=0;i<70;i++){const ty=types[i%types.length];const m=new THREE.Mesh(geo,new THREE.MeshStandardMaterial({color:ty.c,roughness:.4,emissive:ty.c,emissiveIntensity:.15}));m.scale.setScalar(ty.r);m.userData={ty,t:Math.random(),path:0};g.add(m);P.push(m)}
  const lab=[label('دم داخل','#fff','rgba(200,40,40,.8)',.6),label('دم منقّى','#fff','rgba(30,91,90,.85)',.6),label('بول','#3b2a00','rgba(242,210,58,.9)',.6)];
  lab[0].position.set(-4,1.6,0);lab[1].position.set(4,1.6,0);lab[2].position.set(0,-3.6,0);lab.forEach(l=>g.add(l));
  let only=null;
  function pos(m){const u=m.userData,t=u.t;if(t<.5){const s=t/.5;return new THREE.Vector3(-4+4*s,1+Math.sin(s*9)*.15,.2)}
    const s=(t-.5)/.5;if(!u.ty.pass)return new THREE.Vector3(4*s,1-.2*s,.2);
    if(u.path===1)return new THREE.Vector3(4*s,1-s*.2,.4);return new THREE.Vector3(Math.sin(s*6)*.25,1-4.4*s,.3)}
  g.userData={tick(dt){P.forEach(m=>{const u=m.userData;u.t+=dt*.16;if(u.t>=1){u.t=0;u.path=0}if(u.t>.5&&u.path===0)u.path=(u.ty.pass&&Math.random()<u.ty.ret)?1:2;
      m.position.copy(pos(m));m.visible=!only||only===u.ty.id})},show(id){only=id}};
  return g;
}
/* يطفو ويدور */
export function floaty(obj){let t=0;return dt=>{t+=dt;obj.position.y=Math.sin(t*1.5)*.2;obj.rotation.y=Math.sin(t*.6)*.5}}
