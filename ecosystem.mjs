// Flagship ecosystem only. No external calls or simulated live metrics.
const section=document.querySelector('#featured.falvorn-ecosystem');
if(section){
 const nodes=[...section.querySelectorAll('[data-eco-node]')],panels=[...section.querySelectorAll('[data-eco-panel]')],wires=[...section.querySelectorAll('[data-eco-wire]')];
 const map=section.querySelector('.eco-map'),reduced=matchMedia('(prefers-reduced-motion: reduce)');
 function select(id){if(!nodes.some(n=>n.dataset.ecoNode===id))return;nodes.forEach(n=>n.setAttribute('aria-pressed',String(n.dataset.ecoNode===id)));panels.forEach(p=>{p.hidden=p.dataset.ecoPanel!==id});wires.forEach(w=>w.classList.toggle('is-selected',w.dataset.ecoWire===id));}
 nodes.forEach((n,i)=>{n.addEventListener('click',()=>select(n.dataset.ecoNode));n.addEventListener('keydown',e=>{let next;if(e.key==='ArrowRight'||e.key==='ArrowDown')next=(i+1)%nodes.length;else if(e.key==='ArrowLeft'||e.key==='ArrowUp')next=(i+nodes.length-1)%nodes.length;else if(e.key==='Home')next=0;else if(e.key==='End')next=nodes.length-1;else return;e.preventDefault();nodes[next].focus();select(nodes[next].dataset.ecoNode)})});
 select(nodes[0].dataset.ecoNode);
 const stop=()=>{map.style.setProperty('--eco-x','0px');map.style.setProperty('--eco-y','0px')};
 map.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||reduced.matches||document.documentElement.classList.contains('motion-paused'))return;const r=map.getBoundingClientRect();map.style.setProperty('--eco-x',((e.clientX-r.left)/r.width-.5)*12+'px');map.style.setProperty('--eco-y',((e.clientY-r.top)/r.height-.5)*12+'px')},{passive:true});
 map.addEventListener('pointerleave',stop);reduced.addEventListener('change',stop);
 if('IntersectionObserver' in window){new IntersectionObserver(([entry])=>{section.classList.toggle('eco-visible',entry.isIntersecting);if(!entry.isIntersecting)stop()},{threshold:.08}).observe(section)}else section.classList.add('eco-visible');
 new MutationObserver(()=>{if(document.documentElement.classList.contains('motion-paused'))stop()}).observe(document.documentElement,{attributes:true,attributeFilter:['class']});
}
