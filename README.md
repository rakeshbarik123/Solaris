# SOLARIS — Interactive 3D Solar System Explorer

**Explore the Universe. Understand Our Place in It.**

SOLARIS is a client-side, interactive 3D astronomy web application built with HTML5, CSS3, Vanilla ES6+ JavaScript, and Three.js WebGL. Designed as a NASA-inspired scientific visualization platform, it lets students, educators, and space enthusiasts explore all eight planets, major natural satellites, orbital dynamics, relative sizes, and astronomical distances directly in the browser—with zero backend or build step required.

## Features

- **Interactive 3D Solar System Engine**: Real-time WebGL rendering of the Sun, all eight planets with axial tilts and prograde/retrograde rotation, elliptical orbital paths, an instanced Asteroid Belt between Mars and Jupiter, and a multi-brightness starfield.
- **Simulation & Camera Controls**: Play/Pause, Reset simulation, delta-time orbital speed multiplier, orbit/label/belt visibility toggles, smooth camera focus on clicked planets, OrbitControls (drag, zoom, pan, touch), Cinematic Mode, and Fullscreen.
- **Planet Selection & Dedicated Planet Explorer**: Click any planet (or the Sun) in 3D to focus the camera and open its scientific dossier, or browse dedicated 3D planet previews with Prev/Next navigation.
- **Moon Explorer**: Detailed profiles for 10 major natural satellites (The Moon, Phobos, Deimos, Io, Europa, Ganymede, Callisto, Titan, Enceladus, Triton) with parent-planet filtering.
- **Comparison, Size & Distance Tools**:
  - **Planet Comparison**: Side-by-side data cards and dynamic relative-metric bar charts.
  - **Size Comparison Mode**: True-to-scale relative diameters across all eight planets (with optional Sun toggle).
  - **Distance Explorer**: Mean orbital-radius difference calculator in AU, km, and light-minutes, with linear AU scale bars.
- **Space Encyclopedia & Solar System Facts**: Searchable, category-filtered knowledge base (11 categories) and verified planetary records.
- **Guided 10-Stop Tour & Global Search**: Interactive camera-guided tour from the Sun to Neptune, plus instant `/` keyboard-accessible global search.
- **Settings & Persistence**: Dark / Slate themes, Low / Medium / High rendering quality, Reduced Motion, visibility toggles, optional Web Audio UI feedback, and LocalStorage persistence.

## Technology Stack

- HTML5 (semantic landmarks & ARIA)
- CSS3 (responsive grid/flexbox, glassmorphism, mobile bottom sheets)
- Vanilla JavaScript (ES6+ Modules)
- Three.js (`0.170.0` via CDN importmap) & WebGL
- LocalStorage API

## Folder Structure

```text
SOLARIS/
├── index.html
├── README.md
├── LICENSE
├── css/
│   ├── style.css
│   ├── animations.css
│   └── responsive.css
├── js/
│   ├── app.js
│   ├── solar-system.js
│   ├── camera-controls.js
│   ├── simulation.js
│   ├── textures.js
│   ├── planet-data.js
│   ├── moon-data.js
│   ├── encyclopedia-data.js
│   ├── comparison.js
│   ├── search.js
│   ├── tour.js
│   ├── settings.js
│   └── ui.js
├── assets/
│   ├── icons/
│   │   └── solaris-logo.svg
│   └── textures/
└── docs/
    └── SOURCES.md
```

## How to Run Locally

Because SOLARIS uses ES6 modules (`type="module"`), serve the root directory over a local HTTP server:

```bash
# Using Python 3
python -m http.server 8080

# Or using Node.js
npx serve .
```

Then open `http://localhost:8080` in any modern browser.

## How to Deploy to GitHub Pages

1. Create a GitHub repository named `SOLARIS`.
2. Upload the entire project (with `index.html` at the repository root).
3. Open repository **Settings**.
4. Select **Pages**.
5. Under **Build and deployment**, select **Deploy from a branch**.
6. Choose the `main` branch and `/ (root)` directory.
7. Click **Save**.
8. Open the published GitHub Pages URL once deployment completes.

## Asset Sources & Credits

See [docs/SOURCES.md](docs/SOURCES.md) for scientific data references and procedural texture notes.

## Known Limitations

- **Visual Scale Compression**: In the 3D Solar System view, planetary radii and orbital distances are compressed so all eight planets can be viewed together. Use **Size Comparison Mode** and **Distance Explorer** for true-to-scale comparisons.
- **Educational Orbits**: The 3D simulation animates relative orbital periods, eccentricities, and rotation directions rather than computing real-time JPL ephemeris coordinates.
- **CDN Dependency for Three.js**: Three.js is loaded from `cdn.jsdelivr.net` via an ES importmap; if offline or if WebGL is unavailable, SOLARIS displays a graceful fallback while keeping all planetary dossiers, comparisons, and encyclopedia views usable.
