import assert from 'node:assert/strict';
import {readFile,access} from 'node:fs/promises';
const products=JSON.parse(await readFile('content/products.json','utf8'));
const posts=JSON.parse(await readFile('content/posts.json','utf8'));
for(const list of [products,posts])assert.equal(new Set(list.map(x=>x.id)).size,list.length,'IDs must be unique');
for(const p of products){for(const key of ['id','name','description','category','status','demo','note'])assert.ok(p[key],`${p.id} missing ${key}`);assert.ok(p.features.length);if(p.demo.startsWith('https://'))assert.equal(new URL(p.demo).protocol,'https:');assert.ok(!p.demo.includes('github.com/'),'Product CTA must not be a repository link');assert.ok(!p.repo,'No public product repository links')}
const chingu=products.find(p=>p.id==='chingu');assert.ok(chingu&&chingu.name==='AI CHINGU'&&chingu.demo==='https://falvorn-chingu.vercel.app','AI CHINGU demo must be present');
assert.equal(products.length,15,'Expected 15 public projects');assert.ok(!products.some(p=>['chotpot','cbds'].includes(p.id)),'Excluded projects must not appear in public catalog');assert.equal(products.find(p=>p.id==='spydr')?.demo,'https://falvorn-spydr-ceo.vercel.app/','SPYDR must open the experience chooser, not a single workspace');
const ventures=products.filter(p=>p.section==='ventures');assert.equal(ventures.length,1,'Exactly one separate venture required');assert.deepEqual(new Set(ventures.map(p=>p.id)),new Set(['multiagent']),'Other Ventures must contain only Multi-Agent Intelligence');assert.equal(products.filter(p=>p.section!=='ventures').length,14,'Core catalog must retain the other 14 projects');
for(const p of posts){assert.ok(p.body.length);assert.match(p.date,/^\d{4}-\d{2}-\d{2}$/)}
const html=await readFile('index.html','utf8');const css=await readFile('styles.css','utf8');assert.ok(css.startsWith(':root'));for(const f of ['/styles.css','/app.js','/favicon.svg','/assets/falcon-flight.webp','/assets/falcon-portrait.webp'])await access('.'+f);for(const s of ['products','ventures','playground','journal','about','contact'])assert.ok(html.includes(`id="${s}"`));
assert.ok(html.includes('href="#ventures"'),'Missing Other Ventures navigation item');assert.ok(html.includes('id="ventures-grid" class="ventures-list"'),'Missing editorial Other Ventures list');
const app=await readFile('app.js','utf8');const spatial=await readFile('spatial.js','utf8');assert.ok(app.includes("renderVentures()")&&app.includes('function renderVentureCard'),'Missing ventures renderer');assert.ok(spatial.includes('a.showcase-card')&&spatial.includes('suppressClickUntil'),'Curated demo carousel and swipe guard required');
assert.ok(css.includes('.venture-entry')&&css.includes('.venture-link:focus-visible'),'Missing accessible venture redesign');
console.log(`Validated ${products.length} projects: 14 core and 1 other venture, ${posts.length} articles.`);

const showcase=JSON.parse(await readFile('content/showcase.json','utf8'));
const expected=['chingu','spydr','agentverse','nexus','autorag','phishguard','tablesight','fashion','admissions','worldops','social','batteryguard'];
assert.deepEqual(showcase.map(p=>p.id),expected,'Approved 12-demo order');
assert.equal(new Set(showcase.map(p=>p.logo)).size,12,'Every demo needs its own mark');
for(const p of showcase){assert.ok(p.name&&p.status&&p.accent);const u=new URL(p.demo);assert.equal(u.protocol,'https:');assert.notEqual(u.hostname,'github.com');assert.ok(!['chotpot','cbds','multiagent'].includes(p.id));assert.match(p.logo,/^\/assets\/logos\/[a-z]+\.svg$/);const logo=await readFile('.'+p.logo,'utf8');assert.ok(logo.startsWith('<svg ')&&logo.includes('</svg>'));const existing=products.find(x=>x.id===p.id);if(existing){assert.equal(existing.demo,p.demo);assert.equal(existing.name,p.name)}}
const builder=await readFile('scripts/build.mjs','utf8');assert.ok(builder.includes('content/showcase.json')&&builder.includes('data-demo-id')&&builder.includes('noopener noreferrer'),'Prerendered direct demo links required');
console.log('Validated 12 curated demos with unique vector marks and direct HTTPS links.');

assert.equal(products.find(p=>p.id==='agentverse')?.demo,'https://agentverse-digital-workforce-os.n-h-munna55.workers.dev/','AgentVerse opens the main landing page');
assert.ok(!html.includes('https://agentverse-digital-workforce-os.n-h-munna55.workers.dev/workspace.html'),'No AgentVerse homepage shortcut should bypass the landing page');
