import {openMediaView} from './views.js';
export function enhanceSIVS(el,api){
 const root=el.querySelector('.sivs-lesson'),experiment=root.querySelector('.sivs-experiment'),media=root.querySelector('.sivs-media'),video=root.querySelector('video'),still=root.querySelector('.sivs-still');
 const controls=document.createElement('div');controls.className='sivs-view-controls';controls.innerHTML='<button class="sivs-sequence">Play full experiment</button><button class="sivs-expand">Enlarge</button><button data-binding-focus aria-pressed="true" hidden>Binding close view</button><label><input type="checkbox" checked> Follow entry example</label>';
 experiment.querySelector('.sivs-steps').after(controls);
 const detail=document.createElement('figure');detail.className='sivs-entrant-detail';detail.hidden=true;detail.innerHTML='<canvas width="560" height="250" aria-label="Enlarged view of one illustrated cell entering tissue"></canvas><figcaption>Same illustrated entrant · enlarged</figcaption>';media.after(detail);
 const overlay=document.createElement('div');overlay.className='entrant-overlay';overlay.innerHTML='<span class="entrant-ring"></span><span class="entrant-label">Entry example</span>';media.append(overlay);
 const delivery=document.createElement('p');delivery.className='pulse-progress';delivery.hidden=true;media.before(delivery);
 controls.querySelector('.sivs-expand').addEventListener('click',()=>openMediaView(experiment,'Mouse SIVS: delivery, binding and readout'));
 let track,raf=0,sequence=0,generation=0,bindingFocus=true;
 fetch('./entrant-anchors.json').then(r=>r.json()).then(d=>{track=d;draw();});
 const toggle=controls.querySelector('input'),sequenceButton=controls.querySelector('.sivs-sequence');
 function draw(){
  const step=root.dataset.step,readout=step==='readout',pulse=['first','second'].includes(step),ready=root.dataset.playback==='ready',binding=pulse&&(ready||(!video.hidden&&video.currentTime<8));
  controls.querySelector('[data-binding-focus]').hidden=!pulse;
  const zoom=binding&&!video.hidden&&bindingFocus&&video.currentTime>=2.2;
  video.style.transform=zoom?'translate(-51.5%,0) scale(1.55)':'';
  controls.querySelector('label').hidden=readout||binding;overlay.hidden=readout||binding||!toggle.checked;
  detail.hidden=step!=='exchange'||!toggle.checked;delivery.hidden=!pulse;
  if(pulse){const t=ready?0:video.hidden?12:video.currentTime;delivery.textContent=t<1.3?'1 · Inject antibody carrying fluorescent dye':t<3.7?'2 · Circulating antibody reaches the leukocyte':t<6.1?'3 · An antibody arm binds surface CD45':t<8?'4 · Bound antibody supplies the label':'5 · Label appears on blood-accessible cells';}
  if(!track||overlay.hidden)return;
  let f=2593;
  if(step!=='compartments'){
   const start={first:2881,exchange:3169,second:3457}[step],end={first:2976,exchange:3456,second:3552}[step],t=Math.max(0,video.currentTime-(pulse?8:0));
   f=root.dataset.playback==='ended'?end:!video.hidden?Math.min(end,start+Math.floor(t*24)):{first:2593,exchange:2976,second:3456}[step];
  }
  const xy=track[f];if(!xy)return;
  if(!detail.hidden){const source=video.hidden?still:video;if((source===video&&video.readyState>=2)||(source===still&&still.complete&&still.naturalWidth)){const ctx=detail.querySelector('canvas').getContext('2d');ctx.drawImage(source,xy[0]*1280-210,160,420,187.5,0,0,560,250);}}
  const ring=overlay.querySelector('.entrant-ring'),label=overlay.querySelector('.entrant-label');ring.style.left=xy[0]*100+'%';ring.style.top=xy[1]*100+'%';label.style.left=Math.max(.16,Math.min(.84,xy[0]))*100+'%';label.style.top=Math.max(.06,xy[1]-.18)*100+'%';
 }
 function loop(){cancelAnimationFrame(raf);draw();if(!video.paused)raf=requestAnimationFrame(loop);}
 controls.querySelector('[data-binding-focus]').addEventListener('click',e=>{bindingFocus=!bindingFocus;e.currentTarget.setAttribute('aria-pressed',String(bindingFocus));draw();});
 still.addEventListener('load',draw);toggle.addEventListener('change',draw);new MutationObserver(draw).observe(root,{attributes:true,attributeFilter:['data-step','data-playback']});new MutationObserver(draw).observe(still,{attributes:true,attributeFilter:['hidden']});
 video.addEventListener('play',()=>document.querySelectorAll('video').forEach(v=>{if(v!==video)v.pause();}));
 for(const ev of ['play','pause','seeked','loadeddata','ended'])video.addEventListener(ev,loop);
 function stopSequence(){generation++;sequence=0;sequenceButton.textContent='Play full experiment';}
 root.querySelectorAll('[data-step]').forEach(b=>b.addEventListener('click',stopSequence));root.querySelector('.sivs-play-button').addEventListener('click',e=>{if(e.isTrusted)stopSequence();});
 sequenceButton.addEventListener('click',()=>{if(sequence){video.pause();stopSequence();return;}sequence=++generation;sequenceButton.textContent='Pause experiment';api.goToStep(1);root.querySelector('.sivs-play-button').click();sequenceButton.textContent='Pause experiment';});
 video.addEventListener('ended',async()=>{if(!sequence)return;const request=sequence,finished=root.dataset.step;try{await still.decode();}catch{}await new Promise(r=>setTimeout(r,500));if(!sequence||sequence!==request||finished!==root.dataset.step)return;const i={first:2,exchange:3,second:4}[finished];if(i){api.goToStep(i);if(i<4){root.querySelector('.sivs-play-button').click();sequenceButton.textContent='Pause experiment';}else stopSequence();}});
}
