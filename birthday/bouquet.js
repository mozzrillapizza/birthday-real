const files={
  "0.webp": "assets/0.webp",
  "1.webp": "assets/1.webp",
  "2.webp": "assets/2.webp",
  "3.webp": "assets/3.webp",
  "4.webp": "assets/4.webp",
  "5.webp": "assets/5.webp",
  "6.webp": "assets/6.webp",
  "7.webp": "assets/7.webp",
  "8.webp": "assets/8.webp",
  "cake.webp": "assets/cake.webp",
  "camera.webp": "assets/camera.webp",
  "gift.webp": "assets/gift.webp",
  "sakura.webp": "assets/sakura.webp"
};
function makeScene(canvas,art,create){
 const g=canvas.getContext('2d'),layer=create()
 layer.width=1080;layer.height=1157
 const m=layer.getContext('2d'),pi=Math.PI,clamp=x=>Math.max(0,Math.min(1,x))
 function smooth(x){x=clamp(x);return x*x*(3-2*x)}
 // Rise from the stems across the bow and blossoms to the moon.
 const points=[[484,1490],[551,1272],[693,1090],[739,988],[618,941],[547,837],[654,765],[766,802],[760,671],[603,655],[397,618],[247,549],[335,460],[509,534],[709,512],[826,410],[734,303],[590,365],[437,393],[286,357],[256,218],[372,140],[516,198],[621,112],[594,-21],[457,-151],[428,-320]]
 function flight(t){
  const u=Math.max(0,Math.min(points.length-1.001,t*2.65)),i=Math.floor(u),s=u-i
  return [0,1].map(j=>{
   const [a,b,c,d]=[-1,0,1,2].map(n=>points[Math.max(0,Math.min(points.length-1,i+n))][j])
   return b+.5*s*(c-a+s*(2*a-5*b+4*c-d+s*(3*b-3*c+d-a)))
  })
 }
 function light(ctx,x,y,r,color){
  if(r<1)return
  const z=ctx.createRadialGradient(x,y,0,x,y,r)
  z.addColorStop(0,color);z.addColorStop(1,'rgba(0,0,0,0)')
  ctx.fillStyle=z;ctx.fillRect(x-r,y-r,r*2,r*2)
 }
 function star(x,y,r){
  g.beginPath();g.moveTo(x,y-r*1.5)
  for(const [a,b] of [[1,0],[0,1],[-1,0],[0,-1]])g.quadraticCurveTo(x,y,x+r*a,y+r*1.5*b)
  g.fill()
 }
 function butterfly(t){
  const [x,y]=flight(t),[x2,y2]=flight(t+.02)
  g.save();g.translate(x,y);g.rotate(Math.atan2(y2-y,x2-x)+pi/2)
  g.scale(.9+.15*Math.sin(t*4),.95)
  g.globalCompositeOperation='lighter'
  light(g,0,0,156,'#a7baff91');light(g,0,0,91,'#fff9efa6')
  g.globalCompositeOperation='source-over'
  g.lineWidth=2;g.strokeStyle='white'
  for(const k of [-1,1]){
   g.save();g.scale(k,1)
   g.beginPath();g.moveTo(0,-15);g.quadraticCurveTo(6,-37,20,-41);g.stroke()
   g.scale(.26+.74*(.5+.5*Math.cos(t*21)),1)
   g.shadowColor='#f5edff';g.shadowBlur=16
   const f=g.createLinearGradient(0,0,77,-40)
   f.addColorStop(0,'#fffefa');f.addColorStop(.54,'#e0d5ffe6');f.addColorStop(1,'white')
   g.fillStyle=f
   g.beginPath();g.moveTo(1,6);g.bezierCurveTo(11,-28,74,-79,85,-60)
   g.bezierCurveTo(87,-32,67,-2,41,5);g.bezierCurveTo(74,21,43,50,28,47)
   g.bezierCurveTo(14,46,8,31,1,6);g.fill();g.stroke()
   g.shadowBlur=0;g.lineWidth=1.4
   for(const [a,b] of [[79,-57],[76,-35],[62,-13],[42,6],[49,24],[32,43]]){
    g.beginPath();g.moveTo(2,6);g.quadraticCurveTo(a*.65,b*.24,a,b);g.stroke()
   }
   g.restore()
  }
  g.fillStyle='white';g.beginPath();g.ellipse(0,2,4,23,0,0,pi*2);g.fill();g.restore()
 }
 function envelope(t){
  g.save();g.globalAlpha=smooth((t-7.1)*1.6);g.translate(655,787)
  g.rotate(.18*Math.sin((t-7)*5)*Math.exp(-(t-7)))
  g.strokeStyle='#eac48a';g.lineWidth=3;g.beginPath();g.moveTo(0,0);g.lineTo(0,117);g.stroke()
  g.save();g.translate(0,169);g.rotate(-.12)
  g.shadowColor='#0b0519';g.shadowBlur=20;g.fillStyle='#ffecda';g.fillRect(-113,-70,226,140)
  g.shadowBlur=0;g.strokeStyle='#dca48c';g.lineWidth=2
  g.beginPath();g.moveTo(-113,70);g.lineTo(0,-16);g.lineTo(113,70);g.stroke()
  g.beginPath();g.moveTo(-113,-70);g.lineTo(0,17);g.lineTo(113,-70);g.fillStyle='#fff9ea';g.fill();g.stroke()
  g.fillStyle='#ad354e';g.beginPath();g.arc(0,10,23,0,2*pi);g.fill();g.fillStyle='#ffd6a1';g.textAlign='center';g.font='28px serif';g.fillText('♥',0,19);g.restore()
  g.font='58px Note';g.textAlign='center';g.fillStyle='#fff3f4';g.shadowColor='#07060b';g.shadowBlur=12;g.fillText('Tap to open',0,317);g.restore()
 }

 const mask=create();mask.width=540;mask.height=579
 const ctx=mask.getContext('2d'),pixels=ctx.createImageData(540,579)
 const arrival=new Float32Array(540*579).fill(10)
 for(let t=.52;t<9.05;t+=.025){
  const [px,py]=flight(t)
  const speed=t<3?270:340
  for(let y=Math.max(0,Math.floor(py/2)-145);y<Math.min(579,py/2+145);y++){
   for(let x=Math.max(0,Math.floor(px/2)-145);x<Math.min(540,px/2+145);x++){
    const d=Math.sqrt((x*2-px)**2+(y*2-py)**2)
    if(d>260)continue
    const i=y*540+x
    arrival[i]=Math.min(arrival[i],t+d/speed+Math.max(0,d-155)*.021)
   }
  }
 }
 return function draw(t){
  g.fillStyle='#07060b';g.fillRect(0,0,1080,1540);g.save();g.translate(0,172)
  light(g,520,458,625,'#30182e')
  m.clearRect(0,0,1080,1157);m.globalCompositeOperation='source-over'
  for(let i=0;i<arrival.length;i++)pixels.data[i*4+3]=255*smooth((t-arrival[i]+.07)/.42)
  ctx.putImageData(pixels,0,0)
  m.drawImage(mask,0,0,1080,1157)
  m.globalCompositeOperation='source-in';m.drawImage(art,0,0,1080,1157)
  g.drawImage(layer,0,0)
  for(const y of [0,1157]){
   let grad=g.createLinearGradient(0,y,0,y+(y?-70:70));grad.addColorStop(0,'#07060b');grad.addColorStop(1,'#07060b00')
   g.fillStyle=grad;g.fillRect(0,y,1080,y?-70:70)
  }
  g.fillStyle='#ffe8d8'
  for(let i=1;i<100;i++){
   const x=i*673%1080,y=i*i*313%1540-172
   g.globalAlpha=.52+.46*Math.sin(i+t*2)
   star(x,y,1+i%5)
  }
  g.globalAlpha=1
  if(t>9.35)envelope(t-2.25)
  if(t<11.45){
   g.save();g.globalCompositeOperation='lighter'
   for(let i=1;i<122;i++){
    const a=i/122;if(t<a*1.6)break
    const [x,y]=flight(t-a*1.6)
    g.globalAlpha=(1-a)*(.65+.35*Math.sin(i*65+t*7))
    g.fillStyle=i%3?'#fff8ef':'#ffd7fc'
    star(x+Math.sin(i*36)*a*83,y+Math.cos(i*53)*a*98+65*a,2+i%8)
   }
   g.restore();butterfly(t)
  }
  g.restore()
 }
}


