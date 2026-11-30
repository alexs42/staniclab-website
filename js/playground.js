/**
 * Digital Playground: shared warning overlay and banner.
 *
 * Loaded with `defer` by playground.html and by every page under /playground/.
 * Behaviour is selected by the body attribute data-playground:
 *   - "landing"   : the full-screen red warning is shown on EVERY page load.
 *   - "explainer" : the warning is shown once per browser session (sessionStorage)
 *                   and a persistent red banner is inserted at the top of the page.
 * The script has no dependency on main.js or LAB_DATA: explainer pages load neither.
 * It relies on document.currentScript, so it must stay a classic (non-module) script.
 */
(function () {
  'use strict';

  var body = document.body;
  var mode = body ? body.getAttribute('data-playground') : null;
  if (mode !== 'landing' && mode !== 'explainer') return;

  // Resolve site-level URLs relative to this file (js/playground.js → site root).
  var script = document.currentScript;
  var siteRoot = (script && script.src) ? new URL('../', script.src).href : '/';
  var playgroundUrl = new URL('playground.html', siteRoot).href;
  var feedbackUrl = playgroundUrl + '#feedback';
  var homeUrl = new URL('index.html', siteRoot).href;

  var SESSION_KEY = 'staniclab.playground.warning-acknowledged';

  function sessionGet() {
    try { return window.sessionStorage.getItem(SESSION_KEY) === 'true'; } catch (e) { return false; }
  }
  function sessionSet() {
    try { window.sessionStorage.setItem(SESSION_KEY, 'true'); } catch (e) { /* private mode: ignore */ }
  }

  function icon(className) {
    return '<svg class="' + className + '" viewBox="0 0 120 108" aria-hidden="true" focusable="false">' +
      '<path d="M60 4 L116 102 L4 102 Z" fill="#fff"/>' +
      '<path d="M60 22 L99 92 L21 92 Z" fill="#B91C1C"/>' +
      '<rect x="55" y="40" width="10" height="30" rx="3" fill="#fff"/>' +
      '<circle cx="60" cy="81" r="6" fill="#fff"/>' +
      '</svg>';
  }

  var COPY = {
    title: 'Warning: experimental content',
    lead: 'Everything in the Digital Playground is experimental. It was generated with large language models (LLMs) and has had minimal or no human review.',
    text: 'Explainers, animations, calculators and other material here may contain factual errors, outdated statements or invented details. They do not represent reviewed scientific positions of the Stanic Lab or the University of Wisconsin–Madison, and nothing here is medical advice.',
    feedback: 'Feedback is encouraged and welcome: corrections of scientific or factual errors, suggestions for improvement, and proposals for new projects.',
    feedbackLink: 'How to send feedback',
    button: 'I understand. Enter the Playground',
    back: 'Return to the lab website',
    meta: 'Digital Playground · Stanic Lab · experimental · LLM-generated · minimally reviewed'
  };

  var overlay = null;
  var previouslyFocused = null;

  function dismiss() {
    if (!overlay) return;
    overlay.remove();
    overlay = null;
    document.documentElement.classList.remove('pg-locked');
    document.removeEventListener('keydown', onKeydown, true);
    sessionSet();
    if (window.goatcounter && typeof window.goatcounter.count === 'function') {
      try { window.goatcounter.count({ path: 'playground-warning-ack', title: 'Playground warning acknowledged', event: true }); } catch (e) { /* analytics must never break the page */ }
    }
    var target = previouslyFocused && document.contains(previouslyFocused) ? previouslyFocused : document.querySelector('main, [role="main"], h1');
    if (target) {
      if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
      try { target.focus({ preventScroll: true }); } catch (e) { /* ignore */ }
    }
  }

  function focusables() {
    return overlay ? Array.prototype.slice.call(overlay.querySelectorAll('button, a[href]')) : [];
  }

  function onKeydown(event) {
    if (!overlay) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      dismiss();
      return;
    }
    if (event.key !== 'Tab') return;
    var items = focusables();
    if (!items.length) return;
    var first = items[0];
    var last = items[items.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    } else if (!overlay.contains(document.activeElement)) {
      event.preventDefault();
      first.focus();
    }
  }

  function showWarning() {
    if (overlay) return;
    previouslyFocused = document.activeElement;
    overlay = document.createElement('div');
    overlay.className = 'pg-warning';
    overlay.setAttribute('role', 'alertdialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-labelledby', 'pg-warning-title');
    overlay.setAttribute('aria-describedby', 'pg-warning-lead pg-warning-text');
    overlay.innerHTML =
      '<div class="pg-warning__box">' +
        icon('pg-warning__icon') +
        '<h1 class="pg-warning__title" id="pg-warning-title">' + COPY.title + '</h1>' +
        '<p class="pg-warning__lead" id="pg-warning-lead">' + COPY.lead + '</p>' +
        '<p class="pg-warning__text" id="pg-warning-text">' + COPY.text + '</p>' +
        '<p class="pg-warning__text">' + COPY.feedback + ' <a href="' + feedbackUrl + '">' + COPY.feedbackLink + '</a></p>' +
        '<div class="pg-warning__actions">' +
          '<button type="button" class="pg-warning__button">' + COPY.button + '</button>' +
          '<a class="pg-warning__back" href="' + homeUrl + '">' + COPY.back + '</a>' +
        '</div>' +
        '<p class="pg-warning__meta">' + COPY.meta + '</p>' +
      '</div>';
    overlay.querySelector('.pg-warning__button').addEventListener('click', dismiss);
    // On the landing page the feedback link points into this same page; close the overlay first.
    overlay.querySelector('.pg-warning__text a').addEventListener('click', function () {
      if (mode === 'landing') dismiss();
    });
    document.documentElement.classList.add('pg-locked');
    body.appendChild(overlay);
    document.addEventListener('keydown', onKeydown, true);
    overlay.querySelector('.pg-warning__button').focus();
  }

  function insertBanner() {
    if (document.querySelector('.pg-banner')) return;
    var banner = document.createElement('div');
    banner.className = 'pg-banner';
    banner.setAttribute('role', 'note');
    banner.innerHTML =
      '<span>' + icon('pg-banner__icon') + '<strong>Digital Playground</strong></span>' +
      '<span>Experimental, LLM-generated content with minimal human review. Not medical advice.</span>' +
      '<a href="' + feedbackUrl + '">Send feedback</a>' +
      '<a href="' + playgroundUrl + '">All Playground projects</a>';
    body.insertBefore(banner, body.firstChild);
  }

  if (mode === 'explainer') insertBanner();
  if (mode === 'landing' || !sessionGet()) showWarning();

  // Small API for tests and for a "show warning again" control on the landing page.
  window.StanicPlayground = { show: showWarning, dismiss: dismiss, mode: mode };
})();
