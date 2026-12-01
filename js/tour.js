/**
 * SOLARIS — Guided Solar System Tour (10 Stops)
 */

const TOUR_STOPS = [
  {
    id: 'sun',
    title: '1. Discover the Sun',
    subtitle: 'G2V Yellow Dwarf Star &bull; Center of the Solar System',
    body: 'Accounting for ~99.86% of the Solar System’s mass, the Sun’s nuclear fusion core powers all planetary climates and holds the eight planets in orbit.',
    stats: 'Diameter: 1,392,700 km | Surface: ~5,500 °C'
  },
  {
    id: 'mercury',
    title: '2. Visit Mercury',
    subtitle: '0.387 AU &bull; Innermost & Fastest Planet',
    body: 'Mercury whips around the Sun in just 88 Earth days. With almost no atmosphere, temperatures swing from -180 °C at night to +430 °C in daylight.',
    stats: 'Diameter: 4,879 km | Orbital Period: 87.97 days'
  },
  {
    id: 'venus',
    title: '3. Explore Venus',
    subtitle: '0.723 AU &bull; Runaway Greenhouse World',
    body: 'Shrouded in thick CO₂ and sulfuric acid clouds, Venus is the hottest planet (~464 °C) and spins backward (retrograde) slower than it orbits the Sun.',
    stats: 'Diameter: 12,104 km | Surface Pressure: ~92 bar'
  },
  {
    id: 'earth',
    title: '4. Discover Earth',
    subtitle: '1.000 AU &bull; The Ocean World',
    body: 'Our home planet orbits inside the Sun’s habitable zone, protected by a magnetic field and stabilized by its large Moon.',
    stats: 'Diameter: 12,742 km | Mean Temp: ~15 °C'
  },
  {
    id: 'mars',
    title: '5. Visit Mars',
    subtitle: '1.524 AU &bull; The Red Planet',
    body: 'Iron-oxide dust gives Mars its red hue. It hosts Olympus Mons, Valles Marineris, polar ice caps, and ancient lakebeds explored by rovers.',
    stats: 'Diameter: 6,779 km | Solar Day: 24h 39m'
  },
  {
    id: 'asteroids',
    title: '6. Explore the Asteroid Belt',
    subtitle: '~2.1 to 3.3 AU &bull; Rocky Remnants',
    body: 'Between Mars and Jupiter lies a vast belt of rocky and metallic bodies—including dwarf planet Ceres—whose accretion was disrupted by Jupiter’s gravity.',
    stats: 'Total Mass: ~3% of Earth’s Moon'
  },
  {
    id: 'jupiter',
    title: '7. Visit Jupiter',
    subtitle: '5.204 AU &bull; King of the Planets',
    body: 'Jupiter is more than twice as massive as all other planets combined, spinning in under 10 hours with its iconic Great Red Spot and four Galilean moons.',
    stats: 'Diameter: 139,820 km | Known Moons: 95'
  },
  {
    id: 'saturn',
    title: '8. Explore Saturn',
    subtitle: '9.583 AU &bull; The Ringed Gas Giant',
    body: 'Saturn’s brilliant icy rings span ~282,000 km yet are remarkably thin. Its moons Titan and Enceladus are prime targets in the search for ocean worlds.',
    stats: 'Diameter: 116,460 km | Known Moons: 146'
  },
  {
    id: 'uranus',
    title: '9. Discover Uranus',
    subtitle: '19.19 AU &bull; The Sideways Ice Giant',
    body: 'Tilted 97.8° on its side, Uranus rolls around the Sun with faint vertical rings and a pale cyan methane-tinted atmosphere.',
    stats: 'Diameter: 50,724 km | Orbital Period: 84.02 years'
  },
  {
    id: 'neptune',
    title: '10. Visit Neptune',
    subtitle: '30.07 AU &bull; Outermost Major Planet',
    body: 'Discovered by mathematical prediction in 1846, deep-blue Neptune experiences supersonic winds over 2,000 km/h and is orbited by retrograde moon Triton.',
    stats: 'Diameter: 49,244 km | Orbital Period: 164.8 years'
  }
];

export class GuidedTour {
  constructor(callbacks) {
    this.callbacks = callbacks;
    this.currentIndex = 0;
    this.isActive = false;
    this.isPaused = false;

    this.overlay = document.getElementById('tour-overlay');
    this.bindEvents();
  }

  bindEvents() {
    document.getElementById('tour-prev-btn').addEventListener('click', () => this.prev());
    document.getElementById('tour-next-btn').addEventListener('click', () => this.next());
    document.getElementById('tour-restart-btn').addEventListener('click', () => this.goTo(0));
    document.getElementById('tour-exit-btn').addEventListener('click', () => this.exit());
    document.getElementById('tour-pause-btn').addEventListener('click', () => this.togglePause());
  }

  start() {
    this.isActive = true;
    this.isPaused = false;
    this.callbacks.onEnterExplorer();
    this.overlay.classList.remove('hidden');
    this.goTo(0);
  }

  exit() {
    this.isActive = false;
    this.overlay.classList.add('hidden');
    this.callbacks.onExit();
  }

  togglePause() {
    this.isPaused = !this.isPaused;
    document.getElementById('tour-pause-btn').textContent = this.isPaused ? 'Resume' : 'Pause';
    this.callbacks.onTogglePause(this.isPaused);
  }

  next() {
    if (this.currentIndex < TOUR_STOPS.length - 1) {
      this.goTo(this.currentIndex + 1);
    } else {
      this.exit();
    }
  }

  prev() {
    if (this.currentIndex > 0) {
      this.goTo(this.currentIndex - 1);
    }
  }

  goTo(index) {
    this.currentIndex = index;
    const stop = TOUR_STOPS[index];

    document.getElementById('tour-step-badge').textContent = `Stop ${index + 1} of ${TOUR_STOPS.length}`;
    document.getElementById('tour-title').textContent = stop.title;
    document.getElementById('tour-subtitle').innerHTML = stop.subtitle;
    document.getElementById('tour-body').textContent = stop.body;
    document.getElementById('tour-stats').textContent = stop.stats;

    document.getElementById('tour-prev-btn').disabled = index === 0;
    document.getElementById('tour-next-btn').textContent =
      index === TOUR_STOPS.length - 1 ? 'Finish Tour' : 'Next →';

    document.getElementById('tour-dots').innerHTML = TOUR_STOPS.map(
      (_, i) => `<span class="tour-dot ${i === index ? 'active' : ''}"></span>`
    ).join('');

    this.callbacks.onFocusStop(stop.id);
  }
}
