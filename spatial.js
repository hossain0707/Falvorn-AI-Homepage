/* Curated public demos. Prerendered links remain usable without JavaScript. */
(()=>{
'use strict';
const stage=document.querySelector('.spatial-stage'),ring=document.querySelector('.spatial-ring');
const prev=document.querySelector('#spatial-prev'),next=document.querySelector('#spatial-next'),position=document.querySelector('#spatial-position');
if(!stage||!ring||!prev||!next||!position)return;
let index=0,gesture=null,suppressClickUntil=0;
const items=Array.from(ring.querySelectorAll('a.showcase-card'));
if(!items.length){position.textContent='Public demos are available in the built site.';return}
function render(focus=false){
 const count=items.length;
 items.forEach((el,i)=>{
  let d=(i-index+count)%count;
  if(d>count/2)d-=count;
  el.dataset.offset=String(d);
  el.dataset.visible=String(Math.abs(d)<=1);
  el.tabIndex=d===0?0:-1;
  el.setAttribute('aria-hidden',String(Math.abs(d)>1));
  if(d===0)el.setAttribute('aria-current','true');else el.removeAttribute('aria-current');
 });
 position.textContent=`${String(index+1).padStart(2,'0')} / ${count} — ${items[index].querySelector('strong').textContent}`;
 if(focus)items[index].focus({preventScroll:true});
}
function step(n,focus=false){index=(index+n+items.length)%items.length;render(focus)}
prev.addEventListener('click',()=>step(-1));next.addEventListener('click',()=>step(1));
stage.addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;e.preventDefault();if(e.key==='Home'){index=0;render(true)}else if(e.key==='End'){index=items.length-1;render(true)}else step(e.key==='ArrowRight'?1:-1,true)});
stage.addEventListener('dragstart',e=>e.preventDefault());
stage.addEventListener('pointerdown',e=>{if(e.button!==0||!e.isPrimary)return;gesture={id:e.pointerId,x:e.clientX,y:e.clientY};suppressClickUntil=0});
window.addEventListener('pointerup',e=>{if(!gesture||gesture.id!==e.pointerId)return;const dx=e.clientX-gesture.x,dy=e.clientY-gesture.y;gesture=null;if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)){suppressClickUntil=Date.now()+450;step(dx<0?1:-1)}});
window.addEventListener('pointercancel',()=>{gesture=null});
stage.addEventListener('click',e=>{if(e.detail!==0&&Date.now()<suppressClickUntil){e.preventDefault();e.stopPropagation();suppressClickUntil=0}},true);
render();stage.classList.add('showcase-enhanced');prev.disabled=false;next.disabled=false;
})();
(()=>{function links(){document.querySelectorAll('.product-card').forEach(c=>{const id=c.querySelector('[data-product]')?.dataset.product;if(id&&!c.querySelector('.product-page-link')){const a=document.createElement('a');a.className='product-page-link';a.href='/products/'+id;a.textContent='Full product overview ↗';c.append(a)}})}const grid=document.querySelector('#product-grid');if(grid)new MutationObserver(links).observe(grid,{childList:true});const ventures=document.querySelector('#ventures-grid');if(ventures)new MutationObserver(links).observe(ventures,{childList:true});links();})();

