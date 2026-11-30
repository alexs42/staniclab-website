/* Self-contained, manually paced serial intravascular staining lesson. */
let nextLessonId = 0;
const mountedLessons = new WeakMap();

const escapeHTML = (value) => String(value ?? "").replace(/[&<>"']/g, (character) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
}[character]));

const prose=value=>escapeHTML(value).replace(/\[([^\]]+)\]\((https:\/\/[^)]+)\)/g,'<a href="$2" target="_blank" rel="noopener">$1</a>');
const channelName = { a: "A: first label, green", b: "B: second label, magenta" };

function channelHTML(channel, detected, expanded = false) {
  const letter = channel.toUpperCase();
  const state = detected ? "Detected" : "Not detected";
  return `<span class="sivs-channel sivs-channel--${channel}${detected ? " is-detected" : ""}${expanded ? " sivs-channel--expanded" : ""}" role="img" aria-label="${channelName[channel]}; ${state.toLowerCase()}">
    <span class="sivs-channel__light" aria-hidden="true"></span>
    <span class="sivs-channel__name" aria-hidden="true">${letter}${expanded ? `<span>${channel === "a" ? "First label" : "Second label"}</span>` : ""}</span>
    <strong class="sivs-channel__sign" aria-hidden="true">${detected ? "+" : "−"}</strong>
    ${expanded ? `<span class="sivs-channel__state" aria-hidden="true">${state}</span>` : ""}
  </span>`;
}

function pairHTML(pair, expanded = false) {
  return `<span class="sivs-pair${expanded ? " sivs-pair--expanded" : ""}">${channelHTML("a", pair?.[0] === "+", expanded)}${channelHTML("b", pair?.[1] === "+", expanded)}</span>`;
}

function sourceHTML(source, prefix = "Source:") {
  if (!source?.url || !/^https?:\/\//i.test(source.url)) return "";
  return `<p class="sivs-source">${escapeHTML(prefix)} <a href="${escapeHTML(source.url)}" target="_blank" rel="noopener noreferrer" title="${escapeHTML(source.title)}">${escapeHTML(source.authors)} (${escapeHTML(source.year)})<span class="sivs-sr-only">: ${escapeHTML(source.title)}; opens in a new tab</span></a></p>`;
}

/**
 * Mount the lesson using the approved copy and seven supplied media URLs.
 * No media autoplay, advancing timers, network libraries, or global styles.
 * Returns { destroy, goToStep } for the host page.
 */
export function initSIVS(el, copy, assets = {}) {
  if (!el || typeof el.replaceChildren !== "function") {
    throw new TypeError("initSIVS requires a container element.");
  }
  if (!copy?.animation_steps?.length || !copy?.groups?.length) {
    throw new TypeError("initSIVS requires the SIVS section copy.");
  }
  mountedLessons.get(el)?.destroy();

  const prefix = `sivs-${++nextLessonId}`;
  const source = copy.sources?.[0];
  const abort = new AbortController();
  const listenerOptions = { signal: abort.signal };
  const root = document.createElement("section");
  root.className = "sivs-lesson";
  root.setAttribute("aria-labelledby", `${prefix}-title`);

  const mediaForStep = {
    compartments: { before: assets.initial, after: assets.initial, label: "Vascular and stromal compartments", short: "Sample compartments" },
    first: { before: assets.firstInjection || assets.initial, after: assets.firstStill, video: assets.firstVideo, seconds: 12, label: "first injection", short: "A · −24 hours" },
    exchange: { before: assets.firstStill, after: assets.exchangeStill, video: assets.exchangeVideo, seconds: 12, label: "cell movement", short: "Inter-pulse redistribution" },
    second: { before: assets.secondInjection || assets.exchangeStill, after: assets.finalStill, video: assets.secondVideo, seconds: 12, label: "second injection", short: "B · −5 minutes" },
    readout: { before: assets.finalStill, after: assets.finalStill, label: "Cells before separation and measurement", short: "Gated endpoint" },
  };

  root.innerHTML = `
    <header class="section-heading"><p class="eyebrow">04 · Mouse pulse-label experiment</p><h2 id="${prefix}-title">${escapeHTML(copy.title)}</h2><p class="lead">${prose(copy.lead)}</p></header>
    <div class="pulse-timeline"><span><b class="dye-a">A · AF488</b> −24 h</span><span aria-hidden="true">→</span><span><b class="dye-b">B · AF647</b> −5 min</span><span aria-hidden="true">→</span><span><b>Collection</b> 0 h</span></div>
    <section class="sivs-experiment panel" aria-label="Pulse labeling animation">
      <ol class="sivs-steps" aria-label="Experiment stages">${copy.animation_steps.map((step,index)=>`<li><button class="sivs-step" data-step="${index}" aria-controls="${prefix}-step-content"><span>${index+1}</span> ${['Compartments','Pulse A','Exchange','Pulse B','Readout'][index]}</button></li>`).join('')}</ol>
      <div id="${prefix}-step-content" class="sivs-experiment-grid">
       <figure class="sivs-figure">
        <div class="sivs-locations"><span><i style="background:#8cbdcd"></i>Vascular lumen</span><span><i style="background:#c8a77c"></i>Decidual stroma</span></div>
        <div class="sivs-media"><img class="sivs-still" width="1280" height="540" decoding="async" alt=""><video class="sivs-video" width="1280" height="540" muted playsinline preload="auto" hidden aria-label="Selected pulse-label animation"></video><p class="sivs-media-fallback" hidden>Use the step explanation if the animation cannot load.</p></div>
        <div class="sivs-collection" hidden>${(copy.collection_panels||[]).map((panel,index)=>`<article><h5>${escapeHTML(panel.title)}</h5><img src="${escapeHTML([assets.finalStill,assets.suspension,assets.singleCell][index])}" alt="${escapeHTML(panel.alt)}" loading="lazy"><p>${prose(panel.text)}</p></article>`).join('')}</div>
        <div class="sivs-playback"><button class="sivs-play-button" hidden><span class="sivs-play-icon" aria-hidden="true">▶</span><span class="sivs-play-text"></span></button><p class="sivs-playback-status" role="status"></p></div>
        <figcaption class="sivs-visual-note">Green A · magenta B · pale A+B+. Surface labels are enlarged as whole-cell color.</figcaption>
       </figure>
       <div class="sivs-step-explanation" aria-live="polite"></div>
      </div>
    </section>
    <section class="sivs-interpretation" aria-labelledby="${prefix}-results-title">
      <h3 id="${prefix}-results-title">Read the measured pair</h3>
      <div class="sivs-result-buttons" role="group" aria-label="Measured label pair">${copy.groups.map((group,index)=>`<button data-result="${index}" aria-pressed="false" aria-controls="${prefix}-result-content">${escapeHTML(group.id.toUpperCase())} ${pairHTML(group.pair)}</button>`).join('')}</div>
      <div id="${prefix}-result-content" class="sivs-result-content" aria-live="polite"></div>
      <p class="sivs-history-note">${prose(copy.identifiability)}</p>
    </section>
    <div class="section-foot">${sourceHTML(source,'Study:')}<button data-sivs-methods>Labeling checks &amp; class definitions</button></div>
    <dialog class="sivs-method-dialog"><div class="dialog-bar"><strong>SIVS interpretation and methods</strong><button data-close-methods>Close ✕</button></div><div class="dialog-content"><p>A is anti-CD45–Alexa Fluor 488 (AF488) at −24 h; B is anti-CD45–Alexa Fluor 647 (AF647) at −5 min. + means detected; − means below threshold. CD45 identifies leukocytes; a separate lineage gate selects the population of interest.</p><table><thead><tr><th>Pair</th><th>Study designation</th><th>Measured exposure</th></tr></thead><tbody>${copy.groups.map(g=>`<tr><th>${escapeHTML(g.title)}</th><td>${escapeHTML(g.name)}</td><td>${prose(g.history)}</td></tr>`).join('')}</tbody></table><h3>${escapeHTML(copy.controls.title)}</h3><p>${prose(copy.controls.essential)}</p><p>${prose(copy.controls.detail)}</p><p>${prose(copy.figure_note)}</p>${sourceHTML(source,'Primary method:')}</div></dialog>
  `;

  el.replaceChildren(root);
  const still = root.querySelector(".sivs-still");
  const video = root.querySelector(".sivs-video");
  const fallback = root.querySelector(".sivs-media-fallback");
  const playButton = root.querySelector(".sivs-play-button");
  const playText = root.querySelector(".sivs-play-text");
  const playIcon = root.querySelector(".sivs-play-icon");
  const playbackStatus = root.querySelector(".sivs-playback-status");
  const explanation = root.querySelector(".sivs-step-explanation");
  const stepButtons = [...root.querySelectorAll("[data-step]")];
  const resultButtons = [...root.querySelectorAll("[data-result]")];
  let stepIndex = 0;
  let playback = "ready";
  let destroyed = false;
  let playRequest = 0;

  function setStill(url, alt) {
    fallback.hidden = true;
    still.alt = alt;
    if (url) {
      still.src = url;
      still.hidden = false;
    } else {
      still.removeAttribute("src");
      still.hidden = true;
      fallback.hidden = false;
    }
  }

  function updatePlayback() {
    root.dataset.playback=playback;
    const media = mediaForStep[copy.animation_steps[stepIndex].id] || {};
    if (!media.video) {
      playButton.hidden = true;
      playbackStatus.textContent = stepIndex === 0 ? "Decidual compartments before labeling." : "Collected-cell readout.";
      return;
    }
    playButton.hidden = false;
    const verbs = { ready: "Play", playing: "Pause", paused: "Resume", ended: "Replay", error: "Try playing" };
    playText.textContent = `${verbs[playback]} ${media.label}`;
    playIcon.textContent = playback === "playing" ? "Ⅱ" : playback === "ended" ? "↻" : "▶";
    const descriptions = {
      ready: `${media.seconds}-second animation · Manual playback.`,
      playing: `${media.seconds}-second animation · Single-stage playback.`,
      paused: "Paused · Resume or choose another step.",
      ended: "Stage complete.",
      error: "Animation could not play. The still image shows the end of this step.",
    };
    playbackStatus.textContent = descriptions[playback];
  }

  function goToStep(index) {
    if (destroyed || !Number.isInteger(index) || index < 0 || index >= copy.animation_steps.length) return;
    playRequest += 1;
    video.pause();
    video.hidden = true;
    video.removeAttribute("src");
    video.load();
    stepIndex = index;
    playback = "ready";
    const step = copy.animation_steps[index];
    root.dataset.step=step.id;
    const collectionStep=step.id==='readout';
    root.querySelector('.sivs-media').hidden=collectionStep;
    root.querySelector('.sivs-collection').hidden=!collectionStep;
    root.querySelector('.sivs-locations').hidden=collectionStep;
    root.querySelector('.sivs-playback').hidden=collectionStep;
    root.querySelector('.sivs-visual-note').hidden=collectionStep;
    const media = mediaForStep[step.id] || {};
    setStill(media.before, `${step.title}. ${step.body}`);
    if (media.video) {
      video.src = media.video;
      if (media.before) video.poster = media.before;
      else video.removeAttribute("poster");
      video.setAttribute("aria-label", `${step.title}. ${step.body}`);
    }
    stepButtons.forEach((button, buttonIndex) => {
      if (buttonIndex === index) button.setAttribute("aria-current", "step");
      else button.removeAttribute("aria-current");
    });
    explanation.innerHTML = `
      <p class="sivs-step-system">${escapeHTML(step.system)}</p>
      <h4>${escapeHTML(step.title)}</h4>
      <p>${prose(step.body)}</p>
      <div class="sivs-step-phases">${(step.phases || []).map((phase) => `<div><h5>${escapeHTML(phase.headline)}</h5><p>${prose(phase.text)}</p></div>`).join("")}</div>
      
      
    `;
    updatePlayback();
  }

  function showMediaError() {
    if (destroyed || !video.getAttribute("src")) return;
    const step = copy.animation_steps[stepIndex];
    const media = mediaForStep[step.id] || {};
    playRequest += 1;
    video.pause();
    video.hidden = true;
    playback = "error";
    setStill(media.after || media.before, `${step.title}. ${step.conclusion}`);
    updatePlayback();
  }

  async function togglePlayback() {
    const step = copy.animation_steps[stepIndex];
    const media = mediaForStep[step.id] || {};
    if (!media.video || destroyed) return;
    if (playback === "playing") {
      playRequest += 1;
      video.pause();
      playback = "paused";
      updatePlayback();
      return;
    }
    if (playback === "ended" || playback === "error") {
      video.currentTime = 0;
      if (playback === "error") video.load();
    }
    const request = ++playRequest;
    video.muted = true;
    video.loop = false;
    video.hidden = false;
    still.hidden = true;
    fallback.hidden = true;
    playback = "playing";
    updatePlayback();
    try {
      await video.play();
    } catch (error) {
      if (request !== playRequest || destroyed) return;
      showMediaError();
    }
  }

  function chooseResult(index) {
    const group = copy.groups[index];
    if (!group || destroyed) return;
    resultButtons.forEach((button, buttonIndex) => button.setAttribute("aria-pressed", String(buttonIndex === index)));
    root.querySelector(".sivs-result-content").innerHTML = `<p><strong>${escapeHTML(group.title)} (${escapeHTML(group.name)}):</strong> ${prose(group.history)} ${prose(group.alternative)}</p>`;
  }

  stepButtons.forEach((button) => button.addEventListener("click", () => goToStep(Number(button.dataset.step)), listenerOptions));
  resultButtons.forEach((button) => button.addEventListener("click", () => chooseResult(Number(button.dataset.result)), listenerOptions));
  playButton.addEventListener("click", togglePlayback, listenerOptions);
  video.addEventListener("ended", async () => {
    if (destroyed || playback !== "playing") return;
    const step = copy.animation_steps[stepIndex];
    const media = mediaForStep[step.id] || {};
    const request = ++playRequest;
    video.pause();
    playback = "ended";
    setStill(media.after || media.before, `${step.title}. ${step.conclusion}`);
    // Keep the final video frame visible while its replacement still decodes.
    still.hidden = true;
    updatePlayback();
    try { await still.decode(); } catch { return; }
    if (destroyed || request !== playRequest) return;
    video.hidden = true;
    still.hidden = false;
  }, listenerOptions);
  video.addEventListener("error", showMediaError, listenerOptions);
  still.addEventListener("error", () => {
    if (!still.hidden) {
      still.hidden = true;
      fallback.hidden = false;
    }
  }, listenerOptions);
  // Keep a browser-initiated pause, such as a background-tab pause, reflected in the UI.
  video.addEventListener("pause", () => {
    if (!destroyed && playback === "playing" && video.paused && !video.ended) {
      playback = "paused";
      updatePlayback();
    }
  }, listenerOptions);

  const methods=root.querySelector('.sivs-method-dialog');
  root.querySelector('[data-sivs-methods]').addEventListener('click',()=>methods.showModal());
  root.querySelector('[data-close-methods]').addEventListener('click',()=>methods.close());
  goToStep(0);
  chooseResult(Math.max(0, copy.groups.findIndex((group) => group.pair === "+-")));

  const api = {
    goToStep,
    destroy() {
      if (destroyed) return;
      destroyed = true;
      playRequest += 1;
      abort.abort();
      video.pause();
      video.removeAttribute("src");
      video.load();
      root.remove();
      mountedLessons.delete(el);
    },
  };
  mountedLessons.set(el, api);
  return api;
}
