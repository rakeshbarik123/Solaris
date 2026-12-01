/**
 * SOLARIS — Camera & OrbitControls Manager
 */

import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

export class CameraManager {
  constructor(camera, domElement) {
    this.camera = camera;
    this.controls = new OrbitControls(camera, domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.08;
    this.controls.enablePan = true;
    this.controls.minDistance = 2.2;
    this.controls.maxDistance = 240;
    this.controls.rotateSpeed = 0.72;
    this.controls.zoomSpeed = 0.9;
    this.controls.touches = {
      ONE: THREE.TOUCH.ROTATE,
      TWO: THREE.TOUCH.DOLLY_PAN
    };

    this.defaultPos = new THREE.Vector3(0, 42, 92);
    this.defaultTarget = new THREE.Vector3(0, 0, 0);

    this.transitionActive = false;
    this.goalCamPos = new THREE.Vector3();
    this.goalTarget = new THREE.Vector3();

    this.followTarget = null;
    this.lastFollowPos = new THREE.Vector3();

    this.controls.addEventListener('start', () => {
      this.transitionActive = false;
    });

    this.reset(true);
  }

  reset(immediate = false) {
    this.followTarget = null;
    if (immediate) {
      this.camera.position.copy(this.defaultPos);
      this.controls.target.copy(this.defaultTarget);
      this.controls.update();
      this.transitionActive = false;
    } else {
      this.goalCamPos.copy(this.defaultPos);
      this.goalTarget.copy(this.defaultTarget);
      this.transitionActive = true;
    }
  }

  focusOnMesh(mesh, radius = 1, immediate = false) {
    if (!mesh) return;
    const worldPos = new THREE.Vector3();
    mesh.getWorldPosition(worldPos);

    this.followTarget = mesh;
    this.lastFollowPos.copy(worldPos);

    const dist = Math.max(radius * 4.4, 4.2);
    const offset = new THREE.Vector3(dist * 0.75, dist * 0.45, dist);
    this.goalTarget.copy(worldPos);
    this.goalCamPos.copy(worldPos).add(offset);

    if (immediate) {
      this.camera.position.copy(this.goalCamPos);
      this.controls.target.copy(this.goalTarget);
      this.controls.update();
      this.transitionActive = false;
    } else {
      this.transitionActive = true;
    }
  }

  focusOnPoint(targetPos, camPos) {
    this.followTarget = null;
    this.goalTarget.copy(targetPos);
    this.goalCamPos.copy(camPos);
    this.transitionActive = true;
  }

  update(deltaSeconds, reducedMotion = false) {
    if (this.followTarget) {
      const currentPos = new THREE.Vector3();
      this.followTarget.getWorldPosition(currentPos);
      const deltaMove = currentPos.clone().sub(this.lastFollowPos);
      this.camera.position.add(deltaMove);
      this.controls.target.add(deltaMove);
      if (this.transitionActive) {
        this.goalTarget.add(deltaMove);
        this.goalCamPos.add(deltaMove);
      }
      this.lastFollowPos.copy(currentPos);
    }

    if (this.transitionActive) {
      if (reducedMotion) {
        this.camera.position.copy(this.goalCamPos);
        this.controls.target.copy(this.goalTarget);
        this.transitionActive = false;
      } else {
        const lerpAlpha = 1 - Math.exp(-4.5 * Math.min(deltaSeconds, 0.1));
        this.camera.position.lerp(this.goalCamPos, lerpAlpha);
        this.controls.target.lerp(this.goalTarget, lerpAlpha);
        if (
          this.camera.position.distanceTo(this.goalCamPos) < 0.08 &&
          this.controls.target.distanceTo(this.goalTarget) < 0.08
        ) {
          this.transitionActive = false;
        }
      }
    }

    this.controls.update();
  }

  dispose() {
    this.controls.dispose();
  }
}
