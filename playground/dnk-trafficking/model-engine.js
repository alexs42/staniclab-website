import {simulate,predictSivs,nearestPoint,PRESETS,MODEL_VERSION,SOURCE_SHA256} from './solver.js';
export {MODEL_VERSION,SOURCE_SHA256};
export const PARAMS={
 egress:{label:'Tissue exit',unit:'per day',description:'Changes the exit coefficient for P, I, M and C. R has no direct egress.'},
 extravasationC:{label:'Conventional NK entry into tissue',unit:'per day',description:'Changes entry from vascular Vc to tissue C; the systemic input function is held fixed.'},
 extravasationP:{label:'Precursor entry into tissue',unit:'per day',description:'Changes entry from vascular Vp to tissue P; the systemic input function is held fixed.'},
 residentProliferation:{label:'Resident-like division amplitude',unit:'per day',description:'Changes the amplitude of R division; its gestational timing and density dependence remain fixed.'},
 immatureProliferation:{label:'Immature-state division amplitude',unit:'per day',description:'Changes the amplitude of I division; its gestational timing and density dependence remain fixed.'},
 conversion:{label:'Conventional-to-adapting conversion',unit:'per day',description:'Changes C-to-I conversion, redistributing cells between tissue states.'},
 lateLoss:{label:'Late loss amplitude',unit:'per day',description:'Changes the late-loss amplitude shared by the prescribed R and M loss functions.'}
};
export const LABELS={balanced:'Mixed influx and expansion',resident:'Local expansion, low exchange',recruitment:'Sustained influx, rapid turnover'};
export const DEFAULT={mode:'controlled',baseline:'balanced',second:'recruitment',parameter:'egress',factor:2,day:12.5,coverage:.5,denominator:'all'};
export function normalizeSpec(raw={}){
 const s={...DEFAULT};
 if(['controlled','matched','presets'].includes(raw.mode))s.mode=raw.mode;
 for(const k of ['baseline','second'])if(Object.hasOwn(LABELS,raw[k]))s[k]=raw[k];
 if(Object.hasOwn(PARAMS,raw.parameter))s.parameter=raw.parameter;
 for(const [k,lo,hi,step] of [['factor',0,4,.1],['day',4.5,18.5,.1],['coverage',0,1,.01]]){
  if(typeof raw[k]==='number'&&Number.isFinite(raw[k]))s[k]=Number((Math.round(Math.max(lo,Math.min(hi,raw[k]))/step)*step).toFixed(4));
 }
 if(['all','tissue','vascular'].includes(raw.denominator))s.denominator=raw.denominator;
 if(s.mode==='matched'){s.baseline='balanced';s.parameter='egress';s.factor=3;}
 return s;
}
const cache=new Map();
function trajectory(params){
 const key=JSON.stringify(params);
 if(!cache.has(key)){if(cache.size>48)cache.delete(cache.keys().next().value);cache.set(key,simulate(params));}
 return cache.get(key);
}
let matchedCache;
export function matchedScenario(){
 if(matchedCache)return matchedCache;
 const base={...PRESETS.balanced.params},target=nearestPoint(trajectory(base),12.5).totalTissue;
 const candidate={...base,egress:base.egress*3};let lo=0,hi=base.initialResident*2;
 while(nearestPoint(trajectory({...candidate,initialResident:hi}),12.5).totalTissue<target&&hi<10000)hi*=2;
 if(nearestPoint(trajectory({...candidate,initialResident:lo}),12.5).totalTissue>target)throw new Error('Matched example cannot bracket the reference abundance.');
 for(let i=0;i<45;i++){
  const mid=(lo+hi)/2,n=nearestPoint(trajectory({...candidate,initialResident:mid}),12.5).totalTissue;
  if(n<target)lo=mid;else hi=mid;
 }
 candidate.initialResident=(lo+hi)/2;
 matchedCache={params:candidate,day:12.5,target,matched:nearestPoint(trajectory(candidate),12.5).totalTissue};
 return matchedCache;
}
export function compare(raw){
 const spec=normalizeSpec(raw),first={...PRESETS[spec.baseline].params};let second,name;
 if(spec.mode==='presets'){second={...PRESETS[spec.second].params};name=LABELS[spec.second];}
 else if(spec.mode==='matched'){second={...matchedScenario().params};name='Threefold egress, abundance matched at GD 12.5';}
 else {second={...first,[spec.parameter]:first[spec.parameter]*spec.factor};name=`${PARAMS[spec.parameter].label} × ${spec.factor.toFixed(1)}`;}
 const slots=[{name:LABELS[spec.baseline],params:first},{name,params:second}].map(slot=>{
  const series=trajectory(slot.params),point=nearestPoint(series,spec.day),sivs=predictSivs(slot.params,spec.day,spec.coverage);
  return {...slot,series,point,sivs,net:point.recruitment+point.proliferation-point.egressFlux-point.loss};
 });
 return {spec,slots,changed:Object.keys(first).filter(k=>first[k]!==second[k])};
}
export function labelFractions(prediction,denominator){
 if(!prediction)return null;
 const keys=denominator==='tissue'?['ri','tl']:denominator==='vascular'?['cc','re']:['cc','ri','re','tl'];
 const sum=keys.reduce((s,k)=>s+prediction[k],0);
 if(sum<=1e-12)return null;
 return Object.fromEntries(keys.map(k=>[k,100*prediction[k]/sum]));
}
export function snapshot(result){
 return {schema:'dnk-comparison-v1',modelVersion:MODEL_VERSION,sourceSha256:SOURCE_SHA256,spec:result.spec,
  units:'arbitrary abundance; gestational days; fluxes in abundance units/day',
  interpretation:'Constructed model scenarios; no experimental fitting. State-to-gate and recovery mapping is required for experimental comparisons.',
  matching:result.spec.mode==='matched'?{day:12.5,parameter:'initialResident',target:matchedScenario().target}:null,
  scenarios:result.slots.map(s=>({name:s.name,parameters:s.params,selectedDay:s.point,netTissueChange:s.net,sivs:s.sivs,trajectory:s.series}))};
}
export function restoreSnapshot(raw){
 if(raw?.schema!=='dnk-comparison-v1'||raw.sourceSha256!==SOURCE_SHA256||!raw.spec)throw new Error('Choose a comparison exported from this model version.');
 return normalizeSpec(raw.spec);
}
export function csv(result){
 const fields=['gd','vp','vc','p','r','i','m','c','totalTissue','totalVascular','recruitment','proliferation','egressFlux','loss','vascularInput'];
 const rows=['scenario,'+fields.join(',')+',netTissueChange'];
 result.slots.forEach((s,i)=>s.series.forEach(p=>rows.push([i+1,...fields.map(k=>p[k]),p.recruitment+p.proliferation-p.egressFlux-p.loss].join(','))));
 return rows.join('\n')+'\n';
}
