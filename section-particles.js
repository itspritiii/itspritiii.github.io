/* An independent, lightweight particle network behind the About and later sections. */
(function(){
 'use strict';
 const canvas=document.getElementById('section-particles');
 const home=document.getElementById('home');
 if(!canvas||!home)return;
 const ctx=canvas.getContext('2d');
 if(!ctx)return;
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 let w=0,h=0,points=[],mouse=null,frame=0,last=0,visible=false;
 function size(){
   w=window.innerWidth;h=window.innerHeight;
   const dpr=Math.min(devicePixelRatio||1,2);
   canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);
   ctx.setTransform(dpr,0,0,dpr,0,0);
   const count=Math.min(80,Math.max(30,Math.round(w/18)));
   points=Array.from({length:count},()=>({
     x:Math.random()*w,y:Math.random()*h,
     vx:(Math.random()-.5)*1.6,vy:(Math.random()-.5)*1.6,
     size:1.15+Math.random()*1.15
   }));
   updateVisibility();
 }
 function paint(time){
   frame=0;
   if(!visible||document.hidden)return;
   const dt=last?Math.min(2,(time-last)/16.67):1;
   last=time;
   ctx.clearRect(0,0,w,h);
   points.forEach((p,i)=>{
     if(!motion.matches){
       p.x=(p.x+p.vx*dt+w)%w;p.y=(p.y+p.vy*dt+h)%h;
     }
     ctx.fillStyle='rgba(201,139,175,.66)';
     ctx.beginPath();ctx.arc(p.x,p.y,p.size,0,Math.PI*2);ctx.fill();
     for(let j=i+1;j<points.length;j++){
       const q=points[j],d=Math.hypot(p.x-q.x,p.y-q.y);
       if(d<145){
         ctx.strokeStyle='rgba(201,139,175,'+(.34*(1-d/145))+')';
         ctx.lineWidth=.8;
         ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);ctx.stroke();
       }
     }
     if(mouse){
       const d=Math.hypot(p.x-mouse.x,p.y-mouse.y);
       if(d<190){
         ctx.strokeStyle='rgba(201,139,175,'+(.57*(1-d/190))+')';
         ctx.lineWidth=.9;ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(mouse.x,mouse.y);ctx.stroke();
       }
     }
   });
   if(!motion.matches)frame=requestAnimationFrame(paint);
 }
 function updateVisibility(){
   const edge=Math.max(0,Math.min(h,home.getBoundingClientRect().bottom));
   visible=edge<h;
   canvas.style.visibility=visible?'visible':'hidden';
   canvas.style.clipPath='inset('+edge+'px 0 0 0)';
   if(!visible||document.hidden){cancelAnimationFrame(frame);frame=0;last=0;return;}
   if(motion.matches){cancelAnimationFrame(frame);frame=0;paint(performance.now());}
   else if(!frame)frame=requestAnimationFrame(paint);
 }
 window.addEventListener('resize',size,{passive:true});
 window.addEventListener('scroll',updateVisibility,{passive:true});
 window.addEventListener('pointermove',e=>{
   if(!visible||motion.matches||e.pointerType!=='mouse')return;
   mouse=e.clientY>=home.getBoundingClientRect().bottom?{x:e.clientX,y:e.clientY}:null;
 },{passive:true});
 document.documentElement.addEventListener('pointerleave',()=>{mouse=null});
 document.addEventListener('visibilitychange',updateVisibility);
 motion.addEventListener('change',updateVisibility);
 size();
})();
