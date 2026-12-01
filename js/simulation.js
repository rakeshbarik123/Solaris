/**
 * SOLARIS — Simulation State & Delta-Time Controller
 */

export class SimulationState {
  constructor(initialSettings = {}) {
    this.isPlaying = true;
    this.speed = Number(initialSettings.defaultSpeed) || 1.0;
    this.elapsedSimTime = 0;
    this.showOrbits = initialSettings.showOrbits !== false;
    this.showLabels = initialSettings.showLabels !== false;
    this.showAsteroids = true;
    this.showStarfield = initialSettings.showStarfield !== false;
    this.reducedMotion = Boolean(initialSettings.reducedMotion);
    this.quality = initialSettings.quality || 'medium';
    this.cinematicMode = false;
  }

  step(deltaSeconds) {
    if (!this.isPlaying) return 0;
    const clampedDelta = Math.min(deltaSeconds, 0.1);
    const simDelta = clampedDelta * this.speed * 0.45;
    this.elapsedSimTime += simDelta;
    return simDelta;
  }

  reset() {
    this.elapsedSimTime = 0;
  }
}
