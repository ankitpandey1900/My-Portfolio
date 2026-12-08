import * as THREE from 'three';
import { DEFAULT_SOLAR_CONFIG } from '../../scene-manager/scenes/solar-system/solar-system-config';
import { useSolarSystemSimulation } from '../../scene-manager/scenes/solar-system/solar-system-store';
import { PlanetRegistry } from '../../scene-manager/scenes/solar-system/planet/planet-registry';
import { resolvePlanetWorldPosition } from '../../scene-manager/scenes/solar-system/planet/planet-utilities';

/**
 * Resolves a dynamic celestial target into absolute world coordinates.
 */
export class CameraTargetResolver {
  /**
   * Calculates where a planet is (or will be) at a given elapsed time.
   */
  static resolvePlanetPosition(
    planetId: string,
    elapsedSeconds: number,
    timeScale = DEFAULT_SOLAR_CONFIG.timeScale,
    orbitMultiplier = DEFAULT_SOLAR_CONFIG.orbitSpeedMultiplier
  ): THREE.Vector3 {
    const entry = PlanetRegistry.get(planetId);
    if (!entry) {
      return new THREE.Vector3(0, 0, 0);
    }

    return resolvePlanetWorldPosition(entry, elapsedSeconds, timeScale, orbitMultiplier);
  }

  /**
   * Where the planet actually is in the scene right now (falls back to the predicted position).
   * The orbit renderer owns the real position, so tracking it avoids any drift from the math above.
   */
  static resolveLivePosition(scene: THREE.Scene, planetId: string): THREE.Vector3 {
    const node = scene.getObjectByName(`orbit-controlled-orbit-${planetId}`);
    if (node) return node.getWorldPosition(new THREE.Vector3());
    return CameraTargetResolver.resolvePlanetPosition(
      planetId,
      useSolarSystemSimulation.getState().accumulatedTime
    );
  }

  /**
   * Calculates the ideal camera resting position to view a planet.
   */
  static resolveViewingPosition(
    planetPosition: THREE.Vector3,
    planetRadius: number,
    cameraDistance?: number
  ): THREE.Vector3 {
    const distance = cameraDistance ?? planetRadius * 4.2;
    const sunward = planetPosition.clone().negate();

    if (sunward.lengthSq() < 0.001) {
      sunward.set(0, 0, 1);
    } else {
      sunward.normalize();
    }

    const elevated = new THREE.Vector3(sunward.x, sunward.y + 0.12, sunward.z).normalize();

    return planetPosition.clone().add(elevated.multiplyScalar(distance));
  }
}

