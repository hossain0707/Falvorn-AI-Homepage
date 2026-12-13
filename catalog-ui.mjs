// Shared product directory renderer: browser and static build use identical markup.
const presentation={
  "falvorn": {
    "logo": "/assets/logos/falvorn.svg",
    "accent": "cyan",
    "discipline": "Browser automation",
    "summary": "Inspect pages, extract information and orchestrate bounded browser tasks through a developer API."
  },
  "chingu": {
    "logo": "/assets/logos/chingu.svg",
    "accent": "mint",
    "discipline": "AI companion",
    "summary": "A local-first AI companion for personal and professional workflows, with six specialist experiences and human approval."
  },
  "spydr": {
    "logo": "/assets/logos/spydr.svg",
    "accent": "cyan",
    "discipline": "AI workforce command",
    "summary": "Plan strategic goals, coordinate specialist agents and review deliverables from one AI CEO command center."
  },
  "nexus": {
    "logo": "/assets/logos/nexus.svg",
    "accent": "blue",
    "discipline": "Agent orchestration",
    "summary": "Coordinate 10 domain orchestrators and 100 capability-scoped specialists with explicit routing and governance."
  },
  "agentverse": {
    "logo": "/assets/logos/agentverse.svg",
    "accent": "violet",
    "discipline": "Digital workforce",
    "summary": "Create digital employees, add knowledge and assign tasks in a portable workspace."
  },
  "autorag": {
    "logo": "/assets/logos/autorag.svg",
    "accent": "teal",
    "discipline": "Retrieval intelligence",
    "summary": "Route questions to suitable retrieval strategies and inspect the evidence behind the result."
  },
  "sparkcert": {
    "logo": "/assets/logos/sparkcert.svg",
    "accent": "mint",
    "discipline": "System readiness",
    "summary": "Inspect SSH-managed systems, evaluate local models and export traceable readiness reports."
  },
  "sparktwin": {
    "logo": "/assets/logos/sparktwin.svg",
    "accent": "blue",
    "discipline": "Model memory planning",
    "summary": "Compare model memory, precision, context and concurrency before committing GPU resources."
  },
  "sparkprivacy": {
    "logo": "/assets/logos/sparkprivacy.svg",
    "accent": "mint",
    "discipline": "Privacy and data control",
    "summary": "Detect sensitive text, enforce redaction policies and manage local private-AI workflows."
  },
  "phishguard": {
    "logo": "/assets/logos/phishguard.svg",
    "accent": "amber",
    "discipline": "Browser security",
    "summary": "Understand URL and page-structure risk signals with private on-device assessment history."
  },
  "ares": {
    "logo": "/assets/logos/ares.svg",
    "accent": "violet",
    "discipline": "Binary analysis",
    "summary": "Inspect authorized binaries, explore strings and prepare reproducible local analysis notes."
  },
  "batteryguard": {
    "logo": "/assets/logos/batteryguard.svg",
    "accent": "amber",
    "discipline": "Battery safety simulation",
    "summary": "Explore battery-risk indicators, incident timelines and digital-twin views in an interactive simulation."
  },
  "pikey": {
    "logo": "/assets/logos/pikey.svg",
    "accent": "rose",
    "discipline": "Hardware identity",
    "summary": "Explore physical-key authentication and cryptographic identity for locally running AI."
  },
  "recovery": {
    "logo": "/assets/logos/recovery.svg",
    "accent": "teal",
    "discipline": "Recovery engineering",
    "summary": "An independent diagnostic-first Ethernet recovery toolkit for selected DGX Spark OEM systems."
  }
};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const isPublic=p=>typeof p.demo==='string'&&p.demo.startsWith('https://');
export function filterProducts(products,category='All',query='',publicOnly=false){
 const q=query.trim().toLowerCase();
 return products.filter(p=>p.section!=='ventures'&&(category==='All'||p.category===category)&&(!publicOnly||isPublic(p))&&[p.name,p.category,p.status,p.tagline,p.description,...p.features].join(' ').toLowerCase().includes(q));
}
export function counts(products){const core=filterProducts(products);return {total:core.length,public:core.filter(isPublic).length}}
export function renderProductCard(p){
 const m=presentation[p.id];if(!m)throw Error('Missing directory identity: '+p.id);
 const external=isPublic(p);const url='/products/'+encodeURIComponent(p.id);const name=esc(p.name);
 const primary=external?'<a class="directory-primary" href="'+esc(p.demo)+'" target="_blank" rel="noopener noreferrer" aria-label="'+(p.id==='spydr'?'Choose '+name+' experience':'Launch '+name+' demo')+' in a new tab">'+(p.id==='spydr'?'Choose experience':'Launch demo')+' <span aria-hidden="true">↗</span></a>':'<button type="button" class="directory-primary" data-product="'+esc(p.id)+'" aria-label="Explore '+name+' preview">Explore preview <span aria-hidden="true">↗</span></button>';
 const secondary=external?'<button type="button" class="directory-secondary" data-product="'+esc(p.id)+'" aria-label="View '+name+' details">Details <span aria-hidden="true">→</span></button>':'<a class="directory-secondary" href="'+url+'">Full overview <span aria-hidden="true">→</span></a>';
 return '<article class="directory-card" data-catalog-id="'+esc(p.id)+'" data-accent="'+esc(m.accent)+'"><div class="directory-head"><div class="directory-logo"><img src="'+esc(m.logo)+'" width="44" height="44" loading="lazy" decoding="async" alt=""></div><div class="directory-stage"><span class="directory-availability" data-public="'+external+'">'+(external?'Public demo':'Local / concept preview')+'</span><span class="directory-status">'+esc(p.status)+'</span></div></div><div class="directory-body"><span class="directory-discipline">'+esc(m.discipline)+'</span><h3><a href="'+url+'">'+name+'</a></h3><p>'+esc(m.summary)+'</p><div class="directory-capabilities" aria-label="Selected capabilities">'+p.features.slice(0,2).map(f=>'<span>'+esc(f)+'</span>').join('')+'</div></div><div class="directory-actions">'+primary+secondary+'</div></article>';
}
export function renderDirectory(products){return products.map(renderProductCard).join('')}
export function directoryIdentity(id){return presentation[id]}
