/**
 * SOLARIS — Planet Comparison, Size Mode & Distance Explorer
 */

import { PLANETS, SUN_DATA, AU_IN_KM, getPlanetById } from './planet-data.js';

export function initComparisonTools() {
  const tabs = document.querySelectorAll('[data-compare-tab]');
  const panels = {
    pair: document.getElementById('compare-tab-pair'),
    size: document.getElementById('compare-tab-size'),
    distance: document.getElementById('compare-tab-distance')
  };

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.compareTab;
      tabs.forEach((t) => {
        const active = t.dataset.compareTab === target;
        t.classList.toggle('active', active);
        t.setAttribute('aria-selected', String(active));
      });
      Object.entries(panels).forEach(([key, el]) => {
        el.classList.toggle('hidden', key !== target);
        el.classList.toggle('active', key === target);
      });
    });
  });

  setupPairComparison();
  setupSizeComparison();
  setupDistanceExplorer();
}

function setupPairComparison() {
  const selA = document.getElementById('compare-select-a');
  const selB = document.getElementById('compare-select-b');
  const output = document.getElementById('compare-pair-output');

  const optionsHtml = PLANETS.map((p) => `<option value="${p.id}">${p.name}</option>`).join('');
  selA.innerHTML = optionsHtml;
  selB.innerHTML = optionsHtml;
  selA.value = 'earth';
  selB.value = 'jupiter';

  const render = () => {
    const a = getPlanetById(selA.value);
    const b = getPlanetById(selB.value);
    if (!a || !b) return;

    const diamRatio = (a.diameterKm / b.diameterKm).toFixed(2);
    const gravRatio = (a.gravityMs2 / b.gravityMs2).toFixed(2);
    const distDiffAu = Math.abs(a.meanDistanceAu - b.meanDistanceAu).toFixed(3);

    const metrics = [
      { label: 'Diameter', va: a.diameterKm, vb: b.diameterKm, unit: 'km', fmt: (v) => v.toLocaleString() },
      { label: 'Mass (Earth = 1)', va: a.massEarths, vb: b.massEarths, unit: 'M⊕', fmt: (v) => v.toLocaleString() },
      { label: 'Surface Gravity', va: a.gravityMs2, vb: b.gravityMs2, unit: 'm/s²', fmt: (v) => v.toFixed(2) },
      { label: 'Mean Distance from Sun', va: a.meanDistanceAu, vb: b.meanDistanceAu, unit: 'AU', fmt: (v) => v.toFixed(3) },
      { label: 'Orbital Period', va: a.orbitalPeriodDays, vb: b.orbitalPeriodDays, unit: 'Earth days', fmt: (v) => v.toLocaleString() },
      { label: 'Known Moons', va: a.moonsCount, vb: b.moonsCount, unit: 'moons', fmt: (v) => v.toString() }
    ];

    const chartRows = metrics
      .map((m) => {
        const maxVal = Math.max(m.va, m.vb, 0.0001);
        const pctA = Math.max((m.va / maxVal) * 100, 3);
        const pctB = Math.max((m.vb / maxVal) * 100, 3);
        return `
          <div class="chart-row">
            <div class="chart-row-head">
              <span>${m.label}</span>
              <span class="mono-label">${m.fmt(m.va)} vs ${m.fmt(m.vb)} ${m.unit}</span>
            </div>
            <div class="chart-bars">
              <div class="chart-bar-track" title="${a.name}: ${m.fmt(m.va)} ${m.unit}">
                <div class="chart-bar-fill-a" style="width:${pctA}%"></div>
              </div>
              <div class="chart-bar-track" title="${b.name}: ${m.fmt(m.vb)} ${m.unit}">
                <div class="chart-bar-fill-b" style="width:${pctB}%"></div>
              </div>
            </div>
          </div>
        `;
      })
      .join('');

    output.innerHTML = `
      <div class="compare-cards-grid">
        ${renderPlanetCard(a, 'var(--accent)')}
        ${renderPlanetCard(b, '#7fe0c3')}
      </div>
      <div class="glass-panel compare-chart-card">
        <h3>Relative Metric Comparison</h3>
        <p class="muted-note">
          ${a.name} has ${diamRatio}&times; the diameter and ${gravRatio}&times; the gravity of ${b.name}.
          Their mean orbital radii differ by ${distDiffAu} AU (~${Math.round(Number(distDiffAu) * AU_IN_KM).toLocaleString()} km).
        </p>
        ${chartRows}
      </div>
    `;
  };

  selA.addEventListener('change', render);
  selB.addEventListener('change', render);
  render();
}

function renderPlanetCard(p, accentColor) {
  return `
    <article class="glass-panel compare-card" style="border-top: 3px solid ${accentColor}">
      <div class="widget-header">
        <span class="badge">${p.classification}</span>
        <span class="mono-label">${p.meanDistanceAu} AU</span>
      </div>
      <h2>${p.name}</h2>
      <p class="muted-note">${p.description}</p>
      <div class="panel-metrics-grid">
        <div class="metric-box"><span class="metric-label">Diameter</span><span class="metric-value">${p.diameterKm.toLocaleString()} km</span></div>
        <div class="metric-box"><span class="metric-label">Mass</span><span class="metric-value">${p.massKg}</span></div>
        <div class="metric-box"><span class="metric-label">Gravity</span><span class="metric-value">${p.gravityMs2} m/s²</span></div>
        <div class="metric-box"><span class="metric-label">Orbital Period</span><span class="metric-value">${p.orbitalPeriodLabel}</span></div>
        <div class="metric-box"><span class="metric-label">Rotation</span><span class="metric-value">${p.rotationPeriodLabel}</span></div>
        <div class="metric-box"><span class="metric-label">Temperature</span><span class="metric-value">${p.temperatureC} °C avg</span></div>
      </div>
    </article>
  `;
}

function setupSizeComparison() {
  const stage = document.getElementById('size-comparison-stage');
  const readout = document.getElementById('size-selected-readout');
  const sunToggle = document.getElementById('size-include-sun');
  let selectedId = 'earth';

  const render = () => {
    const includeSun = sunToggle.checked;
    const bodies = includeSun ? [SUN_DATA, ...PLANETS] : [...PLANETS];
    const maxDiam = includeSun ? SUN_DATA.diameterKm : 139820; // Jupiter
    const maxPx = includeSun ? 210 : 160;

    stage.innerHTML = bodies
      .map((b) => {
        const px = Math.max(Math.round((b.diameterKm / maxDiam) * maxPx), 5);
        const isSelected = b.id === selectedId;
        return `
          <button type="button" class="size-planet-item ${isSelected ? 'selected' : ''}" data-size-id="${b.id}">
            <div class="size-sphere" style="width:${px}px;height:${px}px;background:radial-gradient(circle at 32% 32%, ${b.color}, #090e1c 88%);"></div>
            <span class="planet-chip-name">${b.name.replace('The ', '')}</span>
            <span class="planet-chip-au">${b.diameterKm.toLocaleString()} km</span>
          </button>
        `;
      })
      .join('');

    stage.querySelectorAll('[data-size-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedId = btn.dataset.sizeId;
        render();
      });
    });

    const active = getPlanetById(selectedId) || PLANETS[2];
    const earthRatio = (active.diameterKm / 12742).toFixed(2);
    readout.innerHTML = `
      <h3>${active.name} &mdash; ${active.diameterKm.toLocaleString()} km</h3>
      <p class="muted-note">
        ${active.name} is <strong>${earthRatio}&times;</strong> the diameter of Earth (12,742 km). ${active.description}
      </p>
    `;
  };

  sunToggle.addEventListener('change', render);
  render();
}

function setupDistanceExplorer() {
  const selA = document.getElementById('dist-select-a');
  const selB = document.getElementById('dist-select-b');
  const resultEl = document.getElementById('dist-calc-result');
  const barsEl = document.getElementById('distance-scale-bars');

  const allBodies = [SUN_DATA, ...PLANETS];
  const opts = allBodies
    .map((b) => `<option value="${b.id}">${b.name} (${b.meanDistanceAu} AU)</option>`)
    .join('');

  selA.innerHTML = opts;
  selB.innerHTML = opts;
  selA.value = 'earth';
  selB.value = 'mars';

  const renderResult = () => {
    const a = getPlanetById(selA.value);
    const b = getPlanetById(selB.value);
    if (!a || !b) return;

    const diffAu = Math.abs(a.meanDistanceAu - b.meanDistanceAu);
    const diffKm = Math.round(diffAu * AU_IN_KM);
    const lightMinutes = ((diffKm / 299792.458) / 60).toFixed(1);

    resultEl.innerHTML = `
      <div class="mono-label">Mean Orbital-Radius Difference (${a.name} &harr; ${b.name})</div>
      <h2 style="margin:6px 0;">${diffAu.toFixed(3)} AU &asymp; ${diffKm.toLocaleString()} km</h2>
      <p class="muted-note" style="margin:0;">
        At the speed of light, this radial separation equals ~${lightMinutes} light-minutes.
        (Remember: actual distance between moving planets varies continuously between |r₁ − r₂| at closest approach and r₁ + r₂ on opposite sides of the Sun.)
      </p>
    `;
  };

  selA.addEventListener('change', renderResult);
  selB.addEventListener('change', renderResult);
  renderResult();

  const maxAu = 30.07;
  barsEl.innerHTML = `
    <h3>Mean Distance from the Sun (1 AU = Earth–Sun Reference)</h3>
    <p class="muted-note">Linear Astronomical Unit (AU) scale across all eight planets.</p>
    ${PLANETS.map((p) => {
      const pct = Math.max((p.meanDistanceAu / maxAu) * 100, 1.5);
      return `
        <div class="dist-bar-item">
          <div class="chart-row-head">
            <span>${p.name}</span>
            <span class="mono-label">${p.meanDistanceAu} AU (${p.meanDistanceKm.toLocaleString()} km)</span>
          </div>
          <div class="chart-bar-track">
            <div class="chart-bar-fill-a" style="width:${pct}%;background:${p.color};"></div>
          </div>
        </div>
      `;
    }).join('')}
  `;
}
