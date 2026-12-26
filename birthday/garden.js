async function createScene(canvas,make,load,atlas,targets,lilies){
const c=canvas.getContext('2d',{alpha:false}),{sin,cos,PI,exp,min,max,abs,floor}=Math,TAU=PI*2
let seed=1734,rand=()=> (seed=seed*16807%2147483647)/2147483647,clamp=v=>max(0,min(1,v)),ease=v=>(v=clamp(v),v*v*(3-2*v))
function sprite(w,h,fn){let a=make(w,h),p=a.getContext('2d');fn(p);return load(a)}
function glow(p,x,y,r,color){let g=p.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color);g.addColorStop(1,'rgba(255,213,234,0)');p.fillStyle=g;p.fillRect(x-r,y-r,2*r,2*r)}
let skies=[]
for(let [a,b,d] of [['#6996be','#ffc283','#ffe6b5'],['#49285f','#dc5971','#ffb472'],['#03051b','#191947','#a36791']]){
skies.push(await sprite(512,768,p=>{
let g=p.createLinearGradient(0,0,0,768);g.addColorStop(0,a);g.addColorStop(.7,b);g.addColorStop(1,d);p.fillStyle=g;p.fillRect(0,0,512,768)
for(let i=0;i<160;i++){let x=rand()*512,y=rand()*740;p.save();p.translate(x,y);p.rotate(-.3);p.scale(1,.12);glow(p,0,0,30+rand()*195,'#ffdada0b');p.restore()}
for(let i=0;i<4500;i++){p.fillStyle='#fff4fc18';p.fillRect(rand()*512,rand()*768,rand(),1)}
}))}
let moon=await sprite(512,512,p=>{
glow(p,256,256,256,'#a9bfff50');glow(p,256,256,156,'#ffe5fbc0')
p.beginPath();p.arc(256,256,89,0,TAU);p.clip();p.fillStyle='#fff5da';p.fillRect(0,0,512,512)
for(let j=0;j<66;j++){let x=176+rand()*155,y=166+rand()*170;for(let i=0;i<36;i++){p.fillStyle='#7d729309';p.beginPath();p.arc(x+rand()*27,y+rand()*29,rand()*13,0,TAU);p.fill()}}
glow(p,275,213,121,'#fffdf7ca')
})
let sun=await sprite(512,512,p=>{glow(p,256,256,255,'#ffd386ee');glow(p,256,256,110,'#fff693ee');p.fillStyle='#fffcd7';p.beginPath();p.arc(256,256,29,0,TAU);p.fill()})
let star=await sprite(64,64,p=>{glow(p,32,32,32,'#ffd9ffb0');glow(p,32,32,13,'white');p.fillStyle='white';p.beginPath();for(let j=0;j<8;j++){let b=j%2?2:j%4?13:24;p.lineTo(32+cos(j*PI/4)*b,32+sin(j*PI/4)*b)}p.fill()})
let wings=[]
for(let k=0;k<3;k++)wings.push(await sprite(96,96,p=>{
glow(p,48,48,48,['#ffa8ce88','#ffc78199','#c5adff88'][k])
p.translate(48,48)
for(let i of [-1,1]){p.scale(-1,1);let g=p.createLinearGradient(0,0,28,-20);g.addColorStop(0,'#fff');g.addColorStop(.62,['#fff6fb','#ffedbc','#fffaff'][k]);g.addColorStop(1,['#ffafd6','#ffb475','#c6afff'][k]);p.fillStyle=g;p.beginPath();p.moveTo(0,0);p.bezierCurveTo(6,-19,43,-39,32,-11);p.quadraticCurveTo(30,-2,16,1);p.bezierCurveTo(43,11,12,34,6,16);p.closePath();p.fill();p.strokeStyle='white';p.lineWidth=1.4;p.stroke()}
}))
let stars=Array.from({length:950},()=>[rand(),rand(),rand(),rand()*TAU])
let swarm=[]
for(let i=0;i<targets.length;i+=2)swarm.push([targets[i],targets[i+1],rand(),rand(),rand()*TAU,rand(),floor(rand()*3)])
for(let side of [-1,1])for(let j=0;j<50;j++){
let a=j*TAU/50;swarm.push([400+side*208+37*sin(a)**3,446-2.3*(13*cos(a)-5*cos(2*a)-2*cos(3*a)-cos(4*a)),rand(),rand(),rand()*TAU,rand(),0])}
let plants=[]
for(let night=0;night<2;night++){
let original=atlas
if(night)original=await sprite(1536,1920,p=>{p.drawImage(atlas,0,0);p.globalCompositeOperation='source-atop';p.fillStyle='#0a1547aa';p.fillRect(0,0,1536,1920)
for(let i=0;i<24;i++){let x=128+i%6*256,y=114+floor(i/6)*480;let g=p.createRadialGradient(x,y,0,x,y,130);g.addColorStop(0,'#ffb2ea65');g.addColorStop(.7,'#ff79dc30');g.addColorStop(1,'#11133300');p.fillStyle=g;p.fillRect(x-128,y-114,256,250)}
p.globalCompositeOperation='source-atop';for(let i=0;i<24;i++)p.drawImage(atlas,i%6*256,floor(i/6)*480,256,216,i%6*256,floor(i/6)*480,256,216)
})
let sizes=[original]
for(let w of [128,64,32,16])sizes.push(await sprite(w*6,w*7.5,p=>p.drawImage(sizes.at(-1),0,0,w*6,w*7.5)))
plants.push(sizes)
}
let field=[]
let carpet=await sprite(1024,280,p=>{
p.fillStyle='#606338';p.fillRect(0,0,1024,280)
for(let i=0;i<17500;i++){let y=rand()**1.7*280,x=rand()*1024;p.fillStyle=['#fa965b','#e78399','#ecc7a1','#cd354f','#799355','#9f4545','#ffb7ca'][floor(rand()*7)];let d=1+y*.022;p.fillRect(x,y,d*1.6,d)}
})
let settled=[]
for(let j=0;j<3;j++)settled.push(await sprite(1200,1080,p=>{
for(let [x,y,u,v,q,a,k] of swarm){
let d=26+v*4,w=d*(.53+.47*abs(cos(q+j)))
p.drawImage(wings[k],(x-100)*2-w/2,y*2-d/2,w,d)}
}))
let tiny=await Promise.all(wings.map(w=>sprite(24,24,p=>p.drawImage(w,0,0,24,24))))
star=await sprite(24,24,p=>p.drawImage(star,0,0,24,24))

for(let i=0;i<56;i++)for(let j=0;j<56;j++){
let x=(i+rand())*.28,z=(j+rand())*.28,id=rand()<.54?floor(rand()*8):floor(12+3*sin(x*1.2+z*.3)+3*cos(x*.5-z*1.2))%8
field.push({x,z,y:.58+.41*rand()+.07*sin(x*4+z*2),id:id+8*floor(rand()*3),w:.32+rand()*.31,q:rand()*TAU})}
// Additional clusters share the same coordinate system as the original blooms.
const spanSize=15.68
for(let i=0;i<74;i++){
 const x=i<4?[1.17,.25,2.1,-.98][i]:rand()*spanSize,z=i<4?[2.15,3.55,5.7,6.9][i]:rand()*spanSize
 for(let j=0;j<8;j++){
  let a=j*2.4,d=.195*Math.sqrt(j)
  field.push({x:x+d*cos(a),z:z+d*sin(a),y:.85+rand()*.24,w:.42+rand()*.2,q:rand()*TAU,lily:floor(rand()*5)})
 }
}
const rise=(x,z)=>.09*sin(TAU*x/spanSize*2+TAU*z/spanSize)+.065*cos(TAU*z/spanSize*3)
let visible=[]
function draw(t,cam,quality=2){
let W=canvas.width,H=canvas.height,M=min(W,H),F=max(W*.62,H*.82),fall=ease(t/5),dusk=ease(t/8),night=ease((t-7)/6),lift=ease((t-10)/4),h=H*(.185+.14*fall+.33*lift+(cam.pitch||0)),height=cam.explore?1.43+rise(cam.x,cam.z)+cam.bob:1.24+2.2*(1-fall)+.023*cos(t*1.6),ang=cam.a,sa=sin(ang),ca=cos(ang)
c.globalAlpha=1;c.drawImage(skies[0],0,0,W,h+2)
if(dusk){c.globalAlpha=dusk;c.drawImage(skies[1],0,0,W,h+2)}
if(night){c.globalAlpha=night;c.drawImage(skies[2],0,0,W,h+2)}
c.globalAlpha=1;c.fillStyle='#344a36';c.fillRect(0,h,W,H-h)
let offset=((cam.x*.06+cam.z*.05+ang*.41)%1+1)%1
let reach=min(H-h,F*(height-.57)/[4.5,5.6,7.3][quality]*1.9)
for(let j=-1;j<=0;j++)c.drawImage(carpet,(offset+j)*W,h,W+1,reach)
if(night<1){c.save();c.beginPath();c.rect(0,0,W,h);c.clip();let d=M*.96;c.drawImage(sun,W*(.27+.48*dusk)-d/2,h*(.46+.73*dusk)-d/2,d,d);c.restore()}
if(night){
c.fillStyle='#ffedff'
for(let i=0;i<470+quality*225;i++){let [u,v,b,q]=stars[i],x=(u-ang/TAU+1000)%1*W,y=v*h,d=(.001+.0013*b)*M
c.globalAlpha=night*(.54+.44*sin(t*2+q))*b
if(b>.94)c.drawImage(star,x-d*5,y-d*5,d*10,d*10);else c.fillRect(x,y,d,d)}
let d=min(M*.37,H*.31),x=W*.5-(cam.explore?F*sin(ang)*1.3:0),y=h*(1.15-.95*night)
c.globalAlpha=night*(!cam.explore?1:ease(ca*3));c.drawImage(moon,x-d/2,y-d/2,d,d)
}
c.globalAlpha=1
let dist=[4.5,5.6,7.3][quality],span=15.68
visible.length=0
for(let f of field){
let dx=f.x-cam.x,dz=f.z-cam.z
dx-=span*Math.round(dx/span);dz-=span*Math.round(dz/span)
let z=dx*sa+dz*ca,x=dx*ca-dz*sa
if(z<.24||z>dist||abs(x)>W*.5*z/F+.38)continue
let ground=cam.explore?rise(f.x,f.z):0
let sc=F/z,d=f.w*sc,y=h+(height-ground-f.y)*sc
if(y-d*.24>H)continue
f.X=W*.5+(x+.032*sin(t*1.8+f.q))*sc-d*.5;f.Y=y-d*.2375;f.D=d;f.Z=z;visible.push(f)
}
visible.sort((a,b)=>b.Z-a.Z)
function paint(f,mode){
if(f.lily!==undefined){
 c.drawImage(lilies[f.lily*3+(f.D>78?0:f.D>28?1:2)],f.X,f.Y,f.D,f.D*2)
 return
}
let k=f.D>142?0:f.D>74?1:f.D>38?2:f.D>20?3:4,w=256>>k
c.drawImage(plants[mode][k],f.id%6*w,floor(f.id/6)*w*1.875,w,w*1.875,f.X,f.Y,f.D,f.D*1.875)
}
for(let f of visible){if(f.lily!==undefined){paint(f,0);continue}if(night<1)paint(f,0);if(night>0){c.globalAlpha=night;paint(f,1);c.globalAlpha=1}}
let g=c.createLinearGradient(0,h,0,h+F*(height-.68)*2.2/dist)
let tint=[255-149*night,214-137*night-69*(dusk-night),165-30*night-52*(dusk-night)].map(Math.round).join(',')
for(let [a,b] of [[0,1],[.12,.68],[.4,.27],[1,0]])g.addColorStop(a,'rgba('+tint+','+b+')')
c.fillStyle=g;c.fillRect(0,h-1,W,H-h+1)
if(night){
c.fillStyle="rgba(18,10,60,"+night*.29+")";c.fillRect(0,h,W,H-h);for(let i=0;i<90+quality*55;i++){let [u,v,b,q]=stars[i],x=W*(u+.036*sin(t+q)),y=H*(.45+((v+10-t*.045)%1)*.59),d=M*(.011+.034*b*b);c.globalAlpha=night*(.58+.4*sin(t*3+q));c.drawImage(star,x-d/2,y-d/2,d,d)}
c.globalAlpha=1
}
if(t>10&&!cam.explore){
let scale=min(W/625,H/1480),cy=H*.363;if(t>=17.6){c.drawImage(settled[floor(t*6)%3],W/2-300*scale,cy-270*scale,600*scale,540*scale);return}
for(let idx=0;idx<swarm.length;idx++){let [a,b,u,v,q,j,k]=swarm[idx]
let time=t-10-j*2.85-b/800;if(time<=0)continue;if(idx%[5,3,2][quality]!==0 && time<3.4)continue
let p=ease(time/3.95),s=1-p,theta=q+t*2.7
let x=(W*.5+scale*(a-400))*p+W*s*(u+.15*sin(theta))+scale*.6*sin(theta),y=(cy+scale*(b-270))*p+H*s*(.94+.12*v+.086*cos(theta))+scale*.8*cos(theta)
let d=scale*(12+2*v)+M*s*(.024+.043*v),w=d*(.34+.66*abs(cos(q+t*(5+j*3))))
c.globalAlpha=min(1,idx%[5,3,2][quality]!==0?(time-3.4)*2:time*2)*(.84+.16*sin(theta));c.drawImage(d<25?tiny[k]:wings[k],x-w*.5,y-d*.5,w,d)
}
c.globalAlpha=1
}
}
return draw
}

function startGarden(continueStory,reduce){
const life=new AbortController(),listen=(event,fn)=>window.addEventListener(event,fn,{signal:life.signal}),choices=document.getElementById('choices'),gift=document.getElementById('gift'),back=document.getElementById('back')
const canvas=document.querySelector('#meadow'),hint=document.getElementById('guide'),pad=document.getElementById('pad'),nub=document.getElementById('nub'),again=document.getElementById('look')
const make=(width,height)=>Object.assign(document.createElement('canvas'),{width,height})
const atlas=new Image()
let raf=0
gift.onclick=()=>{life.abort();cancelAnimationFrame(raf);continueStory()}
function fallback(){choices.hidden=false;again.hidden=true;hint.style.cssText='bottom:50%;background:none;font:36px Note';hint.textContent='Happy Birthday, Tashu ♡'}
atlas.onerror=fallback
atlas.onload=async()=>{
gardenArt.src=atlas.src
try{
const lilies=await Promise.all([
  "assets/lily-0.webp",
  "assets/lily-1.webp",
  "assets/lily-2.webp",
  "assets/lily-3.webp",
  "assets/lily-4.webp",
  "assets/lily-5.webp",
  "assets/lily-6.webp",
  "assets/lily-7.webp",
  "assets/lily-8.webp",
  "assets/lily-9.webp",
  "assets/lily-10.webp",
  "assets/lily-11.webp",
  "assets/lily-12.webp",
  "assets/lily-13.webp",
  "assets/lily-14.webp"
].map(data=>{let image=new Image();image.src=data;return image.decode().then(()=>image)}))
const draw=await createScene(canvas,make,a=>a,atlas,[234,31,241,31,248,31,255,31,262,31,266,31,290,31,297,31,304,31,311,31,318,31,323,31,242,38,248,38,255,38,298,38,304,38,311,38,241,45,248,45,254,45,297,45,304,45,310,45,241,52,248,52,253,52,297,52,304,52,309,52,241,59,248,59,252,59,297,59,304,59,308,59,411,62,416,59,474,62,479,59,237,66,241,66,248,66,293,66,297,66,304,66,354,69,360,67,367,67,372,68,381,66,403,67,409,66,415,65,423,68,430,67,437,67,442,69,466,67,472,66,478,66,486,68,493,67,500,67,504,68,528,68,535,67,539,68,566,69,570,67,577,68,236,73,241,73,248,73,255,76,262,76,269,76,276,76,283,76,292,73,297,73,304,73,347,74,353,73,360,73,367,73,374,73,380,73,402,73,409,73,416,73,423,73,430,73,437,73,444,73,465,73,472,73,479,73,486,73,493,73,500,73,507,73,521,73,528,73,535,73,542,73,564,73,570,73,577,73,235,80,241,80,248,80,255,79,262,79,269,79,276,79,283,79,290,79,297,80,304,80,340,81,345,79,367,80,374,80,379,80,397,81,402,80,409,80,433,78,437,80,444,80,448,80,460,81,465,80,472,80,476,78,496,78,500,80,507,80,511,80,518,77,531,77,535,80,542,80,547,80,565,78,570,80,577,80,234,87,241,87,247,87,290,87,297,87,303,87,334,88,339,87,367,87,374,87,378,87,391,86,394,84,402,87,409,87,437,87,444,87,448,87,457,84,465,87,472,87,500,87,507,87,511,87,536,87,542,87,549,87,570,87,577,87,234,94,241,94,246,93,290,94,297,94,302,94,328,97,332,94,337,94,363,96,367,94,374,94,398,94,402,94,409,94,437,94,444,94,461,94,465,94,472,94,500,94,507,94,537,92,542,94,549,94,571,94,575,94,230,104,234,101,241,101,245,99,290,101,297,101,301,100,326,102,332,101,336,100,361,102,367,101,374,101,397,101,402,101,408,101,437,101,444,101,460,101,465,101,472,100,500,101,507,101,542,101,549,101,570,101,229,110,234,108,241,108,286,108,290,108,297,108,325,108,332,108,356,110,359,107,367,108,374,108,396,108,402,108,407,108,432,108,437,108,442,105,459,108,465,108,470,108,495,109,500,108,504,107,542,108,549,108,565,109,569,107,228,116,234,115,241,115,284,116,290,115,297,115,325,115,332,115,337,117,347,118,353,115,361,115,367,115,373,114,384,117,395,115,402,115,406,115,430,115,436,113,458,115,465,115,469,115,493,115,499,113,542,115,549,115,563,115,227,122,234,122,241,122,283,122,290,122,297,122,325,122,332,122,339,122,346,122,350,119,361,122,367,122,374,122,380,121,395,122,402,122,409,123,416,124,423,122,429,120,458,122,465,122,472,123,479,124,486,122,492,120,542,122,549,122,557,123,562,120,216,127,220,127,227,127,234,127,241,127,248,127,276,127,283,127,290,127,297,127,304,127,326,127,332,128,339,127,362,126,367,128,373,127,391,131,395,129,402,129,410,127,416,126,454,132,458,129,465,129,473,127,479,126,542,129,549,129,556,129,390,137,395,136,402,136,453,138,458,136,465,136,542,136,549,136,553,133,389,143,395,143,401,143,452,144,458,143,464,143,542,143,547,142,388,150,395,150,400,149,451,150,458,150,463,150,537,151,541,149,388,157,395,157,399,155,451,157,458,157,462,157,507,157,514,157,521,158,529,158,535,156,384,166,388,164,395,164,401,164,406,165,447,166,451,164,458,164,464,164,469,165,507,164,514,164,521,164,527,163,381,169,387,168,444,169,451,168,507,169,514,170,520,168,396,188,402,185,409,185,503,188,508,186,514,185,388,192,395,192,402,192,408,192,493,193,500,191,507,192,514,192,165,198,171,198,178,199,185,199,192,199,199,199,206,199,213,199,218,201,255,201,262,200,396,199,402,199,407,199,503,199,507,199,514,199,173,208,178,206,185,206,189,203,213,206,220,206,225,208,251,206,255,206,262,206,267,206,395,206,402,206,406,206,502,206,507,206,513,206,172,214,178,213,185,213,213,213,220,213,226,213,255,213,262,213,266,212,395,213,402,213,501,213,507,213,512,213,171,220,178,220,185,220,213,220,220,220,225,219,355,222,395,220,402,220,500,220,507,220,511,220,171,227,178,227,184,227,207,228,213,227,220,227,349,230,353,227,391,227,395,227,402,227,500,227,507,227,171,234,178,234,183,233,200,236,206,234,213,233,244,237,248,234,255,234,260,234,283,236,290,234,297,234,312,234,318,234,324,235,335,236,340,235,346,234,353,234,360,236,367,235,374,235,389,235,395,234,401,234,417,234,423,234,430,234,475,237,479,235,486,234,493,234,500,234,507,234,550,235,556,234,563,234,569,235,577,234,593,236,598,234,605,234,610,236,635,235,640,234,646,234,167,242,171,241,178,241,185,241,192,241,199,241,206,241,213,243,237,244,241,241,249,240,255,241,261,241,277,242,282,239,290,241,297,241,306,241,311,241,318,241,325,241,341,241,346,241,353,241,360,239,367,240,372,239,388,241,395,241,400,240,409,241,415,240,423,241,430,241,434,241,467,243,472,241,478,239,486,239,493,241,500,241,507,241,538,244,542,241,549,239,556,239,563,241,570,241,575,241,587,242,591,240,598,241,605,241,612,241,633,241,640,241,647,241,166,248,171,248,178,248,201,245,206,248,213,248,220,248,249,248,255,248,260,248,275,245,290,248,297,248,304,248,318,246,324,246,340,248,346,248,352,248,388,248,395,248,403,249,406,247,423,248,430,248,434,248,460,250,465,248,469,245,494,248,500,248,506,248,535,248,540,246,563,248,570,248,574,248,586,245,605,248,612,248,617,249,636,247,640,248,647,248,165,255,171,255,178,255,209,253,213,255,220,255,225,256,248,255,255,255,259,255,286,255,290,255,297,255,302,254,339,255,346,255,351,254,388,255,395,255,401,255,423,255,430,255,434,252,458,255,464,254,493,255,500,255,505,253,529,255,535,254,563,255,570,255,605,254,612,255,618,255,640,255,646,255,164,262,171,262,177,262,213,262,220,262,225,262,248,262,255,262,285,262,290,262,296,262,339,262,346,262,350,260,384,263,388,262,395,262,399,260,423,262,430,262,452,263,458,262,462,260,493,262,500,262,504,259,523,264,528,262,532,262,558,264,563,262,570,262,607,262,612,262,619,262,640,262,644,260,164,269,171,269,176,269,209,272,213,269,220,269,225,268,248,269,255,269,284,269,290,269,296,269,339,269,346,269,383,269,388,269,395,269,419,269,423,269,430,269,451,269,458,269,487,270,493,269,500,269,521,269,528,269,556,269,563,269,570,269,608,269,612,269,619,269,636,270,640,269,164,276,171,276,175,276,208,276,213,276,220,276,244,276,248,276,255,276,283,276,290,276,295,274,335,276,339,276,346,276,382,276,388,276,394,276,418,276,423,276,429,276,451,276,458,276,482,278,485,275,493,276,500,276,521,276,528,276,551,277,557,276,563,276,569,276,612,276,619,276,634,276,637,275,160,283,164,283,171,283,202,285,206,283,213,283,218,280,242,284,248,283,254,283,263,285,266,283,283,283,290,283,334,283,339,283,346,283,362,286,368,283,381,283,388,283,393,283,417,283,423,283,428,283,439,284,451,283,458,283,464,284,472,285,479,283,488,283,493,283,500,282,509,285,511,283,521,283,528,283,535,285,543,284,548,283,556,283,563,283,568,283,577,285,612,283,619,283,628,285,633,282,152,292,157,290,164,290,171,290,177,291,185,292,192,291,199,290,206,289,210,287,242,289,248,290,255,290,261,288,279,291,283,290,290,290,335,289,339,290,346,290,353,290,360,289,381,290,388,290,392,288,417,290,423,290,430,290,435,288,451,290,458,290,465,290,472,290,476,287,488,290,493,290,500,290,506,288,521,290,528,290,535,290,541,289,556,289,563,290,570,290,575,288,612,290,619,290,626,290,630,287,185,294,249,295,253,294,279,294,283,295,289,294,340,294,346,295,351,294,382,295,388,294,419,294,423,295,427,294,458,294,465,294,493,294,499,294,523,294,528,295,533,294,559,294,563,295,567,294,612,297,619,297,625,295,612,304,619,303,612,311,616,308,582,321,605,318,610,315,573,327,577,325,584,325,591,325,598,325,603,323,573,331,577,332,584,332,591,332,596,329,578,336,584,336,459,348,444,355,451,353,458,353,249,361,255,363,262,363,269,363,276,363,283,363,290,363,297,363,304,363,311,363,318,363,324,359,437,359,444,358,451,360,458,360,248,367,255,367,262,366,269,365,276,367,283,367,290,367,297,365,304,365,311,367,318,367,322,367,446,367,451,367,457,367,248,374,253,372,277,374,283,374,290,374,314,373,318,374,445,374,451,374,456,374,244,382,247,380,276,381,283,381,289,381,318,381,444,381,451,381,455,380,243,388,276,388,283,388,288,388,317,388,444,388,451,388,272,398,276,395,283,395,287,394,352,398,368,397,403,398,408,398,440,398,444,395,451,395,474,398,516,398,557,398,271,404,276,402,283,402,334,405,339,402,346,402,353,402,360,402,367,402,390,404,395,402,402,401,409,402,416,402,420,403,439,404,444,402,451,402,461,405,465,402,472,402,479,402,484,404,508,402,514,402,521,402,549,402,556,402,560,402,270,410,276,409,283,409,328,411,332,409,337,406,349,406,353,409,360,409,366,409,384,412,388,409,393,409,409,409,416,409,421,407,438,410,444,409,450,409,458,409,465,406,472,409,479,409,485,409,501,409,505,406,514,409,521,409,549,409,556,409,269,416,276,416,283,416,321,419,325,416,329,414,353,416,360,416,365,415,384,416,388,416,395,416,415,413,437,416,444,416,453,416,455,415,473,416,479,416,485,415,510,416,514,416,521,416,545,416,549,416,556,416,269,423,276,423,282,423,318,423,325,422,353,423,360,423,364,420,384,420,388,423,395,423,402,423,406,426,437,423,444,423,451,423,472,423,479,423,484,421,509,423,514,423,520,423,544,423,549,423,556,423,269,430,276,430,281,429,313,432,318,430,323,428,348,432,353,430,360,430,390,428,395,430,402,430,409,430,413,433,437,430,444,430,448,430,472,430,479,430,508,430,514,430,519,430,542,430,549,430,555,430,265,439,269,437,276,437,280,435,311,437,318,437,346,437,353,437,360,437,397,434,402,437,409,437,415,437,433,437,437,437,444,437,472,437,479,437,507,437,514,437,518,436,538,438,543,437,549,437,554,436,264,444,269,444,276,444,311,444,318,444,322,446,340,445,348,444,353,444,359,444,381,445,386,446,404,442,409,444,415,443,432,444,437,444,444,444,468,444,472,444,479,444,507,444,514,444,535,444,542,444,549,444,553,442,263,451,269,451,276,451,311,451,318,451,325,451,332,451,338,449,347,451,353,451,359,452,368,451,376,451,381,451,388,451,392,454,405,451,409,451,413,448,431,451,437,451,443,451,467,451,472,451,479,451,487,452,491,449,507,451,514,451,521,453,529,451,533,449,542,451,549,451,556,454,563,450,248,459,255,458,262,458,269,458,276,458,283,458,289,459,311,457,318,458,325,458,331,456,348,458,353,458,360,458,365,455,377,455,381,458,388,458,395,458,402,458,407,455,430,458,437,458,442,457,468,458,472,458,479,458,484,456,507,457,514,458,521,458,526,456,542,458,549,458,556,457]
,lilies)
let ceiling=2,quality=1,elapsed=reduce?18:0,prev=0,total=0,n=0,cooldown=0,auto=false,cam={x:0,z:0,a:0,pitch:0,explore:false},keys=new Set(),finger=null,look=null,x=0,y=0,strafe=0,speed=0
function resize(){
let w=innerWidth,h=innerHeight,scale=Math.min(devicePixelRatio||1,[660,950,1350][quality]/Math.max(w,h))
canvas.width=Math.max(1,Math.round(w*scale));canvas.height=Math.max(1,Math.round(h*scale));total=n=0;cooldown=1
}
resize();listen('resize',resize)
function show(){hint.textContent=matchMedia('(pointer:coarse)').matches?'Drag left side to walk · Right to look':'WASD to walk · Drag to look';hint.style.opacity=1}
let guideUntil=0;hint.style.opacity=0;canvas.style.pointerEvents='none'
let saved,walkTime=0,walking=false
function manual(){walking=false;auto=false;hint.style.opacity=0}
function clear(){keys.clear();finger=look=null;x=y=speed=strafe=0;pad.style.display='none';prev=0}
listen('blur',clear);document.addEventListener('visibilitychange',clear,{signal:life.signal})
canvas.onpointerdown=e=>{
if(!cam.explore)return
manual();canvas.setPointerCapture(e.pointerId)
let pointer={id:e.pointerId,x:e.clientX,y:e.clientY}
if(e.clientX<innerWidth*.5&&e.pointerType!=='mouse'&&!finger){finger=pointer;pad.style.cssText='display:block;left:'+(finger.x-48)+'px;top:'+(finger.y-48)+'px';nub.style.transform='none'}
else if(!look)look=pointer
}
canvas.onpointermove=e=>{
if(finger&&e.pointerId===finger.id){
let dx=e.clientX-finger.x,dy=e.clientY-finger.y,d=Math.max(40,Math.hypot(dx,dy))
x=dx/d;y=-dy/d;nub.style.transform='translate('+x*32+'px,'+(-y*32)+'px)'
}else if(look&&e.pointerId===look.id){cam.a-=(e.clientX-look.x)/innerWidth*2.66;if(cam.explore)cam.pitch=Math.max(-.54,Math.min(.115,cam.pitch+(e.clientY-look.y)/innerHeight));look.y=e.clientY;look.x=e.clientX}
}
canvas.onlostpointercapture=canvas.onpointerup=canvas.onpointercancel=e=>{
if(finger&&e.pointerId===finger.id){finger=null;pad.style.display='none';x=y=0}
if(look&&look.id===e.pointerId)look=null
}
listen('keydown',e=>{if(!cam.explore)return;if(!/^(Key[WASD]|Arrow(Up|Down|Left|Right))$/.test(e.code))return;e.preventDefault();manual();keys.add(e.code)})
listen('keyup',e=>keys.delete(e.code))
again.onclick=()=>{clear();canvas.style.pointerEvents="auto";saved={...cam};auto=false;walkTime=0;walking=!reduce;cam={x:0,z:0,a:0,explore:true,pitch:-.215,bob:0};choices.hidden=true;back.hidden=false;back.focus({preventScroll:true});guideUntil=elapsed+4;show()}
back.onclick=()=>{clear();canvas.style.pointerEvents="none";walking=false;cam=saved;back.hidden=true;choices.hidden=false;hint.style.opacity=0;gift.focus({preventScroll:true})}
function frame(now){
if(document.hidden){prev=0;raf=requestAnimationFrame(frame);return}
let ms=prev?now-prev:0,dt=Math.min(ms/1000,.06);prev=now;elapsed+=dt*(elapsed<17.6?1.76:1)
if(elapsed>guideUntil&&hint.style.opacity!=='0')hint.style.opacity=0
if(elapsed>=17.6&&!cam.explore&&choices.hidden)choices.hidden=false
if(walking){
 walkTime=Math.min(10,walkTime+dt)
 let t=walkTime,z=t*.93
 cam.z=z;cam.x=1.7*Math.sin(z*.27)-.62*Math.sin(z*.53)
 cam.a=.3*Math.sin(t*.59)-.08*Math.sin(t*1.5)
 cam.pitch=-.215+.028*Math.sin(t*.88);cam.bob=.013*Math.sin(t*8)
 if(t>=10)walking=false
}else if(cam.explore){
let forward=y+Number(keys.has('KeyW')||keys.has('ArrowUp'))-Number(keys.has('KeyS')||keys.has('ArrowDown')),side=x+keys.has('KeyD')-keys.has('KeyA')
cam.a+=dt*1.76*(keys.has('ArrowRight')-keys.has('ArrowLeft'))
let d=Math.max(1,Math.hypot(forward,side)),f=1-Math.exp(-dt*11)
speed+=(forward/d-speed)*f;strafe+=(side/d-strafe)*f
cam.x+=dt*1.6*(speed*Math.sin(cam.a)+strafe*Math.cos(cam.a))
if(cam.explore)cam.bob=reduce?0:.014*Math.sin(elapsed*10)*Math.hypot(speed,strafe)
cam.z+=dt*1.6*(speed*Math.cos(cam.a)-strafe*Math.sin(cam.a))
}
draw(reduce?18:elapsed,cam,quality)
cooldown-=dt
if(cooldown<=0&&ms>0&&ms<300){
total+=ms;n++
if(total>1100){let avg=total/n;total=n=0
if(avg>19.5&&quality>0){quality--;ceiling=quality;resize();cooldown=3}
else if(avg<17.3&&quality<ceiling){quality++;resize();cooldown=2}
}}
raf=requestAnimationFrame(frame)}
raf=requestAnimationFrame(frame)
}catch(err){fallback();console.error(err)}
}
atlas.src='assets/flowers.webp'

}


