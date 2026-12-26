let lastPage=-1
function twilight(page){
 lastPage=page
 const canvas=document.getElementById('skyline'),p=canvas.getContext('2d')
 let ratio=Math.min(devicePixelRatio,1.75,1450/Math.max(innerWidth,innerHeight))
 let W=canvas.width=Math.round(innerWidth*ratio),H=canvas.height=Math.round(innerHeight*ratio),unit=Math.min(W,H)
 let s=2026,rand=()=> (s=16807*s%2147483647)/2147483647
 let colors=[['#131339','#622a77','#e1598d','#ffbc86'],['#24143d','#903063','#ef755e','#ffd083'],['#0a2043','#3d3e96','#b264ae','#ffb3ae'],['#131631','#362363','#8e4489','#efa193']][page]
 let sky=p.createLinearGradient(0,0,0,H)
 colors.forEach((v,i)=>sky.addColorStop([0,.46,.8,1][i],v));p.fillStyle=sky;p.fillRect(0,0,W,H)
 function light(x,y,size,color){
 let g=p.createRadialGradient(x,y,0,x,y,size);g.addColorStop(0,color);g.addColorStop(1,'rgba(255,195,166,0)')
 p.fillStyle=g;p.fillRect(x-size,y-size,2*size,2*size)}
 for(let i=0;i<260;i++){
 let x=rand()*W,y=rand()*H,d=unit*(.0007+rand()*.0018)
 p.globalAlpha=.25+.74*rand()
 if(i%12===0){light(x,y,d*15,'#ffe6ae');p.fillStyle='#fff6cc';p.fillRect(x-d*4,y-d*.35,d*8,d*.7);p.fillRect(x-d*.35,y-d*5,d*.7,d*10)}
 else {p.fillStyle='#ffefe1';p.fillRect(x,y,d,d)}
 }
 p.globalAlpha=1
 if(page===1||page===3)light(W/2,H*.54,unit*.58,'#ffdfafbb')
 let len=Math.max(12,Math.round(W/(unit*.069)))
 function cord(u){return H*(.014+.047*Math.abs(Math.sin(u*2*Math.PI)))}
 p.strokeStyle='#e9ac6799';p.lineWidth=ratio;p.beginPath()
 for(let x=0;x<=W;x+=2)p.lineTo(x,cord(x/W));p.stroke()
 for(let i=0;i<len;i++){
 let u=(i+.5)/len,x=u*W,y=cord(u),d=unit*.0065
 p.fillStyle='#c48457';p.fillRect(x-d*.4,y,d*.8,2*d)
 light(x,y+d*2,7*d,'#ffbd54c9');light(x,y+d*2,3*d,'#ffcb56')
 p.fillStyle='#fff9d9';p.beginPath();p.ellipse(x,y+2*d,d,d*1.32,0,0,Math.PI*2);p.fill()
 }
 if(!gardenArt.complete||!gardenArt.naturalWidth)return
 for(let layer=0;layer<3;layer++){
 for(let i=0;i<Math.ceil(W/unit*17);i++){
 let x=(i+rand()*.7)*unit/16,w=unit*(.08+layer*.036+rand()*.056),n=Math.floor(rand()*24)
 let edge=Math.pow(Math.abs(x/W-.5)*2,4)
 let y=H-w*(.27+rand()*.25+edge*.47-layer*.12)
 p.drawImage(gardenArt,n%6*256,Math.floor(n/6)*480,256,480,x-w/2,y,w,w*1.875)
 }}
}
const gardenArt=new Image()
gardenArt.onload=()=>{if(lastPage>=0)twilight(lastPage)}

window.addEventListener('resize',()=>{if(lastPage>=0&&!document.body.classList.contains('dark'))twilight(lastPage)})
const letter = `<article>
<b>Dear Tashu, 🎀</b><br><br>

<b>Happiest 20th Birthdayyyyy! 🥳❤️</b><br><br>

Finally teenage khatam, ab officially badi ho gayi ho, although harkaton se toh abhi bhi bacchi hi ho. 😂<br><br>

Jokes apart, I'm genuinely glad ki tum meri life ka ek part ho. Tumhare saath ki chhoti-chhoti baatein, ek dusre ko pareshan karna, woh bina matlab ki hasi aur class mein Ludo khelna, these are some of the little things I'll always cherish.<br><br>

Pata nahi maine kabhi tumhe ye bataya hai ya nahi, but tumhare saath rehna mujhe genuinely bohot achha lagta hai. Din chahe kitna bhi stressful raha ho, tumhare saath thodi si baatein karke, hasi mazaak karke, sab kuch thoda halka sa lagne lagta hai. Tumhe shayad realise bhi nahi hota hoga, but sometimes just your presence makes my day a little better. 🤍<br><br>

I hope tumhari life ka ye naya chapter bohot saari khushiyan, unexpected adventures, beautiful memories aur woh sab kuch lekar aaye jo tum secretly wish karti ho. I hope tum khud par thoda aur bharosa karna seekho aur kabhi bhi apni worth underestimate na karo.<br><br>

Aur haan, kabhi koi din achha na jaaye toh yaad rakhna, ek insaan hai jo tumhari baatein sunne ke liye available hai, aur woh insaan of course main hoon. 😂<br><br>

Bas aise hi hasti rehna, thodi si nakhrebaaz aur bohot saari cute. Tumhare saath ki yaadein mere liye bohot special hain aur main hamesha unhe yaad rakhunga. Tumhari smile, tumhare nakhre, tumhara bachpana, sab kuch mere liye priceless hai.<br><br>

I really hope ki humari friendship hamesha yun hi bani rahe. Life mein kitne bhi changes aayein, hum kitne bhi busy ho jaayein, I hope humare beech ki woh comfort, woh hasi mazaak aur ek dusre ko pareshan karne ki aadat kabhi na badle. Aur aane wale saalon mein hum aur bhi bohot saari aisi yaadein banayein jinhe yaad karke hum dono muskura sakein. 🫶🏻<br><br>

I hope someday, years from now, jab tum ye website dobara kholo, tumhare face par ek chhoti si smile aaye aur tum socho, <i>"Yaar, kitna pagal tha ye banda."</i><br><br>

That would make all this effort worth it.<br><br>

<b>Happy Birthday once again, Tashu. Welcome to your twenties! 🌷</b><br><br>

Stay happy, stay silly, and keep being you.<br><br>

With lots of good wishes and a little bit of sarcasm,<br>
Your favourite headache,<br>
<b>Manas ♡</b>
</article>`;
const $=s=>document.querySelector(s), main=$('main'), modal=$('dialog')
const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches
const sakura=new Image(); sakura.src=files['sakura.webp']
for(let side of ['','r']) $('#paper').insertAdjacentHTML('beforeend',`<div class="lamp ${side}"><svg viewBox="0 0 40 80"><path fill="#bf8033" d="M19 1h2l3 8 13 12v38l-14 9-3 10-3-10L3 59V21L16 9Z"/><path fill="#ffe699" stroke="#9b652c" d="M4 23H36V56H4Z M11 23V56 M29 23V56"/><ellipse cx="20" cy="42" rx="5" ry="12" fill="#fff8ce"/></svg></div>`)
for(let i=0;i<36;i++)document.body.insertAdjacentHTML('beforeend',`<i class="fall" style="left:${Math.random()*98}%;width:${3+i%7}px;height:${5+i%9}px;background:${['#e79383','#dba12b','#eab497','#fff'][i%4]};opacity:.57;animation-duration:${7+i%8}s;animation-delay:-${Math.random()*15}s"></i>`)
const head=(a,b,c='')=>`<header><div class="heart">♥</div><h1>${a}<em>${b}</em>${c}</h1></header>`
const art=(a,cls='')=>`<button class="art ${cls}" id="${a}"><img src="${files[a+".webp"]}" alt="${a}"></button>`

const samples = [1,2,3,4,6,7,5,8,0];
function photoTag(slot, label, id=''){
 const image = document.createElement('img');
 image.alt = label;
 if(id) image.id = id;
 const index = typeof slot === 'number' ? slot - 1 : 3;
 image.dataset.sample = samples[index] ?? 4;
 image.setAttribute('src', typeof slot === 'string' ? slot : polaroids[index].src);
 return image.outerHTML;
}
document.addEventListener('error', event=>{
 const img=event.target;
 if(img.tagName==='IMG' && img.dataset.sample!==undefined){
  const fallback=files[img.dataset.sample+'.webp'];
  delete img.dataset.sample;
  if(fallback) img.src=fallback;
 }
},true);
// Use textContent so punctuation and symbols in captions display as typed.
function captionTag(text){
 const label=document.createElement('span')
 label.className='caption'
 label.textContent=text
 return label.outerHTML
}
function photo(n){
 return '<button class="photo" data-id="'+n+'">'+photoTag(n,'Memory '+n)+captionTag(polaroids[n-1].caption)+'</button>'
}

function cutout(img){
 const a=document.createElement('canvas');let w=a.width=img.naturalWidth,h=a.height=img.naturalHeight
 if(!w||!h)return
 const g=a.getContext('2d');g.drawImage(img,0,0)
 const bitmap=g.getImageData(0,0,w,h),v=bitmap.data,queue=[0],seen=new Uint8Array(w*h)
 while(queue.length){
 let j=queue.pop();if(j<0||j>=w*h||seen[j])continue;seen[j]=1
 let i=j*4;if(Math.min(v[i],v[i+1],v[i+2])<222)continue
 v[i+3]=0;queue.push(j+1,j-1,j+w,j-w)
 }
 g.putImageData(bitmap,0,0);img.style.borderRadius='0';img.style.boxShadow='none';img.src=a.toDataURL()
}
function show(html){
 main.innerHTML=html;scrollTo(0,0);let img=main.querySelector('.art img');if(img){if(img.complete)cutout(img);else img.addEventListener('load',()=>cutout(img),{once:true})}
 if(!reduced&&!main.querySelector(".art"))main.animate([{opacity:0,translate:'0 10px'},{opacity:1,translate:'0 0'}],{duration:470})
}
function next(fn,label='Continue →'){
 main.insertAdjacentHTML('beforeend','<button class="next">'+label+'</button>')
 $('.next').onclick=fn
}
function openNote(content){$('#inside').innerHTML=content;modal.showModal()}
modal.onclick=e=>{if(!e.target.closest('article'))modal.close()}
main.onclick=e=>{let p=e.target.closest('[data-id]');if(p)openNote(photoTag(Number(p.dataset.id),'Enlarged memory'))}
const wrappedGift = `<svg class="present" viewBox="0 0 240 216" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
<defs>
<linearGradient id="rose" x2=".85" y2="1"><stop stop-color="#ffabb7"/><stop offset=".4" stop-color="#f25780"/><stop offset="1" stop-color="#aa1749"/></linearGradient>
<linearGradient id="side" x2=".25" y2="1"><stop stop-color="#b82150"/><stop offset=".6" stop-color="#841944"/><stop offset="1" stop-color="#590e34"/></linearGradient>
<linearGradient id="gold"><stop stop-color="#b66931"/><stop offset=".22" stop-color="#ffe0a0"/><stop offset=".42" stop-color="#fff5ce"/><stop offset=".78" stop-color="#f6bc61"/><stop offset="1" stop-color="#ae5828"/></linearGradient>
<linearGradient id="satin" x2=".15" y2="1"><stop stop-color="#fff8dc"/><stop offset=".33" stop-color="#ffd790"/><stop offset=".68" stop-color="#bd652d"/><stop offset="1" stop-color="#ffebaa"/></linearGradient>
<pattern id="dust" width="24" height="23" patternUnits="userSpaceOnUse"><path fill="#fff2b2" d="M7 2l1 4 3 1-3 1-1 4-1-4-3-1 3-1z"/><circle fill="#ffe5ad" cx="19" cy="17" r="1.4"/></pattern>

</defs>
<path d="M29 87L132 110V207L29 176Z" fill="url(#rose)"/>
<path d="M132 110L210 84V171L132 207Z" fill="url(#side)"/>
<path d="M29 87L132 110L210 84V171L132 207L29 176Z" fill="url(#dust)" opacity=".55"/>
<path d="M29 98L132 126L210 96V106L132 139L29 109Z" fill="#610525" opacity=".43"/>
<path d="M68 108L94 115V195L68 187Z" fill="url(#gold)"/>
<path d="M162 114L181 106V184L162 193Z" fill="url(#satin)"/>
<g class="lid">
<path fill="#ff98a6" stroke="#ffdebf" d="M21 74L107 42L218 69L132 104Z"/>
<path fill="url(#rose)" d="M21 74L132 104V130L21 99Z"/>
<path fill="url(#side)" d="M132 104L218 69V94L132 130Z"/>
<path d="M21 75L132 105L218 70" stroke="#ffe6b9" fill="none" stroke-width="2"/>
<path d="M66 86L151 52L179 59L93 94V119L66 112Z" fill="url(#gold)"/>
<path d="M55 61L77 53L185 82V108L163 117V91Z" fill="url(#satin)"/>
<path d="M116 55Q80 53 41 91L61 85L59 99Q80 74 116 62M122 62Q150 71 158 103L165 89L180 94Q154 57 122 54" fill="url(#satin)"/>
<path d="M119 57Q62 -15 46 28C33 61 91 64 119 57Z" fill="url(#satin)" stroke="#ffdea0"/><path d="M112 55C84 39 49 26 49 41Q53 60 112 55" fill="#9e4529"/><path d="M111 53Q68 44 58 54Q99 60 111 53" fill="url(#gold)"/><g transform="translate(240 0) scale(-1 1)"><path d="M119 57Q62 -15 46 28C33 61 91 64 119 57Z" fill="url(#satin)" stroke="#ffdea0"/><path d="M112 55C84 39 49 26 49 41Q53 60 112 55" fill="#9e4529"/><path d="M111 53Q68 44 58 54Q99 60 111 53" fill="url(#gold)"/></g>
<rect x="106" y="43" width="28" height="22" rx="8" fill="url(#gold)"/>
</g>
<path fill="#fff0ca" d="M115 151c-12-13-23 3 0 19 21-15 13-31 0-19"/>
</svg>`
function welcome(){
 lastPage=-1
 document.body.className='garden opening'
 main.innerHTML=`<button id="begin" aria-label="I made something for you. Tap to see"><span class="to">For Tashu</span><span class="introTitle">I made something<em>for you</em></span><span class="wrap">${wrappedGift}</span><span class="tap">Tap to see <span aria-hidden="true">✧</span></span></button>`
 let button=$('#begin')
 for(let i=0;i<75;i++){
  let star=document.createElement('span')
  star.className='spark'
  star.setAttribute('aria-hidden','true')
  star.style.cssText='left:'+((i*61.37)%100)+'%;top:'+((i*i*13.72+7)%100)+'%;animation-delay:-'+(i%9)*.36+'s'
  star.textContent=i%6?'·':'✦'
  button.append(star)
 }
 button.onclick=()=>{
  button.disabled=true
  button.classList.add('unwrap')
  setTimeout(openGarden,reduced?0:380)
 }
 scrollTo(0,0)
}
welcome()
function openGarden(){
 document.body.className='garden'
main.innerHTML='<canvas id="meadow" aria-label="Happy Birthday Tashu. A moonlit garden of butterflies."></canvas><div id="guide" role="status">Growing the garden…</div><div id="pad"><div id="nub"></div></div><div id="choices" hidden><div id="wish">May this year bring you joy,<br>big dreams and little reasons to smile.</div><button id="gift">'+wrappedGift+'Tap to open</button><button id="look">Look around</button></div><button id="back" hidden>← Back to birthday</button>'
startGarden(()=>{document.body.className='';balloons()},reduced)
}
function balloons(){
 twilight(0)
 show(head('Pop the','Balloons!')+'<p>A little message is hiding inside.</p><div class="grid"></div><p id="hint">Tap all four balloons</p>')
 let left=4
 ;['You','are','so','Special'].forEach((word,i)=>{
 let b=document.createElement('button');b.className='ball';b.style.setProperty('--c',['#ff457a','#ffac24','#29cccf','#b385ff'][i]);b.style.animationDelay=-i*.4+'s';b.textContent='• ᴗ •';b.ariaLabel='Pop balloon '+(i+1)
 $('.grid').append(b)
 b.onclick=()=>{let el=document.createElement('span');el.textContent=word;b.replaceWith(el);el.animate([{scale:.3},{scale:1.2},{scale:1}],300);if(!--left){$('#hint').remove();next(cake)}}
 })
}
function cake(){
 twilight(1)
 show(head('Make a','Wish!')+'<p>Twenty looks good on you, Tashu ♡</p>'+art('cake')+'<p id="count">Tap the cake to blow out all five candles</p>')
 const b=$('#cake')
 b.onclick=()=>{
 const cakeImg=b.querySelector('img')
 const a=document.createElement('canvas');a.width=cakeImg.naturalWidth;a.height=cakeImg.naturalHeight;const g=a.getContext('2d');g.drawImage(cakeImg,0,0)
 for(const [x,y] of [[29,15],[39,13],[50,10],[62,13],[72,15]]){
  g.clearRect((x-4)*a.width/100,0,.08*a.width,y*a.height/100)
 }
 cakeImg.src=a.toDataURL()
 $('#count').remove()
 next(cut,'Tap to cut the cake');b.onclick=cut
 }
 function cut(){b.onclick=null;$('.next').remove();b.animate([{rotate:'0deg'},{rotate:'-3deg'},{rotate:'3deg'},{rotate:'0deg'}],430);b.insertAdjacentHTML('beforeend','<i style="position:absolute;left:49%;top:35%;width:3px;height:52%;rotate:20deg;background:#922a2366;box-shadow:2px 0 white"></i>');setTimeout(memories,700)}
}
function memories(){
 twilight(2)
 show(head('Our Beautiful','Memories')+'<p>A little scrapbook of moments with you.</p><div class="album">'+polaroids.map((_,i)=>photo(i+1)).join('')+'</div>')
 next(camera)
}
function camera(){
 twilight(3)

 show(head('Capture a Moment','Just for You')+'<p>Tap the camera to print a memory.</p>'+art('camera'))
 let b=$('#camera')
 b.onclick=()=>{b.disabled=true;b.insertAdjacentHTML('beforeend','<span id="print">'+photoTag(cameraPhoto,'A birthday portrait')+captionTag(cameraCaption)+'</span>');$('main p').textContent='Developing your memory…';setTimeout(()=>{$('main p').textContent='A little keepsake for you ♡';next(finale,'One Final Suprise')},1650)}
}
async function finale(){
 document.body.className='dark'
 show('<div id="bloom"><canvas width="1080" height="1540" aria-label="A white butterfly reveals a moonlit bouquet of cherry blossoms"></canvas><button id="mail" aria-label="Tap to open" hidden></button></div><div id="ending"><p>May you always find a little spring, even on the coldest days.</p><button id="replay">↻ Replay surprise</button></div>')
 const mail=$('#mail')
 $('#replay').onclick=welcome
 mail.onclick=()=>openNote(letter)
 await sakura.decode()
 if(document.fonts) await document.fonts.load('58px Note').catch(()=>{})
 const draw=makeScene($('#bloom canvas'),sakura,()=>document.createElement('canvas'))
 const durationMs=7000, previewSeconds=12.5
 let start
 function animate(now){
  start ??= now
  const progress=reduced?1:Math.min(1,(now-start)/durationMs)
  const t=progress*previewSeconds
  draw(t)
  if(t>=9.35)mail.hidden=false
  if(progress<1)requestAnimationFrame(animate)
  else $('#ending').classList.add('ready')
 }
 requestAnimationFrame(animate)
}
