/**
 * SOLARIS — Main Application Entry Point
 */

import { SimulationState } from './simulation.js';
import { SolarSystemEngine } from './solar-system.js';
import { UIManager } from './ui.js';
import { initComparisonTools } from './comparison.js';
import { initGlobalSearch } from './search.js';
import { GuidedTour } from './tour.js';
import { loadSettings, applyThemeAndMotion, initSettingsUI } from './settings.js';

let settings = loadSettings();
applyThemeAndMotion(settings);

const simState = new SimulationState(settings);
let engine = null;
let audioCtx = null;

function showToast(message) {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3200);
}

function playFeedbackTone(freq = 520) {
  if (!settings.soundEnabled) return;
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    if (!audioCtx) audioCtx = new Ctx();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    gain.gain.setValueAtTime(0.03, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.14);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + 0.15);
  } catch {
    // Ignore audio errors
  }
}

function navigateTo(viewName) {
  document.querySelectorAll('.view').forEach((v) => {
    v.classList.toggle('active-view', v.id === `view-${viewName}`);
  });
  document.querySelectorAll('[data-nav]').forEach((btn) => {
    if (btn.classList.contains('nav-link')) {
      btn.classList.toggle('active', btn.dataset.nav === viewName);
    }
  });

  // Close mobile drawer
  const drawer = document.getElementById('mobile-drawer');
  drawer.classList.add('hidden');
  document.getElementById('mobile-menu-toggle').setAttribute('aria-expanded', 'false');

  // Exit tour or cinematic mode if navigating away from 3D Explorer
  if (viewName !== 'explorer') {
    if (typeof tour !== 'undefined' && tour.isActive) {
      tour.exit();
    }
    if (document.body.classList.contains('cinematic-mode')) {
      document.body.classList.remove('cinematic-mode');
      const cinBtn = document.getElementById('ctrl-cinematic');
      if (cinBtn) {
        cinBtn.classList.remove('active');
        cinBtn.setAttribute('aria-pressed', 'false');
      }
    }
  }

  // Manage Planet Explorer mini-canvas loop
  ui.setPreviewActive(viewName === 'planets');

  // Show labels only on home & explorer
  const labelsEl = document.getElementById('labels-overlay');
  if (labelsEl) {
    labelsEl.style.visibility =
      (viewName === 'explorer' || viewName === 'home') && simState.showLabels ? 'visible' : 'hidden';
  }

  window.scrollTo({ top: 0, behavior: settings.reducedMotion ? 'auto' : 'smooth' });
}

const ui = new UIManager({
  navigateTo,
  focusIn3D: (id) => {
    navigateTo('explorer');
    if (engine) {
      engine.selectBody(id);
    } else {
      ui.showBodyInfoPanel(id);
    }
    playFeedbackTone(600);
  },
  onCloseInfoPanel: () => {
    if (engine) engine.clearSelection();
  }
});

const tour = new GuidedTour({
  onEnterExplorer: () => navigateTo('explorer'),
  onFocusStop: (stopId) => {
    if (!engine) return;
    if (stopId === 'asteroids') {
      document.getElementById('planet-info-panel').classList.add('hidden');
      engine.focusAsteroidBelt();
    } else {
      engine.selectBody(stopId);
    }
  },
  onTogglePause: (paused) => {
    simState.isPlaying = !paused;
    syncSimControlButtons();
  },
  onExit: () => {
    if (engine) engine.resetCamera();
    document.getElementById('planet-info-panel').classList.add('hidden');
  }
});

function syncSimControlButtons() {
  const playBtn = document.getElementById('ctrl-play-pause');
  const playIcon = document.getElementById('ctrl-play-icon');
  playBtn.classList.toggle('active', simState.isPlaying);
  playBtn.setAttribute('aria-pressed', String(simState.isPlaying));
  playIcon.innerHTML = simState.isPlaying ? '&#10074;&#10074;' : '&#9654;';
  playBtn.querySelector('.ctrl-label').textContent = simState.isPlaying ? 'Pause' : 'Play';

  const orbitsBtn = document.getElementById('ctrl-orbits');
  orbitsBtn.classList.toggle('active', simState.showOrbits);
  orbitsBtn.setAttribute('aria-pressed', String(simState.showOrbits));

  const labelsBtn = document.getElementById('ctrl-labels');
  labelsBtn.classList.toggle('active', simState.showLabels);
  labelsBtn.setAttribute('aria-pressed', String(simState.showLabels));

  const beltBtn = document.getElementById('ctrl-asteroids');
  beltBtn.classList.toggle('active', simState.showAsteroids);
  beltBtn.setAttribute('aria-pressed', String(simState.showAsteroids));
  document.getElementById('ctrl-speed-slider').value = simState.speed;
  document.getElementById('sim-speed-readout').textContent = `${simState.speed.toFixed(1)}×`;
}

function bindNavigationAndControls() {
  document.querySelectorAll('[data-nav]').forEach((btn) => {
    btn.addEventListener('click', () => {
      navigateTo(btn.dataset.nav);
      playFeedbackTone(460);
    });
  });

  const mobileToggle = document.getElementById('mobile-menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  mobileToggle.addEventListener('click', () => {
    const isHidden = mobileDrawer.classList.toggle('hidden');
    mobileToggle.setAttribute('aria-expanded', String(!isHidden));
  });

  document.getElementById('btn-start-tour').addEventListener('click', () => tour.start());
  document.getElementById('hero-tour-btn').addEventListener('click', () => tour.start());

  // Simulation controls
  document.getElementById('ctrl-play-pause').addEventListener('click', () => {
    simState.isPlaying = !simState.isPlaying;
    syncSimControlButtons();
  });

  document.getElementById('ctrl-reset-sim').addEventListener('click', () => {
    if (engine) engine.resetSimulation();
    showToast('Simulation positions reset');
  });

  document.getElementById('ctrl-speed-slider').addEventListener('input', (e) => {
    simState.speed = Number(e.target.value);
    document.getElementById('sim-speed-readout').textContent = `${simState.speed.toFixed(1)}×`;
  });

  document.getElementById('ctrl-orbits').addEventListener('click', () => {
    simState.showOrbits = !simState.showOrbits;
    if (engine) engine.syncVisibility();
    syncSimControlButtons();
  });

  document.getElementById('ctrl-labels').addEventListener('click', () => {
    simState.showLabels = !simState.showLabels;
    if (engine) engine.syncVisibility();
    syncSimControlButtons();
  });

  document.getElementById('ctrl-asteroids').addEventListener('click', () => {
    simState.showAsteroids = !simState.showAsteroids;
    if (engine) engine.syncVisibility();
    syncSimControlButtons();
  });

  document.getElementById('ctrl-reset-cam').addEventListener('click', () => {
    if (engine) engine.resetCamera();
    document.getElementById('planet-info-panel').classList.add('hidden');
  });

  document.getElementById('ctrl-cinematic').addEventListener('click', (e) => {
    const active = document.body.classList.toggle('cinematic-mode');
    e.currentTarget.classList.toggle('active', active);
    e.currentTarget.setAttribute('aria-pressed', String(active));
  });

  document.getElementById('ctrl-fullscreen').addEventListener('click', async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      showToast('Fullscreen is not permitted in this browser context');
    }
  });
}

function init3DEngine() {
  const canvas = document.getElementById('solar-canvas');
  const labels = document.getElementById('labels-overlay');

  try {
    engine = new SolarSystemEngine(canvas, labels, simState, {
      onSelectBody: (id) => {
        navigateTo('explorer');
        ui.showBodyInfoPanel(id);
        playFeedbackTone(640);
      },
      onError: (msg) => {
        document.getElementById('webgl-fallback-reason').textContent = msg;
        document.getElementById('webgl-fallback').classList.remove('hidden');
      }
    });
    engine.init();
  } catch (err) {
    console.warn('SOLARIS 3D initialization failed:', err);
    document.getElementById('webgl-fallback').classList.remove('hidden');
  }
}

// Bootstrap Application
ui.init();
initComparisonTools();
initGlobalSearch({
  onSelectResult: (type, id) => {
    if (type === 'body') {
      navigateTo('explorer');
      if (engine) engine.selectBody(id);
      else ui.showBodyInfoPanel(id);
    } else if (type === 'asteroids') {
      navigateTo('explorer');
      if (engine) engine.focusAsteroidBelt();
    } else if (type === 'moon') {
      ui.selectMoon(id, true);
      navigateTo('moons');
    } else if (type === 'encyclopedia') {
      navigateTo('encyclopedia');
      ui.openEncyclopediaById(id);
    }
  }
});

initSettingsUI(settings, (updated, wasReset) => {
  const prevReducedMotion = settings.reducedMotion;
  settings = updated;
  simState.speed = updated.defaultSpeed;
  simState.reducedMotion = updated.reducedMotion;
  if (!prevReducedMotion && updated.reducedMotion) {
    simState.isPlaying = false;
  } else if (wasReset) {
    simState.isPlaying = true;
  }
  simState.showStarfield = updated.showStarfield;
  simState.showOrbits = updated.showOrbits;
  simState.showLabels = updated.showLabels;

  if (engine) {
    if (engine.simState.quality !== updated.quality) {
      engine.setQuality(updated.quality);
    }
    engine.syncVisibility();
  }
  syncSimControlButtons();
  showToast(wasReset ? 'Settings reset to defaults' : 'Preferences saved');
});

bindNavigationAndControls();
syncSimControlButtons();
init3DEngine();
window.__SOLARIS_READY__ = true;
