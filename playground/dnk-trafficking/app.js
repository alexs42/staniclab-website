import {initPlayer} from './player.js';
import {initSIVS} from './sivs.js';
import {enhanceSIVS} from './sivs-enhancements.js';

const D=window.DNK_LESSON;
const $=(q,r=document)=>r.querySelector(q);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const prose=s=>esc(s).replace(/\[([^\]]+)\]\((https:\/\/[^)]+)\)/g,'<a href="$2" target="_blank" rel="noopener">$1</a>');
const asset=n=>`media/v5/lesson/${n}`;
const anatomyAsset=n=>`media/v5/anatomy-${n}.png`;
const source=s=>`<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label||s.title)}</a>`;
const paper='https://www.frontiersin.org/journals/immunology/articles/10.3389/fimmu.2023.1332943/full';
const heading=(number,context,c)=>`<header class="section-heading"><p class="eyebrow">${number} · ${context}</p><h2>${esc(c.title)}</h2><p class="lead">${prose(c.lead)}</p></header>`;

$('#opening').innerHTML=`<p class="eyebrow">Publication companion</p><h1>${esc(D.hero.title)}</h1><p class="hero-lead">${prose(D.hero.lead)}</p><div class="hero-links"><a href="#sivs">Watch the SIVS experiment ↓</a><a href="#evidence">Read the findings ↓</a></div><p class="paper-line">Companion to <a href="${paper}" target="_blank" rel="noopener">Vazquez, Mohamed et al. (2024) · <em>Frontiers in Immunology</em></a></p>`;

const dialog=$('#figure-dialog');
function showDialog(title,html){
 $('#dialog-title').textContent=title;$('.dialog-content',dialog).innerHTML=html;dialog.showModal();
}
function enlarge(title,root,caption=''){
 const clone=root.cloneNode(true);
 clone.querySelectorAll('button').forEach(b=>{const span=document.createElement('span');span.className=b.className;span.setAttribute('style',b.getAttribute('style')||'');span.textContent=b.textContent;b.replaceWith(span);});
 showDialog(title,`<p class="dialog-hint">On a phone, scroll across the enlarged view.</p><div class="zoom-scroll"></div><p class="dialog-caption">${prose(caption)}</p>`);
 $('.zoom-scroll',dialog).append(clone);
}
$('#close-dialog').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
dialog.addEventListener('close',()=>{if(!dialog.open)$('.dialog-content',dialog).replaceChildren();});

function anatomy(){
 const c=D.anatomy,el=$('#anatomy');let view='attachment',selected='A';
 el.innerHTML=heading('01','Human placental anatomy',c)+`<div class="map-tabs tabs" role="group" aria-label="Anatomical view"><button data-map="attachment" aria-pressed="true">Placental attachment</button><button data-map="overview" aria-pressed="false">Whole pregnancy</button></div><div class="panel"><div class="map-layout"><div class="map-visual"></div><div class="map-copy" aria-live="polite"></div></div><div class="map-key" role="group" aria-label="Placental compartments">${c.locations.map((l,i)=>`<button data-map-key="${l.id}"><b>${l.id}</b> ${['Decidua','Spiral artery','Villi','Maternal blood','Fetal capillaries'][i]}</button>`).join('')}</div><div class="figure-footer"><span>${esc(c.caption)}</span><button class="enlarge-map">Enlarge</button></div></div><p class="source-line">${source(c.source)}</p>`;
 const positions={uterus:[.16,.24],decidua:[.85,.51],placenta:[.83,.33],fetus:[.27,.46],cord:[.79,.65]};
 const ids={A:'decidua',B:'artery',C:'villus',D:'maternal',E:'fetal'};
 function render(){
  const anchors=D.anatomy_anchors[view];
  const entries=view==='overview'?Object.entries(c.overview_hotspots).map(([id,v])=>({id,...v,pos:positions[id],anchor:anchors[id]})):c.locations.map(l=>({...l,label:l.id,pos:anchors[ids[l.id]],anchor:anchors[ids[l.id]]}));
  const choice=entries.find(l=>l.id===selected)||entries[0];selected=choice.id;
  $('.map-visual',el).innerHTML=`<img src="${anatomyAsset(view)}" width="1440" height="1000" alt="${view==='overview'?'Uterus with placental attachment, fetus and umbilical cord.':'Maternal blood around placental villi; fetal capillaries enclosed inside villi above maternal decidua.'}"><svg viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true">${view==='overview'?entries.map(l=>`<line x1="${l.pos[0]*1000}" y1="${l.pos[1]*1000}" x2="${l.anchor[0]*1000}" y2="${l.anchor[1]*1000}"/>`).join(''):''}</svg>${entries.map(l=>`<button class="map-label ${view==='attachment'?'circle':''}" style="left:${l.pos[0]*100}%;top:${l.pos[1]*100}%" data-location="${l.id}" aria-label="${esc(l.title)}" aria-pressed="${l.id===selected}">${esc(l.label)}</button>`).join('')}`;
  $('.map-copy',el).innerHTML=`<p class="kicker">${view==='overview'?'Whole pregnancy':`Compartment ${choice.id}`}</p><h3>${esc(choice.title)}</h3><p>${prose(choice.text)}</p><p class="fineprint">Maternal blood is outside the villi; fetal blood remains inside their capillaries.</p>`;
  el.querySelectorAll('[data-map]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.map===view)));
  el.querySelectorAll('[data-map-key]').forEach(b=>b.setAttribute('aria-pressed',String(view==='attachment'&&b.dataset.mapKey===selected)));
  el.querySelectorAll('[data-location]').forEach(b=>b.addEventListener('click',()=>{selected=b.dataset.location;render();$(`[data-location="${selected}"]`,el).focus({preventScroll:true});}));
 }
 el.querySelectorAll('[data-map]').forEach(b=>b.addEventListener('click',()=>{view=b.dataset.map;selected=view==='overview'?'placenta':'A';render();}));
 el.querySelectorAll('[data-map-key]').forEach(b=>b.addEventListener('click',()=>{view='attachment';selected=b.dataset.mapKey;render();}));
 $('.enlarge-map',el).addEventListener('click',()=>enlarge(view==='overview'?'Whole pregnancy':'Placental attachment',$('.map-visual',el),'A: decidua · B: spiral artery · C: villi · D: maternal blood · E: fetal capillaries.'));
 render();
}

const info={
 crossing:{context:'Illustrative leukocyte recruitment',short:'Recruitment',duration:16.2,labels:[['#61979f','Vascular lumen'],['#c8a77c','Decidual stroma']],alt:'An NK-cell example crosses the endothelial wall into surrounding tissue.'},
 proliferation:{context:'Mouse uterine NK proliferation',short:'Division',duration:18,labels:[['#27866f','Tissue NK cells'],['#c8a77c','Stroma']],alt:'An intact NK cell divides into two daughters in tissue.'},
 differentiation:{context:'Mouse NK phenotype conversion',short:'Phenotype change',duration:15,labels:[['#27866f','Same NK cell'],['#8b9fa1','CD49a/β1 integrins']],alt:'The same cell acquires gray surface integrin complexes.'},
 apoptosis:{context:'Apoptosis and generic clearance',short:'Death & clearance',duration:18,labels:[['#27866f','NK cell'],['#637fa5','Macrophage']],alt:'A dying NK cell fragments and a macrophage takes up the remains.'},
 interaction:{context:'Human dNK–trophoblast interaction',short:'KIR2DS1–HLA-C2 signaling',duration:18,labels:[['#27866f','Maternal dNK'],['#cf7967','Fetal trophoblast']],alt:'KIR2DS1 contacts HLA-C2; a dNK cell releases GM-CSF, linked to migration in culture.'}
};

function molecules(){
 const c=D.molecules,el=$('#molecules');
 el.innerHTML=heading('02','Human dNK function',c)+`<div class="panel"><div class="molecule-player"></div></div><div class="section-foot"><p class="source-line">${source(c.source)}</p><button data-assay>View the migration assay</button></div>`;
 initPlayer($('.molecule-player',el),{id:'interaction',title:'KIR2DS1 → GM-CSF',phases:c.animation.phases,conclusion:c.animation.system},info.interaction);
 $('[data-assay]',el).addEventListener('click',()=>showDialog('Trophoblast migration measured in culture',`<img class="assay-detail" src="figures/transwell-assay.svg" alt="Trophoblast cells cross a Transwell membrane; cells reaching its underside are counted."><p>${prose(c.animation.figure_note)}</p><p>Primary trophoblast migration was measured after 48 hours with recombinant GM-CSF. The conditioned-medium assay used JEG-3 cells and GM-CSF neutralization.</p>`));
}
function populations(){
 const c=D.populations,el=$('#populations');
 el.innerHTML=heading('03','Population balance',c)+`<p class="balance-equation">${esc(c.equation)}</p><div class="process-tabs tabs" role="group" aria-label="Population mechanism">${c.events.map(e=>`<button data-process="${e.id}">${info[e.id].short}</button>`).join('')}</div><div class="panel"><div class="process-player"></div></div><div class="section-foot"><p class="source-line process-source"></p><button data-protein-key>Surface-protein key</button></div>`;
 let stop=()=>{};
 function show(id){stop();const e=c.events.find(e=>e.id===id);stop=initPlayer($('.process-player',el),e,info[id]);el.querySelectorAll('[data-process]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.process===id)));$('.process-source',el).innerHTML=source(e.source);}
 el.querySelectorAll('[data-process]').forEach(b=>b.addEventListener('click',()=>show(b.dataset.process)));
 $('[data-protein-key]',el).addEventListener('click',()=>showDialog('Surface proteins in the cellular animations',`<p>${prose(c.key)}</p><p>Mouse symbols and KIR2DS1, CXCR4 and integrin membrane displays are schematics. Human portrait NKp46 uses PDB 1P6F; the HLA-Cw4 structure uses 1IM9. An illustrative surface profile does not establish measured coexpression.</p>`));show('crossing');
}

function evidence(){
 const c=D.evidence,el=$('#evidence');let selected=0,panel;
 el.innerHTML=heading('05','Published experiments',c)+`<div class="finding-tabs tabs" role="group" aria-label="Published finding">${c.findings.map((f,i)=>`<button data-finding="${i}">${esc(f.tab)}</button>`).join('')}</div><article class="finding-card panel"><div class="finding-layout"><figure class="published-figure"><div class="figure-tabs tabs"></div><div class="published-panel"></div><div class="figure-actions"><button data-zoom-panel>Enlarge panel</button><button data-figure-caption>Caption &amp; methods</button><button data-zoom-original>Full figure</button></div><figcaption class="short-caption"></figcaption></figure><div class="finding-reading" aria-live="polite"></div></div></article><p class="source-line">${source({url:paper,label:'Vazquez, Mohamed et al., Frontiers in Immunology (2024)'})} · Original panels, <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>. <button class="text-button" data-attribution>Attribution</button></p>`;
 function current(){return c.findings[selected];}
 function showPanel(id){const f=current();panel=f.figure.panels.find(p=>p.id===id);const dimensions={2:[1535,918],3:[1654,1896],4:[1654,2093]}[f.figure.number],box=panel.box,clip=`clip-${f.figure.number}${id}`;
  $('.published-panel',el).innerHTML=`<svg viewBox="${box.join(' ')}" role="img" aria-label="Published Figure ${f.figure.number}${id}: ${esc(f.title)}"><defs><clipPath id="${clip}"><rect x="${box[0]}" y="${box[1]}" width="${box[2]}" height="${box[3]}"/></clipPath></defs><image clip-path="url(#${clip})" href="figures/vazquez2024-figure${f.figure.number}.webp" width="${dimensions[0]}" height="${dimensions[1]}"/></svg>`;
  el.querySelectorAll('[data-panel]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.panel===id)));
  $('.short-caption',el).textContent=f.figure.number===2?(id==='D'?'Figure 2D · RI and TL as fractions of B− leukocytes.':'Figure 2C · B− cells as a fraction of all live CD45+ leukocytes.'):f.figure.number===3?'Figure 3D · Marker expression, SIVS class and gestational distribution.':'Figure 4E · Separate animals sampled 5 minutes and 2 hours after one pulse.';
 }
 function show(i){selected=i;const f=current();el.querySelectorAll('[data-finding]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.finding===i)));
  $('.figure-tabs',el).innerHTML=f.figure.panels.map(p=>`<button data-panel="${p.id}">${esc(p.label)}</button>`).join('');
  $('.finding-reading',el).innerHTML=`<p class="kicker">${i<2?'Mouse':'Cynomolgus macaque'}</p><h3>${esc(f.title)}</h3><p>${prose(f.result)}</p><p class="inference-limit">${prose(f.limit)}</p>`;
  el.querySelectorAll('[data-panel]').forEach(b=>b.addEventListener('click',()=>showPanel(b.dataset.panel)));showPanel(f.figure.default);
 }
 el.querySelectorAll('[data-finding]').forEach(b=>b.addEventListener('click',()=>show(+b.dataset.finding)));
 $('[data-zoom-panel]',el).addEventListener('click',()=>enlarge(`Published Figure ${current().figure.number}${panel.id}`,$('.published-panel',el),current().figure.caption));
 $('[data-zoom-original]',el).addEventListener('click',()=>showDialog(`Original Figure ${current().figure.number}`,`<div class="zoom-scroll"><img src="figures/vazquez2024-figure${current().figure.number}.webp" alt="${esc(current().figure.caption)}"></div><p class="dialog-caption">${prose(current().figure.caption)}</p>`));
 $('[data-figure-caption]',el).addEventListener('click',()=>showDialog(`Figure ${current().figure.number}: caption and interpretation`,`<h3>Read the panel</h3><p>${prose(current().figure.read)}</p><h3>Sample and analysis</h3><p>${prose(current().figure.caption)}</p><p>${source(current().source)}</p>`));
 $('[data-attribution]',el).addEventListener('click',()=>showDialog('Publication figure attribution',`<p>Figures © 2024 Jessica Vazquez, Mona A. Mohamed, Soma Banerjee, Logan T. Keding, Michelle R. Koenig, Fernanda Leyva Jaimes, Rachel C. Fisher, Emily M. Bove, Thaddeus G. Golos and Aleksandar K. Stanic. Published in <em>Frontiers in Immunology</em> 14:1332943 under CC BY 4.0.</p><p>Selected panels are displayed through cropped viewports. Original image files are unchanged. ${source({url:paper,label:'Read the original publication'})}.</p>`));show(0);
}

anatomy();molecules();populations();
const api=initSIVS($('#sivs'),D.sivs,{initial:asset('sivs-initial.jpg'),firstInjection:'media/v8/lesson/injection-a.jpg',secondInjection:'media/v8/lesson/injection-b.jpg',firstVideo:'media/v8/lesson/sivs-first.mp4',firstStill:asset('sivs-first.jpg'),exchangeVideo:asset('sivs-exchange.mp4'),exchangeStill:asset('sivs-exchange.jpg'),secondVideo:'media/v8/lesson/sivs-second.mp4',finalStill:asset('sivs-final.jpg'),suspension:asset('collection-suspension.jpg'),singleCell:asset('collection-single-cell.jpg')});
enhanceSIVS($('#sivs'),api);evidence();
$('#section-select').addEventListener('change',e=>{location.hash=e.target.value;});
document.addEventListener('visibilitychange',()=>{if(document.hidden)document.querySelectorAll('video').forEach(v=>v.pause());});
// Old comparison links should still open the actual calculator.
if(new URL(location.href).searchParams.has('dnk'))location.replace('calculator.html'+location.search+'#model');
window.DNK_READY=true;
