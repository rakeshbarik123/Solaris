/**
 * SOLARIS — UI Views, Planet Dossier, Moon Explorer, Facts & Encyclopedia
 */

import * as THREE from 'three';
import { PLANETS, getPlanetById } from './planet-data.js';
import { MOONS } from './moon-data.js';
import {
  ENCYCLOPEDIA_CATEGORIES,
  ENCYCLOPEDIA_ENTRIES,
  SOLAR_SYSTEM_RECORDS,
  DAILY_FACTS
} from './encyclopedia-data.js';
import { getPlanetTexture, getPlanetBumpTexture, getRingTexture } from './textures.js';

export class UIManager {
  constructor(callbacks) {
    this.callbacks = callbacks;
    this.activePlanetId = 'earth';
    this.activeMoonId = 'moon';
    this.previewRenderer = null;
    this.previewScene = null;
    this.previewCamera = null;
    this.previewMesh = null;
    this.previewRing = null;
    this.previewActive = false;
  }

  init() {
    this.renderHomeWidgets();
    this.initPlanetExplorer();
    this.initMoonExplorer();
    this.initFactsView();
    this.initEncyclopedia();
    this.initInfoPanelEvents();
  }

  renderHomeWidgets() {
    // Featured planet rotates by day of month
    const dayIndex = new Date().getDate();
    const featured = PLANETS[dayIndex % PLANETS.length];
    document.getElementById('featured-planet-name').textContent = featured.name;
    document.getElementById('featured-planet-dist').textContent = `${featured.meanDistanceAu} AU`;
    document.getElementById('featured-planet-desc').textContent = featured.description;
    document.getElementById('featured-planet-btn').onclick = () => {
      this.callbacks.focusIn3D(featured.id);
    };

    const dailyFact = DAILY_FACTS[dayIndex % DAILY_FACTS.length];
    document.getElementById('home-daily-fact').textContent = dailyFact;

    const strip = document.getElementById('home-planet-shortcuts');
    strip.innerHTML = PLANETS.map(
      (p) => `
      <button type="button" class="planet-chip" data-shortcut-id="${p.id}">
        <span class="planet-dot" style="background:${p.color};"></span>
        <span class="planet-chip-name">${p.name}</span>
        <span class="planet-chip-au">${p.meanDistanceAu} AU</span>
      </button>
    `
    ).join('');

    strip.querySelectorAll('[data-shortcut-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.callbacks.focusIn3D(btn.dataset.shortcutId);
      });
    });
  }

  initInfoPanelEvents() {
    const panel = document.getElementById('planet-info-panel');
    const closePanel = () => {
      panel.classList.add('hidden');
      this.callbacks.onCloseInfoPanel();
    };
    document.getElementById('panel-close-btn').addEventListener('click', closePanel);

    // Touch swipe-down-to-dismiss on mobile bottom sheet handle/header
    let touchStartY = 0;
    const handle = panel.querySelector('.sheet-handle');
    const header = panel.querySelector('.info-panel-header');
    [handle, header].forEach((el) => {
      if (!el) return;
      el.addEventListener(
        'touchstart',
        (e) => {
          touchStartY = e.touches[0].clientY;
        },
        { passive: true }
      );
      el.addEventListener(
        'touchend',
        (e) => {
          const deltaY = e.changedTouches[0].clientY - touchStartY;
          if (deltaY > 55) closePanel();
        },
        { passive: true }
      );
    });
  }

  showBodyInfoPanel(id) {
    const body = getPlanetById(id);
    if (!body) return;

    const panel = document.getElementById('planet-info-panel');
    document.getElementById('panel-classification').textContent = body.classification;
    document.getElementById('panel-name').textContent = body.name;
    document.getElementById('panel-description').textContent = body.description;
    document.getElementById('panel-atmosphere').textContent = body.atmosphere;
    document.getElementById('panel-surface').textContent = body.surface;

    const metricsEl = document.getElementById('panel-metrics');
    const isSun = id === 'sun';
    const metrics = isSun
      ? [
          ['Diameter', `${body.diameterKm.toLocaleString()} km`],
          ['Mass', body.massKg],
          ['Surface Gravity', `${body.gravityMs2} m/s²`],
          ['Rotation', body.rotationPeriod],
          ['Temperature', body.temperature],
          ['Distance', '0.00 AU (Center)']
        ]
      : [
          ['Diameter', `${body.diameterKm.toLocaleString()} km`],
          ['Mass', body.massKg],
          ['Gravity', `${body.gravityMs2} m/s²`],
          ['Mean Distance', `${body.meanDistanceAu} AU (${body.meanDistanceKm.toLocaleString()} km)`],
          ['Orbital Period', body.orbitalPeriodLabel],
          ['Rotation', body.rotationPeriodLabel],
          ['Temperature', body.temperatureLabel],
          ['Known Moons', body.moonsLabel]
        ];

    metricsEl.innerHTML = metrics
      .map(
        ([label, val]) => `
        <div class="metric-box">
          <span class="metric-label">${label}</span>
          <span class="metric-value">${val}</span>
        </div>`
      )
      .join('');

    document.getElementById('panel-facts').innerHTML = body.facts.map((f) => `<li>${f}</li>`).join('');

    const detailBtn = document.getElementById('panel-explore-detail-btn');
    if (isSun) {
      detailBtn.textContent = 'Read Sun Entry in Encyclopedia';
      detailBtn.onclick = () => this.openEncyclopediaById('enc-sun');
    } else {
      detailBtn.textContent = `Explore ${body.name} in Detail`;
      detailBtn.onclick = () => {
        this.selectPlanetExplorer(body.id);
        this.callbacks.navigateTo('planets');
      };
    }

    panel.classList.remove('hidden');
  }

  /* ================= PLANET EXPLORER ================= */
  initPlanetExplorer() {
    const pills = document.getElementById('planet-explorer-pills');
    pills.innerHTML = PLANETS.map(
      (p) => `<button type="button" class="pill-btn" data-planet-pill="${p.id}" role="tab">${p.name}</button>`
    ).join('');

    pills.querySelectorAll('[data-planet-pill]').forEach((btn) => {
      btn.addEventListener('click', () => this.selectPlanetExplorer(btn.dataset.planetPill));
    });

    document.getElementById('planet-prev-btn').addEventListener('click', () => {
      const idx = PLANETS.findIndex((p) => p.id === this.activePlanetId);
      const prev = PLANETS[(idx - 1 + PLANETS.length) % PLANETS.length];
      this.selectPlanetExplorer(prev.id);
    });

    document.getElementById('planet-next-btn').addEventListener('click', () => {
      const idx = PLANETS.findIndex((p) => p.id === this.activePlanetId);
      const next = PLANETS[(idx + 1) % PLANETS.length];
      this.selectPlanetExplorer(next.id);
    });

    document.getElementById('planet-focus-3d-btn').addEventListener('click', () => {
      this.callbacks.focusIn3D(this.activePlanetId);
    });

    this._initPlanetPreviewCanvas();
    this.selectPlanetExplorer('earth');
  }

  _initPlanetPreviewCanvas() {
    const canvas = document.getElementById('planet-preview-canvas');
    try {
      this.previewRenderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: window.innerWidth > 760 });
      this.previewRenderer.setSize(340, 340, false);
      this.previewRenderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      this.previewScene = new THREE.Scene();
      this.previewCamera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
      this.previewCamera.position.set(0, 1.55, 5.8);
      this.previewCamera.lookAt(0, 0, 0);

      const amb = new THREE.AmbientLight('#7a9ad0', 0.35);
      const key = new THREE.DirectionalLight('#fff2d6', 2.7);
      key.position.set(4.5, 2.2, 4);
      const rim = new THREE.DirectionalLight('#64b5ff', 0.75);
      rim.position.set(-4, -1.5, -3);
      this.previewScene.add(amb, key, rim);

      const geo = new THREE.SphereGeometry(1.15, 48, 48);
      const mat = new THREE.MeshStandardMaterial({ roughness: 0.72, metalness: 0.05 });
      this.previewMesh = new THREE.Mesh(geo, mat);
      this.previewScene.add(this.previewMesh);

      const animatePreview = () => {
        requestAnimationFrame(animatePreview);
        if (!this.previewActive || !this.previewMesh) return;
        this.previewMesh.rotation.y += 0.005;
        this.previewRenderer.render(this.previewScene, this.previewCamera);
      };
      animatePreview();
    } catch {
      // Non-WebGL fallback handled silently; dossier remains fully readable
    }
  }

  setPreviewActive(active) {
    this.previewActive = active;
  }

  selectPlanetExplorer(id) {
    const p = getPlanetById(id) || PLANETS[2];
    this.activePlanetId = p.id;

    document.querySelectorAll('[data-planet-pill]').forEach((btn) => {
      const isCurrent = btn.dataset.planetPill === p.id;
      btn.classList.toggle('active', isCurrent);
      btn.setAttribute('aria-selected', String(isCurrent));
    });

    if (this.previewMesh) {
      const bump = getPlanetBumpTexture(p.id);
      this.previewMesh.material.map = getPlanetTexture(p.id);
      this.previewMesh.material.bumpMap = bump || null;
      this.previewMesh.material.bumpScale = bump ? 0.04 : 0;
      this.previewMesh.material.needsUpdate = true;
      this.previewMesh.rotation.z = THREE.MathUtils.degToRad(p.axialTiltDeg || 0);

      if (this.previewRing) {
        this.previewMesh.remove(this.previewRing);
        this.previewRing.geometry.dispose();
        this.previewRing.material.dispose();
        this.previewRing = null;
      }

      if (p.hasRings) {
        const innerR = 1.45;
        const outerR = p.id === 'saturn' ? 2.45 : 1.95;
        const ringGeo = new THREE.RingGeometry(innerR, outerR, 64);
        const pos = ringGeo.attributes.position;
        const uv = ringGeo.attributes.uv;
        const v3 = new THREE.Vector3();
        for (let i = 0; i < pos.count; i++) {
          v3.fromBufferAttribute(pos, i);
          uv.setXY(i, (v3.length() - innerR) / (outerR - innerR), 0.5);
        }
        const ringMat = new THREE.MeshStandardMaterial({
          map: getRingTexture(p.id),
          side: THREE.DoubleSide,
          transparent: true,
          opacity: p.id === 'saturn' ? 0.92 : 0.55,
          depthWrite: false
        });
        this.previewRing = new THREE.Mesh(ringGeo, ringMat);
        this.previewRing.rotation.x = Math.PI / 2;
        this.previewMesh.add(this.previewRing);
      }
    }

    const moonsHtml = p.importantMoons.length
      ? p.importantMoons
          .map((mId) => {
            const m = MOONS.find((x) => x.id === mId);
            return m
              ? `<button type="button" class="pill-btn" data-jump-moon="${m.id}">${m.name}</button>`
              : '';
          })
          .join('')
      : '<span class="muted-note">No known natural satellites.</span>';

    const dossier = document.getElementById('planet-dossier-content');
    dossier.innerHTML = `
      <div class="widget-header">
        <span class="badge">${p.classification}</span>
        <span class="mono-label">${p.meanDistanceAu} AU &bull; Eccentricity ${p.orbitalEccentricity}</span>
      </div>
      <h2>${p.name}</h2>
      <p class="muted-note">${p.description}</p>

      <div class="dossier-grid">
        <div class="metric-box"><span class="metric-label">Diameter</span><span class="metric-value">${p.diameterKm.toLocaleString()} km</span></div>
        <div class="metric-box"><span class="metric-label">Mass</span><span class="metric-value">${p.massKg}</span></div>
        <div class="metric-box"><span class="metric-label">Surface Gravity</span><span class="metric-value">${p.gravityMs2} m/s²</span></div>
        <div class="metric-box"><span class="metric-label">Orbital Period</span><span class="metric-value">${p.orbitalPeriodLabel}</span></div>
        <div class="metric-box"><span class="metric-label">Rotation Period</span><span class="metric-value">${p.rotationPeriodLabel}</span></div>
        <div class="metric-box"><span class="metric-label">Axial Tilt</span><span class="metric-value">${p.axialTiltDeg}°</span></div>
        <div class="metric-box"><span class="metric-label">Mean Distance</span><span class="metric-value">${p.meanDistanceKm.toLocaleString()} km</span></div>
        <div class="metric-box"><span class="metric-label">Temperature</span><span class="metric-value">${p.temperatureLabel}</span></div>
        <div class="metric-box"><span class="metric-label">Known Moons</span><span class="metric-value">${p.moonsLabel}</span></div>
      </div>

      <div class="dossier-sections">
        <div class="dossier-block">
          <h3>Atmosphere</h3>
          <p class="muted-note">${p.atmosphere}</p>
        </div>
        <div class="dossier-block">
          <h3>Surface &amp; Interior</h3>
          <p class="muted-note">${p.surface}</p>
        </div>
        <div class="dossier-block">
          <h3>Notable Discoveries</h3>
          <p class="muted-note">${p.discoveries}</p>
        </div>
        <div class="dossier-block">
          <h3>Key Facts</h3>
          <ul class="panel-facts-list">${p.facts.map((f) => `<li>${f}</li>`).join('')}</ul>
        </div>
      </div>

      <div class="panel-section">
        <h4>Notable Moons in Moon Explorer</h4>
        <div class="filter-pills" style="margin-top:8px;">${moonsHtml}</div>
      </div>
    `;

      dossier.querySelectorAll('[data-jump-moon]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.selectMoon(btn.dataset.jumpMoon, true);
        this.callbacks.navigateTo('moons');
      });
    });
  }

  /* ================= MOON EXPLORER ================= */
  initMoonExplorer() {
    const filtersEl = document.getElementById('moon-parent-filters');
    const parents = ['All', 'Earth', 'Mars', 'Jupiter', 'Saturn', 'Neptune'];
    let activeFilter = 'All';

    const renderFilters = () => {
      filtersEl.innerHTML = parents
        .map(
          (parent) =>
            `<button type="button" class="pill-btn ${parent === activeFilter ? 'active' : ''}" data-moon-filter="${parent}">${parent}</button>`
        )
        .join('');

      filtersEl.querySelectorAll('[data-moon-filter]').forEach((btn) => {
        btn.addEventListener('click', () => {
          activeFilter = btn.dataset.moonFilter;
          renderFilters();
          renderGrid();
        });
      });
    };

    const renderGrid = () => {
      const grid = document.getElementById('moon-cards-grid');
      const list = activeFilter === 'All' ? MOONS : MOONS.filter((m) => m.parentName === activeFilter);
      grid.innerHTML = list
        .map(
          (m) => `
          <button type="button" class="moon-card glass-panel ${m.id === this.activeMoonId ? 'active' : ''}" data-moon-id="${m.id}">
            <div class="widget-header">
              <span class="badge">${m.parentName}</span>
              <span class="mono-label">${m.diameterKm.toLocaleString()} km</span>
            </div>
            <h3>${m.name}</h3>
            <p class="muted-note" style="margin:0;">${m.description}</p>
          </button>`
        )
        .join('');

      grid.querySelectorAll('[data-moon-id]').forEach((btn) => {
        btn.addEventListener('click', () => {
          this.selectMoon(btn.dataset.moonId);
          renderGrid();
        });
      });
    };

    this.resetMoonFilter = () => {
      if (activeFilter !== 'All') {
        activeFilter = 'All';
        renderFilters();
        renderGrid();
      }
    };

    renderFilters();
    renderGrid();
    this.selectMoon('moon');
  }

  selectMoon(id, resetFilter = false) {
    if (resetFilter && this.resetMoonFilter) {
      this.resetMoonFilter();
    }
    const moon = MOONS.find((m) => m.id === id) || MOONS[0];
    this.activeMoonId = moon.id;
    const panel = document.getElementById('moon-detail-panel');

    panel.innerHTML = `
      <div class="widget-header">
        <span class="badge">Moon of ${moon.parentName}</span>
        <span class="mono-label">${moon.orbitalPeriodLabel}</span>
      </div>
      <h2>${moon.name}</h2>
      <p class="muted-note">${moon.description}</p>
      <div class="panel-metrics-grid">
        <div class="metric-box"><span class="metric-label">Diameter</span><span class="metric-value">${moon.diameterKm.toLocaleString()} km</span></div>
        <div class="metric-box"><span class="metric-label">Orbital Period</span><span class="metric-value">${moon.orbitalPeriodLabel}</span></div>
      </div>
      <div class="panel-section">
        <h4>Composition &amp; Characteristics</h4>
        <p class="panel-text">${moon.composition}</p>
      </div>
      <div class="panel-section">
        <h4>Discovery</h4>
        <p class="panel-text">${moon.discovery}</p>
      </div>
      <div class="panel-section">
        <h4>Interesting Facts</h4>
        <ul class="panel-facts-list">${moon.facts.map((f) => `<li>${f}</li>`).join('')}</ul>
      </div>
      <div class="panel-footer">
        <button type="button" class="btn btn-secondary btn-full" id="moon-visit-parent-btn">View ${moon.parentName} in 3D</button>
      </div>
    `;

    document.querySelectorAll('#moon-cards-grid [data-moon-id]').forEach((card) => {
      card.classList.toggle('active', card.dataset.moonId === moon.id);
    });

    document.getElementById('moon-visit-parent-btn').addEventListener('click', () => {
      this.callbacks.focusIn3D(moon.parentId);
    });
  }

  /* ================= SOLAR SYSTEM FACTS ================= */
  initFactsView() {
    const dayIdx = new Date().getDate() % DAILY_FACTS.length;
    document.getElementById('facts-featured-banner').innerHTML = `
      <span class="badge">Daily Featured Fact</span>
      <h2 style="margin-top:8px;">${DAILY_FACTS[dayIdx]}</h2>
    `;

    document.getElementById('facts-records-grid').innerHTML = SOLAR_SYSTEM_RECORDS.map(
      (rec) => `
      <article class="glass-panel fact-card">
        <span class="eyebrow">${rec.title}</span>
        <h3>${rec.value}</h3>
        <p class="muted-note" style="margin:0;">${rec.detail}</p>
      </article>`
    ).join('');

    document.getElementById('facts-planet-grid').innerHTML = PLANETS.map(
      (p) => `
      <article class="glass-panel fact-card">
        <div class="widget-header">
          <span class="badge">${p.classification}</span>
          <span class="mono-label">${p.meanDistanceAu} AU</span>
        </div>
        <h3>${p.name}</h3>
        <ul class="panel-facts-list">${p.facts.map((f) => `<li>${f}</li>`).join('')}</ul>
      </article>`
    ).join('');
  }

  /* ================= SPACE ENCYCLOPEDIA ================= */
  initEncyclopedia() {
    const catsEl = document.getElementById('encyclopedia-categories');
    const searchEl = document.getElementById('encyclopedia-search');
    const gridEl = document.getElementById('encyclopedia-grid');
    let activeCat = 'All';

    const renderCats = () => {
      catsEl.innerHTML = ENCYCLOPEDIA_CATEGORIES.map(
        (c) =>
          `<button type="button" class="pill-btn ${c === activeCat ? 'active' : ''}" data-enc-cat="${c}">${c}</button>`
      ).join('');
      catsEl.querySelectorAll('[data-enc-cat]').forEach((btn) => {
        btn.addEventListener('click', () => {
          activeCat = btn.dataset.encCat;
          renderCats();
          renderGrid();
        });
      });
    };

    const renderGrid = () => {
      const q = searchEl.value.trim().toLowerCase();
      const filtered = ENCYCLOPEDIA_ENTRIES.filter((entry) => {
        const catOk = activeCat === 'All' || entry.category === activeCat;
        const textOk =
          !q ||
          entry.name.toLowerCase().includes(q) ||
          entry.summary.toLowerCase().includes(q) ||
          entry.description.toLowerCase().includes(q);
        return catOk && textOk;
      });

      if (!filtered.length) {
        gridEl.innerHTML = `<div class="glass-panel fact-card"><p class="muted-note">No encyclopedia entries match your filter.</p></div>`;
        return;
      }

      gridEl.innerHTML = filtered
        .map(
          (entry) => `
          <article class="glass-panel enc-card" tabindex="0" data-enc-id="${entry.id}">
            <div>
              <span class="badge">${entry.category}</span>
              <h3 style="margin-top:8px;">${entry.name}</h3>
              <p class="muted-note">${entry.summary}</p>
            </div>
            <div class="mono-label" style="font-size:0.75rem;">${entry.measurements}</div>
          </article>`
        )
        .join('');

      gridEl.querySelectorAll('[data-enc-id]').forEach((card) => {
        const open = () => this.openEncyclopediaById(card.dataset.encId);
        card.addEventListener('click', open);
        card.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            open();
          }
        });
      });
    };

    searchEl.addEventListener('input', renderGrid);
    document.getElementById('enc-modal-close').addEventListener('click', () => {
      document.getElementById('encyclopedia-modal').classList.add('hidden');
    });
    document.getElementById('encyclopedia-modal').addEventListener('click', (e) => {
      if (e.target.id === 'encyclopedia-modal') {
        e.currentTarget.classList.add('hidden');
      }
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        document.getElementById('encyclopedia-modal').classList.add('hidden');
      }
    });

    renderCats();
    renderGrid();
  }

  openEncyclopediaById(id) {
    const entry = ENCYCLOPEDIA_ENTRIES.find((e) => e.id === id);
    if (!entry) return;

    document.getElementById('enc-modal-category').textContent = entry.category;
    document.getElementById('enc-modal-title').textContent = entry.name;
    document.getElementById('enc-modal-body').innerHTML = `
      <p>${entry.description}</p>
      <div class="metric-box" style="margin:14px 0;">
        <span class="metric-label">Measurements</span>
        <span class="metric-value">${entry.measurements}</span>
      </div>
      <h4>Key Facts</h4>
      <ul class="panel-facts-list">${entry.facts.map((f) => `<li>${f}</li>`).join('')}</ul>
      <p class="muted-note" style="margin-top:12px;"><strong>Related:</strong> ${entry.related.join(' &bull; ')}</p>
      <div style="margin-top:16px;">
        <button type="button" class="btn btn-primary btn-sm" id="enc-focus-3d-btn">Focus Related Region in 3D</button>
      </div>
    `;

    document.getElementById('enc-focus-3d-btn').onclick = () => {
      document.getElementById('encyclopedia-modal').classList.add('hidden');
      this.callbacks.focusIn3D(entry.targetId || 'sun');
    };

    document.getElementById('encyclopedia-modal').classList.remove('hidden');
  }
}
