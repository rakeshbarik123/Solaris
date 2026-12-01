# SOLARIS — Scientific Data & Asset Sources

## Astronomical Data References

All planetary, solar, and natural satellite measurements in `js/planet-data.js`, `js/moon-data.js`, and `js/encyclopedia-data.js` are grounded in publicly available authoritative astronomy resources:

- **NASA Solar System Exploration**: https://science.nasa.gov/solar-system/
- **NASA Planetary Fact Sheets (NSSDC)**: https://nssdc.gsfc.nasa.gov/planetary/factsheet/
- **IAU Minor Planet & Dwarf Planet Definitions**: International Astronomical Union (2006)

### Measurement Conventions

- **1 Astronomical Unit (AU)**: 149,597,871 km (Earth–Sun mean distance reference).
- **Rotation Periods**: Sidereal rotation periods are distinguished from apparent solar days where they differ significantly (e.g., Mercury and Venus). Retrograde rotations (Venus and Uranus) are explicitly noted.
- **Temperatures**: Solid-planet temperatures note mean values and day/night or polar/equatorial ranges; gas and ice giant temperatures represent approximate values at the 1-bar cloud-top pressure level.

## Textures & Visual Assets

- **Planetary & Ring Textures (`js/textures.js`)**: Generated procedurally on HTML5 Canvas as deterministic `THREE.CanvasTexture` maps (with radial UV mapping for Saturn and Uranus rings). This guarantees zero broken external hotlinks, fast startup, and full compatibility with GitHub Pages and offline environments.
- **SOLARIS Logo (`assets/icons/solaris-logo.svg`)**: Original vector SVG created for SOLARIS.
- **3D Engine**: Three.js (`0.170.0`), loaded via jsDelivr CDN (`https://cdn.jsdelivr.net/npm/three@0.170.0/`).
