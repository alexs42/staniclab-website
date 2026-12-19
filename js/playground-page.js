/** Safe rendering and warning control for playground.html. */
(function() {
  'use strict';

  const html = window.escapeHtml;
  const href = value => {
    const safe = window.safeHref(value);
    // Keep project paths relative so the page also works under a site subpath.
    return html(safe !== '#' && String(value).startsWith('playground/') ? value : safe);
  };
  // Addresses outside the site open in a new tab and cannot reach back to this page.
  const external = value => /^https?:\/\//i.test(String(value)) ? ' target="_blank" rel="noopener"' : '';
  const playground = LAB_DATA.playground;

  document.getElementById('playground-intro').innerHTML = html(playground.intro);
  document.getElementById('playground-feedback').innerHTML = html(playground.feedback);
  document.getElementById('playground-projects').innerHTML = playground.items.map(item => `
    <article class="playground-card" id="${html(item.id)}" aria-labelledby="${html(item.id)}-title">
      <span class="playground-kind">${html(item.kind)}</span>
      <h3 id="${html(item.id)}-title">${html(item.title)}</h3>
      <p class="playground-summary">${html(item.summary)}</p>
      <dl class="playground-details">
        <div><dt>Audience</dt><dd>${html(item.audience)}</dd></div>
        <div><dt>Provenance</dt><dd>${html(item.provenance)}</dd></div>
        <div><dt>Review</dt><dd>${html(item.review)}</dd></div>
        <div><dt>Status</dt><dd>${html(item.status)}</dd></div>
      </dl>
      <p class="playground-updated">Updated <time datetime="${html(item.updated)}">${html(item.updated)}</time></p>
      <div class="playground-actions">
        <a class="btn btn-primary" href="${href(item.href)}"${external(item.href)}>Open</a>
        ${(item.links || []).map(link => `<a class="btn btn-ghost" href="${href(link.href)}"${external(link.href)}>${html(link.label)}</a>`).join('')}
      </div>
      ${item.paper ? `<p class="playground-paper">Companion paper: ${html(item.paper.citation)}.
        <a href="${href('https://pubmed.ncbi.nlm.nih.gov/' + encodeURIComponent(item.paper.pmid) + '/')}" target="_blank" rel="noopener">PubMed</a>
        · <a href="${href('https://doi.org/' + item.paper.doi)}" target="_blank" rel="noopener">DOI</a>
      </p>` : ''}
    </article>
  `).join('');

  document.getElementById('show-warning').addEventListener('click', () => {
    window.StanicPlayground.show();
  });
})();
