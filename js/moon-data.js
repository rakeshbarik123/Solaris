/**
 * SOLARIS — Natural Satellites (Moon Explorer) Data
 * Reference: NASA Solar System Exploration.
 */

export const MOONS = [
  {
    id: 'moon',
    name: 'The Moon (Luna)',
    parentId: 'earth',
    parentName: 'Earth',
    diameterKm: 3474.8,
    orbitalPeriodDays: 27.32,
    orbitalPeriodLabel: '27.32 Earth days (sidereal)',
    composition: 'Silicate rock crust and mantle with a small iron-rich core; dark basaltic maria and bright highland anorthosite.',
    discovery: 'Known since prehistory; first visited by spacecraft (Luna 2, 1959) and humans (Apollo 11, 1969).',
    color: '#c9ccd1',
    description:
      'Earth’s only natural satellite and the fifth-largest moon in the Solar System, tidally locked so the same hemisphere always faces Earth.',
    facts: [
      'The Moon is slowly drifting away from Earth at roughly 3.8 centimeters per year.',
      'Its gravitational pull is the primary driver of Earth’s ocean tides.',
      'Water ice exists inside permanently shadowed craters at the lunar poles.'
    ]
  },
  {
    id: 'phobos',
    name: 'Phobos',
    parentId: 'mars',
    parentName: 'Mars',
    diameterKm: 22.5,
    orbitalPeriodDays: 0.319,
    orbitalPeriodLabel: '7h 39m (faster than Mars rotates)',
    composition: 'Porous carbon-rich rock and dust, likely a captured asteroid or rubble-pile body from Mars’s formation.',
    discovery: 'Discovered by Asaph Hall on August 18, 1877 at the U.S. Naval Observatory.',
    color: '#8f8378',
    description:
      'The larger and innermost of Mars’s two tiny moons, orbiting so close to Mars that it rises in the west and sets in the east.',
    facts: [
      'Phobos orbits only ~6,000 km above the Martian surface—closer to its planet than any other known moon.',
      'Stickney Crater spans ~9 km, nearly half of Phobos’s average diameter.',
      'Tidal forces are slowly pulling Phobos inward; in ~30–50 million years it may break into a ring or impact Mars.'
    ]
  },
  {
    id: 'deimos',
    name: 'Deimos',
    parentId: 'mars',
    parentName: 'Mars',
    diameterKm: 12.4,
    orbitalPeriodDays: 1.263,
    orbitalPeriodLabel: '30h 18m',
    composition: 'Dark, carbonaceous silicate rock blanketed in fine regolith that softens its cratered profile.',
    discovery: 'Discovered by Asaph Hall on August 12, 1877—six days before Phobos.',
    color: '#a3968a',
    description:
      'The smaller, outermost moon of Mars, named after the Greek personification of dread.',
    facts: [
      'Deimos’s escape velocity is only about 5.6 m/s—a strong jump could launch an object off its surface.',
      'Unlike Phobos, Deimos is gradually drifting away from Mars.',
      'From the Martian surface, Deimos appears almost star-like rather than like a full moon.'
    ]
  },
  {
    id: 'io',
    name: 'Io',
    parentId: 'jupiter',
    parentName: 'Jupiter',
    diameterKm: 3643.2,
    orbitalPeriodDays: 1.769,
    orbitalPeriodLabel: '1.77 Earth days',
    composition: 'Silicate rock surrounding a molten iron/iron-sulfide core, coated in colorful sulfur and sulfur dioxide frost.',
    discovery: 'Discovered by Galileo Galilei on January 8, 1610.',
    color: '#e5c85c',
    description:
      'The innermost Galilean moon and the most volcanically active body in the Solar System, heated by relentless tidal flexing from Jupiter.',
    facts: [
      'Io hosts over 400 active volcanoes, some blasting sulfur plumes hundreds of kilometers into space.',
      'Tidal heating from its orbital resonance with Europa and Ganymede keeps its interior molten.',
      'Io’s surface is continuously resurfaced by lava flows, erasing nearly all impact craters.'
    ]
  },
  {
    id: 'europa',
    name: 'Europa',
    parentId: 'jupiter',
    parentName: 'Jupiter',
    diameterKm: 3121.6,
    orbitalPeriodDays: 3.551,
    orbitalPeriodLabel: '3.55 Earth days',
    composition: 'Water-ice crust (~15–25 km thick) overlying a global liquid saltwater ocean and silicate mantle.',
    discovery: 'Discovered by Galileo Galilei in January 1610.',
    color: '#d8ceb8',
    description:
      'A smooth, fractured ice world widely considered one of the premier places in the Solar System to search for extraterrestrial habitability.',
    facts: [
      'Europa’s subsurface ocean may hold roughly twice the liquid water of all Earth’s oceans combined.',
      'Its icy surface has very few craters, indicating a geologically young, active crust.',
      'NASA’s Europa Clipper mission is dedicated to studying its ice shell and subsurface ocean.'
    ]
  },
  {
    id: 'ganymede',
    name: 'Ganymede',
    parentId: 'jupiter',
    parentName: 'Jupiter',
    diameterKm: 5268.2,
    orbitalPeriodDays: 7.155,
    orbitalPeriodLabel: '7.15 Earth days',
    composition: 'Differentiated metallic iron core, silicate mantle, deep subsurface saltwater ocean, and mixed rock/ice crust.',
    discovery: 'Discovered by Galileo Galilei in January 1610.',
    color: '#a89f91',
    description:
      'The largest moon in the Solar System—larger than the planet Mercury—and the only moon known to generate its own intrinsic magnetic field.',
    facts: [
      'Ganymede’s diameter (5,268 km) exceeds Mercury’s (4,879 km).',
      'Its magnetosphere creates faint auroral belts around its polar regions.',
      'Bright grooved terrain contrasts with older, darker, heavily cratered regions.'
    ]
  },
  {
    id: 'callisto',
    name: 'Callisto',
    parentId: 'jupiter',
    parentName: 'Jupiter',
    diameterKm: 4820.6,
    orbitalPeriodDays: 16.689,
    orbitalPeriodLabel: '16.69 Earth days',
    composition: 'Roughly equal mixture of water ice and rocky material, with evidence of a deep subsurface ocean.',
    discovery: 'Discovered by Galileo Galilei in January 1610.',
    color: '#7c756c',
    description:
      'The outermost and most heavily cratered Galilean moon, preserving an ancient surface dating back ~4 billion years.',
    facts: [
      'Callisto is almost the same size as Mercury.',
      'Its giant multi-ring impact basin Valhalla spans roughly 3,800 km across.',
      'Because it orbits outside Jupiter’s harshest radiation belts, Callisto is often studied as a future human staging base.'
    ]
  },
  {
    id: 'titan',
    name: 'Titan',
    parentId: 'saturn',
    parentName: 'Saturn',
    diameterKm: 5149.5,
    orbitalPeriodDays: 15.945,
    orbitalPeriodLabel: '15.95 Earth days',
    composition: 'Water-ice bedrock and organic-rich surface beneath a dense nitrogen-methane atmosphere, plus a subsurface water ocean.',
    discovery: 'Discovered by Christiaan Huygens on March 25, 1655.',
    color: '#dfa654',
    description:
      'Saturn’s largest moon and the only moon in the Solar System with a thick atmosphere and stable liquid lakes and rivers on its surface—composed of liquid methane and ethane.',
    facts: [
      'Titan’s surface atmospheric pressure is ~1.45 times Earth’s.',
      'The Huygens lander touched down on Titan in 2005—the farthest landing from Earth ever achieved.',
      'NASA’s Dragonfly rotorcraft mission is designed to fly across Titan’s organic dunes and craters.'
    ]
  },
  {
    id: 'enceladus',
    name: 'Enceladus',
    parentId: 'saturn',
    parentName: 'Saturn',
    diameterKm: 504.2,
    orbitalPeriodDays: 1.37,
    orbitalPeriodLabel: '1.37 Earth days',
    composition: 'Bright reflective water-ice shell enclosing a global liquid ocean in contact with a rocky core.',
    discovery: 'Discovered by William Herschel on August 28, 1789.',
    color: '#eef5ff',
    description:
      'A small, dazzlingly bright icy moon of Saturn that vents geysers of water vapor, ice grains, and organic molecules from fractures near its south pole.',
    facts: [
      'Enceladus reflects nearly 100% of the sunlight that hits it, making it one of the brightest objects in the Solar System.',
      'Its south polar “tiger stripe” plumes feed Saturn’s diffuse E ring.',
      'Cassini detected molecular hydrogen in the plumes—evidence of hydrothermal activity on its seafloor.'
    ]
  },
  {
    id: 'triton',
    name: 'Triton',
    parentId: 'neptune',
    parentName: 'Neptune',
    diameterKm: 2706.8,
    orbitalPeriodDays: -5.877,
    orbitalPeriodLabel: '5.88 Earth days (retrograde)',
    composition: 'Nitrogen ice, water ice, dry ice, and a rocky-metallic core.',
    discovery: 'Discovered by William Lassell on October 10, 1846—just 17 days after Neptune’s discovery.',
    color: '#c9b8b4',
    description:
      'Neptune’s largest moon and the only large moon in the Solar System with a retrograde orbit, indicating it was likely captured from the Kuiper Belt.',
    facts: [
      'Voyager 2 observed active nitrogen-gas geysers erupting up to 8 km high on Triton’s frigid surface.',
      'Its surface temperature is roughly -235 °C, among the coldest measured in the Solar System.',
      'Triton’s retrograde orbit is slowly decaying due to tidal interactions with Neptune.'
    ]
  }
];
