import {openMediaView} from './views.js';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const prose=s=>esc(s).replace(/\[([^\]]+)\]\((https:\/\/[^)]+)\)/g,'<a href="$2" target="_blank" rel="noopener">$1</a>');
const asset=n=>`media/v5/lesson/${n}`;
let anchors;
const projected=fetch('./interaction-anchors.json').then(r=>r.json()).then(d=>anchors=d);
export function initPlayer(el,event,info){
 el.setAttribute('role','group');el.setAttribute('aria-label',event.title);
 const phases=event.phases,molecular=event.id==='interaction';let phase=0,runUntil=null,whole=false,focused=molecular,raf=0,disposed=false;
 el.innerHTML=`<div class="process-layout"><div class="process-media"><div class="media-labels">${info.labels.map(([c,t])=>`<span><i class="swatch" style="background:${c}" aria-hidden="true"></i>${esc(t)}</span>`).join('')}</div><div class="video-stage"><video preload="metadata" playsinline muted poster="${asset(event.id+'.jpg')}" aria-label="${esc(info.alt)}"><source src="${asset(event.id+'.mp4')}" type="video/mp4"></video>${molecular?'<svg class="tracking-lines" viewBox="0 0 1000 562.5" aria-hidden="true"></svg><span class="tracked-label kir">KIR2DS1</span><span class="tracked-label hla">HLA-C2</span><span class="tracked-label cytokine" hidden>GM-CSF</span><div class="context-inset"><canvas width="256" height="144" aria-label="Whole-cell context with a rectangle marking the enlarged field"></canvas><span>Whole-cell context</span></div>':''}</div><div class="movie-controls"><button data-action="play">Play phase</button><button data-action="whole">Play animation</button><button data-action="enlarge">Enlarge</button><span class="movie-time" aria-live="off"></span></div><div class="view-controls">${molecular?'<button data-action="focus" aria-pressed="true">Receptor close view</button>':''}</div>${molecular?'<p class="animation-key">Purple KIR2DS1 · gold HLA-C2 · copper GM-CSF. Enlarged domain schematics.</p>':''}</div><div class="movie-explanation"><p class="process-context">${esc(info.context)}</p><div class="phase-switch" role="group" aria-label="Animation phases">${phases.map((p,i)=>`<button data-phase="${i}" aria-pressed="${i===0}">Phase ${i+1}</button>`).join('')}</div><div class="phase-text" aria-live="polite"></div><p class="phase-conclusion">${esc(event.conclusion)}</p></div></div>`;
 const $=q=>el.querySelector(q),video=$('video'),play=$('[data-action="play"]'),all=$('[data-action="whole"]');
 function bounds(){const dur=Number.isFinite(video.duration)?video.duration:info.duration;return [dur*phase/phases.length,dur*(phase+1)/phases.length];}
 function explain(){const p=phases[phase];$('.phase-text').innerHTML=`<h3>${esc(p.headline.replace(/^\d+\.\s*/,''))}</h3><p>${prose(p.text)}</p>`;el.querySelectorAll('[data-phase]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.phase===phase)));$('.movie-time').textContent=`Phase ${phase+1} of ${phases.length}`;}
 function render(seek=true){video.pause();runUntil=null;whole=false;all.textContent='Play animation';const [start]=bounds();if(seek)video.currentTime=start;explain();play.textContent='Play phase';draw();}
 play.addEventListener('click',async()=>{if(!video.paused){video.pause();return;}whole=false;const [start,end]=bounds();if(video.currentTime<start||video.currentTime>=end-.12)video.currentTime=start;runUntil=end;try{await video.play();}catch{play.textContent='Play phase';}});
 all.addEventListener('click',async()=>{if(whole&&!video.paused){video.pause();return;}const resume=whole;whole=true;runUntil=null;if(!resume||video.ended||video.currentTime>=video.duration-.1){video.currentTime=0;phase=0;explain();}try{await video.play();}catch{whole=false;}});
 
 el.querySelectorAll('[data-phase]').forEach(b=>b.addEventListener('click',()=>{phase=+b.dataset.phase;render();}));
 video.addEventListener('timeupdate',()=>{if(whole){const i=Math.min(phases.length-1,Math.floor(video.currentTime/(video.duration/phases.length)));if(i!==phase){phase=i;explain();}}else if(runUntil!==null&&video.currentTime>=runUntil-.045){video.pause();video.currentTime=Math.min(runUntil,video.duration);runUntil=null;}});
 video.addEventListener('play',()=>{document.querySelectorAll('video').forEach(v=>{if(v!==video)v.pause();});play.textContent='Pause';all.textContent=whole?'Pause animation':'Play animation';loop();});
 video.addEventListener('pause',()=>{play.textContent='Play phase';all.textContent=whole?'Resume animation':'Play animation';draw();});video.addEventListener('ended',()=>{whole=false;all.textContent='Play animation';});
 $('[data-action="enlarge"]').addEventListener('click',()=>openMediaView($('.process-layout'),info.short));
 function draw(){if(!molecular||!anchors||disposed)return;const f=Math.min(287,Math.floor(video.currentTime*16)),p=anchors[f];if(!p)return;
  const scale=focused?1.9:1,center=focused?[(p.kir[0]+p.hla[0])/2,(p.kir[1]+p.hla[1])/2]:[.5,.5];
  video.style.transform=`translate(${(0.5-scale*center[0])*100}%,${(0.5-scale*center[1])*100}%) scale(${scale})`;
  const slots={kir:[.22,.16],hla:[.79,.16],cytokine:[.48,.85]};let lines='';
  for(const k of ['kir','hla','cytokine']){const target=[(p[k][0]-center[0])*scale+.5,(p[k][1]-center[1])*scale+.5],show=k!=='cytokine'||p.cytokine_visible;$('.'+k).hidden=!show;if(show){const pos=slots[k];$('.'+k).style.left=pos[0]*100+'%';$('.'+k).style.top=pos[1]*100+'%';lines+=`<line x1="${pos[0]*1000}" y1="${pos[1]*562.5}" x2="${target[0]*1000}" y2="${target[1]*562.5}" stroke="${k==='kir'?'#684a93':k==='hla'?'#a17815':'#9b451e'}" stroke-width="2"/><circle cx="${target[0]*1000}" cy="${target[1]*562.5}" r="${k==='cytokine'?7:4}" fill="${k==='cytokine'?'#b76738':'white'}" stroke="#59695e"/>`;}}
  $('.tracking-lines').innerHTML=lines;$('.context-inset').hidden=!focused||video.readyState<2||video.currentTime<.08;
  const ctx=$('canvas').getContext('2d');if(video.readyState>=2){ctx.drawImage(video,0,0,256,144);ctx.strokeStyle='#365951';ctx.lineWidth=2;ctx.strokeRect((center[0]-.5/scale)*256,(center[1]-.5/scale)*144,256/scale,144/scale);}
 }
 function loop(){cancelAnimationFrame(raf);draw();if(!video.paused&&!disposed)raf=requestAnimationFrame(loop);}
 if(molecular){$('[data-action="focus"]').addEventListener('click',()=>{focused=!focused;$('[data-action="focus"]').setAttribute('aria-pressed',String(focused));draw();});projected.then(draw);video.addEventListener('loadeddata',draw);video.addEventListener('seeked',draw);}
 render(false);return()=>{disposed=true;cancelAnimationFrame(raf);video.pause();};
}
