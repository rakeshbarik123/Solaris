/**
 * SOLARIS — Space Encyclopedia & Verified Solar System Facts
 * Reference: NASA Solar System Exploration.
 */

export const ENCYCLOPEDIA_CATEGORIES = [
  'All',
  'The Sun',
  'Terrestrial planets',
  'Gas giants',
  'Ice giants',
  'Natural satellites',
  'Asteroids',
  'Comets',
  'Dwarf planets',
  'Kuiper Belt',
  'Oort Cloud',
  'Space exploration missions'
];

export const ENCYCLOPEDIA_ENTRIES = [
  {
    id: 'enc-sun',
    name: 'The Sun (Solar Core & Corona)',
    category: 'The Sun',
    summary: 'G2V main-sequence star powering the entire Solar System through nuclear fusion.',
    description:
      'Formed roughly 4.6 billion years ago from a collapsing molecular cloud, the Sun converts ~600 million tons of hydrogen into helium every second in its 15-million-°C core. Its magnetic activity drives the 11-year solar cycle, sunspots, and the solar wind that carves out the heliosphere.',
    measurements: 'Diameter: 1,392,700 km | Mass: 1.9885 × 10³⁰ kg | Surface Temp: ~5,500 °C',
    facts: [
      'Contains ~99.86% of the Solar System’s total mass.',
      'Photons generated in the core can take over 100,000 years to reach the photosphere, then just ~8m 20s to reach Earth.'
    ],
    related: ['Mercury', 'Solar Wind', 'Voyager Program'],
    targetId: 'sun'
  },
  {
    id: 'enc-terrestrial',
    name: 'Terrestrial Planets',
    category: 'Terrestrial planets',
    summary: 'Rocky inner worlds: Mercury, Venus, Earth, and Mars.',
    description:
      'Terrestrial (Earth-like) planets orbit inside the Asteroid Belt and are composed primarily of silicate rocks and metallic cores. They have solid surfaces, comparatively high densities, few or no moons, and no ring systems.',
    measurements: 'Orbit range: 0.39 AU to 1.52 AU | Diameters: 4,879 km to 12,742 km',
    facts: [
      'Earth is the largest and densest of the four terrestrial planets (~5.51 g/cm³).',
      'Venus has the densest atmosphere of the terrestrial worlds (~92 bar).'
    ],
    related: ['Mercury', 'Venus', 'Earth', 'Mars'],
    targetId: 'earth'
  },
  {
    id: 'enc-gas-giants',
    name: 'Gas Giants',
    category: 'Gas giants',
    summary: 'Massive hydrogen-helium worlds: Jupiter and Saturn.',
    description:
      'Gas giants formed beyond the Solar System’s frost line, allowing them to accrete massive envelopes of hydrogen and helium around heavy-element cores. Neither Jupiter nor Saturn has a solid surface; pressure compresses hydrogen into an electrically conducting liquid metal.',
    measurements: 'Orbit range: 5.20 AU to 9.58 AU | Combined mass: >412 Earth masses',
    facts: [
      'Both Jupiter and Saturn spin in roughly 10 hours despite their enormous diameters.',
      'Both host extensive moon systems and ring structures.'
    ],
    related: ['Jupiter', 'Saturn', 'Galilean Moons'],
    targetId: 'jupiter'
  },
  {
    id: 'enc-ice-giants',
    name: 'Ice Giants',
    category: 'Ice giants',
    summary: 'Volatile-rich outer worlds: Uranus and Neptune.',
    description:
      'Unlike Jupiter and Saturn, most of the mass of Uranus and Neptune consists of denser “ices”—hot, high-pressure supercritical fluids of water, ammonia, and methane—beneath hydrogen-helium-methane atmospheres.',
    measurements: 'Orbit range: 19.19 AU to 30.07 AU | Diameters: ~49,244–50,724 km',
    facts: [
      'Methane in their upper atmospheres absorbs red sunlight, giving both worlds blue-cyan hues.',
      'Neptune radiates more than twice the energy it receives from the Sun.'
    ],
    related: ['Uranus', 'Neptune', 'Triton'],
    targetId: 'neptune'
  },
  {
    id: 'enc-satellites',
    name: 'Ocean Worlds & Natural Satellites',
    category: 'Natural satellites',
    summary: 'Over 290 known planetary moons, including subsurface-ocean worlds.',
    description:
      'Natural satellites range from tiny captured asteroids like Phobos to planet-sized worlds like Ganymede and Titan. Several icy moons—notably Europa, Enceladus, and Ganymede—harbor liquid water oceans beneath icy crusts.',
    measurements: 'Largest: Ganymede (5,268 km) | Smallest major example: Deimos (12.4 km)',
    facts: [
      'Saturn currently leads the Solar System with 146 confirmed moons.',
      'Titan is the only moon with a dense atmosphere and surface liquid lakes.'
    ],
    related: ['Europa', 'Titan', 'Enceladus', 'The Moon'],
    targetId: 'saturn'
  },
  {
    id: 'enc-asteroids',
    name: 'The Main Asteroid Belt',
    category: 'Asteroids',
    summary: 'Rocky remnants between Mars and Jupiter (~2.1 to 3.3 AU).',
    description:
      'The Asteroid Belt contains millions of rocky and metallic bodies prevented from coalescing into a planet by Jupiter’s strong gravitational resonances. Despite science fiction portrayals, asteroids are separated by vast distances.',
    measurements: 'Location: ~2.1–3.3 AU | Largest asteroid: Vesta (~525 km diameter)',
    facts: [
      'The total mass of the entire Asteroid Belt is estimated at only ~3% of Earth’s Moon.',
      'Ceres, the largest object in the belt (~940 km), is classified as a dwarf planet.'
    ],
    related: ['Mars', 'Jupiter', 'Ceres'],
    targetId: 'mars'
  },
  {
    id: 'enc-comets',
    name: 'Comets',
    category: 'Comets',
    summary: 'Icy remnants from the outer Solar System that grow glowing tails near the Sun.',
    description:
      'Comets are loose collections of water ice, frozen gases, dust, and organic compounds. As a comet approaches the Sun, solar heating sublimates its ices, creating a bright coma and two distinct tails—a dust tail and an ionized gas tail pointing away from the Sun.',
    measurements: 'Nucleus sizes: typically 1–50 km | Famous example: 1P/Halley (~76-year period)',
    facts: [
      'ESA’s Rosetta mission deployed the Philae lander onto Comet 67P/Churyumov-Gerasimenko in 2014.',
      'Short-period comets typically originate in the Kuiper Belt; long-period comets come from the Oort Cloud.'
    ],
    related: ['Kuiper Belt', 'Oort Cloud'],
    targetId: 'neptune'
  },
  {
    id: 'enc-dwarf-planets',
    name: 'Dwarf Planets (Pluto, Ceres, Eris)',
    category: 'Dwarf planets',
    summary: 'Round worlds that orbit the Sun but have not cleared their orbital neighborhood.',
    description:
      'Defined by the International Astronomical Union in 2006, dwarf planets have enough mass for gravity to pull them into a nearly round shape, yet share their orbital zones with other debris. Recognized examples include Pluto, Eris, Haumea, Makemake, and Ceres.',
    measurements: 'Pluto diameter: ~2,377 km | Mean distance: ~39.5 AU',
    facts: [
      'NASA’s New Horizons flyby (2015) revealed nitrogen-ice glaciers and water-ice mountains on Pluto.',
      'Ceres is the only dwarf planet located in the inner Solar System’s Asteroid Belt.'
    ],
    related: ['Kuiper Belt', 'New Horizons'],
    targetId: 'neptune'
  },
  {
    id: 'enc-kuiper',
    name: 'The Kuiper Belt',
    category: 'Kuiper Belt',
    summary: 'Doughnut-shaped ring of icy bodies extending beyond Neptune (~30 to 50 AU).',
    description:
      'Discovered observationally in 1992, the Kuiper Belt is a vast region of frozen remnants left over from the Solar System’s birth. It is home to Pluto, Eris, Haumea, Makemake, and countless smaller icy planetesimals.',
    measurements: 'Span: ~30 AU to ~50 AU from the Sun',
    facts: [
      'After flying past Pluto, New Horizons explored the Kuiper Belt object Arrokoth in 2019.',
      'Neptune’s moon Triton is widely thought to be a captured Kuiper Belt object.'
    ],
    related: ['Neptune', 'Triton', 'Dwarf Planets'],
    targetId: 'neptune'
  },
  {
    id: 'enc-oort',
    name: 'The Oort Cloud',
    category: 'Oort Cloud',
    summary: 'Theoretical spherical shell of icy bodies enveloping the distant Solar System.',
    description:
      'Proposed by Jan Oort in 1950 to explain the origin of long-period comets, the Oort Cloud is thought to surround the Sun in a vast spherical shell from roughly 2,000 AU out to 100,000 AU or more—nearly halfway to the nearest stars.',
    measurements: 'Estimated range: ~2,000 AU to ~100,000+ AU',
    facts: [
      'No spacecraft has yet reached the Oort Cloud; Voyager 1 will take ~300 years just to reach its inner edge.',
      'Passing stars and galactic tides can nudge Oort Cloud objects inward as long-period comets.'
    ],
    related: ['Comets', 'Voyager Program'],
    targetId: 'sun'
  },
  {
    id: 'enc-voyager',
    name: 'Voyager 1 & 2 Grand Tour',
    category: 'Space exploration missions',
    summary: 'Twin 1977 probes that explored the outer planets and entered interstellar space.',
    description:
      'Taking advantage of a rare 176-year alignment of the outer planets, Voyager 1 visited Jupiter and Saturn, while Voyager 2 completed the only Grand Tour of all four giant planets—Jupiter, Saturn, Uranus, and Neptune.',
    measurements: 'Launched: 1977 | Current distance: >135 AU (Voyager 2) and >165 AU (Voyager 1)',
    facts: [
      'Both spacecraft carry the Golden Record—a phonograph disc of Earth’s sounds, music, and greetings.',
      'Voyager 2 remains the only spacecraft ever to visit Uranus and Neptune.'
    ],
    related: ['Jupiter', 'Saturn', 'Uranus', 'Neptune'],
    targetId: 'uranus'
  },
  {
    id: 'enc-jwst',
    name: 'James Webb Space Telescope & Planetary Missions',
    category: 'Space exploration missions',
    summary: 'Modern observatories and robotic explorers studying our Solar System.',
    description:
      'Alongside robotic orbiters and rovers like Juno (Jupiter), Perseverance (Mars), and Europa Clipper, the James Webb Space Telescope observes outer planets, moons, asteroids, and comets in infrared light from the Sun-Earth L2 point.',
    measurements: 'JWST Orbit: ~1.5 million km from Earth at Sun–Earth L2',
    facts: [
      'JWST has captured detailed infrared views of Jupiter’s auroras, Saturn’s rings, and Neptune’s moons.',
      'Cassini-Huygens orbited Saturn for 13 years, transforming our understanding of ocean moons.'
    ],
    related: ['Mars', 'Jupiter', 'Saturn'],
    targetId: 'jupiter'
  }
];

export const SOLAR_SYSTEM_RECORDS = [
  {
    title: 'Hottest Planet Surface',
    value: 'Venus (~464 °C)',
    detail: 'Even though Mercury is closer to the Sun, Venus’s dense CO₂ atmosphere creates a runaway greenhouse effect.'
  },
  {
    title: 'Coldest Planetary Atmosphere',
    value: 'Uranus (down to -224 °C)',
    detail: 'Uranus emits very little internal heat, allowing its upper atmosphere to reach lower minimum temperatures than Neptune.'
  },
  {
    title: 'Largest Planet',
    value: 'Jupiter (139,820 km)',
    detail: 'Roughly 11.2 Earths wide and more than twice as massive as all other Solar System planets combined.'
  },
  {
    title: 'Smallest Planet',
    value: 'Mercury (4,879 km)',
    detail: 'Only about 38% of Earth’s diameter—smaller than Jupiter’s moon Ganymede and Saturn’s moon Titan.'
  },
  {
    title: 'Fastest Planetary Rotation',
    value: 'Jupiter (~9h 55m)',
    detail: 'Despite its colossal size, Jupiter completes one rotation in under 10 hours.'
  },
  {
    title: 'Longest Orbital Period',
    value: 'Neptune (~164.8 Earth years)',
    detail: 'At ~30.07 AU from the Sun, Neptune moves at ~5.4 km/s along a vast outer orbit.'
  },
  {
    title: 'Most Known Moons',
    value: 'Saturn (146 confirmed)',
    detail: 'Closely followed by Jupiter (95 confirmed), including tiny shepherd moons and large ocean worlds.'
  },
  {
    title: 'Tallest Known Volcano',
    value: 'Olympus Mons, Mars (~21.9 km)',
    detail: 'A massive shield volcano nearly three times the elevation of Mount Everest.'
  }
];

export const DAILY_FACTS = [
  'Light from the Sun takes about 8 minutes 20 seconds to reach Earth, but over 4 hours to reach Neptune.',
  'Saturn’s average density (0.687 g/cm³) is lower than liquid water—the only planet in our Solar System less dense than water.',
  'On Mercury, one solar day (sunrise to sunrise) lasts ~176 Earth days—twice as long as Mercury’s 88-day year.',
  'Venus rotates backward (retrograde) so slowly that its sidereal day (243 Earth days) is longer than its year (224.7 Earth days).',
  'Jupiter’s moon Ganymede (5,268 km) is larger than the planet Mercury and generates its own magnetic field.',
  'Enceladus vents water-vapor plumes from a subsurface saltwater ocean beneath its bright icy crust.',
  'Uranus spins on its side at a 97.8° tilt, giving each pole ~42 Earth years of continuous sunlight followed by 42 years of night.'
];
