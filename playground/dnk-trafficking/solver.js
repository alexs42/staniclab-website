// Generated from the unchanged original TypeScript solver.
                        
            
            
           
           
           
           
           
 

                           
                         
                        
                       
                        
                  
                 
                  
                        
                        
                         
                                  
                               
                               
                            
                            
                          
                  
                       
                
                    
 

                                          
            
                     
                       
                     
                       
              
                       
                    
 

                              
            
            
            
            
               
              
                               
                              
 

export const MODEL_VERSION = "3.0"
export const MODEL_START = 4.5
export const MODEL_END = 18.5
export const SOLVER_STEP = 0.02
export const INITIAL_STATE           = { vp: 0.45, vc: 0.18, p: 0.3, r: 8.5, i: 0.55, m: 1.6, c: 0.22 }

export const DEFAULT_PARAMS              = {
  initialResident: 8.5,
  precursorInput: 5.2,
  precursorPeak: 6.4,
  precursorWidth: 1.75,
  cnkInput: 2.0,
  cnkPeak: 12.3,
  cnkWidth: 2.7,
  extravasationP: 1.25,
  extravasationC: 0.72,
  vascularWashout: 2.8,
  precursorDifferentiation: 0.64,
  residentProliferation: 0.58,
  immatureProliferation: 0.43,
  residentMaturation: 0.31,
  immatureMaturation: 0.47,
  carryingCapacity: 115,
  lateLoss: 0.62,
  lateLossOnset: 12.6,
  egress: 0.055,
  conversion: 0.035,
}

export const PRESETS                                                                              = {
  balanced: {
    label: "Mixed-source hypothesis",
    description: "Local trNK expansion plus an early precursor pulse and later cNK recruitment.",
    params: DEFAULT_PARAMS,
  },
  resident: {
    label: "Resident-dominant",
    description: "Explores strong local resident-like expansion with limited peripheral input; not a fit to decidualization data.",
    params: {
      ...DEFAULT_PARAMS,
      initialResident: 11,
      precursorInput: 1.4,
      cnkInput: 0.55,
      residentProliferation: 0.82,
      immatureProliferation: 0.25,
      egress: 0.018,
      conversion: 0,
    },
  },
  recruitment: {
    label: "Recruitment / turnover",
    description: "Stress-tests a high-flux model with strong peripheral input, egress and late net loss.",
    params: {
      ...DEFAULT_PARAMS,
      initialResident: 3.5,
      precursorInput: 8.4,
      cnkInput: 4.8,
      residentProliferation: 0.3,
      immatureProliferation: 0.62,
      egress: 0.16,
      lateLoss: 0.82,
    },
  },
}

const gaussian = (t        , amplitude        , center        , width        ) =>
  amplitude * Math.exp(-0.5 * ((t - center) / width) ** 2)

const logistic = (t        , midpoint        , slope = 0.5) =>
  1 / (1 + Math.exp(-(t - midpoint) / slope))

const add = (a          , b          , scale        )           => ({
  vp: a.vp + b.vp * scale,
  vc: a.vc + b.vc * scale,
  p: a.p + b.p * scale,
  r: a.r + b.r * scale,
  i: a.i + b.i * scale,
  m: a.m + b.m * scale,
  c: a.c + b.c * scale,
})

function rates(t        , x          , p             , totalTissue         , inputLabelFraction = 1)           {
  const tissue = totalTissue ?? (x.p + x.r + x.i + x.m + x.c)
  const crowding = Math.max(0, 1 - tissue / p.carryingCapacity)
  const uP = inputLabelFraction * gaussian(t, p.precursorInput, p.precursorPeak, p.precursorWidth)
  const uC = inputLabelFraction * gaussian(t, p.cnkInput, p.cnkPeak, p.cnkWidth)
  const prolR = gaussian(t, p.residentProliferation, 7.4, 2.25) * crowding
  const prolI = gaussian(t, p.immatureProliferation, 8.6, 2.45) * crowding
  const matureLoss = 0.045 + p.lateLoss * logistic(t, p.lateLossOnset, 0.55)
  const residentLoss = 0.045 + 0.22 * p.lateLoss * logistic(t, p.lateLossOnset + 0.2, 0.7)

  return {
    vp: uP + p.egress * x.p - (p.extravasationP + p.vascularWashout + 0.03) * x.vp,
    vc:
      uC +
      p.egress * (x.i + x.m + x.c) -
      (p.extravasationC + p.vascularWashout + 0.03) * x.vc,
    p:
      p.extravasationP * x.vp -
      (p.precursorDifferentiation + p.egress + 0.07) * x.p,
    r:
      (prolR - p.residentMaturation - residentLoss) * x.r,
    i:
      p.precursorDifferentiation * x.p +
      p.conversion * x.c +
      (prolI - p.immatureMaturation - p.egress - 0.055) * x.i,
    m:
      p.residentMaturation * x.r +
      p.immatureMaturation * x.i -
      (matureLoss + p.egress) * x.m,
    c:
      p.extravasationC * x.vc -
      (0.11 + p.egress + p.conversion) * x.c,
  }
}

function rk4(t        , x          , dt        , p             )           {
  const k1 = rates(t, x, p)
  const k2 = rates(t + dt / 2, add(x, k1, dt / 2), p)
  const k3 = rates(t + dt / 2, add(x, k2, dt / 2), p)
  const k4 = rates(t + dt, add(x, k3, dt), p)
  const next           = {
    vp: x.vp + (dt / 6) * (k1.vp + 2 * k2.vp + 2 * k3.vp + k4.vp),
    vc: x.vc + (dt / 6) * (k1.vc + 2 * k2.vc + 2 * k3.vc + k4.vc),
    p: x.p + (dt / 6) * (k1.p + 2 * k2.p + 2 * k3.p + k4.p),
    r: x.r + (dt / 6) * (k1.r + 2 * k2.r + 2 * k3.r + k4.r),
    i: x.i + (dt / 6) * (k1.i + 2 * k2.i + 2 * k3.i + k4.i),
    m: x.m + (dt / 6) * (k1.m + 2 * k2.m + 2 * k3.m + k4.m),
    c: x.c + (dt / 6) * (k1.c + 2 * k2.c + 2 * k3.c + k4.c),
  }
  for (const key of Object.keys(next)                      ) {
    if (!Number.isFinite(next[key]) || next[key] < -1e-8) throw new Error("Model integration failed; check parameters.")
    next[key] = Math.max(0, next[key])
  }
  return next
}

function annotate(gd        , x          , p             )                  {
  const totalTissue = x.p + x.r + x.i + x.m + x.c
  const totalVascular = x.vp + x.vc
  const vascularInput =
    gaussian(gd, p.precursorInput, p.precursorPeak, p.precursorWidth) +
    gaussian(gd, p.cnkInput, p.cnkPeak, p.cnkWidth)
  const crowding = Math.max(0, 1 - totalTissue / p.carryingCapacity)
  const proliferation =
    gaussian(gd, p.residentProliferation, 7.4, 2.25) * crowding * x.r +
    gaussian(gd, p.immatureProliferation, 8.6, 2.45) * crowding * x.i
  const late = logistic(gd, p.lateLossOnset, 0.55)
  const recruitment = p.extravasationP * x.vp + p.extravasationC * x.vc
  const egressFlux = p.egress * (x.p + x.i + x.m + x.c)
  const loss = 0.07 * x.p + 0.055 * x.i + 0.11 * x.c +
    (0.045 + p.lateLoss * late) * x.m +
    (0.045 + 0.22 * p.lateLoss * logistic(gd, p.lateLossOnset + 0.2, 0.7)) * x.r
  return { gd, ...x, totalTissue, totalVascular, recruitment, proliferation, loss, vascularInput, egressFlux }
}

function validateParams(p             ) {
  if (!Object.values(p).every(v => Number.isFinite(v) && v >= 0) || p.carryingCapacity <= 0 || p.precursorWidth <= 0 || p.cnkWidth <= 0) throw new Error("Model parameters must be finite, nonnegative and have positive widths/capacity.")
}

export function simulate(p             , start = MODEL_START, end = MODEL_END)                    {
  validateParams(p)
  if (!Number.isFinite(start) || !Number.isFinite(end) || end < start) throw new Error("Invalid simulation interval.")
  const dt = SOLVER_STEP
  const outputStep = 0.1
  let state           = { ...INITIAL_STATE, r: p.initialResident }
  let t = start
  let nextOutput = start
  const result                    = []
  while (t <= end + 1e-8) {
    if (t + 1e-8 >= nextOutput) {
      result.push(annotate(Number(nextOutput.toFixed(8)), state, p))
      nextOutput += outputStep
    }
    if (t >= end - 1e-8) {
      if (Math.abs(result[result.length - 1].gd - end) > 1e-8) result.push(annotate(end, state, p))
      break
    }
    const step = Math.min(dt, end - t, nextOutput - t)
    state = rk4(t, state, step, p)
    t += step
  }
  return result
}

export function nearestPoint(series                   , gd        ) {
  return series.reduce((best, point) =>
    Math.abs(point.gd - gd) < Math.abs(best.gd - gd) ? point : best,
  )
}

// Forward propagation of the first-pulse tag through the same seven-state model.
// Terminal 5-minute staining is approximated as instantaneous at collection.
export function predictSivs(p             , collectionGd        , incomingLabelFraction = 1)                        {
  validateParams(p)
  if (!Number.isFinite(collectionGd)) throw new Error("Collection day must be finite.")
  if (collectionGd < MODEL_START + 1 - 1e-8 || collectionGd > MODEL_END) return null
  if (!Number.isFinite(incomingLabelFraction) || incomingLabelFraction < 0 || incomingLabelFraction > 1) throw new Error("Invalid incoming label fraction.")
  const pulseGd = collectionGd - 1
  let x           = { ...INITIAL_STATE, r: p.initialResident }
  let t = MODEL_START
  while (t < pulseGd - 1e-8) { const h = Math.min(SOLVER_STEP, pulseGd - t); x = rk4(t, x, h, p); t += h }
  let tag           = { vp: x.vp, vc: x.vc, p: 0, r: 0, i: 0, m: 0, c: 0 }
  const tissue = (s          ) => s.p + s.r + s.i + s.m + s.c
  const combine = (s          , a          , b          , c          , d          , h        ) => add(add(add(add(s,a,h/6),b,h/3),c,h/3),d,h/6)
  while (t < collectionGd - 1e-8) {
    const h = Math.min(SOLVER_STEP, collectionGd - t)
    const a = rates(t,x,p), la = rates(t,tag,p,tissue(x),incomingLabelFraction)
    const xb = add(x,a,h/2), lb = add(tag,la,h/2)
    const b = rates(t+h/2,xb,p), lbb = rates(t+h/2,lb,p,tissue(xb),incomingLabelFraction)
    const xc = add(x,b,h/2), lc = add(tag,lbb,h/2)
    const c = rates(t+h/2,xc,p), lcc = rates(t+h/2,lc,p,tissue(xc),incomingLabelFraction)
    const xd = add(x,c,h), ld = add(tag,lcc,h)
    const d = rates(t+h,xd,p), ldd = rates(t+h,ld,p,tissue(xd),incomingLabelFraction)
    x = combine(x,a,b,c,d,h); tag = combine(tag,la,lbb,lcc,ldd,h); t += h
    for (const key of Object.keys(x)                      ) {
      if (!Number.isFinite(x[key]) || !Number.isFinite(tag[key]) || x[key] < -1e-8 || tag[key] < -1e-8 || tag[key] > x[key] + 1e-8) throw new Error("Label propagation failed; check parameters.")
      x[key] = Math.max(0, x[key]); tag[key] = Math.min(x[key], Math.max(0, tag[key]))
    }
  }
  const v = x.vp+x.vc, nt = tissue(x), total = v+nt
  if (total <= 1e-12) return null
  const cc = Math.max(0,Math.min(v,tag.vp+tag.vc)), ri = Math.max(0,Math.min(nt,tissue(tag)))
  return { cc:100*cc/total, ri:100*ri/total, re:100*(v-cc)/total, tl:100*(nt-ri)/total,
    alpha:v>0?(p.extravasationP*x.vp+p.extravasationC*x.vc)/v:0,
    beta:nt>0?p.egress*(x.p+x.i+x.m+x.c)/nt:0,
    terminalVascularShare:100*v/total, tissueRiShare:nt>0?100*ri/nt:null }
}

export function trajectoryMetrics(series                   ) {
  const peak = series.reduce((a, b) => (b.totalTissue > a.totalTissue ? b : a))
  const auc = series.reduce((sum, point, index) => {
    if (index === 0) return 0
    const prev = series[index - 1]
    return sum + ((prev.totalTissue + point.totalTissue) / 2) * (point.gd - prev.gd)
  }, 0)
  const late = series[series.length - 1]
  return { peak, auc, late }
}

export const SOURCE_SHA256 = '5c6a4fbd1942753051d6daf776cd84064e843e04d2f8d645fa7cfe2bc708deda';
