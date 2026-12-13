import {scenes,nextPhase,sceneForProgress} from './content/cinema-scenes.mjs';
import {renderArt} from './cinema-art.mjs';
const root=document.querySelector('#product-cinema');
if(root){
 const $=id=>document.getElementById(id);
 const reduced=matchMedia('(prefers-reduced-motion: reduce)'), compact=matchMedia('(max-width: 900px), (max-height: 760px)');
 let index=-1,phase=0,playing=false,timer=0,visible=false,queued=false;
 const tabs=[...root.querySelectorAll('[data-scene]')];
 const canPlay=()=>visible&&!document.hidden&&!reduced.matches&&!document.documentElement.classList.contains('motion-paused');
 function stop(){playing=false;clearTimeout(timer);timer=0}
 function update(){
  const s=scenes[index];const done=phase===s.steps.length;
  root.dataset.running=String(playing);
  root.querySelectorAll('[data-phase]').forEach(el=>{const n=Number(el.dataset.phase);el.classList.toggle('is-lit',n<=phase);el.classList.toggle('is-current',n===phase)});
  $('cinema-step').textContent=phase?String(phase).padStart(2,'0')+' / 04 — '+s.steps[phase-1][0]:'00 / 04 — Ready to explore';
  $('cinema-event').textContent=phase?s.steps[phase-1][1]:'Run the example or advance one step at a time. All activity is simulated locally.';
  $('cinema-play').textContent=playing?'Pause':done?'Replay':phase?'Resume':'Run example';
  $('cinema-play').disabled=!playing&&!canPlay();
  $('cinema-next').disabled=done;
  $('cinema-reset').disabled=phase===0&&!playing;
  $('cinema-state').textContent=done?'Complete':playing?'Running':phase?'Paused':'Ready';
  $('cinema-progress').value=phase;
  $('cinema-progress').max=s.steps.length;
 }
 function tick(){if(!playing||!canPlay()){stop();update();return}phase=nextPhase(phase,scenes[index].steps.length);if(phase===scenes[index].steps.length)stop();update();if(playing)timer=setTimeout(tick,1900)}
 function choose(n){
  if(n===index||n<0||n>=scenes.length)return;
  stop();index=n;phase=0;const s=scenes[n];root.dataset.tone=s.tone;
  $('cinema-number').textContent=String(n+1).padStart(2,'0')+' / '+String(scenes.length).padStart(2,'0');
  $('cinema-badge').textContent=s.name;
  $('cinema-title').replaceChildren(document.createTextNode(s.title[0]),document.createElement('br'),document.createTextNode(s.title[1]));
  $('cinema-description').textContent=s.description;
  $('cinema-tags').replaceChildren(...s.tags.map(t=>{const span=document.createElement('span');span.textContent=t;return span}));
  $('cinema-links').replaceChildren(...s.links.map(p=>{const a=document.createElement('a');a.href=p.href;a.textContent=p.name+' ↗';if(p.external){a.target='_blank';a.rel='noopener noreferrer'}return a}));
  $('cinema-mission').textContent=s.mission;
  $('cinema-art').innerHTML=renderArt(s.id);
  tabs.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===n)));
  update();
 }
 function scrollUpdate(){queued=false;if(compact.matches||reduced.matches||document.documentElement.classList.contains('motion-paused'))return;const r=root.getBoundingClientRect();const travel=r.height-innerHeight;if(travel<=0||r.bottom<0||r.top>innerHeight)return;choose(sceneForProgress(Math.max(0,Math.min(1,-r.top/travel)),scenes.length))}
 function queue(){if(!queued){queued=true;requestAnimationFrame(scrollUpdate)}}
 tabs.forEach((b,i)=>b.addEventListener('click',()=>{choose(i);if(!compact.matches&&!reduced.matches&&!document.documentElement.classList.contains('motion-paused')){const travel=root.offsetHeight-innerHeight;if(travel>0)scrollTo({top:root.getBoundingClientRect().top+scrollY+travel*((i+.5)/scenes.length),behavior:'instant'})}}));
 $('cinema-play').addEventListener('click',()=>{if(playing){stop();update();return}if(!canPlay())return;if(phase===scenes[index].steps.length)phase=0;playing=true;tick()});
 $('cinema-next').addEventListener('click',()=>{stop();phase=nextPhase(phase,scenes[index].steps.length);update()});
 $('cinema-reset').addEventListener('click',()=>{stop();phase=0;update()});
 function motionChanged(){if(!canPlay())stop();update();queue()}
 choose(0);
 new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;motionChanged()},{threshold:.15}).observe(root.querySelector('.cinema-sticky'));
 new MutationObserver(motionChanged).observe(document.documentElement,{attributes:true,attributeFilter:['class']});
 reduced.addEventListener('change',motionChanged);compact.addEventListener('change',queue);
 document.addEventListener('visibilitychange',motionChanged);
 addEventListener('scroll',queue,{passive:true});addEventListener('resize',queue,{passive:true});queue();
}
