/**
 * SOLARIS — Settings & LocalStorage Persistence
 */

const STORAGE_KEY = 'solaris_preferences_v1';

export const DEFAULT_SETTINGS = {
  theme: 'dark',
  quality: 'medium',
  defaultSpeed: 1.0,
  reducedMotion: false,
  showStarfield: true,
  showOrbits: true,
  showLabels: true,
  soundEnabled: false
};

function getRecommendedQuality() {
  const isSmallOrTouch =
    window.innerWidth <= 760 || (window.matchMedia && window.matchMedia('(pointer: coarse)').matches);
  return isSmallOrTouch ? 'low' : 'medium';
}

export function loadSettings() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_SETTINGS, quality: getRecommendedQuality() };
    return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
  } catch {
    return { ...DEFAULT_SETTINGS, quality: getRecommendedQuality() };
  }
}

export function saveSettings(settings) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    return true;
  } catch {
    return false;
  }
}

export function applyThemeAndMotion(settings) {
  document.documentElement.setAttribute('data-theme', settings.theme || 'dark');
  document.documentElement.setAttribute('data-reduced-motion', String(Boolean(settings.reducedMotion)));
}

export function initSettingsUI(settings, onChange) {
  const themeEl = document.getElementById('set-theme');
  const qualityEl = document.getElementById('set-quality');
  const speedEl = document.getElementById('set-speed');
  const speedValEl = document.getElementById('set-speed-val');
  const motionEl = document.getElementById('set-reduced-motion');
  const starsEl = document.getElementById('set-starfield');
  const orbitsEl = document.getElementById('set-orbits');
  const labelsEl = document.getElementById('set-labels');
  const soundEl = document.getElementById('set-sound');
  const resetBtn = document.getElementById('settings-reset-btn');

  const syncControls = (s) => {
    themeEl.value = s.theme;
    qualityEl.value = s.quality;
    speedEl.value = s.defaultSpeed;
    speedValEl.textContent = `${Number(s.defaultSpeed).toFixed(1)}×`;
    motionEl.checked = s.reducedMotion;
    starsEl.checked = s.showStarfield;
    orbitsEl.checked = s.showOrbits;
    labelsEl.checked = s.showLabels;
    soundEl.checked = s.soundEnabled;
  };

  syncControls(settings);

  const emit = () => {
    const updated = {
      theme: themeEl.value,
      quality: qualityEl.value,
      defaultSpeed: Number(speedEl.value),
      reducedMotion: motionEl.checked,
      showStarfield: starsEl.checked,
      showOrbits: orbitsEl.checked,
      showLabels: labelsEl.checked,
      soundEnabled: soundEl.checked
    };
    speedValEl.textContent = `${updated.defaultSpeed.toFixed(1)}×`;
    saveSettings(updated);
    applyThemeAndMotion(updated);
    onChange(updated);
  };

  [themeEl, qualityEl, speedEl, motionEl, starsEl, orbitsEl, labelsEl, soundEl].forEach((el) => {
    el.addEventListener('change', emit);
  });
  speedEl.addEventListener('input', () => {
    speedValEl.textContent = `${Number(speedEl.value).toFixed(1)}×`;
  });

  resetBtn.addEventListener('click', () => {
    const fresh = { ...DEFAULT_SETTINGS, quality: getRecommendedQuality() };
    syncControls(fresh);
    saveSettings(fresh);
    applyThemeAndMotion(fresh);
    onChange(fresh, true);
  });
}
