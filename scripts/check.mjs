import assert from 'node:assert/strict';
import {readFile,access} from 'node:fs/promises';
const products=JSON.parse(await readFile('content/products.json','utf8'));
const posts=JSON.parse(await readFile('content/posts.json','utf8'));
for(const list of [products,posts])assert.equal(new Set(list.map(x=>x.id)).size,list.length,'IDs must be unique');
for(const p of products){for(const key of ['id','name','description','category','status','demo','note'])assert.ok(p[key],`${p.id} missing ${key}`);assert.ok(p.features.length);if(p.demo.startsWith('https://'))assert.equal(new URL(p.demo).protocol,'https:');assert.ok(!p.demo.includes('github.com/'),'Product CTA must not be a repository link');assert.ok(!p.repo,'No public product repository links')}
const chingu=products.find(p=>p.id==='chingu');assert.ok(chingu&&chingu.name==='AI CHINGU'&&chingu.demo==='https://falvorn-chingu.vercel.app','AI CHINGU demo must be present');
assert.equal(products.length,20,'Expected 20 portfolio projects');assert.ok(!products.some(p=>['chotpot','cbds'].includes(p.id)),'Excluded projects must not appear in public catalog');assert.equal(products.find(p=>p.id==='spydr')?.demo,'https://falvorn-spydr-ceo.vercel.app/','SPYDR must open the experience chooser, not a single workspace');
const ventures=products.filter(p=>p.section==='ventures');assert.equal(ventures.length,1,'Exactly one separate venture required');assert.deepEqual(new Set(ventures.map(p=>p.id)),new Set(['multiagent']),'Other Ventures must contain only Multi-Agent Intelligence');assert.equal(products.filter(p=>p.section!=='ventures').length,19,'Core catalog must contain all 19 products');
for(const p of posts){assert.ok(p.body.length);assert.match(p.date,/^\d{4}-\d{2}-\d{2}$/)}
const html=await readFile('index.html','utf8');const css=await readFile('styles.css','utf8');assert.ok(css.startsWith(':root'));for(const f of ['/styles.css','/app.js','/favicon.svg','/assets/falcon-flight.webp','/assets/falcon-portrait.webp'])await access('.'+f);for(const s of ['products','ventures','playground','journal','about','contact'])assert.ok(html.includes(`id="${s}"`));
assert.ok(html.includes('href="#ventures"'),'Missing Other Ventures navigation item');assert.ok(html.includes('id="ventures-grid" class="ventures-list"'),'Missing editorial Other Ventures list');
const app=await readFile('app.js','utf8');const spatial=await readFile('spatial.js','utf8');assert.ok(app.includes("renderVentures()")&&app.includes('function renderVentureCard'),'Missing ventures renderer');assert.ok(spatial.includes('a.showcase-card')&&spatial.includes('suppressClickUntil'),'Curated demo carousel and swipe guard required');
assert.ok(css.includes('.venture-entry')&&css.includes('.venture-link:focus-visible'),'Missing accessible venture redesign');
console.log(`Validated ${products.length} projects: 19 core and 1 other venture, ${posts.length} articles.`);

const showcase=JSON.parse(await readFile('content/showcase.json','utf8'));
const expected=['chingu','spydr','agentverse','nexus','autorag','phishguard','tablesight','fashion','admissions','worldops','social','batteryguard'];
assert.deepEqual(showcase.map(p=>p.id),expected,'Approved 12-demo order');
assert.equal(new Set(showcase.map(p=>p.logo)).size,12,'Every demo needs its own mark');
for(const p of showcase){assert.ok(p.name&&p.status&&p.accent);const u=new URL(p.demo);assert.equal(u.protocol,'https:');assert.notEqual(u.hostname,'github.com');assert.ok(!['chotpot','cbds','multiagent'].includes(p.id));assert.match(p.logo,/^\/assets\/logos\/[a-z]+\.svg$/);const logo=await readFile('.'+p.logo,'utf8');assert.ok(logo.startsWith('<svg ')&&logo.includes('</svg>'));const existing=products.find(x=>x.id===p.id);assert.ok(existing,'Every featured demo belongs to the catalog');for(const key of ['demo','name','status','logo','accent'])assert.equal(existing[key],p[key],p.id+' '+key+' consistency')}
const builder=await readFile('scripts/build.mjs','utf8');assert.ok(builder.includes('content/showcase.json')&&builder.includes('data-demo-id')&&builder.includes('noopener noreferrer'),'Prerendered direct demo links required');
console.log('Validated 12 curated demos with unique vector marks and direct HTTPS links.');

assert.equal(products.find(p=>p.id==='agentverse')?.demo,'https://agentverse-digital-workforce-os.n-h-munna55.workers.dev/','AgentVerse opens the main landing page');
assert.ok(!html.includes('https://agentverse-digital-workforce-os.n-h-munna55.workers.dev/workspace.html'),'No AgentVerse homepage shortcut should bypass the landing page');

const {scenes,nextPhase,sceneForProgress}=await import('../content/cinema-scenes.mjs');
const {renderArt}=await import('../cinema-art.mjs');
assert.deepEqual(scenes.map(s=>s.id),['agentic','workforce','private','knowledge','applied','trusted']);
assert.equal(new Set(scenes.map(s=>renderArt(s.id))).size,6,'Distinct scene artwork');
const catalog=new Map([...products,...showcase].map(p=>[p.id,p]));
for(const s of scenes){assert.equal(s.steps.length,4);assert.ok(s.mission&&s.title.length===2&&s.links.length);const art=renderArt(s.id);assert.ok(art.startsWith('<svg'));for(let i=1;i<=4;i++)assert.ok(art.includes('data-phase="'+i+'"'),s.id+' phase '+i);for(const link of s.links){const p=catalog.get(link.id);assert.ok(p);assert.equal(link.href,p.demo.startsWith('https://')?p.demo:'/products/'+p.id);assert.equal(link.external,p.demo.startsWith('https://'));}let phase=0;for(let i=0;i<6;i++)phase=nextPhase(phase,4);assert.equal(phase,4);}
for(let i=0;i<6;i++)assert.equal(sceneForProgress((i+.5)/6,6),i);assert.equal(sceneForProgress(1,6),5);
assert.equal((html.match(/data-scene="[0-5]"/g)||[]).length,6);for(const id of ['cinema-play','cinema-next','cinema-reset','cinema-progress','cinema-art','cinema-event'])assert.ok(html.includes('id="'+id+'"'));assert.ok(!((await readFile('motion.js','utf8')).includes('const scenes=[')),'Only one cinema controller');
const {execFileSync}=await import('node:child_process');for(const file of ['motion.js','cinema.mjs','cinema-art.mjs','content/cinema-scenes.mjs'])execFileSync(process.execPath,['--check',file]);
console.log('Validated six interactive cinema worlds, four phases each, product links, playback boundaries and module syntax.');

const {filterProducts,counts,renderProductCard,renderDirectory,directoryIdentity,actionLabel}=await import('../catalog-ui.mjs');
const directory=filterProducts(products);
assert.equal(directory.length,19);assert.deepEqual(counts(products),{total:19,public:12});
assert.equal(filterProducts(products,'All','',true).length,12);
assert.equal(filterProducts(products,'Private AI').length,4);
assert.deepEqual(filterProducts(products,'All','AI CHINGU').map(p=>p.id),['chingu']);
assert.equal(filterProducts(products,'All','__no_match__').length,0);
assert.equal(new Set(directory.map(p=>directoryIdentity(p).logo)).size,19);
for(const p of directory){const m=directoryIdentity(p);assert.ok(m.summary&&m.discipline);const svg=await readFile('.'+m.logo,'utf8');assert.ok(svg.startsWith('<svg ')&&svg.includes('</svg>'));const card=renderProductCard(p);assert.ok(card.includes('data-catalog-id="'+p.id+'"')&&card.includes('href="/products/'+p.id+'"')&&card.includes('data-product="'+p.id+'"'));if(p.demo.startsWith('https://'))assert.ok(card.includes('href="'+p.demo+'"')&&card.includes('noopener noreferrer'));else assert.ok(card.includes('Explore preview')&&!card.includes('Launch demo'));assert.ok(!card.includes('github.com/'))}
assert.equal((renderDirectory(directory).match(/class="directory-card"/g)||[]).length,19);
assert.ok(html.includes('id="public-demos-only"')&&html.includes('id="directory-result-count"')&&html.includes('src="/app.js" type="module"'));
assert.ok(app.includes("from './catalog-ui.mjs'")&&builder.includes("from '../catalog-ui.mjs'"));
execFileSync(process.execPath,['--check','catalog-ui.mjs']);
execFileSync(process.execPath,['--input-type=module','--check'],{input:app});
console.log('Validated professional product directory: 19 core identities, 12 public demo links, local previews, search and category filtering, shared renderer and module syntax.');

assert.deepEqual(directory.filter(p=>p.demo.startsWith('https://')).map(p=>p.id),expected,'All public core demos match the featured lineup');assert.deepEqual(directory.slice(0,12).map(p=>p.id),expected,'Public demos appear first');for(const p of directory){assert.ok(p.logo&&p.accent&&p.summary&&p.discipline);assert.ok(renderProductCard(p).includes(actionLabel(p)));}console.log('Validated consistent product identities, maturity labels, and demo links across directory and showcase.');

const eco=html.slice(html.indexOf('<section class="section featured falvorn-ecosystem"'),html.indexOf('<section class="product-cinema'));
assert.ok(eco.includes('id="featured"')&&eco.includes('Intelligence that works.'));assert.deepEqual([...eco.matchAll(/data-eco-node="([^"]+)"/g)].map(m=>m[1]),['chingu','spydr','agentverse','nexus','autorag','spark']);assert.equal((eco.match(/data-eco-panel="/g)||[]).length,6);for(const id of ['chingu','spydr','agentverse','nexus','autorag']){const p=products.find(x=>x.id===id);assert.ok(eco.includes('href="'+p.demo+'"')&&eco.includes('src="'+p.logo+'"'));}for(const id of ['sparkcert','sparktwin','sparkprivacy'])assert.ok(eco.includes('href="/products/'+id+'"'));assert.ok(eco.includes('href="#live-demos"')&&eco.includes('href="#products"')&&eco.includes('not a single integrated runtime'));assert.ok(builder.includes("'ecosystem.mjs'"));execFileSync(process.execPath,['--check','ecosystem.mjs']);console.log('Validated six flagship pillars, canonical demo links, local Spark previews and isolated controller.');

const opp=html.slice(html.indexOf('<section class="thesis section opportunity-v2"'),html.indexOf('<section class="section featured falvorn-ecosystem"'));
assert.deepEqual([...opp.matchAll(/data-opportunity="([^"]+)"/g)].map(m=>m[1]),['empower','transform','protect','connect']);assert.equal((opp.match(/<details class="opp-expand">/g)||[]).length,4);const {films,availableFilms,renderFilms,filmTones}=await import('./films.mjs');assert.equal(new Set(films.map(f=>f.id)).size,films.length);for(const id of ['chingu','spydr','agentverse'])assert.ok(films.some(f=>f.id===id&&f.required));const ready=await availableFilms();assert.deepEqual(ready.filter(f=>f.required).map(f=>f.id),films.filter(f=>f.required).map(f=>f.id));const gallery=renderFilms(films);assert.equal((gallery.match(/class="film-fullscreen"/g)||[]).length,films.length);for(const f of films){assert.ok(gallery.includes('src="/assets/'+f.file+'"')&&gallery.includes('href="'+f.url+'"'));assert.ok(f.bytes>0&&/^[a-f0-9]{40}$/.test(f.sha))}assert.equal((gallery.match(/<video controls autoplay loop muted playsinline preload="metadata"/g)||[]).length,films.length);assert.ok(gallery.includes('data-film="chingu" data-film-tone="emerald"')&&gallery.includes('data-film="spydr" data-film-tone="indigo"'));const av=films.find(f=>f.id==='agentverse');assert.ok(av&&av.tone==='orchid'&&av.sha==='2cbdadc2af318529a7f8913fd73a66fac968dc22'&&av.bytes===11787020&&av.url==='https://agentverse-digital-workforce-os.n-h-munna55.workers.dev/');assert.ok(gallery.includes('data-film="agentverse" data-film-tone="orchid"'));assert.ok(gallery.includes('Working public beta · Illustrative commercial roadmap'));const future=renderFilms([...films,{...films[0],id:'future-film',tone:undefined}]);assert.equal((future.match(/<video controls autoplay loop muted playsinline/g)||[]).length,films.length+1);assert.ok(future.includes('data-film="future-film" data-film-tone="'+filmTones[films.length%filmTones.length]+'"'));assert.ok(opp.includes('<!-- PRODUCT_FILMS -->')&&builder.includes('renderFilms(await availableFilms())'));execFileSync(process.execPath,['--check','film-gallery.mjs']);for(const id of ['chingu','falvorn','admissions','spydr','agentverse','nexus','sparkcert','sparktwin','sparkprivacy','pikey','phishguard','tablesight','batteryguard','fashion','worldops']){const p=products.find(x=>x.id===id);assert.ok(p);assert.ok(opp.includes('href="'+(p.demo.startsWith('https://')?p.demo:'/products/'+id)+'"'));}assert.ok(opp.includes('href="#featured"')&&!opp.includes('github.com/'));console.log('Validated available film bytes, extensible gallery, fullscreen controls, four opportunities and canonical links.');

const {setupFilmGallery}=await import('../film-gallery.mjs');
function mockFilm(){const button={hidden:true,addEventListener(){}};return{parentElement:{querySelector:()=>button},autoplay:true,loop:false,defaultMuted:false,pausedCount:0,pause(){this.pausedCount++},requestFullscreen(){},addEventListener(type,fn){if(type==='play')this.onplay=fn}}}
const mockVideos=Array.from({length:3},mockFilm),mockGallery={querySelectorAll:()=>mockVideos};
setupFilmGallery(mockGallery,{fullscreenEnabled:true},{matches:false});
for(const v of mockVideos){assert.ok(v.loop&&v.defaultMuted&&v.autoplay);v.onplay?.();assert.equal(v.pausedCount,0);assert.equal(v.parentElement.querySelector().hidden,false)}
assert.ok(mockVideos.every(v=>v.pausedCount===0),'Playing one film must not pause other films');
const accessible=mockFilm();setupFilmGallery({querySelectorAll:()=>[accessible]},{fullscreenEnabled:true},{matches:true});assert.equal(accessible.autoplay,false);assert.equal(accessible.pausedCount,1);
console.log('Validated simultaneous muted looping, future film defaults, distinct themes, fullscreen and reduced-motion preference.');
