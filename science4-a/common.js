/* أدوات رسم مشتركة · ألعاب العلوم · أ. أفنان الطلحي */
const OL="#3d2433";
function lighten(hex,a){const n=parseInt(hex.slice(1),16);let r=n>>16,g=n>>8&255,b=n&255;r=Math.round(r+(255-r)*a);g=Math.round(g+(255-g)*a);b=Math.round(b+(255-b)*a);return "#"+((1<<24)+(r<<16)+(g<<8)+b).toString(16).slice(1);}
function spark(x,y,r,c){return `<path d="M${x},${y-r} Q${x+r*.18},${y-r*.18} ${x+r},${y} Q${x+r*.18},${y+r*.18} ${x},${y+r} Q${x-r*.18},${y+r*.18} ${x-r},${y} Q${x-r*.18},${y-r*.18} ${x},${y-r}Z" fill="${c}" stroke="${OL}" stroke-width="1.2"/>`;}
function tx(x,y,t,size=12,c=OL,w=900){return `<text x="${x}" y="${y}" font-size="${size}" text-anchor="middle" font-family="Arial,Almarai" font-weight="${w}" fill="${c}">${t}</text>`;}
function sky(c){return `<rect x="-300" y="-200" width="800" height="600" fill="${c}"/>`;}
function floor(c="#efe2f5",y=176){return `<rect x="-300" y="${y}" width="800" height="${400-y}" fill="${c}"/>`;}
function ring(x,y,r,f,sw=3){return `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${OL}" stroke-width="${sw}"/>`;}
function box(x,y,w,h,f,rx=4,sw=3){return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}" stroke="${OL}" stroke-width="${sw}"/>`;}
function ln(d,c,w=3){return `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;}
function dash(d){return `<path d="${d}" stroke="#b9a6cc" stroke-width="2.5" stroke-dasharray="6 6" fill="none" stroke-linecap="round"/>`;}
