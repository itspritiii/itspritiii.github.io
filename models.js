// Orthographic models. Coordinates are in metres for the neighbourhood.
function createModel(kind){
 const flood=kind==='flood', face=kind==='face', pi=Math.PI;
 const wrap=document.createElement('div');
 wrap.className='model-view';
 wrap.innerHTML='<canvas width="1440" height="760" role="img"></canvas><div class="model-tools">'+(face?'':'<label>Rotate <input type="range" aria-label="Rotate model" min="-180" max="180"></label>')+'<button type="button">'+(flood?'Show drainage':'Change track')+'</button></div><small aria-live="polite"></small>';
 const canvas=wrap.firstChild,c=canvas.getContext('2d'),button=wrap.querySelector('button'),slider=wrap.querySelector('input');
 let angle=flood?-32:-12,alt=false,tilt=flood?.75:face?pi/2:1.02;
 const tracks=[['AFTERGLOW','MIRA VALE'],['BLUE HOUR','NOVA LANE']];
 function screen(){
  const d=document.createElement('canvas');d.width=d.height=800;
  const g=d.getContext('2d');g.translate(400,400);
  function disc(x,y,r,color){g.fillStyle=color;g.beginPath();g.arc(x,y,r,0,2*pi);g.fill()}
  disc(0,0,400,'#ff83b7');
  const words=tracks[+alt];
  words.forEach((word,row)=>{
   g.font='bold '+(row?52:59)+'px Arial,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillStyle='#341126';
   [...word].forEach((letter,i)=>{
    g.save();g.rotate((row?-1:1)*(i-(word.length-1)/2)*.164);g.fillText(letter,0,row?316:-319);g.restore();
   });
  });
  for(const side of [-1,1])for(let i=-2;i<=2;i++)g.fillRect(side*317+i*13-4,-32+Math.abs(i)*10,8,64-20*Math.abs(i));
  disc(0,0,248,'#40172d');g.save();disc(0,0,240,'white');g.clip();
  const grad=g.createLinearGradient(0,-240,0,210);
  (alt?['#070941','#537dda','#97e5ed']:['#76237a','#ff7865','#ffdb78']).forEach((color,i)=>grad.addColorStop(i*.42,color));
  g.fillStyle=grad;g.fillRect(-240,-240,480,480);
  for(let i=1;i<48;i++)disc(Math.sin(i*78)*228,-(i*79%214),i%3,'#ffffffaa');
  disc(alt?-70:45,-48,83,alt?'#f3ffff':'#fff2ad');
  for(let j=0;j<4;j++){
   g.fillStyle=(alt?['#4767b4','#273e8a','#14255d','#09102c']:['#d45668','#943565','#4e2051','#210e30'])[j];
   g.beginPath();g.moveTo(-250,250);
   for(let x=-250;x<=250;x+=4)g.lineTo(x,20+j*46+40*Math.sin(x/72+j*2)+13*Math.cos(x/27+j)+Math.sin(x)*3);
   g.lineTo(250,250);g.fill();
  }g.restore();return d;
 }
 function draw(){
  const a=angle*pi/180,s=Math.sin(a),k=Math.cos(a),v=Math.sin(tilt),w=Math.cos(tilt);
  const scale=flood?10.1:face?163:Math.min(107,351/(v*(Math.abs(s)*5.15+.9)+w*1.05));
  function project([x,y,z]){
   const b=s*x+k*y;
   return [720+scale*(k*x-s*y),380+scale*(b*v-(z-(flood?4:0))*w),b*w+z*v];
  }
  c.clearRect(0,0,1440,760);
  function poly(points,color){
   c.beginPath();points.forEach(([x,y])=>c.lineTo(x,y));c.closePath();c.fillStyle=color;c.fill();c.strokeStyle=color;c.lineWidth=.65;c.stroke();
  }
  function line(p,q,color,size){
   c.beginPath();c.moveTo(...project(p).slice(0,2));c.lineTo(...project(q).slice(0,2));c.strokeStyle=color;c.lineWidth=size*scale;c.lineCap='round';c.stroke();
  }
  function slab(x,y,z,l,b,h,colors){
   const corners=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([i,j])=>[x+i*l/2,y+j*b/2]);
   const low=corners.map(pt=>project([...pt,z])),high=corners.map(pt=>project([...pt,z+h]));
   for(let i=0;i<4;i++){
    const j=(i+1)%4;
    if(low[i][2]+low[j][2]>2*project([x,y,z])[2])poly([low[i],low[j],high[j],high[i]],colors[1+i%2]);
   }poly(high,colors[0]);
  }
  function plane(x,y,z,l,b,color){slab(x,y,z,l,b,0,[color,color,color])}
  if(flood){
   slab(0,0,-5,54,54,5,['#93b6a3','#435267','#2d364c']);
   for(let r=0;r<2;r++){
    const rect=(x,y,l,b,col)=>r?plane(y,x,0,b,l,col):plane(x,y,0,l,b,col);
    rect(0,0,9,54,'#eee7d3');rect(0,0,8,54,'#3c4353');
    for(let i=-24;i<=24;i+=4)if(Math.abs(i)>4)rect(0,i,.19,2,'#fff6ca');
    for(let i=-3;i<=3;i++)for(let sign of [-1,1])rect(i,sign*5,.5,1.5,'#ede6db');
   }
   if(alt){
    for(const sign of [-1,1]){
     for(const t of [-19,-9,9,19]){
      for(const [x,y] of [[sign*3.5,t],[t,sign*3.5]]){
       const end=Math.abs(x)>4?[x,0,0]:[0,y,0];
       line([x,y,0],end,'#52cfff',.86);line([x,y,0],[x,y,1.5],'#ffcb79',1.15);
      }
     }
    }
    for(const m of [0,1]){
     const p=[-26*m,-26*(1-m),0],q=[26*m,26*(1-m),0];
     line(p,q,'#1378c8',1.7);line(p,q,'#76f4ff',.66);
    }
   }
   const objects=[];
   for(const i of [-1,1])for(const j of [-1,1]){
    const x=i*14,y=j*15;
    plane(x,y,0,13,18,'#d7d8cc');
    if(alt){plane(x,y,0,10,15,'#819893');continue}
    objects.push([x,y,()=>{
     for(let f=0;f<3;f++){
      slab(x,y,4*f,10,15,4,['#faf4df','#e2c9b1','#b6988f']);
      for(let n=-1;n<=1;n++)for(let side of [-1,1]){
       if(s*side>0)slab(x+side*5,y+n*4,4*f+1,.14,2.2,1.95,['#a4deee','#405c72','#325069']);
       if(k*side>0)slab(x+n*3,y+side*7.5,4*f+1,1.6,.12,1.95,['#a4deee','#405c72','#325069']);
      }
     }
     slab(x,y,12,10.5,15.5,.45,['#fff1d9','#977876','#765c62']);
     slab(x,y,12.45,9.5,14.5,.12,['#d27f79','#bf6d61','#874f53']);
     slab(x+2,y+3,12.58,3,4,1,['#fff3da','#e7b8aa','#d69b84']);
    }]);
    for(let t=0;t<4;t++){
     const X=23*i,Y=(7+t*5)*j;
     objects.push([X,Y,()=>{
      line([X,Y,0],[X,Y,3],'#664237',.55);
      const [u,b]=project([X,Y,3.7]),g=c.createRadialGradient(u-8,b-8,1,u,b,23);
      g.addColorStop(0,'#99d398');g.addColorStop(1,'#19615b');c.fillStyle=g;c.beginPath();c.arc(u,b,21,0,pi*2);c.fill();
     }]);
    }
   }
   objects.sort((a,b)=>project([a[0],a[1],0])[2]-project([b[0],b[1],0])[2]).forEach(o=>o[2]());
  }else{
   // Extrude rounded profiles along the depth of the clip.
   function shell(x,y,z,length,r,h,colors){
    const pts=[];
    for(let i=0;i<=128;i++){
     const t=i*pi/64;
     pts.push([x+Math.cos(t)*r+(i<32||i>96?1:-1)*(length/2-r),y+Math.sin(t)*r]);
    }
    const ring=Z=>pts.map(p=>project([...p,Z]));
    const base=ring(z),top=ring(z+h);
    for(let i=0;i<128;i++){
     if(top[i][0]<top[i+1][0])continue;
     const col=colors[Math.floor(i/9)%3+1];
     poly([base[i],base[i+1],top[i+1],top[i]],col);
    }
    poly(top,colors[0]);
   }
   const gold=['#ffceae','#be7266','#f4b299','#864850'],dark=['#27212e','#171221','#483343','#271d2a'];
   if(!face){
    shell(0,0,-1.03,11.5,.54,.19,gold);
    for(let i=-4;i<=4;i+=.65)line([i,0,-.36],[i+.22,0,-.76],'#f5b390',.18);
    shell(-4.8,0,-.86,1.22,.61,.68,dark);
    line([-4.8,-.69,-.51],[-4.8,.69,-.51],'#ffbf9e',.49);
    shell(4.95,0,-.85,.82,.41,.6,gold);
    shell(0,0,-.34,11.9,.89,.35,gold);
    shell(0,0,.01,11.72,.8,.04,dark);
    for(const dir of [-1,1])for(let j=-1;j<=1;j++)line([dir*2,j*.22,.06],[dir*(5.35-Math.abs(j)*.24),j*.22,.06],'#c08183',.035);
   }
   shell(0,0,.06,4.48,2.24,.4,gold);shell(0,0,.46,4.32,2.16,.12,dark);
   const [cx,cy]=project([0,0,.59]);
   c.save();c.transform(k*scale,s*v*scale,-s*scale,k*v*scale,cx,cy);c.drawImage(screen(),-2,-2,4,4);c.restore();
  }
  canvas.setAttribute('aria-label',flood?(alt?'Street inlets feeding intersecting drainage pipes':'Four residential blocks beside intersecting streets'):'Pink circular OLED with centre artwork, '+tracks[+alt].join(' by '));
  wrap.querySelector('small').textContent=flood?(alt?'Amber · street inlets     /     Blue · pipes below the road':'3D reconstruction   ·   Drag to turn the neighbourhood'):'Sample display   ·   '+tracks[+alt].join('  /  ');
 }
 if(slider){
  slider.value=angle;slider.oninput=()=>{angle=+slider.value;draw()};
  let start;
  canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);start=[e.clientX,e.clientY,angle,tilt]};
  canvas.onpointermove=e=>{
   if(!start||!canvas.hasPointerCapture(e.pointerId))return;
   angle=((start[2]+(e.clientX-start[0])*280/canvas.clientWidth+540)%360)-180;
   tilt=Math.max(flood?.48:.28,Math.min(flood?1:1.57,start[3]+(e.clientY-start[1])*.006));
   slider.value=angle;draw();
  };
  canvas.onlostpointercapture=()=>start=null;
 }else canvas.style.touchAction='auto';
 button.onclick=()=>{alt=!alt;if(flood)button.textContent=alt?'Show homes':'Show drainage';draw()};
 draw();return wrap;
}
