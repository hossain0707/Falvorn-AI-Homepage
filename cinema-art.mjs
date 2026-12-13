// Original SVG environments. Stage numbers correspond to the local simulation sequence.
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const text=(x,y,t,cls='world-label',anchor='middle')=>'<text x="'+x+'" y="'+y+'" class="'+cls+'" text-anchor="'+anchor+'">'+esc(t)+'</text>';
const group=(n,body)=>'<g class="world-stage" data-phase="'+n+'">'+body+'</g>';
const line=(d,n)=>'<path class="world-wire" data-phase="'+n+'" d="'+d+'"/>';
const card=(x,y,w,h,label,sub,n,icon='')=>group(n,'<rect class="world-panel" x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="11"/>'+ (icon?text(x+w/2,y+23,icon,'world-icon'):'')+text(x+w/2,y+(icon?42:25),label)+text(x+w/2,y+(icon?57:42),sub,'world-sub'));
const orb=(x,y,r,label,sub,n)=>group(n,'<circle class="world-orbit" cx="'+x+'" cy="'+y+'" r="'+(r+9)+'"/><circle class="world-core" cx="'+x+'" cy="'+y+'" r="'+r+'"/>'+text(x,y-3,label,'world-label')+text(x,y+13,sub,'world-sub'));
const shell=(body)=>'<svg class="world-svg" viewBox="0 0 640 320" aria-hidden="true" focusable="false"><defs><pattern id="world-grid" width="25" height="25" patternUnits="userSpaceOnUse"><path d="M25 0H0V25" fill="none" stroke="currentColor" stroke-opacity=".10"/></pattern></defs><rect width="640" height="320" fill="url(#world-grid)"/>'+body+'</svg>';
export function renderArt(id){
let b='';
if(id==='agentic'){
 b+=line('M111 159H192M299 159H341M449 159H493',2);
 b+=card(18,121,94,76,'REQUEST','Research brief',1,'◎');
 b+=group(2,'<rect class="world-panel" x="192" y="62" width="107" height="194" rx="12"/>'+text(245,85,'CONTEXT')+'<rect class="world-soft" x="205" y="99" width="81" height="55" rx="5"/><path class="world-detail" d="M216 113h53m-53 12h42m-42 12h49M210 173h69m-69 13h56m-56 13h63m-63 13h48"/>'+text(245,239,'Sample source','world-sub'));
 b+=group(3,'<rect class="world-panel" x="341" y="87" width="108" height="144" rx="12"/>'+text(395,111,'TASK PLAN')+'<path class="world-detail" d="M355 132l4 4 7-8m-11 28 4 4 7-8m-11 28 4 4 7-8M374 132h58m-58 24h48m-48 24h54"/>'+text(395,213,'Bounded steps','world-sub'));
 b+=card(493,121,129,76,'REVIEW','Draft ready',4,'✓');
 b+=text(320,292,'REQUEST  →  CONTEXT  →  PLAN  →  REVIEW','world-sub');
}else if(id==='workforce'){
 b+=line('M320 61V88M285 145Q152 147 105 206M304 167Q250 180 248 206M336 167Q385 180 392 206M355 145Q500 147 535 206',2);
 b+=card(240,12,160,49,'HUMAN OWNER','Product launch',1);
 b+=orb(320,130,42,'SPYDR','AI CEO',1);
 b+=card(44,205,122,65,'RESEARCH','Market brief',2,'◎')+card(187,205,122,65,'ENGINEERING','Technical plan',2,'◇')+card(331,205,122,65,'MARKETING','Launch draft',3,'✦')+card(474,205,122,65,'QUALITY','Review',3,'✓');
 b+=group(4,'<rect class="world-panel" x="230" y="282" width="180" height="27" rx="13"/>'+text(320,299,'HUMAN REVIEW REQUIRED','world-sub'));
}else if(id==='private'){
 b+=group(1,'<rect class="world-boundary" x="25" y="25" width="590" height="270" rx="20"/>'+text(47,47,'LOCAL COMPUTE BOUNDARY','world-sub','start'));
 b+=line('M149 159H211M365 159H451',2);
 b+=card(45,115,105,86,'INPUT','Private data',1,'▤');
 b+=group(2,'<rect class="world-panel" x="211" y="79" width="154" height="160" rx="14"/><path class="world-detail" d="M227 70v10m22-10v10m22-10v10m22-10v10m22-10v10m22-10v10m-110 159v10m22-10v10m22-10v10m22-10v10m22-10v10m22-10v10"/><rect class="world-core" x="235" y="103" width="106" height="100" rx="12"/>'+text(288,141,'LOCAL AI','world-icon')+text(288,163,'GPU / MEMORY')+text(288,182,'Illustrative','world-sub'));
 b+=group(3,'<rect class="world-panel" x="451" y="84" width="132" height="150" rx="12"/>'+text(517,108,'RESOURCES')+text(466,130,'Weights','world-sub','start')+'<rect class="world-soft" x="466" y="137" width="101" height="10" rx="4"/><rect class="world-meter" x="466" y="137" width="73" height="10" rx="4"/>'+text(466,166,'Cache','world-sub','start')+'<rect class="world-soft" x="466" y="173" width="101" height="10" rx="4"/><rect class="world-meter" x="466" y="173" width="47" height="10" rx="4"/>'+text(466,202,'Runtime','world-sub','start')+'<rect class="world-soft" x="466" y="209" width="101" height="10" rx="4"/><rect class="world-meter" x="466" y="209" width="30" height="10" rx="4"/>');
 b+=group(4,'<rect class="world-panel" x="196" y="259" width="247" height="25" rx="12"/>'+text(319,276,'LOCAL READINESS REVIEW','world-sub'));
}else if(id==='knowledge'){
 b+=line('M118 159H165M263 159Q280 59 312 59M263 159H312M263 159Q280 259 312 259M416 59Q460 60 470 159M416 159H470M416 259Q460 259 470 159',2);
 b+=card(14,120,104,78,'QUESTION','Sample query',1,'?')+orb(215,159,48,'AutoRAG','ROUTER',2);
 b+=card(312,26,104,66,'HYBRID','Text + vectors',2,'◇')+card(312,126,104,66,'GRAPH','Relations',2,'◎')+card(312,226,104,66,'STRUCTURED','Fields',2,'▤');
 b+=group(3,'<rect class="world-panel" x="470" y="89" width="154" height="140" rx="12"/>'+text(547,111,'EVIDENCE')+'<rect class="world-soft" x="482" y="123" width="130" height="29" rx="5"/><rect class="world-soft" x="482" y="160" width="130" height="29" rx="5"/>'+text(493,141,'01  Sample source A','world-sub','start')+text(493,178,'02  Sample source B','world-sub','start')+text(547,214,'Ranked candidates','world-sub'));
 b+=group(4,'<rect class="world-panel" x="470" y="245" width="154" height="34" rx="9"/>'+text(547,266,'SOURCE-LINKED RESULT','world-sub'));
}else if(id==='applied'){
 const tile=(x,y,w,h,n,heading,inner)=>group(n,'<rect class="world-panel" x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="14"/>'+text(x+16,y+22,heading,'world-sub','start')+inner);
 b+=tile(18,15,296,140,1,'01 / RESTAURANT','<path class="world-detail" d="M50 64h232M50 114h232"/>'+[76,151,226].map((x,i)=>'<rect class="'+(i===1?'world-core':'world-soft')+'" x="'+x+'" y="73" width="42" height="30" rx="8"/><circle class="world-meter" cx="'+(x+21)+'" cy="64" r="4"/><circle class="world-meter" cx="'+(x+21)+'" cy="112" r="4"/>').join('')+text(166,138,'Example occupancy','world-sub'));
 b+=tile(326,15,296,140,2,'02 / FITTING','<path class="world-detail" d="m421 50-34 15-16 30 26 10 12-15v44h72V90l12 15 26-10-16-30-34-15q-24 22-48 0Z M401 112h88m-74-4v8m16-8v8m16-8v8m16-8v8"/>'+text(547,103,'SIZE M','world-label')+text(547,119,'Sample fit','world-sub'));
 b+=tile(18,165,296,140,3,'03 / EDUCATION','<path class="world-detail" d="m47 221 81-27 81 27-81 27-81-27Zm22 10v30q59 24 118 0v-30M209 221v36"/>'+text(258,244,'3 leads','world-label')+text(258,260,'Verify sources','world-sub'));
 b+=tile(326,165,296,140,4,'04 / DIGITAL WORLDS','<path class="world-detail" d="m375 244 100-47 100 47-100 47-100-47Zm25-12 100 47m-75-59 100 47m-75-59 100 47m-150 0 100-47m-75 59 100-47m-75 59 100-47"/><circle class="world-meter" cx="425" cy="243" r="8"/><circle class="world-meter" cx="500" cy="231" r="8"/><circle class="world-meter" cx="501" cy="264" r="8"/>');
}else if(id==='trusted'){
 b+=card(24,41,145,76,'BROWSER','Sample signal',1,'◇')+card(24,204,145,76,'BATTERY','Synthetic signal',1,'ϟ');
 b+=line('M169 79Q225 79 260 146M169 242Q225 242 260 174M368 160H435',2);
 b+=group(2,'<path class="world-core" d="m314 66 63 25v60q0 65-63 93-63-28-63-93V91Z"/><path class="world-detail" d="M314 103v50m0 17v3"/>'+text(314,202,'INSPECT','world-label'));
 b+=group(3,'<rect class="world-panel" x="435" y="64" width="182" height="192" rx="13"/>'+text(526,88,'RISK EXPLANATION')+'<path class="world-detail" d="M452 160h145m-145-50v50"/><path class="world-chart" d="M452 150l20-4 16 7 18-19 16 12 18-37 16 17 20-25 20 8"/>'+text(452,182,'Example indicators','world-sub','start')+text(452,202,'• Unusual page pattern','world-sub','start')+text(452,221,'• Rising sample signal','world-sub','start'));
 b+=group(4,'<rect class="world-panel" x="230" y="278" width="180" height="29" rx="12"/>'+text(320,296,'REVIEW REQUIRED','world-sub'));
}
return shell(b);
}
