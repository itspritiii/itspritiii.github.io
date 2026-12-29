const room=document.getElementById('room');
const projectBook=document.getElementById('project-book');
function project(title,tagline,entries,repo,model){
 return {title,tagline,model,left:entries,right:repo?[['Repository','https://github.com/itspritiii/'+repo]]:[]}
}
const projectPages={
'Web Development':[
project('GEKO','A first look inside a GitHub repository',[
 ['The question','When I open an unfamiliar repository, where should I start reading? I built GEKO to give a reviewer a map of the code before diving into individual files.'],
 ['Under the hood','GEKO reads metadata and the file tree through the GitHub API. It samples key files and uses the evidence it finds to assess project health.'],
 ['The report','Reviewers see strengths, risks and suggested next steps alongside a health score. An optional Gemini summary explains the findings in plain language.'],
 ['Built with','Node.js, JavaScript, HTML, CSS, GitHub API and Gemini. Playwright tests run through continuous integration.']
],'GEKO'),
project('CodeGuard','Did that refactor change the answer?',[
 ['Side by side','Paste the original JavaScript function and its replacement. CodeGuard runs both on the same numeric arrays so a change in behaviour is easy to spot.'],
 ['A test to try','Imagine a function that finds the largest number. A version that starts at zero looks fine until you try [−8, −3]. The correct answer is −3.'],
 ['How it works','Disposable Web Workers run each version away from the interface. I compare the outputs with a reference result or a custom expectation, then classify the differences.'],
 ['Review and share','The browser displays risk flags and rule-based explanations. Export the results as JSON for a code review. Built with JavaScript, HTML, CSS and Node.js tests.']
],'codeGuard'),
project('Kisan Setu','From choosing a crop to arranging a truck',[
 ['Planning a harvest','I designed Kisan Setu around the decisions a farmer makes throughout a season. A location connects crop planning with local weather and market information.'],
 ['Before a sale','Compare markets, check how long produce may keep and talk with potential buyers. Truck pooling helps farmers coordinate transport for smaller loads.'],
 ['On the farm','The demo includes a crop-photo help desk, equipment listings and a health checklist. Farm records stay in local browser storage.'],
 ['Behind the interface','HTML, CSS and JavaScript handle planning in the browser. A Node.js server connects location, weather, market and chat services, with optional AI support.']
],'Kisan-Setu')],
'App Development':[
project('Apple Music CyberClip','A hair clip that shows what’s playing on Apple Music',[
 ['The idea','I wanted the song on my phone to become part of what I wear. A round OLED sits on the upper arm of a hair clip, with the clasp and spring tucked underneath.'],
 ['Now playing','Album artwork fills the centre. The pink ring carries the song title across the top and the artist’s name along the bottom. Switch the sample track above to see both change.'],
 ['Working software','An Apple Shortcut sends the current Apple Music title and artist to my local Node.js and Express server. The server retrieves the cover artwork and updates the circular web display over Wi-Fi.'],
 ['Hardware design','The 3D preview shows my enclosure concept. The proposed build pairs an ESP32-C3 with a circular OLED, a rechargeable LiPo battery and a charging circuit.']
],'Apple-music-cyberclip','clip'),
project('TypePulse','A typing test that runs in the terminal',[
 ['The challenge','I built this C application to answer two questions after a typing sprint. How fast did I type, and how much of the sentence did I get right?'],
 ['One round','Copy the sentence on screen and press Enter. The program reads a complete line with fgets and measures elapsed seconds using time and difftime.'],
 ['Reading the score','The estimated words per minute equals the word count multiplied by 60 and divided by elapsed seconds. Twelve words in 15 seconds gives 48 WPM.'],
 ['Accuracy','I compare characters in matching positions against the original sentence. A missed letter can shift the rest of the line, so the score rewards precision as well as speed. Built with C and GCC.']
],'TypePulse')],
'UI/UX Design':[
project('Designing for a circle','CyberClip · A wearable interface study',[
 ['The constraint','A rectangular player has room for a cover and two lines of text. On a hair clip the corners disappear, and the screen has to make sense at a glance.'],
 ['Visual hierarchy','I gave the cover 60% of the display diameter. The remaining pink band follows the edge of the OLED, with dark lettering for contrast.'],
 ['Type on a curve','The title follows the upper arc. I reversed the path along the lower arc so the artist reads from left to right without turning the clip upside down.'],
 ['Changing tracks','Try the sample switch above. The image and both labels update together while their positions stay fixed, so the viewer knows where to look.']
],null,'face')],
'Featured Innovation':[
project('Flood-Resilient Neighborhood','First place · Dark Route | Upside Down, KIIT',[
 ['The challenge','When rain collects at an intersection, what happens below the road matters as much as what is visible above it. Our team designed a neighbourhood around that connection.'],
 ['Our FreeCAD model','We placed 10 × 15 metre homes, each 12 metres tall, beside 8 metre roads. We then laid out 0.6 metre diameter drainage pipes beneath the streets.'],
 ['Follow the water','Switch to the drainage view above. The blue branches trace the route from street inlets to a shared underground line. Rotate the block to see how the pipes align with the roads.'],
 ['Design review','Showing both levels together helped us explain the layout to the judges. This interactive reconstruction enlarges the pipes for visibility and illustrates routing only. It does not simulate flood depth or drainage capacity.']
],null,'flood')]
};
// One complete project per notebook sheet. Both edges support mouse, touch and keyboard.
let roomPages=[],roomIndex=0,gesture=null,turnAnimation=null;
function escapeHtml(v){return String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[c]))}
function projectSheet(index){
 const page=roomPages[index];
 const article=document.createElement('article');
 article.className='notebook-sheet';
 article.setAttribute('aria-label',page.title);
 const entries=[...page.left,...page.right];
 const rows=entries.filter(([label,value])=>value && !(['Repository','Live demo'].includes(label)&&/^https?:/.test(value)));
 const links=entries.filter(([label,value])=>['Repository','Live demo'].includes(label)&&/^https?:/.test(value));
 const winner=page.title==='Flood-Resilient Neighborhood'?'<span class="winner-label">Hackathon Winner</span>':'';
 const shot=page.title==='GEKO'?'<figure class="notebook-shot"><img src="https://raw.githubusercontent.com/itspritiii/GEKO/main/public/geko.png" alt="GEKO project interface" loading="lazy"><figcaption>GEKO project interface</figcaption></figure>':'';
 article.innerHTML=`<div class="notebook-front">
  <div class="notebook-paper" tabindex="0">
   <header class="notebook-head"><span>${escapeHtml(document.getElementById('rt').textContent)}</span><span>Page ${index+1} of ${roomPages.length}</span></header>
   ${winner}<h3>${escapeHtml(page.title)}</h3><p class="notebook-tagline">${escapeHtml(page.tagline)}</p>
   <div class="notebook-details">${rows.map(([label,value])=>`<div class="notebook-entry"><h4>${escapeHtml(label)}</h4><p>${escapeHtml(value)}</p></div>`).join('')}</div>
   ${shot}<div class="project-links">${links.map(([label,url])=>`<a href="${escapeHtml(url)}" target="_blank" rel="noopener">${label==='Repository'?'GitHub repository':'Live demo'}</a>`).join('')}</div>
  </div><div class="notebook-shade" aria-hidden="true"></div>
 </div><div class="notebook-back" aria-hidden="true"></div>`;
 if(page.model)article.querySelector('.notebook-tagline').after(createModel(page.model));
 const image=article.querySelector('img');
 if(image) image.addEventListener('error',()=>image.closest('figure').remove(),{once:true});
 return article;
}
function renderRoomPage(){
 if(!roomPages.length){projectBook.textContent='No projects have been added to this category.';return}
 const notebook=document.createElement('div');
 notebook.className='notebook';
 notebook.append(projectSheet(roomIndex));
 const left=roomIndex>0,right=roomIndex<roomPages.length-1;
 for(const [dir,enabled] of [[-1,left],[1,right]]){
  if(!enabled) continue;
  const edge=document.createElement('button');
  edge.type='button';
  edge.className='notebook-edge '+(dir===1?'edge-next':'edge-prev');
  edge.setAttribute('aria-label',dir===1?'Turn to next project':'Turn to previous project');
  edge.innerHTML='<span class="edge-fold top"></span><span class="edge-grip"></span><span class="edge-fold bottom"></span>';
  notebook.append(edge);
  edge.addEventListener('pointerdown',e=>{
   if(e.button!==0||gesture||turnAnimation)return;
   e.preventDefault();edge.setPointerCapture(e.pointerId);
   beginTurn(dir,e.clientX,e.clientY,e.pointerId,edge);
  });
  edge.addEventListener('pointermove',e=>{
   if(!gesture||gesture.pointerId!==e.pointerId)return;
   const g=gesture,dx=(g.x-e.clientX)*g.dir;
   g.distance=Math.max(0,dx);
   g.progress=Math.max(0,Math.min(1,g.distance/(.90*g.width)));
   paintTurn(g.progress);
  });
  edge.addEventListener('pointerup',e=>{
   if(!gesture||gesture.pointerId!==e.pointerId)return;
   const g=gesture;
   const quickTap=Math.hypot(e.clientX-g.x,e.clientY-g.y)<8;
   finishTurn(quickTap||g.progress>=.24);
  });
  edge.addEventListener('pointercancel',()=>{if(gesture?.edge===edge)finishTurn(false)});
  edge.addEventListener('lostpointercapture',()=>{if(gesture?.edge===edge&&!turnAnimation)finishTurn(false)});
  edge.addEventListener('click',e=>{if(e.detail===0)keyboardTurn(dir)});
 }
 const hint=document.createElement('p');
 hint.className='notebook-hint';
 hint.textContent=roomPages.length===1?'1 project':(left&&right?'Drag either paper edge to turn pages':right?'Drag the right paper edge to turn the page':'Drag the left paper edge to return');
 projectBook.replaceChildren(notebook,hint);
}
function beginTurn(dir,x=0,y=0,pointerId=null,edge=null){
 const next=roomIndex+dir;
 if(gesture||turnAnimation||next<0||next>=roomPages.length)return false;
 const notebook=projectBook.querySelector('.notebook');
 const sheet=notebook.querySelector('.notebook-sheet');
 const under=projectSheet(next);
 under.classList.add('sheet-under');
 under.inert=true;under.setAttribute('aria-hidden','true');
 notebook.prepend(under);
 sheet.classList.add('sheet-moving',dir===1?'flip-next':'flip-prev');
 const bounds=notebook.getBoundingClientRect();
 gesture={dir,next,sheet,under,notebook,edge,pointerId,x,y,width:bounds.width,progress:0,distance:0,grabY:pointerId===null?12:Math.min(100,Math.max(0,(y-bounds.top)/bounds.height*100))};
 notebook.classList.add('is-turning');
 createPaperCurl(gesture);
 paintTurn(0);return true;
}
// The exact original notebook page-turn effect, restored from Preeti-Portfolio-Gallery.html.
function createPaperCurl(g){
 const curl=document.createElement('div');
 curl.className='notebook-curl';curl.setAttribute('aria-hidden','true');
 g.notebook.append(curl);
 Object.assign(g,{curl,w:g.notebook.clientWidth,h:g.notebook.clientHeight});
}
// Clip the sheet and its reflected underside along the same moving crease.
function paintTurn(p){
 if(!gesture)return;
 const {sheet:front,w,h,grabY,curl,dir}=gesture;
 const y=grabY/100;
 gesture.progress=p;
 const left=dir===1, slope=(.5-y)*Math.min(.68,w/h*.78)*(1-p)
 const edge=w*(1-p)+Math.abs(slope)*h*(.5-p)
 const dist=([x,v])=>x-edge+slope*(v-h/2)
 const corners=[[0,0],[w,0],[w,h],[0,h]]
 function cut(sign){
  let result=[]
  corners.forEach((a,i)=>{
   const b=corners[(i+1)%4],da=dist(a),db=dist(b)
   if(sign*da>=0)result.push(a)
   if(da*db<0)result.push(a.map((v,j)=>v+(b[j]-v)*da/(da-db)))
  })
  return result
 }
 const polygon=pts=>pts.length<3?'inset(100%)':'polygon('+pts.map(([x,v])=>(left?x:w-x)+'px '+v+'px').join(',')+')'
 front.style.clipPath=polygon(cut(-1))
 const fold=cut(1).map(a=>{const d=2*dist(a)/(1+slope*slope);return [a[0]-d,a[1]-slope*d]})
 curl.style.clipPath=polygon(fold)
 const angle=(left?90:-90)+Math.atan(slope)*180/Math.PI*(left?1:-1)
 const stop=(edge-w/2)/Math.hypot(1,slope)
 curl.style.background='linear-gradient('+angle+'deg,#D0C8C1 calc(50% + '+(stop-110)+'px),#F3EEE9 calc(50% + '+(stop-48)+'px),#DDD3CC calc(50% + '+(stop-10)+'px),#A79D95 calc(50% + '+stop+'px))'
 front.style.setProperty('--fold',String(.28*Math.sin(Math.PI*p)))
}
function disposePaperCurl(g){g.curl?.remove();}
function finishTurn(commit){
 if(!gesture||turnAnimation)return;
 const g=gesture;
 const from=g.progress,to=commit?1:0;
 const duration=matchMedia('(prefers-reduced-motion: reduce)').matches?0:220+560*Math.abs(to-from);
 const start=performance.now();
 function step(now){
  const t=duration?Math.min(1,(now-start)/duration):1;
  const ease=from===0?t*t*(3-2*t):1-(1-t)**3;
  paintTurn(from+(to-from)*ease);
  if(t<1){turnAnimation=requestAnimationFrame(step);return}
  turnAnimation=null;gesture=null;disposePaperCurl(g);
  if(commit){roomIndex=g.next;renderRoomPage();}
  else{g.under.remove();g.sheet.classList.remove('sheet-moving','flip-next','flip-prev');g.sheet.removeAttribute('style');g.notebook.classList.remove('is-turning');}
 }
 turnAnimation=requestAnimationFrame(step);
}
function keyboardTurn(dir){
 if(!beginTurn(dir))return;
 finishTurn(true);
}
room.addEventListener('keydown',e=>{
 if(e.target.closest('.model-view'))return;
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();keyboardTurn(e.key==='ArrowRight'?1:-1)}
});
document.querySelectorAll('.door').forEach(d=>d.onclick=()=>{
 if(document.querySelector('.door.open'))return;
 d.classList.add('open');
 setTimeout(()=>{
  document.getElementById('rt').textContent=d.dataset.t;
  roomPages=projectPages[d.dataset.t]||[];
  roomIndex=0;renderRoomPage();room.showModal();
 },matchMedia('(prefers-reduced-motion: reduce)').matches?0:560);
});
document.getElementById('shut').onclick=()=>room.close();
room.onclose=()=>{
 if(turnAnimation)cancelAnimationFrame(turnAnimation);
 if(gesture)disposePaperCurl(gesture);gesture=null;turnAnimation=null;
 document.querySelectorAll('.door').forEach(d=>d.classList.remove('open'));
};
const view=document.getElementById('view');
document.querySelectorAll('.cert button').forEach(b=>b.onclick=()=>{const img=view.querySelector('img'), source=b.querySelector('img');img.src=source.src;img.alt=source.alt;view.showModal()});
document.getElementById('back').onclick=()=>view.close();
document.querySelectorAll('.card3').forEach(k=>{k.onpointermove=e=>{const b=k.getBoundingClientRect();k.style.setProperty('--y',((e.clientX-b.left)/b.width-.5)*18+'deg');k.style.setProperty('--x',(.5-(e.clientY-b.top)/b.height)*18+'deg')};k.onpointerleave=()=>{k.style.removeProperty('--x');k.style.removeProperty('--y')}});
// Paste your links between the quotes
const RESUME="Preeti_Kumari_Resume.pdf";
if ('IntersectionObserver' in window) {
 const io=new IntersectionObserver(a=>a.forEach(e=>e.isIntersecting&&e.target.classList.add('in')),{threshold:.15});
 document.documentElement.classList.add('js');
 document.querySelectorAll('.r').forEach(e=>io.observe(e));
}
document.getElementById('cv').onclick=e=>{if(RESUME)window.open(RESUME,'_blank','noopener');else e.target.textContent='Resume coming soon'};

// Keep all records readable when scripts are disabled.
(() => {
 const list=document.querySelector('#skills .selectors');
 const buttons=[...list.querySelectorAll('button')];
 function select(active){
   for(const button of buttons){
     const chosen=button===active;
     button.setAttribute('aria-pressed',String(chosen));
     document.getElementById(button.getAttribute('aria-controls')).hidden=!chosen;
   }
 }
 buttons.forEach(button=>button.addEventListener('click',()=>select(button)));
 select(buttons[0]);
 list.hidden=false;
})();

// Manual filmstrip, with static illustrations drawn locally.
(()=>{
 const section=document.getElementById('journey');
 const takes=[...section.querySelectorAll('.take')],cuts=section.querySelector('.cuts'),buttons=[...cuts.children];
 function show(n){
  takes.forEach((take,i)=>{take.hidden=i!==n;buttons[i].setAttribute('aria-pressed',String(i===n))});
 }
 buttons.forEach((btn,i)=>{
  btn.addEventListener('click',()=>show(i));
  btn.addEventListener('keydown',e=>{
   if(!['ArrowRight','ArrowLeft'].includes(e.key))return;
   e.preventDefault();const next=(i+(e.key==='ArrowRight'?1:2))%3;
   show(next);buttons[next].focus();
  });
 });
 show(0);cuts.hidden=false;
 const reel=section.querySelector('.reel');
 let origin;
 reel.addEventListener('touchstart',e=>{origin=e.touches[0]},{passive:true});
 reel.addEventListener('touchend',e=>{
  if(!origin)return;
  const dx=e.changedTouches[0].clientX-origin.clientX,dy=e.changedTouches[0].clientY-origin.clientY;
  if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.5)show((takes.findIndex(t=>!t.hidden)+(dx<0?1:2))%3);
  origin=null;
 },{passive:true});
 section.querySelectorAll('canvas').forEach((canvas,index)=>{
  const g=canvas.getContext('2d');if(!g)return;
  g.translate(360,300);
  const bg=g.createRadialGradient(0,0,25,0,0,430);
  bg.addColorStop(0,index?'#462953':'#6b2948');bg.addColorStop(1,'#0a070b');
  g.fillStyle=bg;g.fillRect(-360,-300,720,600);
  g.fillStyle='#f4d5ea43';
  for(let x=-350;x<350;x+=22)for(let y=-290;y<290;y+=22)g.fillRect(x,y,2,2);
  if(!index){
   for(let j=0;j<96;j++){
    g.rotate(Math.PI/48);g.beginPath();
    g.ellipse(65,0,141,51,Math.sin(j*Math.PI/12)*.85,0,Math.PI*2);
    g.strokeStyle=j%4?'#ffadcc70':'#ffebd9e6';g.lineWidth=1.55;g.stroke();
   }
   g.fillStyle='#1d0c17';g.beginPath();g.arc(0,0,53,0,Math.PI*2);g.fill();
   g.fillStyle='#ffdeea';g.font='bold 36px monospace';g.textAlign='center';g.fillText('{ }',0,11);
  }else{
   const points=[[-205,88],[-110,88],[5,88],[112,88],[205,88],[-16,-95],[106,-95],[53,-4]];
   g.lineWidth=8;g.strokeStyle='#e1b2d7';g.beginPath();g.moveTo(-205,88);g.lineTo(205,88);g.stroke();
   g.strokeStyle='#bb97e7';g.beginPath();g.moveTo(-110,88);g.bezierCurveTo(-110,-95,-98,-95,-16,-95);g.lineTo(106,-95);g.bezierCurveTo(181,-95,205,-52,205,88);g.stroke();
   g.strokeStyle='#fac896';g.beginPath();g.moveTo(5,88);g.bezierCurveTo(5,-8,53,-4,53,-4);g.bezierCurveTo(112,-4,112,42,112,88);g.stroke();
   points.forEach(([x,y],i)=>{g.beginPath();g.arc(x,y,13,0,Math.PI*2);g.fillStyle='#211321';g.fill();g.strokeStyle=i===7?'#fac896':i>4?'#bb97e7':'#f6c8e9';g.stroke()});
  }
 });
})();
