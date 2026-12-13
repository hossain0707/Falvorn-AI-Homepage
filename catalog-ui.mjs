// Canonical product identities come from content/products.json.
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const isPublic=p=>typeof p.demo==='string'&&p.demo.startsWith('https://');
export function actionLabel(p){if(!isPublic(p))return 'Explore preview';return ({spydr:'Choose experience',batteryguard:'Explore simulation',worldops:'Explore simulation',social:'Try sandbox',admissions:'Explore pilot',fashion:'Try fitting studio',tablesight:'Explore prototype',nexus:'Open console',autorag:'Open lab',phishguard:'Visit product'})[p.id]||'Launch demo';}
export function catalogLogo(p){const m=directoryIdentity(p);return m?'<img src="'+esc(m.logo)+'" width="64" height="64" alt="">':esc(p.icon);}
export function filterProducts(products,category='All',query='',publicOnly=false){
 const q=query.trim().toLowerCase();
 return products.filter(p=>p.section!=='ventures'&&(category==='All'||p.category===category)&&(!publicOnly||isPublic(p))&&[p.name,p.category,p.status,p.tagline,p.description,...p.features].join(' ').toLowerCase().includes(q));
}
export function counts(products){const core=filterProducts(products);return {total:core.length,public:core.filter(isPublic).length}}
export function renderProductCard(p){
 const m=directoryIdentity(p);if(!m)throw Error('Missing directory identity: '+p.id);
 const external=isPublic(p);const url='/products/'+encodeURIComponent(p.id);const name=esc(p.name);
 const primary=external?'<a class="directory-primary" href="'+esc(p.demo)+'" target="_blank" rel="noopener noreferrer" aria-label="'+(actionLabel(p)+' — '+name)+' in a new tab">'+esc(actionLabel(p))+' <span aria-hidden="true">↗</span></a>':'<button type="button" class="directory-primary" data-product="'+esc(p.id)+'" aria-label="Explore '+name+' preview">Explore preview <span aria-hidden="true">↗</span></button>';
 const secondary=external?'<button type="button" class="directory-secondary" data-product="'+esc(p.id)+'" aria-label="View '+name+' details">Details <span aria-hidden="true">→</span></button>':'<a class="directory-secondary" href="'+url+'">Full overview <span aria-hidden="true">→</span></a>';
 return '<article class="directory-card" data-catalog-id="'+esc(p.id)+'" data-accent="'+esc(m.accent)+'"><div class="directory-head"><div class="directory-logo"><img src="'+esc(m.logo)+'" width="44" height="44" loading="lazy" decoding="async" alt=""></div><div class="directory-stage"><span class="directory-availability" data-public="'+external+'">'+(external?'Public demo':'Local / research preview')+'</span><span class="directory-status">'+esc(p.status)+'</span></div></div><div class="directory-body"><span class="directory-discipline">'+esc(m.discipline)+'</span><h3><a href="'+url+'">'+name+'</a></h3><p>'+esc(m.summary)+'</p><div class="directory-capabilities" aria-label="Selected capabilities">'+p.features.slice(0,2).map(f=>'<span>'+esc(f)+'</span>').join('')+'</div></div><div class="directory-actions">'+primary+secondary+'</div></article>';
}
export function renderDirectory(products){return products.map(renderProductCard).join('')}
export function directoryIdentity(p){return p?.logo?{logo:p.logo,accent:p.accent,discipline:p.discipline,summary:p.summary}:null}
