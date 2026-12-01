/**
 * SOLARIS — Three.js 3D Solar System Engine
 */

import * as THREE from 'three';
import { PLANETS, SUN_DATA } from './planet-data.js';
import {
  getPlanetTexture,
  getPlanetBumpTexture,
  getRingTexture,
  getSunGlowTexture,
  getAtmosphereGlowTexture
} from './textures.js';
import { CameraManager } from './camera-controls.js';

const QUALITY_PRESETS = {
  low: { maxDpr: 1.0, segments: 24, asteroids: 400, stars: 1200 },
  medium: { maxDpr: 1.5, segments: 40, asteroids: 850, stars: 2600 },
  high: { maxDpr: 2.0, segments: 64, asteroids: 1500, stars: 4500 }
};

export class SolarSystemEngine {
  constructor(canvas, labelsContainer, simState, callbacks = {}) {
    this.canvas = canvas;
    this.labelsContainer = labelsContainer;
    this.simState = simState;
    this.onSelectBody = callbacks.onSelectBody || (() => {});
    this.onError = callbacks.onError || (() => {});

    this.scene = null;
    this.camera = null;
    this.renderer = null;
    this.cameraManager = null;

    this.sunMesh = null;
    this.planetEntries = [];
    this.hitTargets = [];
    this.orbitLines = [];
    this.asteroidMesh = null;
    this.starfield = null;
    this.selectionRing = null;
    this.selectedId = null;

    this.raycaster = new THREE.Raycaster();
    this.pointer = new THREE.Vector2();
    this.pointerDownPos = { x: 0, y: 0 };

    this.labelElements = new Map();
    this.clock = new THREE.Clock();
    this.animFrameId = null;
    this.isDisposed = false;
    this.isTabVisible = true;
  }

  init() {
    const width = window.innerWidth;
    const height = window.innerHeight;

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(48, width / height, 0.1, 1000);

    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      antialias: this.simState.quality !== 'low',
      powerPreference: 'high-performance'
    });
    this.renderer.setSize(width, height);
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.08;
    this.applyQualityPixelRatio();

    this.cameraManager = new CameraManager(this.camera, this.canvas);

    this._buildLighting();
    this._buildStarfield();
    this._buildSun();
    this._buildPlanets();
    this._buildAsteroidBelt();
    this._buildSelectionRing();
    this._bindEvents();

    this.syncVisibility();
    this.clock.start();
    this._animate();
  }

  applyQualityPixelRatio() {
    if (!this.renderer) return;
    const preset = QUALITY_PRESETS[this.simState.quality] || QUALITY_PRESETS.medium;
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, preset.maxDpr));
  }

  setQuality(quality) {
    this.simState.quality = quality;
    this.applyQualityPixelRatio();
    // Rebuild starfield & asteroid belt to match quality
    if (this.starfield) {
      this.scene.remove(this.starfield);
      this.starfield.geometry.dispose();
      this.starfield.material.dispose();
      this._buildStarfield();
    }
    if (this.asteroidMesh) {
      this.scene.remove(this.asteroidMesh);
      this.asteroidMesh.geometry.dispose();
      this.asteroidMesh.material.dispose();
      this._buildAsteroidBelt();
    }
    this.syncVisibility();
  }

  _buildLighting() {
    const ambient = new THREE.AmbientLight('#7a9ad0', 0.2);
    this.scene.add(ambient);

    const hemi = new THREE.HemisphereLight('#b8d2ff', '#070b18', 0.2);
    this.scene.add(hemi);

    const sunLight = new THREE.PointLight('#fff0d4', 3.8, 0, 0.08);
    sunLight.position.set(0, 0, 0);
    this.scene.add(sunLight);
  }

  _buildStarfield() {
    const preset = QUALITY_PRESETS[this.simState.quality] || QUALITY_PRESETS.medium;
    const count = preset.stars;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      const r = 190 + Math.random() * 260;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);

      const brightness = 0.45 + Math.random() * 0.55;
      const tint = Math.random();
      colors[i * 3] = tint > 0.85 ? brightness * 0.85 : brightness;
      colors[i * 3 + 1] = brightness * 0.95;
      colors[i * 3 + 2] = tint < 0.2 ? brightness * 0.85 : brightness;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const mat = new THREE.PointsMaterial({
      size: 0.75,
      vertexColors: true,
      transparent: true,
      opacity: 0.88,
      sizeAttenuation: true
    });

    this.starfield = new THREE.Points(geo, mat);
    this.scene.add(this.starfield);
  }

  _buildSun() {
    const preset = QUALITY_PRESETS[this.simState.quality] || QUALITY_PRESETS.medium;
    const geo = new THREE.SphereGeometry(SUN_DATA.visualRadius, preset.segments, preset.segments);
    const mat = new THREE.MeshBasicMaterial({
      map: getPlanetTexture('sun')
    });
    this.sunMesh = new THREE.Mesh(geo, mat);
    this.sunMesh.userData = { bodyId: 'sun', radius: SUN_DATA.visualRadius };
    this.scene.add(this.sunMesh);

    const glowMat = new THREE.SpriteMaterial({
      map: getSunGlowTexture(),
      color: '#ffba5c',
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const glowSprite = new THREE.Sprite(glowMat);
    glowSprite.scale.set(SUN_DATA.visualRadius * 3.6, SUN_DATA.visualRadius * 3.6, 1);
    this.sunMesh.add(glowSprite);

    const outerCoronaMat = new THREE.SpriteMaterial({
      map: getSunGlowTexture(),
      color: '#ff8a30',
      transparent: true,
      opacity: 0.35,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const outerCorona = new THREE.Sprite(outerCoronaMat);
    outerCorona.scale.set(SUN_DATA.visualRadius * 5.6, SUN_DATA.visualRadius * 5.6, 1);
    this.sunMesh.add(outerCorona);

    this._createLabel('sun', 'Sun', this.sunMesh, SUN_DATA.visualRadius);
  }

  _buildPlanets() {
    const preset = QUALITY_PRESETS[this.simState.quality] || QUALITY_PRESETS.medium;

    PLANETS.forEach((planet, idx) => {
      // Elliptical orbit guide
      const curvePoints = [];
      const segments = 128;
      const a = planet.visualOrbitRadius;
      const e = Math.min(planet.orbitalEccentricity, 0.21);
      const b = a * Math.sqrt(1 - e * e);

      for (let i = 0; i <= segments; i++) {
        const theta = (i / segments) * Math.PI * 2;
        curvePoints.push(new THREE.Vector3(Math.cos(theta) * a - a * e, 0, Math.sin(theta) * b));
      }
      const orbitGeo = new THREE.BufferGeometry().setFromPoints(curvePoints);
      const orbitMat = new THREE.LineBasicMaterial({
        color: '#64b5ff',
        transparent: true,
        opacity: 0.2
      });
      const orbitLine = new THREE.LineLoop(orbitGeo, orbitMat);
      orbitLine.userData = { planetId: planet.id };
      this.scene.add(orbitLine);
      this.orbitLines.push(orbitLine);

      // Planet pivot & mesh
      const pivot = new THREE.Group();
      const tiltRad = THREE.MathUtils.degToRad(planet.axialTiltDeg || 0);
      const geo = new THREE.SphereGeometry(planet.visualRadius, preset.segments, preset.segments);
      const bumpMap = getPlanetBumpTexture(planet.id);
      const mat = new THREE.MeshStandardMaterial({
        map: getPlanetTexture(planet.id),
        bumpMap: bumpMap || null,
        bumpScale: bumpMap ? 0.04 : 0,
        roughness: planet.id === 'earth' ? 0.52 : 0.78,
        metalness: 0.04
      });

      const mesh = new THREE.Mesh(geo, mat);
      mesh.rotation.z = tiltRad;
      mesh.userData = { bodyId: planet.id, radius: planet.visualRadius };
      pivot.add(mesh);

      // Expanded invisible touch hit-target for small inner planets
      if (planet.visualRadius < 1.3) {
        const hitGeo = new THREE.SphereGeometry(Math.max(planet.visualRadius * 1.55, 1.4), 12, 12);
        const hitMat = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false });
        const hitMesh = new THREE.Mesh(hitGeo, hitMat);
        hitMesh.userData = { bodyId: planet.id, radius: planet.visualRadius };
        pivot.add(hitMesh);
        this.hitTargets.push(hitMesh);
      }

      // Subtle atmospheric rim halo for worlds with atmospheres
      const atmoColors = {
        venus: '235, 200, 130',
        earth: '100, 181, 255',
        jupiter: '225, 180, 130',
        saturn: '230, 205, 155',
        uranus: '140, 220, 235',
        neptune: '80, 135, 255'
      };
      if (atmoColors[planet.id]) {
        const atmoSprite = new THREE.Sprite(
          new THREE.SpriteMaterial({
            map: getAtmosphereGlowTexture(atmoColors[planet.id]),
            transparent: true,
            opacity: 0.65,
            blending: THREE.AdditiveBlending,
            depthWrite: false
          })
        );
        const haloScale = planet.visualRadius * 2.55;
        atmoSprite.scale.set(haloScale, haloScale, 1);
        pivot.add(atmoSprite);
      }

      // Rings for Saturn and Uranus
      if (planet.hasRings) {
        const innerR = planet.visualRadius * (planet.id === 'saturn' ? 1.32 : 1.38);
        const outerR = planet.visualRadius * (planet.id === 'saturn' ? 2.38 : 1.85);
        const ringGeo = new THREE.RingGeometry(innerR, outerR, 64);
        // Map UVs radially so gradient texture aligns concentrically
        const pos = ringGeo.attributes.position;
        const uv = ringGeo.attributes.uv;
        const v3 = new THREE.Vector3();
        for (let i = 0; i < pos.count; i++) {
          v3.fromBufferAttribute(pos, i);
          const dist = v3.length();
          uv.setXY(i, (dist - innerR) / (outerR - innerR), 0.5);
        }
        const ringMat = new THREE.MeshStandardMaterial({
          map: getRingTexture(planet.id),
          side: THREE.DoubleSide,
          transparent: true,
          opacity: planet.id === 'saturn' ? 0.92 : 0.55,
          roughness: 0.85,
          depthWrite: false
        });
        const ringMesh = new THREE.Mesh(ringGeo, ringMat);
        ringMesh.rotation.x = Math.PI / 2;
        mesh.add(ringMesh);
      }

      this.scene.add(pivot);

      const initialAngle = idx * 0.85 + 0.4;
      this.planetEntries.push({
        data: planet,
        pivot,
        mesh,
        a,
        b,
        e,
        initialAngle
      });

      this._updatePlanetPosition(this.planetEntries[this.planetEntries.length - 1], 0);
      this._createLabel(planet.id, planet.name, mesh, planet.visualRadius);
    });
  }

  _buildAsteroidBelt() {
    const preset = QUALITY_PRESETS[this.simState.quality] || QUALITY_PRESETS.medium;
    const count = preset.asteroids;
    const geo = new THREE.DodecahedronGeometry(0.11, 0);
    const mat = new THREE.MeshStandardMaterial({
      color: '#8f897f',
      roughness: 0.9,
      metalness: 0.08
    });

    this.asteroidMesh = new THREE.InstancedMesh(geo, mat, count);
    const dummy = new THREE.Object3D();

    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = 31.5 + Math.random() * 5.2;
      const y = (Math.random() - 0.5) * 1.4;
      dummy.position.set(Math.cos(angle) * radius, y, Math.sin(angle) * radius);
      dummy.rotation.set(Math.random() * 3, Math.random() * 3, Math.random() * 3);
      const scale = 0.5 + Math.random() * 1.35;
      dummy.scale.set(scale, scale * (0.7 + Math.random() * 0.5), scale);
      dummy.updateMatrix();
      this.asteroidMesh.setMatrixAt(i, dummy.matrix);
    }

    this.asteroidMesh.instanceMatrix.needsUpdate = true;
    this.scene.add(this.asteroidMesh);
  }

  _buildSelectionRing() {
    const geo = new THREE.RingGeometry(1.42, 1.48, 64);
    const mat = new THREE.MeshBasicMaterial({
      color: '#64b5ff',
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.45
    });
    this.selectionRing = new THREE.Mesh(geo, mat);
    this.selectionRing.rotation.x = Math.PI / 2;
    this.selectionRing.visible = false;
    this.scene.add(this.selectionRing);
  }

  _createLabel(id, text, targetMesh, radius) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'planet-3d-label';
    btn.textContent = text;
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      this.selectBody(id);
    });
    this.labelsContainer.appendChild(btn);
    this.labelElements.set(id, { el: btn, mesh: targetMesh, radius });
  }

  _updatePlanetPosition(entry, elapsedSimTime) {
    const angle = entry.initialAngle + elapsedSimTime * entry.data.visualOrbitSpeed;
    const x = Math.cos(angle) * entry.a - entry.a * entry.e;
    const z = Math.sin(angle) * entry.b;
    entry.pivot.position.set(x, 0, z);
  }

  selectBody(id) {
    this.selectedId = id;
    let targetMesh = null;
    let radius = 1;

    if (id === 'sun') {
      targetMesh = this.sunMesh;
      radius = SUN_DATA.visualRadius;
    } else {
      const entry = this.planetEntries.find((p) => p.data.id === id);
      if (entry) {
        targetMesh = entry.mesh;
        radius = entry.data.visualRadius;
      }
    }

    if (targetMesh) {
      this.cameraManager.focusOnMesh(targetMesh, radius, this.simState.reducedMotion);
      this.selectionRing.visible = true;
      const ringMult = id === 'saturn' ? 1.85 : id === 'uranus' ? 1.45 : 1.05;
      const ringScale = radius * ringMult;
      this.selectionRing.scale.set(ringScale, ringScale, ringScale);
    }

    this.labelElements.forEach((item, key) => {
      item.el.classList.toggle('selected', key === id);
    });
    this.orbitLines.forEach((line) => {
      line.material.opacity = line.userData.planetId === id ? 0.62 : 0.2;
    });

    this.onSelectBody(id);
  }

  focusAsteroidBelt() {
    this.selectedId = null;
    this.selectionRing.visible = false;
    this.cameraManager.focusOnPoint(new THREE.Vector3(34, 0, 0), new THREE.Vector3(44, 14, 24));
  }

  clearSelection() {
    this.selectedId = null;
    this.selectionRing.visible = false;
    this.labelElements.forEach((item) => item.el.classList.remove('selected'));
    this.orbitLines.forEach((line) => {
      line.material.opacity = 0.2;
    });
  }

  resetCamera() {
    this.clearSelection();
    this.cameraManager.reset(this.simState.reducedMotion);
  }

  resetSimulation() {
    this.simState.reset();
    this.planetEntries.forEach((entry) => this._updatePlanetPosition(entry, 0));
  }

  syncVisibility() {
    this.orbitLines.forEach((line) => {
      line.visible = this.simState.showOrbits;
    });
    if (this.asteroidMesh) {
      this.asteroidMesh.visible = this.simState.showAsteroids;
    }
    if (this.starfield) {
      this.starfield.visible = this.simState.showStarfield;
    }
    this.labelsContainer.style.display = this.simState.showLabels ? 'block' : 'none';
  }

  _bindEvents() {
    this._onResize = () => {
      if (!this.renderer || !this.camera) return;
      const w = window.innerWidth;
      const h = window.innerHeight;
      this.camera.aspect = w / h;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(w, h);
    };

    this._onPointerDown = (e) => {
      this.pointerDownPos = { x: e.clientX, y: e.clientY };
    };

    this._onPointerUp = (e) => {
      const dx = e.clientX - this.pointerDownPos.x;
      const dy = e.clientY - this.pointerDownPos.y;
      const tapTolerance = e.pointerType === 'touch' ? 12 : 6;
      if (Math.hypot(dx, dy) > tapTolerance) return; // Dragged, not tapped

      const rect = this.canvas.getBoundingClientRect();
      this.pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      this.pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      this.raycaster.setFromCamera(this.pointer, this.camera);
      const pickables = [this.sunMesh, ...this.planetEntries.map((p) => p.mesh), ...this.hitTargets];
      const hits = this.raycaster.intersectObjects(pickables, false);
      if (hits.length > 0) {
        const hitId = hits[0].object.userData.bodyId;
        if (hitId) this.selectBody(hitId);
      }
    };

    this._onVisibility = () => {
      this.isTabVisible = document.visibilityState === 'visible';
      if (this.isTabVisible) this.clock.getDelta();
    };

    window.addEventListener('resize', this._onResize);
    this.canvas.addEventListener('pointerdown', this._onPointerDown);
    this.canvas.addEventListener('pointerup', this._onPointerUp);
    document.addEventListener('visibilitychange', this._onVisibility);
  }

  _updateLabels() {
    if (!this.simState.showLabels) return;
    const width = window.innerWidth;
    const height = window.innerHeight;
    const tempV = new THREE.Vector3();

    this.labelElements.forEach(({ el, mesh, radius }) => {
      mesh.getWorldPosition(tempV);
      tempV.y += radius * 1.15;
      tempV.project(this.camera);

      if (tempV.z > 1) {
        el.style.display = 'none';
      } else {
        const x = (tempV.x * 0.5 + 0.5) * width;
        const y = (-tempV.y * 0.5 + 0.5) * height;
        el.style.display = 'block';
        el.style.left = `${x}px`;
        el.style.top = `${y}px`;
      }
    });
  }

  _animate = () => {
    if (this.isDisposed) return;
    this.animFrameId = requestAnimationFrame(this._animate);
    if (!this.isTabVisible) return;

    const delta = this.clock.getDelta();
    const simDelta = this.simState.step(delta);

    if (simDelta > 0) {
      if (this.sunMesh) {
        this.sunMesh.rotation.y += simDelta * 0.08;
      }
      this.planetEntries.forEach((entry) => {
        this._updatePlanetPosition(entry, this.simState.elapsedSimTime);
        entry.mesh.rotation.y += simDelta * entry.data.visualRotationSpeed * 1.2;
      });
      if (this.asteroidMesh && this.simState.showAsteroids) {
        this.asteroidMesh.rotation.y += simDelta * 0.04;
      }
    }

    if (this.selectionRing && this.selectionRing.visible && this.selectedId) {
      const target =
        this.selectedId === 'sun'
          ? this.sunMesh
          : this.planetEntries.find((p) => p.data.id === this.selectedId)?.mesh;
      if (target) {
        target.getWorldPosition(this.selectionRing.position);
      }
    }

    this.cameraManager.update(delta, this.simState.reducedMotion);
    this._updateLabels();
    this.renderer.render(this.scene, this.camera);
  };

  dispose() {
    this.isDisposed = true;
    if (this.animFrameId) cancelAnimationFrame(this.animFrameId);
    window.removeEventListener('resize', this._onResize);
    this.canvas.removeEventListener('pointerdown', this._onPointerDown);
    this.canvas.removeEventListener('pointerup', this._onPointerUp);
    document.removeEventListener('visibilitychange', this._onVisibility);
    if (this.cameraManager) this.cameraManager.dispose();
    if (this.renderer) this.renderer.dispose();
  }
}
