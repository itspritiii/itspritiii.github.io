document.querySelectorAll('[data-switch]').forEach(group=>{
 const picks=[...group.querySelectorAll('[data-pick]')];
 picks.forEach((button,index)=>{
  button.onclick=()=>{
   picks.forEach(other=>{
    other.setAttribute('aria-pressed',String(other===button));
    document.getElementById(other.getAttribute('aria-controls')).hidden=other!==button;
   });
   group.querySelectorAll('.routes path').forEach((path,i)=>path.classList.toggle('active',i===index));
  };
  button.onkeydown=e=>{
   const offset={ArrowUp:-1,ArrowLeft:-1,ArrowDown:1,ArrowRight:1}[e.key];
   if(!offset)return;
   e.preventDefault();
   const next=picks[(index+offset+picks.length)%picks.length];
   next.focus();next.click();
  };
 });
 const selected=group.querySelector('[aria-controls="file-6"]');
 (selected && new URLSearchParams(location.search).get('certificate')==='holocron' ? selected : picks[0]).click();
});
for(const [id,category] of [['about-clip','App Development'],['inspect-flood','Featured Innovation'],['inspect-clip','App Development']]){
 document.getElementById(id).onclick=e=>{
  const door=document.querySelector('.door[data-t="'+category+'"]');
  if(door){e.preventDefault();door.click()}
 };
}
const copyMail=document.getElementById('copy-mail');
let resetMail;
copyMail.onclick=async()=>{
 const link=document.querySelector('.send a');
 try{await navigator.clipboard.writeText(link.href.slice(7));copyMail.textContent='Copied ✓'}
 catch{
  const range=document.createRange();range.selectNodeContents(link.firstChild);
  const sel=window.getSelection();sel.removeAllRanges();sel.addRange(range);
  copyMail.textContent='Select & copy';
 }
 clearTimeout(resetMail);resetMail=setTimeout(()=>copyMail.textContent='Copy email',2600);
};
