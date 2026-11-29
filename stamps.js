/* WOODWERD Loop stamps: architectural reference and electrical symbols placed with the Stamp tool (Arch palette).
   One geometry source for the sheet (SVG) and the PDF export: each symbol returns strokes, fills and texts
   in page points (y down), centred on the placed point and scaled by u (the symbol radius). */
(function(){
/* modes: ar architecture, id industrial design, ui interface. A group shows in the modes it lists. */
const GROUPS=[
 {name:"References",modes:["ar"],items:[
  {id:"door",name:"Door tag",tag:"101"},
  {id:"window",name:"Window tag",tag:"A"},
  {id:"room",name:"Room tag",tag:"ROOM 101"},
  {id:"elev",name:"Elevation marker",tag:"1/A-201",dir:true},
  {id:"ielev",name:"Interior elevation",tag:"A-401",dir:true},
  {id:"level",name:"Level datum",tag:"T.O. SUBFLOOR 0'-0\""},
  {id:"north",name:"North arrow",tag:"",dir:true,notag:true}]},
 {name:"Electrical",modes:["ar"],items:[
  {id:"duplex",name:"Duplex outlet",tag:"",dir:true},
  {id:"gfci",name:"GFCI outlet",tag:"GFI",dir:true},
  {id:"wp",name:"Weatherproof outlet",tag:"WP",dir:true},
  {id:"r240",name:"240V outlet",tag:"",dir:true},
  {id:"switch",name:"Switch",tag:""},
  {id:"light",name:"Ceiling light",tag:""},
  {id:"can",name:"Recessed light",tag:""},
  {id:"sconce",name:"Wall sconce",tag:"",dir:true},
  {id:"fan",name:"Ceiling fan",tag:""},
  {id:"smoke",name:"Smoke / CO detector",tag:"SD"},
  {id:"data",name:"Data / TV",tag:"D"},
  {id:"tstat",name:"Thermostat",tag:"T"},
  {id:"speaker",name:"Speaker",tag:""},
  {id:"jbox",name:"Junction box",tag:"J"}]},
 {name:"Part and feature",modes:["id"],items:[
  {id:"balloon",name:"Part balloon",tag:"1"},
  {id:"datum",name:"Datum",tag:"A",dir:true},
  {id:"finish",name:"Surface finish",tag:"0.8"},
  {id:"hole",name:"Hole / thread",tag:"Ø3.2 THRU"},
  {id:"fastener",name:"Fastener",tag:"M3"},
  {id:"material",name:"Material / finish",tag:"PETG"},
  {id:"center",name:"Center mark",tag:"",notag:true}]},
 {name:"Interface",modes:["ui"],items:[
  {id:"step",name:"Flow step",tag:"1"},
  {id:"tap",name:"Tap target",tag:""},
  {id:"text",name:"Text change",tag:""},
  {id:"spacing",name:"Spacing",tag:"8",dir:true},
  {id:"align",name:"Align to",tag:"",dir:true,notag:true},
  {id:"color",name:"Color change",tag:"#C4944A"},
  {id:"icon",name:"Icon change",tag:""},
  {id:"add",name:"Add element",tag:""},
  {id:"bug",name:"Bug",tag:""}]},
 {name:"Drawing references",modes:["ar","id"],items:[
  {id:"section",name:"Section cut",tag:"1/A-301",dir:true},
  {id:"detail",name:"Detail reference",tag:"1/A-501"}]},
 {name:"Notes",modes:["ar","id","ui"],items:[
  {id:"keynote",name:"Keynote",tag:"1"},
  {id:"rev",name:"Revision delta",tag:"1"}]}];
const byId={};GROUPS.forEach(g=>g.items.forEach(s=>{s.group=g.name;byId[s.id]=s}));

function geom(sym,cx,cy,u,ang,tag){
  const out={strokes:[],fills:[],texts:[]},w=u*.16;tag=tag==null?"":String(tag);
  const ca=Math.cos(ang||0),sa=Math.sin(ang||0);
  /* local coords: +x is the stamp's direction (drag direction), rotated about the centre */
  const R=(x,y)=>[+(cx+x*ca-y*sa).toFixed(2),+(cy+x*sa+y*ca).toFixed(2)];
  const circ=(x,y,r,n=36)=>{const p=[];for(let j=0;j<n;j++){const a=j/n*Math.PI*2;p.push(R(x+r*Math.cos(a),y+r*Math.sin(a)))}return p};
  const arc=(x,y,r,a0,a1,n=20)=>{const p=[];for(let j=0;j<=n;j++){const a=a0+(a1-a0)*j/n;p.push(R(x+r*Math.cos(a),y+r*Math.sin(a)))}return p};
  const line=(...pts)=>pts.map(q=>R(q[0],q[1]));
  const S=(pts,closed,ww)=>out.strokes.push({pts,closed:!!closed,w:ww||w});
  const F=(pts,white)=>out.fills.push({pts,white:!!white});
  const T=(x,y,size,text,bold)=>{if(text)out.texts.push({x:cx+x,y:cy+y+size*.35,size,text,center:true,bold:!!bold})};/* texts stay upright */
  const fit=(t,max,base)=>Math.min(base,max/Math.max(1,t.length*.62));
  switch(sym){
   case"door":{F(circ(0,0,u),true);S(circ(0,0,u),true);T(0,0,fit(tag,u*1.7,u*.8),tag);break}
   case"window":{const p=[];for(let j=0;j<6;j++){const a=j/6*Math.PI*2;p.push(R(u*Math.cos(a),u*Math.sin(a)))}F(p,true);S(p,true);T(0,0,fit(tag,u*1.5,u*.8),tag);break}
   case"room":{const fs=u*.7,hw=Math.max(u*1.6,tag.length*fs*.33+u*.4),hh=u*.75;const p=[[cx-hw,cy-hh],[cx+hw,cy-hh],[cx+hw,cy+hh],[cx-hw,cy+hh]];F(p,true);S(p,true);T(0,0,fs,tag);break}
   case"keynote":{const p=line([u,0],[0,u],[-u,0],[0,-u]);F(p,true);S(p,true);T(0,0,fit(tag,u*1.2,u*.75),tag);break}
   case"rev":{const r=u*1.2,p=[[cx,cy-r],[cx+r*.87,cy+r*.5],[cx-r*.87,cy+r*.5]];F(p,true);S(p,true);T(0,r*.12,fit(tag,u*1.1,u*.7),tag);break}
   case"section":case"detail":case"elev":{const r=u*1.15;const[a,b]=tag.includes("/")?tag.split("/"):[tag,""];
    if(sym==="section"){F(line([r*.35,-r*.92],[r*2.2,0],[r*.35,r*.92]));}
    if(sym==="elev"){F(line([r*.7,-r*.72],[r*1.75,0],[r*.7,r*.72]));}
    F(circ(0,0,r),true);S(circ(0,0,r),true);
    if(b){out.strokes.push({pts:[[cx-r,cy],[cx+r,cy]],closed:false,w});T(0,-r*.42,fit(a,r*1.3,r*.62),a);T(0,r*.46,fit(b,r*1.6,r*.5),b)}else T(0,0,fit(a,r*1.6,r*.8),a);
    if(sym==="section")S(line([-r*1,0],[-r*2.6,0]),false,w*1.6);
    break}
   case"ielev":{const r=u*1.05;F(circ(0,0,r),true);S(circ(0,0,r),true);
    /* four pointers, numbered clockwise from plan north (up the sheet before any rotation) */
    [[0,-1,"1"],[1,0,"2"],[0,1,"3"],[-1,0,"4"]].forEach(([dx,dy,n])=>{const px=-dy,py=dx;
      F(line([dx*r*1.85,dy*r*1.85],[dx*r*.98+px*r*.62,dy*r*.98+py*r*.62],[dx*r*.98-px*r*.62,dy*r*.98-py*r*.62]));
      const q=R(dx*r*1.3,dy*r*1.3);out.texts.push({x:q[0],y:q[1]+u*.15,size:u*.42,text:n,center:true,bold:true,white:true})});
    T(0,0,fit(tag,r*1.6,r*.55),tag);break}
   case"level":{const r=u*.7;S(circ(0,0,r),true);
    const pie=(a0,a1)=>{const p=arc(0,0,r,a0,a1,10);p.push(R(0,0));return p};F(pie(-Math.PI/2,0));F(pie(Math.PI/2,Math.PI));
    S(line([-r*1.35,0],[r*1.35,0]),false,w*.8);S(line([0,-r*1.35],[0,r*1.35]),false,w*.8);
    const fs=u*.55,L=Math.max(u*3,tag.length*fs*.6+u);S(line([r,0],[r+L,0]));T(r+L/2,-fs*1.0,fs,tag,true);break}
   case"north":{const r=u*1.15;S(circ(0,0,r),true);F(line([r*.95,0],[-r*.6,-r*.45],[-r*.25,0],[-r*.6,r*.45]));const n=R(r*1.55,0);out.texts.push({x:n[0],y:n[1]+u*.3,size:u*.85,text:"N",center:true,bold:true});break}
   case"duplex":case"gfci":case"wp":case"r240":{const r=u*.6;F(circ(0,0,r),true);S(circ(0,0,r),true);
    const ys=sym==="r240"?[-r*.45,0,r*.45]:[-r*.32,r*.32];ys.forEach(y=>S(line([-r*1.6,y],[r*1.6,y])));
    if(tag){const q=R(0,r*1.9);out.texts.push({x:q[0],y:q[1]+u*.2,size:u*.55,text:tag,center:true,bold:true})}break}
   case"switch":{T(0,0,u*1.1,"S"+tag,true);break}
   case"light":{const r=u*.6;S(circ(0,0,r),true);[[1,1],[1,-1],[-1,1],[-1,-1]].forEach(([a,b])=>S(line([a*r*.7,b*r*.7],[a*r*1.35,b*r*1.35])));if(tag)T(0,0,u*.5,tag);break}
   case"can":{S(circ(0,0,u*.6),true);S(circ(0,0,u*.3),true);if(tag)T(0,u*1.1,u*.45,tag);break}
   case"sconce":{S(line([-u,0],[u,0]),false,w*1.4);const p=arc(0,0,u*.65,0,Math.PI);F(p,false);S(p,false);break}/* flat side on the wall, bulge toward +y after rotation */
   case"fan":{S(circ(0,0,u*.25),true);for(let j=0;j<4;j++){const a=j*Math.PI/2+Math.PI/4,cxx=Math.cos(a)*u*.85,cyy=Math.sin(a)*u*.85,p=[];
      for(let i=0;i<24;i++){const t=i/24*Math.PI*2,ex=u*.55*Math.cos(t),ey=u*.2*Math.sin(t);p.push(R(cxx+ex*Math.cos(a)-ey*Math.sin(a),cyy+ex*Math.sin(a)+ey*Math.cos(a)))}S(p,true)}break}
   case"smoke":case"tstat":case"jbox":{const r=u*.7;F(circ(0,0,r),true);S(circ(0,0,r),true);T(0,0,fit(tag,r*1.5,r*.8),tag,true);break}
   case"data":{const r=u*.8,p=[[cx,cy-r],[cx+r*.87,cy+r*.5],[cx-r*.87,cy+r*.5]];F(p);T(0,r*1.25,u*.5,tag,true);break}
   case"speaker":{const r=u*.7;F(circ(0,0,r),true);S(circ(0,0,r),true);F([[cx-r*.45,cy-r*.2],[cx-r*.15,cy-r*.2],[cx+r*.3,cy-r*.55],[cx+r*.3,cy+r*.55],[cx-r*.15,cy+r*.2],[cx-r*.45,cy+r*.2]]);if(tag)T(0,r*1.6,u*.45,tag);break}
   case"balloon":{F(circ(0,0,u),true);S(circ(0,0,u),true);T(0,0,fit(tag,u*1.6,u*.85),tag,true);break}
   case"datum":{const a=u*.75;F(line([u*1.9,0],[u*1.35,-u*.38],[u*1.35,u*.38]));S(line([u*.75,0],[u*1.35,0]));const b=[[cx-a,cy-a],[cx+a,cy-a],[cx+a,cy+a],[cx-a,cy+a]];F(b,true);S(b,true);T(0,0,fit(tag,a*1.6,u*.9),tag,true);break}
   case"finish":{S([[cx-u*.9,cy-u*.1],[cx-u*.45,cy+u*.6],[cx+u*.35,cy-u*.9],[cx+u*1.3,cy-u*.9]]);if(tag)out.texts.push({x:cx+u*.85,y:cy-u*1.05,size:u*.6,text:tag,center:true});break}
   case"hole":{const r=u*.5;S(circ(0,0,r),true);S([[cx-r*1.5,cy],[cx+r*1.5,cy]]);S([[cx,cy-r*1.5],[cx,cy+r*1.5]]);if(tag){const fs=u*.6;out.texts.push({x:cx+r*1.8,y:cy-r*.6,size:fs,text:tag});S([[cx+r*1.8,cy-r*.3],[cx+r*1.8+tag.length*fs*.55,cy-r*.3]])}break}
   case"fastener":{const p=[];for(let j=0;j<6;j++){const a=j/6*Math.PI*2;p.push([cx+u*.75*Math.cos(a),cy+u*.75*Math.sin(a)])}F(p,true);S(p,true);S(circ(0,0,u*.42),true);S([[cx-u*.28,cy],[cx+u*.28,cy]]);S([[cx,cy-u*.28],[cx,cy+u*.28]]);if(tag)T(0,u*1.25,u*.5,tag,true);break}
   case"material":{const fs=u*.6,hw=Math.max(u*1.2,tag.length*fs*.32+u*.4),hh=u*.6,r=hh*.6,p=[];
    [[hw-r,-hh+r,-Math.PI/2],[hw-r,hh-r,0],[-hw+r,hh-r,Math.PI/2],[-hw+r,-hh+r,Math.PI]].forEach(([x,y,a0])=>{for(let j=0;j<=6;j++){const a=a0+j/6*Math.PI/2;p.push([cx+x+r*Math.cos(a),cy+y+r*Math.sin(a)])}});F(p,true);S(p,true);T(0,0,fs,tag);break}
   case"center":{const g=u*.18,L=u*.9;S([[cx-L,cy],[cx-g*2,cy]]);S([[cx-g,cy],[cx+g,cy]]);S([[cx+g*2,cy],[cx+L,cy]]);S([[cx,cy-L],[cx,cy-g*2]]);S([[cx,cy-g],[cx,cy+g]]);S([[cx,cy+g*2],[cx,cy+L]]);break}
   case"step":{F(circ(0,0,u*.8));out.texts.push({x:cx,y:cy+u*.3,size:fit(tag,u*1.2,u*.85),text:tag,center:true,bold:true,white:true});break}
   case"tap":{S(circ(0,0,u),true,w*.8);S(circ(0,0,u*.6),true,w*.8);F(circ(0,0,u*.25));break}
   case"text":{const a=u*.8,b=[[cx-a,cy-a],[cx+a,cy-a],[cx+a,cy+a],[cx-a,cy+a]];F(b,true);S(b,true);T(0,0,u*.9,"Aa",true);if(tag)T(0,u*1.45,u*.45,tag);break}
   case"spacing":{const L=u*1.2,h=u*.35;S(line([-L,0],[L,0]));F(line([-L,0],[-L+h*1.4,-h],[-L+h*1.4,h]));F(line([L,0],[L-h*1.4,-h],[L-h*1.4,h]));S(line([-L,-u*.6],[-L,u*.6]));S(line([L,-u*.6],[L,u*.6]));if(tag){const q=R(0,-u*.75);out.texts.push({x:q[0],y:q[1],size:u*.6,text:tag,center:true,bold:true})}break}
   case"align":{S(line([0,-u*1.3],[0,u*1.3]),false,w*1.2);[[-.8,.9],[-.1,.5],[.6,1.1]].forEach(([y,l])=>S(line([0,u*y],[u*l,u*y]),false,w*2.2));break}
   case"color":{const a=u*.75,b=[[cx-a,cy-a],[cx+a,cy-a],[cx+a,cy+a],[cx-a,cy+a]];F(b,true);F([[cx+a,cy-a],[cx+a,cy+a],[cx-a,cy+a]]);S(b,true);if(tag)T(0,u*1.4,u*.5,tag);break}
   case"icon":{const a=u*.8,r=a*.3,p=[];[[a-r,-a+r,-Math.PI/2],[a-r,a-r,0],[-a+r,a-r,Math.PI/2],[-a+r,-a+r,Math.PI]].forEach(([x,y,a0])=>{for(let j=0;j<=6;j++){const t=a0+j/6*Math.PI/2;p.push([cx+x+r*Math.cos(t),cy+y+r*Math.sin(t)])}});F(p,true);S(p,true);
    const st=[];for(let j=0;j<10;j++){const t=-Math.PI/2+j*Math.PI/5,rr=j%2?u*.22:u*.52;st.push([cx+rr*Math.cos(t),cy+rr*Math.sin(t)])}F(st);if(tag)T(0,u*1.4,u*.45,tag);break}
   case"add":{S(circ(0,0,u*.8),true);S([[cx-u*.45,cy],[cx+u*.45,cy]],false,w*1.4);S([[cx,cy-u*.45],[cx,cy+u*.45]],false,w*1.4);if(tag)T(0,u*1.35,u*.45,tag);break}
   case"bug":{const r=u*1.05,p=[[cx,cy-r],[cx+r*.95,cy+r*.62],[cx-r*.95,cy+r*.62]];F(p,true);S(p,true);T(0,r*.1,u*.85,"!",true);if(tag)T(0,r*1.2,u*.45,tag);break}
   default:{S(circ(0,0,u),true);T(0,0,u*.7,"?")}
  }
  return out;
}
/* the starting tag depends on the mode: ID views are lettered (SECTION A-A, DETAIL B), and a revision delta takes the set's round */
function defTag(id,mode,round){const s=byId[id];if(!s)return"";
  if(mode==="id"&&id==="section")return"A";if(mode==="id"&&id==="detail")return"B";
  if(id==="rev"&&round)return String(round).replace(/r$/,"");
  return s.tag}
/* a reference that is numbered (101, A, 1) steps to the next one after each stamp */
function nextTag(t){if(!t)return t;let m=t.match(/^(\d+)(\/.*)$/);if(m)return(+m[1]+1)+m[2];m=t.match(/^(.*?)(\d+)$/);if(m){const n=String(+m[2]+1).padStart(m[2].length,"0");return m[1]+n}
  m=t.match(/^(.*?)([A-Y])$/);if(m)return m[1]+String.fromCharCode(m[2].charCodeAt(0)+1);
  return t}
function inMode(id,mode){const s=byId[id];return!!s&&GROUPS.some(g=>g.modes.includes(mode)&&g.items.includes(s))}
/* a small icon of a symbol for the picker: SVG markup drawn from the same geometry, in currentColor */
function iconSvg(id,px=28){const s=byId[id];if(!s)return"";const u=10,o=geom(id,20,20,u,s.id==="north"?-Math.PI/2:0,s.tag);const P=a=>"M"+a.map(q=>q.map(v=>+v.toFixed(1)).join(",")).join(" L");
  const pts=[];o.fills.forEach(f=>pts.push(...f.pts));o.strokes.forEach(t=>pts.push(...t.pts));o.texts.forEach(t=>{const w=t.text.length*t.size*.3;pts.push([t.center?t.x-w:t.x,t.y-t.size],[t.center?t.x+w:t.x+w*2,t.y+t.size*.2])});
  let x1=Math.min(...pts.map(q=>q[0])),y1=Math.min(...pts.map(q=>q[1])),x2=Math.max(...pts.map(q=>q[0])),y2=Math.max(...pts.map(q=>q[1]));const sz=Math.max(x2-x1,y2-y1,20)+4,cx=(x1+x2)/2,cy=(y1+y2)/2;
  const esc=t=>String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;");
  return`<svg viewBox="${(cx-sz/2).toFixed(1)} ${(cy-sz/2).toFixed(1)} ${sz.toFixed(1)} ${sz.toFixed(1)}" width="${px}" height="${px}" aria-hidden="true">`+
    o.fills.map(f=>`<path d="${P(f.pts)} Z" fill="${f.white?"var(--surface,#fff)":"currentColor"}"/>`).join("")+
    o.strokes.map(t=>`<path d="${P(t.pts)}${t.closed?" Z":""}" fill="none" stroke="currentColor" stroke-width="${(t.w).toFixed(2)}" stroke-linejoin="round" stroke-linecap="round"/>`).join("")+
    o.texts.map(t=>`<text x="${t.x.toFixed(1)}" y="${t.y.toFixed(1)}" font-size="${t.size.toFixed(1)}" font-family="Inter, sans-serif" font-weight="${t.bold?700:500}" text-anchor="${t.center?"middle":"start"}" fill="${t.white?"var(--surface,#fff)":"currentColor"}">${esc(t.text)}</text>`).join("")+`</svg>`}
window.WWSTAMPS={GROUPS,byId,geom,nextTag,inMode,iconSvg,defTag};
})();
