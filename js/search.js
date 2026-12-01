/**
 * SOLARIS — Global Search System
 */

import { PLANETS, SUN_DATA } from './planet-data.js';
import { MOONS } from './moon-data.js';
import { ENCYCLOPEDIA_ENTRIES } from './encyclopedia-data.js';

export function initGlobalSearch(handlers) {
  const input = document.getElementById('global-search-input');
  const resultsPanel = document.getElementById('search-results-panel');

  const closeResults = () => {
    resultsPanel.classList.add('hidden');
    input.setAttribute('aria-expanded', 'false');
  };

  const renderResults = (query) => {
    const q = query.trim().toLowerCase();
    if (!q) {
      closeResults();
      return;
    }

    const bodyMatches = [SUN_DATA, ...PLANETS].filter(
      (b) =>
        b.name.toLowerCase().includes(q) ||
        b.classification.toLowerCase().includes(q) ||
        b.description.toLowerCase().includes(q)
    );

    const moonMatches = MOONS.filter(
      (m) =>
        m.name.toLowerCase().includes(q) ||
        m.parentName.toLowerCase().includes(q) ||
        m.description.toLowerCase().includes(q)
    );

    const encMatches = ENCYCLOPEDIA_ENTRIES.filter(
      (e) =>
        e.name.toLowerCase().includes(q) ||
        e.category.toLowerCase().includes(q) ||
        e.summary.toLowerCase().includes(q)
    );

    const asteroidMatch = 'asteroid belt'.includes(q) || 'asteroids'.includes(q);

    let html = '';

    if (bodyMatches.length) {
      html += `<div class="search-group-title">Sun &amp; Planets</div>`;
      html += bodyMatches
        .map(
          (b) => `
          <button type="button" class="search-result-item" data-search-type="body" data-id="${b.id}">
            <span>${b.name}</span>
            <span class="search-result-meta">${b.classification}</span>
          </button>`
        )
        .join('');
    }

    if (moonMatches.length) {
      html += `<div class="search-group-title">Natural Satellites</div>`;
      html += moonMatches
        .map(
          (m) => `
          <button type="button" class="search-result-item" data-search-type="moon" data-id="${m.id}">
            <span>${m.name}</span>
            <span class="search-result-meta">Moon of ${m.parentName}</span>
          </button>`
        )
        .join('');
    }

    if (asteroidMatch) {
      html += `<div class="search-group-title">Regions</div>`;
      html += `
        <button type="button" class="search-result-item" data-search-type="asteroids" data-id="asteroids">
          <span>Main Asteroid Belt</span>
          <span class="search-result-meta">3D Scene Region</span>
        </button>`;
    }

    if (encMatches.length) {
      html += `<div class="search-group-title">Space Encyclopedia</div>`;
      html += encMatches
        .map(
          (e) => `
          <button type="button" class="search-result-item" data-search-type="encyclopedia" data-id="${e.id}">
            <span>${e.name}</span>
            <span class="search-result-meta">${e.category}</span>
          </button>`
        )
        .join('');
    }

    if (!html) {
      html = `<div class="muted-note" style="padding:12px;">No matching celestial objects or topics found for "${escapeHtml(query)}".</div>`;
    }

    resultsPanel.innerHTML = html;
    resultsPanel.classList.remove('hidden');
    input.setAttribute('aria-expanded', 'true');

    resultsPanel.querySelectorAll('.search-result-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        const type = btn.dataset.searchType;
        const id = btn.dataset.id;
        closeResults();
        input.value = '';
        handlers.onSelectResult(type, id);
      });
    });
  };

  input.addEventListener('input', (e) => renderResults(e.target.value));
  input.addEventListener('focus', () => {
    if (input.value.trim()) renderResults(input.value);
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.search-wrapper')) {
      closeResults();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === '/' && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'SELECT') {
      e.preventDefault();
      input.focus();
    } else if (e.key === 'Escape') {
      closeResults();
    }
  });
}

function escapeHtml(str) {
  return str.replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
}
