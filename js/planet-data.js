/**
 * SOLARIS — Centralized Planetary & Solar Data
 * Reference: NASA Solar System Exploration & NASA Planetary Fact Sheets.
 * Note: Orbital visual radii and visual sizes are compressed for the 3D scene;
 * exact astronomical measurements are stored in numeric and formatted fields.
 */

export const AU_IN_KM = 149597871;

export const SUN_DATA = {
  id: 'sun',
  name: 'The Sun',
  classification: 'G2V Yellow Dwarf Star',
  color: '#FFB347',
  diameterKm: 1392700,
  massKg: '1.9885 × 10³⁰ kg (~333,000 Earths)',
  gravityMs2: 274.0,
  meanDistanceAu: 0,
  meanDistanceKm: 0,
  orbitalPeriodDays: null,
  rotationPeriod: '~25.05 Earth days (equator) to ~34.4 days (poles)',
  temperature: '~5,500 °C (photosphere surface); ~15,000,000 °C (core)',
  moonsCount: 0,
  description:
    'The Sun is the gravitationally dominant star at the center of our Solar System, containing approximately 99.86% of the entire system’s known mass.',
  atmosphere:
    'Composed primarily of hydrogen (~73.5% by mass) and helium (~24.9%), with trace heavier elements in the photosphere, chromosphere, and corona.',
  surface:
    'No solid surface; a dynamic plasma sphere featuring convection granules, sunspots, solar flares, and coronal mass ejections.',
  facts: [
    'Light from the Sun takes approximately 8 minutes 20 seconds to reach Earth (1 AU).',
    'Every second, the Sun fuses roughly 600 million metric tons of hydrogen into helium in its core.',
    'The Sun’s diameter is about 109 times that of Earth.'
  ],
  visualRadius: 5.8
};

export const PLANETS = [
  {
    id: 'mercury',
    name: 'Mercury',
    classification: 'Terrestrial Planet',
    color: '#9e9b96',
    diameterKm: 4879,
    massEarths: 0.055,
    massKg: '3.301 × 10²³ kg',
    gravityMs2: 3.7,
    meanDistanceAu: 0.387,
    meanDistanceKm: 57909050,
    orbitalPeriodDays: 87.97,
    orbitalPeriodLabel: '87.97 Earth days',
    orbitalEccentricity: 0.2056,
    axialTiltDeg: 0.03,
    rotationPeriodHours: 1407.6,
    rotationPeriodLabel: '58.65 Earth days (sidereal); ~176 Earth days (solar day)',
    retrograde: false,
    temperatureC: 167,
    temperatureLabel: '~167 °C mean; extreme range -180 °C (night) to +430 °C (day)',
    moonsCount: 0,
    moonsLabel: '0',
    description:
      'Mercury is the smallest and innermost planet in the Solar System, zipping around the Sun faster than any other planet.',
    atmosphere:
      'Virtually none—an ultra-thin surface-bound exosphere of oxygen, sodium, hydrogen, helium, and potassium blasted from the surface by solar wind.',
    surface:
      'Heavily cratered silicate crust resembling Earth’s Moon, marked by vast impact basins like Caloris Basin and tall scarps formed as its large iron core cooled.',
    discoveries:
      'NASA’s MESSENGER spacecraft (2011–2015) confirmed water ice inside permanently shadowed polar craters and revealed Mercury’s disproportionately massive iron core.',
    facts: [
      'Because of its 3:2 spin-orbit resonance, one solar day on Mercury (sunrise to sunrise) lasts about 176 Earth days—twice as long as its 88-day year.',
      'Mercury has the most eccentric (elliptical) orbit of all eight planets.',
      'Despite being closest to the Sun, it is not the hottest planet—Venus is.'
    ],
    importantMoons: [],
    visualRadius: 0.65,
    visualOrbitRadius: 11,
    visualOrbitSpeed: 1.6,
    visualRotationSpeed: 0.08
  },
  {
    id: 'venus',
    name: 'Venus',
    classification: 'Terrestrial Planet',
    color: '#e0bb79',
    diameterKm: 12104,
    massEarths: 0.815,
    massKg: '4.867 × 10²⁴ kg',
    gravityMs2: 8.87,
    meanDistanceAu: 0.723,
    meanDistanceKm: 108208000,
    orbitalPeriodDays: 224.7,
    orbitalPeriodLabel: '224.70 Earth days',
    orbitalEccentricity: 0.0067,
    axialTiltDeg: 177.36,
    rotationPeriodHours: -5832.5,
    rotationPeriodLabel: '243.0 Earth days retrograde (sidereal); ~116.75 Earth days (solar day)',
    retrograde: true,
    temperatureC: 464,
    temperatureLabel: '~464 °C average surface temperature (runaway greenhouse)',
    moonsCount: 0,
    moonsLabel: '0',
    description:
      'Often called Earth’s sister planet due to its similar size and mass, Venus is shrouded in thick sulfuric acid clouds and has the hottest surface of any planet.',
    atmosphere:
      'Dense (~92 bar surface pressure), composed of ~96.5% carbon dioxide and ~3.5% nitrogen, with opaque sulfuric acid cloud decks.',
    surface:
      'Volcanic plains, vast highland plateaus (Ishtar and Aphrodite Terra), and thousands of volcanoes beneath crushing atmospheric pressure.',
    discoveries:
      'Radar mapping by NASA’s Magellan orbiter revealed a geologically young volcanic surface, while recent re-analysis of Magellan radar data found evidence of active volcanism.',
    facts: [
      'Venus rotates backward (retrograde) relative to most planets, so the Sun rises in the west and sets in the east.',
      'Its sidereal rotation period (243 Earth days) is longer than its orbital year (224.7 Earth days).',
      'Atmospheric pressure at the surface is roughly 92 times Earth’s—similar to being 900 meters underwater.'
    ],
    importantMoons: [],
    visualRadius: 0.98,
    visualOrbitRadius: 15.5,
    visualOrbitSpeed: 1.18,
    visualRotationSpeed: -0.04
  },
  {
    id: 'earth',
    name: 'Earth',
    classification: 'Terrestrial Planet',
    color: '#4c93e8',
    diameterKm: 12742,
    massEarths: 1.0,
    massKg: '5.972 × 10²⁴ kg',
    gravityMs2: 9.81,
    meanDistanceAu: 1.0,
    meanDistanceKm: 149597871,
    orbitalPeriodDays: 365.25,
    orbitalPeriodLabel: '365.25 days (1 sidereal year)',
    orbitalEccentricity: 0.0167,
    axialTiltDeg: 23.44,
    rotationPeriodHours: 23.93,
    rotationPeriodLabel: '23h 56m (sidereal); 24h 00m (mean solar day)',
    retrograde: false,
    temperatureC: 15,
    temperatureLabel: '~15 °C global surface average (range roughly -89 °C to +56 °C)',
    moonsCount: 1,
    moonsLabel: '1 (The Moon)',
    description:
      'Earth is our home world—the largest terrestrial planet and the only known astronomical body harboring liquid surface oceans and life.',
    atmosphere:
      'Approximately 78% nitrogen, 21% oxygen, 0.93% argon, and trace gases including carbon dioxide and variable water vapor.',
    surface:
      'About 71% covered by liquid water oceans and 29% continental landmasses shaped by active plate tectonics and erosion.',
    discoveries:
      'Spaceborne Earth-observing satellites monitor global climate, magnetic field protection (magnetosphere), and biosphere dynamics continuously.',
    facts: [
      'Earth’s 23.44° axial tilt produces our four seasons as it orbits the Sun.',
      'Earth’s liquid iron outer core generates a protective magnetosphere that deflects harmful solar wind.',
      'The Moon stabilizes Earth’s axial tilt, helping moderate long-term climate variations.'
    ],
    importantMoons: ['moon'],
    visualRadius: 1.05,
    visualOrbitRadius: 21,
    visualOrbitSpeed: 1.0,
    visualRotationSpeed: 0.55
  },
  {
    id: 'mars',
    name: 'Mars',
    classification: 'Terrestrial Planet',
    color: '#d46a43',
    diameterKm: 6779,
    massEarths: 0.107,
    massKg: '6.417 × 10²³ kg',
    gravityMs2: 3.72,
    meanDistanceAu: 1.524,
    meanDistanceKm: 227939200,
    orbitalPeriodDays: 686.98,
    orbitalPeriodLabel: '687 Earth days (~1.88 Earth years)',
    orbitalEccentricity: 0.0934,
    axialTiltDeg: 25.19,
    rotationPeriodHours: 24.62,
    rotationPeriodLabel: '24h 37m (sidereal); 24h 39m (solar day / sol)',
    retrograde: false,
    temperatureC: -65,
    temperatureLabel: '~-65 °C average (range roughly -140 °C at poles to +20 °C at equator)',
    moonsCount: 2,
    moonsLabel: '2 (Phobos & Deimos)',
    description:
      'Known as the Red Planet due to iron oxide dust on its surface, Mars preserves ancient river deltas, giant volcanoes, and polar ice caps.',
    atmosphere:
      'Thin (~0.006 bar surface pressure), composed of ~95% carbon dioxide, ~2.8% nitrogen, and ~2% argon.',
    surface:
      'Iron-rich basaltic plains, Olympus Mons (the tallest volcano in the Solar System), Valles Marineris canyon system, and water/CO₂ polar ice caps.',
    discoveries:
      'Rovers such as Curiosity and Perseverance have confirmed ancient habitable freshwater lakes and organic molecules preserved in Gale and Jezero craters.',
    facts: [
      'Olympus Mons rises roughly 21.9 km—nearly three times the height of Mount Everest.',
      'A Martian day (sol) is remarkably close to Earth’s at 24 hours 39 minutes.',
      'Valles Marineris stretches over 4,000 km long and up to 7 km deep.'
    ],
    importantMoons: ['phobos', 'deimos'],
    visualRadius: 0.78,
    visualOrbitRadius: 27,
    visualOrbitSpeed: 0.76,
    visualRotationSpeed: 0.52
  },
  {
    id: 'jupiter',
    name: 'Jupiter',
    classification: 'Gas Giant',
    color: '#d9a773',
    diameterKm: 139820,
    massEarths: 317.8,
    massKg: '1.898 × 10²⁷ kg',
    gravityMs2: 24.79,
    meanDistanceAu: 5.204,
    meanDistanceKm: 778479000,
    orbitalPeriodDays: 4332.59,
    orbitalPeriodLabel: '11.86 Earth years',
    orbitalEccentricity: 0.0489,
    axialTiltDeg: 3.13,
    rotationPeriodHours: 9.93,
    rotationPeriodLabel: '9h 55m (fastest planetary rotation)',
    retrograde: false,
    temperatureC: -110,
    temperatureLabel: '~-110 °C at 1-bar cloud-top level (no solid surface)',
    moonsCount: 95,
    moonsLabel: '95 confirmed (including Io, Europa, Ganymede, Callisto)',
    description:
      'Jupiter is the largest planet in the Solar System—more than twice as massive as all other planets combined—famous for its banded clouds and Great Red Spot.',
    atmosphere:
      'Mostly molecular hydrogen (~90%) and helium (~10%) by volume, with ammonia, ammonium hydrosulfide, and water cloud layers.',
    surface:
      'No solid surface; gas transitions smoothly with depth into a vast ocean of liquid metallic hydrogen surrounding a dense, possibly dilute core.',
    discoveries:
      'NASA’s Juno mission has mapped Jupiter’s deep gravitational and magnetic fields, polar cyclone clusters, and deep-rooted atmospheric belts.',
    facts: [
      'Jupiter completes one rotation in under 10 hours, causing a noticeable equatorial bulge.',
      'The Great Red Spot is a high-pressure anticyclonic storm larger than Earth that has persisted for centuries.',
      'Jupiter’s four Galilean moons were the first celestial bodies discovered orbiting another planet (1610).'
    ],
    importantMoons: ['io', 'europa', 'ganymede', 'callisto'],
    visualRadius: 2.75,
    visualOrbitRadius: 41,
    visualOrbitSpeed: 0.43,
    visualRotationSpeed: 1.15
  },
  {
    id: 'saturn',
    name: 'Saturn',
    classification: 'Gas Giant',
    color: '#e5cc97',
    diameterKm: 116460,
    massEarths: 95.16,
    massKg: '5.683 × 10²⁶ kg',
    gravityMs2: 10.44,
    meanDistanceAu: 9.583,
    meanDistanceKm: 1433530000,
    orbitalPeriodDays: 10759.22,
    orbitalPeriodLabel: '29.45 Earth years',
    orbitalEccentricity: 0.0565,
    axialTiltDeg: 26.73,
    rotationPeriodHours: 10.7,
    rotationPeriodLabel: '10h 42m',
    retrograde: false,
    temperatureC: -140,
    temperatureLabel: '~-140 °C at 1-bar cloud-top level (no solid surface)',
    moonsCount: 146,
    moonsLabel: '146 confirmed (including Titan & Enceladus)',
    description:
      'Adorned with the most extensive and luminous ring system in the Solar System, Saturn is a low-density gas giant with dozens of fascinating moons.',
    atmosphere:
      'Approximately 96% hydrogen and 3% helium, with trace methane, ammonia, and a persistent hexagonal jet stream at its north pole.',
    surface:
      'No solid surface; deep layers of liquid hydrogen and metallic hydrogen over a rocky-icy core.',
    discoveries:
      'The Cassini–Huygens mission (2004–2017) discovered subsurface-ocean plumes on Enceladus and liquid hydrocarbon lakes on Titan.',
    facts: [
      'Saturn’s average density (0.687 g/cm³) is lower than liquid water.',
      'Its main rings span roughly 282,000 km across yet are often only tens of meters thick.',
      'Saturn’s north pole hosts a six-sided jet stream known as the North Polar Hexagon.'
    ],
    importantMoons: ['titan', 'enceladus'],
    hasRings: true,
    visualRadius: 2.3,
    visualOrbitRadius: 55,
    visualOrbitSpeed: 0.31,
    visualRotationSpeed: 1.0
  },
  {
    id: 'uranus',
    name: 'Uranus',
    classification: 'Ice Giant',
    color: '#8fd9e6',
    diameterKm: 50724,
    massEarths: 14.54,
    massKg: '8.681 × 10²⁵ kg',
    gravityMs2: 8.69,
    meanDistanceAu: 19.191,
    meanDistanceKm: 2870972000,
    orbitalPeriodDays: 30688.5,
    orbitalPeriodLabel: '84.02 Earth years',
    orbitalEccentricity: 0.0472,
    axialTiltDeg: 97.77,
    rotationPeriodHours: -17.24,
    rotationPeriodLabel: '17h 14m retrograde (tilted ~97.8°)',
    retrograde: true,
    temperatureC: -195,
    temperatureLabel: '~-195 °C at 1-bar level (coldest planetary atmosphere, down to -224 °C)',
    moonsCount: 28,
    moonsLabel: '28 confirmed (named after Shakespeare & Pope characters)',
    description:
      'Uranus is a cyan-colored ice giant that rolls around the Sun on its side with an extreme 97.8° axial tilt and a faint vertical ring system.',
    atmosphere:
      'Hydrogen (~83%), helium (~15%), and methane (~2.3%), which absorbs red light and gives Uranus its pale blue-cyan hue.',
    surface:
      'No solid surface; a hot, dense fluid mantle of water, ammonia, and methane “ices” above a small rocky core.',
    discoveries:
      'Voyager 2’s 1986 flyby remains the only spacecraft visit to Uranus, revealing 10 new moons, a tilted off-center magnetic field, and extreme seasonal poles.',
    facts: [
      'Uranus has an axial tilt of 97.77°, causing each pole to experience ~42 Earth years of continuous sunlight followed by 42 years of darkness.',
      'It is the first planet discovered with a telescope (William Herschel, 1781).',
      'Uranus emits almost no excess internal heat compared to the other giant planets.'
    ],
    importantMoons: [],
    hasRings: true,
    ringTilt: true,
    visualRadius: 1.55,
    visualOrbitRadius: 68,
    visualOrbitSpeed: 0.21,
    visualRotationSpeed: -0.68
  },
  {
    id: 'neptune',
    name: 'Neptune',
    classification: 'Ice Giant',
    color: '#4674e8',
    diameterKm: 49244,
    massEarths: 17.15,
    massKg: '1.024 × 10²⁶ kg',
    gravityMs2: 11.15,
    meanDistanceAu: 30.07,
    meanDistanceKm: 4498253000,
    orbitalPeriodDays: 60195,
    orbitalPeriodLabel: '164.8 Earth years',
    orbitalEccentricity: 0.0086,
    axialTiltDeg: 28.32,
    rotationPeriodHours: 16.11,
    rotationPeriodLabel: '16h 06m',
    retrograde: false,
    temperatureC: -200,
    temperatureLabel: '~-200 °C at 1-bar cloud-top level',
    moonsCount: 16,
    moonsLabel: '16 confirmed (including Triton)',
    description:
      'Neptune is the outermost major planet—a deep blue, wind-swept ice giant with supersonic winds reaching over 2,000 km/h.',
    atmosphere:
      'Hydrogen (~80%), helium (~19%), and methane (~1.5%), driven by internal heat that fuels intense storms and high-altitude methane-ice clouds.',
    surface:
      'No solid surface; a supercritical fluid mantle of water, ammonia, and methane surrounding a rocky-metallic core.',
    discoveries:
      'Neptune was the first planet found by mathematical prediction (1846) before being observed through a telescope, based on gravitational perturbations of Uranus.',
    facts: [
      'Neptune completed its first full orbit since its 1846 discovery in 2011.',
      'Its winds are the fastest in the Solar System, exceeding 2,000 km/h.',
      'Its largest moon, Triton, orbits backward (retrograde) and is likely a captured Kuiper Belt object.'
    ],
    importantMoons: ['triton'],
    visualRadius: 1.5,
    visualOrbitRadius: 80,
    visualOrbitSpeed: 0.15,
    visualRotationSpeed: 0.72
  }
];

export function getPlanetById(id) {
  if (id === 'sun') return SUN_DATA;
  return PLANETS.find((p) => p.id === id) || null;
}
