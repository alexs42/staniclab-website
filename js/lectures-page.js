/** Accessible, hash-addressable lectures rendered from LAB_DATA. */
(function() {
  'use strict';

  const html = window.escapeHtml;
  const href = value => {
    const safe = window.safeHref(value);
    // Validate URLs while keeping local paths usable under a site subpath.
    return html(safe === '#' ? '#' : value);
  };
  const external = value => /^https?:/i.test(String(value).trim());
  const linkAttributes = value => external(value) ? ' target="_blank" rel="noopener"' : '';
  const linkCue = value => external(value)
    ? ' <span class="lectures-external" aria-hidden="true">↗</span><span class="visually-hidden"> (opens another site)</span>'
    : '';
  const months = ['January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'];

  function formatDate(value, long = false) {
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(value));
    if (!match) return value;
    const [, year, month, day] = match;
    const name = months[Number(month) - 1];
    if (!name || Number(day) < 1 || Number(day) > 31) return value;
    return `${Number(day)} ${long ? name : name.slice(0, 3)} ${year}`;
  }

  const lectures = LAB_DATA.lectures;
  const tablist = document.getElementById('lectures-tabs');
  const panelsContainer = document.getElementById('lectures-panels');
  if (!lectures || !tablist || !panelsContainer) return;

  document.getElementById('lectures-intro').innerHTML = html(lectures.intro);
  const items = [...lectures.items].sort((a, b) => String(b.date).localeCompare(String(a.date)));
  if (!items.length) {
    tablist.hidden = true;
    panelsContainer.innerHTML = '<p>Lectures and presentations will be added here.</p>';
    return;
  }

  tablist.innerHTML = items.map(item => `
    <button type="button" class="lectures-tab" id="${html(item.id)}-tab"
      role="tab" aria-selected="false" aria-controls="${html(item.id)}-panel" tabindex="-1">
      <span class="lectures-tab-date">${html(formatDate(item.date))}</span>
      <span class="lectures-tab-event">${html(item.event)}</span>
    </button>
  `).join('');

  panelsContainer.innerHTML = items.map(item => {
    const links = item.links || [];
    const primary = links[0];
    return `
      <article class="lectures-panel" id="${html(item.id)}-panel" role="tabpanel"
        aria-labelledby="${html(item.id)}-tab" tabindex="0" hidden>
        ${item.image && primary ? `
          <a class="lectures-preview" href="${href(primary.href)}"${linkAttributes(primary.href)} hidden>
            <img src="${href(item.image)}" width="1600" height="900"
              alt="${html('Preview: ' + item.title)}" decoding="async">
            ${linkCue(primary.href)}
          </a>` : ''}
        <div class="lectures-details">
          <span class="lectures-kind">${html(item.hosted ? 'Hosted on this site' : 'Companion site')}</span>
          <p class="lectures-meta"><time datetime="${html(item.date)}">${html(formatDate(item.date, true))}</time> · ${html(item.event)} · ${html(item.venue)}</p>
          <h2>${html(item.title)}</h2>
          <p class="lectures-presenters">${html(item.presenters)}</p>
          <p class="lectures-summary">${html(item.summary)}</p>
          ${(item.parts || []).length ? `
            <div class="lectures-parts">
              <h3>Parts</h3>
              <ol>${item.parts.map(part => `<li>${html(part)}</li>`).join('')}</ol>
            </div>` : ''}
          <div class="lectures-actions">
            ${links.map((link, index) => `<a class="btn ${index === 0 ? 'btn-primary' : 'btn-ghost'}" href="${href(link.href)}"${linkAttributes(link.href)}>${html(link.label)}${linkCue(link.href)}</a>`).join('')}
          </div>
          ${item.note ? `<p class="lectures-note">${html(item.note)}</p>` : ''}
        </div>
      </article>
    `;
  }).join('');

  // Images may arrive after the page is published. Hide the entire preview link
  // on failure, including cached failures, so no broken image or empty column remains.
  panelsContainer.querySelectorAll('.lectures-preview img').forEach(img => {
    const preview = img.closest('.lectures-preview');
    const panel = img.closest('.lectures-panel');
    const showPreview = show => {
      preview.hidden = !show;
      panel.classList.toggle('lectures-panel--with-preview', show);
    };
    img.addEventListener('load', () => showPreview(img.naturalWidth > 0));
    img.addEventListener('error', () => showPreview(false));
    if (img.complete) showPreview(img.naturalWidth > 0);
  });

  const tabs = [...tablist.querySelectorAll('[role="tab"]')];
  const panels = [...panelsContainer.querySelectorAll('[role="tabpanel"]')];

  function selectTab(index, { focus = false, updateHash = false } = {}) {
    tabs.forEach((tab, i) => {
      const selected = i === index;
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
      panels[i].hidden = !selected;
    });
    if (focus) tabs[index].focus({ preventScroll: true });
    // Scroll just the tab strip on phones; changing tabs must not jump the page.
    const tab = tabs[index];
    const stripRect = tablist.getBoundingClientRect();
    const tabRect = tab.getBoundingClientRect();
    if (tabRect.left < stripRect.left) tablist.scrollLeft += tabRect.left - stripRect.left;
    if (tabRect.right > stripRect.right) tablist.scrollLeft += tabRect.right - stripRect.right;
    if (updateHash) history.replaceState(history.state, '', '#' + encodeURIComponent(items[index].id));
  }

  function selectFromHash() {
    let id;
    try { id = decodeURIComponent(location.hash.slice(1)); }
    catch { id = ''; }
    const index = items.findIndex(item => item.id === id);
    selectTab(index < 0 ? 0 : index);
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => selectTab(index, { updateHash: true }));
    tab.addEventListener('keydown', event => {
      let next;
      switch (event.key) {
        case 'ArrowLeft': next = (index - 1 + tabs.length) % tabs.length; break;
        case 'ArrowRight': next = (index + 1) % tabs.length; break;
        case 'Home': next = 0; break;
        case 'End': next = tabs.length - 1; break;
        default: return;
      }
      event.preventDefault();
      selectTab(next, { focus: true, updateHash: true });
    });
  });

  window.addEventListener('hashchange', selectFromHash);
  selectFromHash();
})();
