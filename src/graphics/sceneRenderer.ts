import {
  CharacterAppearance,
  EquippedWardrobe,
  FishingPhase,
  LocationId,
  TimeOfDay,
  WeatherType,
} from '../types/game';
import { drawChibiCharacter } from './pixelSprites';

export interface SceneParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  color: string;
  size: number;
  gravity: number;
}

export interface WaterRipple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
}

export interface UnderwaterFishShadow {
  x: number;
  y: number;
  vx: number;
  size: number;
  depth: number;
  attracted: boolean;
  wobblePhase: number;
}

export interface Firefly {
  x: number;
  y: number;
  phase: number;
  speed: number;
}

export interface Raindrop {
  x: number;
  y: number;
  speed: number;
  length: number;
}

export interface SceneState {
  location: LocationId;
  timeOfDay: TimeOfDay;
  nextTimeOfDay: TimeOfDay;
  timeBlend: number; // 0..1 smooth blend toward nextTimeOfDay
  weather: WeatherType;
  rainIntensity: number; // 0..1 smooth transition
  phase: FishingPhase;
  appearance: CharacterAppearance;
  wardrobe: EquippedWardrobe;
  rodColor: string;
  bobberX: number;
  bobberY: number;
  castProgress: number; // 0..1 during casting
  particles: SceneParticle[];
  ripples: WaterRipple[];
  shadows: UnderwaterFishShadow[];
  fireflies: Firefly[];
  raindrops: Raindrop[];
  timeSec: number;
}

interface SkyPalette {
  top: [number, number, number];
  mid: [number, number, number];
  horizon: [number, number, number];
  waterTop: [number, number, number];
  waterBottom: [number, number, number];
  hillFar: [number, number, number];
  hillNear: [number, number, number];
  celestial: [number, number, number];
}

const LOCATION_PALETTES: Record<LocationId, Record<TimeOfDay, SkyPalette>> = {
  lake: {
    morning: {
      top: [115, 178, 214],
      mid: [173, 214, 224],
      horizon: [247, 218, 176],
      waterTop: [77, 152, 150],
      waterBottom: [35, 84, 92],
      hillFar: [95, 140, 128],
      hillNear: [56, 102, 76],
      celestial: [255, 241, 184],
    },
    sunset: {
      top: [69, 64, 117],
      mid: [189, 102, 102],
      horizon: [247, 175, 104],
      waterTop: [122, 92, 105],
      waterBottom: [42, 46, 74],
      hillFar: [74, 58, 84],
      hillNear: [44, 52, 54],
      celestial: [255, 186, 102],
    },
    night: {
      top: [18, 24, 54],
      mid: [30, 44, 84],
      horizon: [49, 70, 107],
      waterTop: [27, 50, 77],
      waterBottom: [12, 24, 44],
      hillFar: [24, 38, 61],
      hillNear: [16, 33, 41],
      celestial: [236, 244, 255],
    },
  },
  river: {
    morning: {
      top: [98, 166, 214],
      mid: [161, 207, 232],
      horizon: [227, 237, 225],
      waterTop: [62, 139, 173],
      waterBottom: [28, 72, 107],
      hillFar: [78, 117, 130],
      hillNear: [42, 82, 74],
      celestial: [255, 244, 196],
    },
    sunset: {
      top: [58, 66, 112],
      mid: [173, 105, 114],
      horizon: [245, 169, 118],
      waterTop: [96, 101, 133],
      waterBottom: [35, 48, 79],
      hillFar: [64, 62, 92],
      hillNear: [33, 49, 56],
      celestial: [255, 178, 105],
    },
    night: {
      top: [14, 22, 48],
      mid: [27, 46, 82],
      horizon: [44, 72, 105],
      waterTop: [24, 52, 82],
      waterBottom: [11, 24, 46],
      hillFar: [20, 36, 59],
      hillNear: [14, 31, 41],
      celestial: [235, 245, 255],
    },
  },
  coral: {
    morning: {
      top: [72, 176, 224],
      mid: [135, 216, 235],
      horizon: [242, 235, 194],
      waterTop: [46, 189, 191],
      waterBottom: [18, 105, 128],
      hillFar: [86, 163, 152],
      hillNear: [204, 176, 118],
      celestial: [255, 245, 173],
    },
    sunset: {
      top: [79, 57, 122],
      mid: [219, 107, 114],
      horizon: [255, 191, 107],
      waterTop: [140, 122, 138],
      waterBottom: [32, 68, 94],
      hillFar: [99, 64, 97],
      hillNear: [115, 76, 67],
      celestial: [255, 173, 97],
    },
    night: {
      top: [17, 25, 61],
      mid: [30, 50, 94],
      horizon: [46, 87, 120],
      waterTop: [24, 79, 99],
      waterBottom: [11, 37, 56],
      hillFar: [23, 47, 71],
      hillNear: [28, 52, 64],
      celestial: [240, 246, 255],
    },
  },
  deepsea: {
    morning: {
      top: [74, 108, 145],
      mid: [125, 156, 184],
      horizon: [191, 208, 219],
      waterTop: [48, 86, 125],
      waterBottom: [19, 38, 69],
      hillFar: [64, 88, 115],
      hillNear: [46, 62, 82],
      celestial: [245, 239, 210],
    },
    sunset: {
      top: [40, 44, 84],
      mid: [122, 74, 105],
      horizon: [214, 134, 107],
      waterTop: [62, 65, 105],
      waterBottom: [18, 25, 54],
      hillFar: [48, 45, 74],
      hillNear: [31, 34, 54],
      celestial: [252, 165, 106],
    },
    night: {
      top: [10, 14, 33],
      mid: [18, 27, 59],
      horizon: [33, 47, 84],
      waterTop: [18, 34, 66],
      waterBottom: [7, 13, 31],
      hillFar: [16, 24, 46],
      hillNear: [11, 17, 33],
      celestial: [230, 242, 255],
    },
  },
};

export function getSceneBackdropColor(
  location: LocationId,
  timeOfDay: TimeOfDay
): string {
  const p = LOCATION_PALETTES[location][timeOfDay];
  return `rgb(${p.waterBottom[0]},${p.waterBottom[1]},${p.waterBottom[2]})`;
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function lerpRGB(
  c1: [number, number, number],
  c2: [number, number, number],
  t: number
): [number, number, number] {
  return [
    Math.round(lerp(c1[0], c2[0], t)),
    Math.round(lerp(c1[1], c2[1], t)),
    Math.round(lerp(c1[2], c2[2], t)),
  ];
}

function rgbStr(c: [number, number, number], alpha = 1): string {
  return alpha >= 1
    ? `rgb(${c[0]},${c[1]},${c[2]})`
    : `rgba(${c[0]},${c[1]},${c[2]},${alpha.toFixed(2)})`;
}

function dimForRain(
  c: [number, number, number],
  rain: number
): [number, number, number] {
  if (rain <= 0.01) return c;
  const avg = (c[0] + c[1] + c[2]) / 3;
  return [
    Math.round(lerp(c[0], avg * 0.72 + 12, rain * 0.55)),
    Math.round(lerp(c[1], avg * 0.76 + 16, rain * 0.55)),
    Math.round(lerp(c[2], avg * 0.85 + 24, rain * 0.55)),
  ];
}

export function createInitialSceneEntities(vw: number, vh: number) {
  const waterY = Math.floor(vh * 0.56);

  const shadows: UnderwaterFishShadow[] = Array.from({ length: 5 }, (_, i) => ({
    x: 30 + Math.random() * (vw - 60),
    y: waterY + 14 + (i * (vh - waterY - 24)) / 5 + Math.random() * 6,
    vx: (Math.random() > 0.5 ? 1 : -1) * (5 + Math.random() * 7),
    size: 7 + Math.floor(Math.random() * 8),
    depth: 0.35 + (i / 5) * 0.55,
    attracted: false,
    wobblePhase: Math.random() * Math.PI * 2,
  }));

  const fireflies: Firefly[] = Array.from({ length: 14 }, () => ({
    x: Math.random() * vw,
    y: waterY - 32 + Math.random() * 44,
    phase: Math.random() * Math.PI * 2,
    speed: 0.5 + Math.random() * 0.9,
  }));

  const raindrops: Raindrop[] = Array.from({ length: 55 }, () => ({
    x: Math.random() * vw,
    y: Math.random() * vh,
    speed: 95 + Math.random() * 55,
    length: 4 + Math.floor(Math.random() * 4),
  }));

  return { shadows, fireflies, raindrops };
}

export function spawnSplashParticles(
  particles: SceneParticle[],
  ripples: WaterRipple[],
  x: number,
  y: number,
  count = 10,
  sparkle = false
) {
  ripples.push({ x, y, radius: 2, maxRadius: sparkle ? 24 : 16, alpha: 0.9 });
  for (let i = 0; i < count; i++) {
    const angle = -Math.PI * 0.15 - Math.random() * Math.PI * 0.7;
    const speed = sparkle ? 22 + Math.random() * 38 : 16 + Math.random() * 26;
    particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 0,
      maxLife: sparkle ? 0.75 + Math.random() * 0.5 : 0.45 + Math.random() * 0.3,
      color: sparkle
        ? i % 3 === 0
          ? '#fff380'
          : i % 3 === 1
            ? '#7ef7e6'
            : '#ffffff'
        : i % 2 === 0
          ? '#e8f8ff'
          : '#a8dcf0',
      size: sparkle && i % 3 === 0 ? 2 : 1,
      gravity: sparkle ? 30 : 75,
    });
  }
}

export function updateSceneSimulation(
  state: SceneState,
  dt: number,
  vw: number,
  vh: number
) {
  state.timeSec += dt;
  const waterY = Math.floor(vh * 0.56);

  // Smooth rain intensity
  const targetRain = state.weather === 'rain' ? 1 : 0;
  state.rainIntensity += (targetRain - state.rainIntensity) * Math.min(1, dt * 1.4);

  // Update underwater fish shadows
  for (const fish of state.shadows) {
    fish.wobblePhase += dt * 3.2;

    if (
      (state.phase === 'waiting' || state.phase === 'bite') &&
      fish.attracted
    ) {
      // Swim curiously toward the bobber!
      const targetX = state.bobberX - 2;
      const targetY = Math.min(vh - 10, state.bobberY + 10);
      const dx = targetX - fish.x;
      const dy = targetY - fish.y;
      const dist = Math.hypot(dx, dy);
      if (dist > 3) {
        fish.vx = (dx / dist) * 16;
        fish.x += fish.vx * dt;
        fish.y += (dy / dist) * 12 * dt;
      }
    } else {
      fish.x += fish.vx * dt;
      fish.y += Math.sin(fish.wobblePhase) * 2 * dt;
      if (fish.x < -16) {
        fish.x = vw + 12;
        fish.vx = -(5 + Math.random() * 8);
      } else if (fish.x > vw + 16) {
        fish.x = -12;
        fish.vx = 5 + Math.random() * 8;
      }
      fish.y = Math.max(waterY + 10, Math.min(vh - 8, fish.y));
    }
  }

  // Update ripples
  for (let i = state.ripples.length - 1; i >= 0; i--) {
    const r = state.ripples[i];
    r.radius += dt * 14;
    r.alpha = Math.max(0, 1 - r.radius / r.maxRadius);
    if (r.radius >= r.maxRadius) {
      state.ripples.splice(i, 1);
    }
  }

  // Periodic subtle ripple around bobber while waiting
  if (state.phase === 'waiting' && Math.random() < dt * 1.1) {
    state.ripples.push({
      x: state.bobberX,
      y: state.bobberY + 1,
      radius: 2,
      maxRadius: 11,
      alpha: 0.65,
    });
  } else if (state.phase === 'bite' && Math.random() < dt * 7) {
    state.ripples.push({
      x: state.bobberX,
      y: state.bobberY + 1,
      radius: 2,
      maxRadius: 15,
      alpha: 0.9,
    });
  } else if (state.phase === 'minigame' && Math.random() < dt * 6) {
    spawnSplashParticles(state.particles, state.ripples, state.bobberX, state.bobberY, 3, false);
  }

  // Update raindrops & rain water ripples
  if (state.rainIntensity > 0.05) {
    for (const drop of state.raindrops) {
      drop.x -= dt * 24;
      drop.y += drop.speed * dt;
      if (drop.y > waterY + Math.random() * (vh - waterY)) {
        if (Math.random() < 0.25 * state.rainIntensity) {
          state.ripples.push({
            x: drop.x,
            y: Math.max(waterY + 2, drop.y),
            radius: 1,
            maxRadius: 6 + Math.random() * 4,
            alpha: 0.45 * state.rainIntensity,
          });
        }
        drop.x = Math.random() * (vw + 30);
        drop.y = -Math.random() * 20;
      }
    }
  }

  // Update particles
  for (let i = state.particles.length - 1; i >= 0; i--) {
    const pt = state.particles[i];
    pt.life += dt;
    pt.vy += pt.gravity * dt;
    pt.x += pt.vx * dt;
    pt.y += pt.vy * dt;
    if (pt.life >= pt.maxLife) {
      state.particles.splice(i, 1);
    }
  }
}

export function renderGameScene(
  ctx: CanvasRenderingContext2D,
  state: SceneState,
  vw: number,
  vh: number
) {
  ctx.imageSmoothingEnabled = false;
  const waterY = Math.floor(vh * 0.56);
  const t = state.timeSec;

  const p1 = LOCATION_PALETTES[state.location][state.timeOfDay];
  const p2 = LOCATION_PALETTES[state.location][state.nextTimeOfDay];
  const b = state.timeBlend;

  const skyTop = dimForRain(lerpRGB(p1.top, p2.top, b), state.rainIntensity);
  const skyMid = dimForRain(lerpRGB(p1.mid, p2.mid, b), state.rainIntensity);
  const skyHorizon = dimForRain(lerpRGB(p1.horizon, p2.horizon, b), state.rainIntensity);
  const waterTop = dimForRain(lerpRGB(p1.waterTop, p2.waterTop, b), state.rainIntensity);
  const waterBottom = dimForRain(lerpRGB(p1.waterBottom, p2.waterBottom, b), state.rainIntensity);
  const hillFar = dimForRain(lerpRGB(p1.hillFar, p2.hillFar, b), state.rainIntensity);
  const hillNear = dimForRain(lerpRGB(p1.hillNear, p2.hillNear, b), state.rainIntensity);
  const celestial = lerpRGB(p1.celestial, p2.celestial, b);

  const nightFactor =
    (state.timeOfDay === 'night' ? 1 - b : 0) +
    (state.nextTimeOfDay === 'night' ? b : 0);
  const sunsetFactor =
    (state.timeOfDay === 'sunset' ? 1 - b : 0) +
    (state.nextTimeOfDay === 'sunset' ? b : 0);
  const duskOrNight = Math.min(1, nightFactor + sunsetFactor * 0.65);

  // 1. BANDED PIXEL SKY (16-bit stepped gradient!)
  const bands = 10;
  const bandH = Math.ceil(waterY / bands);
  for (let i = 0; i < bands; i++) {
    const frac = i / (bands - 1);
    const col =
      frac < 0.5
        ? lerpRGB(skyTop, skyMid, frac * 2)
        : lerpRGB(skyMid, skyHorizon, (frac - 0.5) * 2);
    ctx.fillStyle = rgbStr(col);
    ctx.fillRect(0, i * bandH, vw, bandH + 1);
  }

  // 2. TWINKLING PIXEL STARS (Night & late Sunset)
  if (nightFactor > 0.15 && state.rainIntensity < 0.75) {
    const starVis = nightFactor * (1 - state.rainIntensity * 0.7);
    for (let i = 0; i < 30; i++) {
      const sx = (i * 47 + 13) % vw;
      const sy = (i * 23 + 7) % (waterY - 26);
      const twinkle = 0.45 + 0.55 * Math.sin(t * 2.2 + i * 1.9);
      ctx.fillStyle = `rgba(255, 252, 230, ${(twinkle * starVis).toFixed(2)})`;
      ctx.fillRect(sx, sy, i % 7 === 0 ? 2 : 1, 1);
    }
  }

  // 3. SUN OR MOON
  const celestialX = Math.floor(vw * 0.74);
  const celestialY = Math.floor(waterY * (0.28 + sunsetFactor * 0.34));
  if (state.rainIntensity < 0.8) {
    const vis = 1 - state.rainIntensity * 0.85;
    // Soft pixel halo
    ctx.fillStyle = rgbStr(celestial, 0.18 * vis);
    ctx.fillRect(celestialX - 11, celestialY - 11, 22, 22);
    ctx.fillStyle = rgbStr(celestial, 0.32 * vis);
    ctx.fillRect(celestialX - 8, celestialY - 8, 16, 16);
    // Core disc
    ctx.fillStyle = rgbStr(celestial, vis);
    ctx.fillRect(celestialX - 6, celestialY - 5, 12, 10);
    ctx.fillRect(celestialX - 5, celestialY - 6, 10, 12);

    // Moon craters at night
    if (nightFactor > 0.45) {
      ctx.fillStyle = `rgba(145, 168, 204, ${(nightFactor * 0.45 * vis).toFixed(2)})`;
      ctx.fillRect(celestialX - 2, celestialY - 3, 2, 2);
      ctx.fillRect(celestialX + 2, celestialY + 1, 2, 2);
    }
  }

  // 4. DRIFTING PIXEL CLOUDS
  const cloudColor =
    state.rainIntensity > 0.4
      ? lerpRGB([110, 122, 138], [44, 52, 72], nightFactor)
      : lerpRGB(
          lerpRGB([250, 245, 236], [247, 178, 146], sunsetFactor),
          [60, 74, 110],
          nightFactor
        );
  const cloudCount = state.rainIntensity > 0.4 ? 6 : 4;
  for (let i = 0; i < cloudCount; i++) {
    const speed = 2.2 + (i % 3) * 1.1;
    const cx = Math.floor(((i * 68 + t * speed) % (vw + 60)) - 30);
    const cy = 14 + (i % 3) * 15;
    const w = 22 + (i % 3) * 10;
    ctx.fillStyle = rgbStr(cloudColor, 0.82);
    ctx.fillRect(cx, cy, w, 5);
    ctx.fillRect(cx + 4, cy - 3, w - 8, 4);
    ctx.fillRect(cx + 8, cy - 5, Math.max(6, w - 16), 3);
  }

  // 5. LOCATION-SPECIFIC DISTANT SCENERY
  drawLocationBackdrop(ctx, state.location, vw, waterY, hillFar, hillNear, t, duskOrNight);

  // 6. WATER BODY & GRADIENT BANDS
  const waterH = vh - waterY;
  const wBands = 8;
  const wBandH = Math.ceil(waterH / wBands);
  for (let i = 0; i < wBands; i++) {
    const col = lerpRGB(waterTop, waterBottom, i / (wBands - 1));
    ctx.fillStyle = rgbStr(col);
    ctx.fillRect(0, waterY + i * wBandH, vw, wBandH + 1);
  }

  // 7. CELESTIAL WATER REFLECTION SHIMMER
  if (state.rainIntensity < 0.75) {
    const shimmerVis = (1 - state.rainIntensity * 0.8) * 0.42;
    for (let row = 0; row < 14; row++) {
      const ry = waterY + 3 + row * 4;
      const rw = Math.max(3, 18 - row + Math.round(Math.sin(t * 2.5 + row * 0.9) * 3));
      const rx = celestialX - Math.floor(rw / 2) + Math.round(Math.sin(t * 1.7 + row) * 2);
      ctx.fillStyle = rgbStr(celestial, shimmerVis * (1 - row / 16));
      ctx.fillRect(rx, ry, rw, 2);
    }
  }

  // 8. LOCATION-SPECIFIC UNDERWATER / SURFACE DETAILS (Corals, Lily Pads, Bioluminescence)
  drawWaterDecorations(ctx, state.location, vw, vh, waterY, t, nightFactor);

  // 9. UNDERWATER FISH SHADOWS
  for (const fish of state.shadows) {
    const dir = fish.vx >= 0 ? 1 : -1;
    const fx = Math.round(fish.x);
    const fy = Math.round(fish.y);
    const s = fish.size;
    ctx.fillStyle = `rgba(9, 24, 34, ${(0.28 + (1 - fish.depth) * 0.24).toFixed(2)})`;
    // Sleek silhouette body + wagging pixel tail
    ctx.fillRect(fx - Math.floor(s / 2), fy - 1, s, 3);
    ctx.fillRect(fx - Math.floor(s / 3), fy - 2, Math.floor((s * 2) / 3), 5);
    const tailWag = Math.round(Math.sin(fish.wobblePhase * 2) * 1);
    if (dir > 0) {
      ctx.fillRect(fx - Math.floor(s / 2) - 3, fy - 2 + tailWag, 3, 4);
    } else {
      ctx.fillRect(fx + Math.floor(s / 2), fy - 2 + tailWag, 3, 4);
    }
  }

  // 10. ANIMATED WATER WAVE CRESTS
  const waveSpeed = state.location === 'river' ? 18 : state.location === 'deepsea' ? 11 : 5;
  ctx.fillStyle = `rgba(255, 255, 255, ${0.18 + (1 - nightFactor) * 0.14})`;
  for (let i = 0; i < 16; i++) {
    const wx = Math.floor(((i * 37 + t * waveSpeed + (i % 3) * 14) % (vw + 24)) - 12);
    const wy = waterY + 4 + ((i * 19) % Math.max(12, waterH - 12));
    const ww = 6 + (i % 3) * 4;
    ctx.fillRect(wx, wy, ww, 1);
  }

  // 11. EXPANDING WATER RIPPLES
  for (const r of state.ripples) {
    ctx.strokeStyle = `rgba(235, 250, 255, ${r.alpha.toFixed(2)})`;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.ellipse(
      Math.round(r.x),
      Math.round(r.y),
      Math.round(r.radius),
      Math.max(1, Math.round(r.radius * 0.38)),
      0,
      0,
      Math.PI * 2
    );
    ctx.stroke();
  }

  // 12. WOODEN FISHING BOAT + CHIBI PLAYER CHARACTER
  const boatBaseX = Math.floor(vw * 0.27);
  const boatBob = Math.round(Math.sin(t * 2.1) * 1.5);
  const boatY = waterY + 5 + boatBob;

  // Boat water shadow
  ctx.fillStyle = 'rgba(10, 20, 32, 0.35)';
  ctx.fillRect(boatBaseX - 24, boatY + 7, 50, 4);

  // Back rim of boat (behind character's legs)
  ctx.fillStyle = '#472816';
  ctx.fillRect(boatBaseX - 22, boatY - 3, 44, 4);
  ctx.fillStyle = '#6b3f23';
  ctx.fillRect(boatBaseX - 20, boatY - 2, 40, 2);

  // Draw customizable chibi player sitting/standing inside the boat!
  const rodTip = drawChibiCharacter(
    ctx,
    boatBaseX + 2,
    boatY + 4,
    state.appearance,
    state.wardrobe,
    {
      phase: state.phase,
      rodColor: state.rodColor,
      timeSec: t,
    }
  );

  // Front wooden hull of boat (overlapping character's ankles naturally)
  drawWoodenBoatFront(ctx, boatBaseX, boatY, duskOrNight, t);

  // 13. FISHING LINE, BOBBER & BITE ALERT `!`
  if (
    state.phase === 'casting' ||
    state.phase === 'waiting' ||
    state.phase === 'bite' ||
    state.phase === 'minigame'
  ) {
    let bx = state.bobberX;
    let by = state.bobberY;

    if (state.phase === 'casting') {
      const p = state.castProgress;
      bx = lerp(rodTip.tipX, state.bobberX, p);
      by = lerp(rodTip.tipY, state.bobberY, p) - Math.sin(p * Math.PI) * 26;
    } else if (state.phase === 'waiting') {
      by += Math.sin(t * 3.6) * 1.2;
    } else if (state.phase === 'bite') {
      by += 3 + Math.sin(t * 28) * 1.5;
    } else if (state.phase === 'minigame') {
      bx += Math.sin(t * 9) * 5;
      by += 2 + Math.cos(t * 14) * 1.5;
    }

    // Crisp fishing line (slack curve when waiting, straight taut line when reeling)
    ctx.strokeStyle = 'rgba(240, 248, 255, 0.85)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(Math.round(rodTip.tipX), Math.round(rodTip.tipY));
    if (state.phase === 'waiting') {
      const midX = (rodTip.tipX + bx) / 2;
      const midY = Math.max(rodTip.tipY, by) + 4;
      ctx.quadraticCurveTo(midX, midY, Math.round(bx), Math.round(by));
    } else {
      ctx.lineTo(Math.round(bx), Math.round(by));
    }
    ctx.stroke();

    // Red-and-white pixel bobber
    const ibx = Math.round(bx);
    const iby = Math.round(by);
    ctx.fillStyle = '#261710';
    ctx.fillRect(ibx - 2, iby - 3, 5, 6);
    ctx.fillStyle = '#e04238';
    ctx.fillRect(ibx - 1, iby - 2, 3, 2);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(ibx - 1, iby, 3, 2);

    // Exclamation mark (`!`) speech bubble when a fish bites!
    if (state.phase === 'bite') {
      const bounce = Math.round(Math.abs(Math.sin(t * 14)) * 3);
      const ex = ibx;
      const ey = iby - 18 - bounce;
      ctx.fillStyle = '#311d10';
      ctx.fillRect(ex - 6, ey - 2, 13, 13);
      ctx.fillStyle = '#fff3c4';
      ctx.fillRect(ex - 5, ey - 1, 11, 11);
      // Bold red pixel `!`
      ctx.fillStyle = '#d93829';
      ctx.fillRect(ex - 1, ey + 1, 3, 5);
      ctx.fillRect(ex - 1, ey + 7, 3, 2);
    }
  }

  // 14. FOREGROUND REEDS (Lake) OR LIGHTHOUSE BEAM (Deep Sea)
  if (state.location === 'lake') {
    drawForegroundReeds(ctx, vw, vh, t, duskOrNight);
  } else if (state.location === 'deepsea') {
    drawFogLayer(ctx, vw, waterY, t, duskOrNight);
  }

  // 15. DUSK & NIGHT FIREFLIES
  if (duskOrNight > 0.25 && state.rainIntensity < 0.5 && state.location !== 'deepsea') {
    for (const ff of state.fireflies) {
      const fx = Math.round(ff.x + Math.sin(t * ff.speed + ff.phase) * 8);
      const fy = Math.round(ff.y + Math.cos(t * ff.speed * 1.3 + ff.phase) * 4);
      const glow = (0.35 + 0.65 * Math.sin(t * 3.1 + ff.phase * 2)) * duskOrNight;
      ctx.fillStyle = `rgba(240, 255, 138, ${(glow * 0.35).toFixed(2)})`;
      ctx.fillRect(fx - 1, fy - 1, 3, 3);
      ctx.fillStyle = `rgba(255, 255, 190, ${glow.toFixed(2)})`;
      ctx.fillRect(fx, fy, 1, 1);
    }
  }

  // 16. COZY RAIN EFFECT
  if (state.rainIntensity > 0.05) {
    ctx.fillStyle = `rgba(204, 232, 250, ${(0.55 * state.rainIntensity).toFixed(2)})`;
    for (const drop of state.raindrops) {
      const dx = Math.round(drop.x);
      const dy = Math.round(drop.y);
      ctx.fillRect(dx, dy, 1, drop.length);
      ctx.fillRect(dx - 1, dy + Math.floor(drop.length / 2), 1, Math.ceil(drop.length / 2));
    }
  }

  // 17. SPLASH & SPARKLE PARTICLES
  for (const pt of state.particles) {
    const alpha = Math.max(0, 1 - pt.life / pt.maxLife);
    ctx.fillStyle = pt.color;
    ctx.globalAlpha = alpha;
    ctx.fillRect(Math.round(pt.x), Math.round(pt.y), pt.size, pt.size);
  }
  ctx.globalAlpha = 1;
}

function drawWoodenBoatFront(
  ctx: CanvasRenderingContext2D,
  cx: number,
  y: number,
  duskOrNight: number,
  t: number
) {
  // Hull outline
  ctx.fillStyle = '#2e1a0e';
  ctx.fillRect(cx - 25, y, 50, 3);
  ctx.fillRect(cx - 23, y + 3, 46, 3);
  ctx.fillRect(cx - 19, y + 6, 38, 3);

  // Warm plank colors
  ctx.fillStyle = '#9c6236';
  ctx.fillRect(cx - 23, y + 1, 46, 2);
  ctx.fillStyle = '#7d4a26';
  ctx.fillRect(cx - 21, y + 3, 42, 2);
  ctx.fillStyle = '#5e351a';
  ctx.fillRect(cx - 18, y + 5, 36, 3);

  // Top highlight rim
  ctx.fillStyle = '#bf814e';
  ctx.fillRect(cx - 24, y, 48, 1);

  // Cute wooden tackle box inside left stern
  ctx.fillStyle = '#2e1a0e';
  ctx.fillRect(cx - 18, y - 5, 9, 5);
  ctx.fillStyle = '#c44b3d';
  ctx.fillRect(cx - 17, y - 4, 7, 3);
  ctx.fillStyle = '#f0c446';
  ctx.fillRect(cx - 15, y - 4, 3, 1);

  // Bow brass lantern post (glows warmly at Sunset & Night!)
  const lx = cx + 22;
  const ly = y - 8;
  ctx.fillStyle = '#382214';
  ctx.fillRect(lx - 1, y - 6, 2, 7);
  ctx.fillRect(lx, ly, 3, 2);
  // Lantern glass
  const lit = duskOrNight > 0.2;
  if (lit) {
    const flicker = 0.78 + 0.22 * Math.sin(t * 7.5);
    ctx.fillStyle = `rgba(255, 206, 97, ${(0.22 * duskOrNight * flicker).toFixed(2)})`;
    ctx.fillRect(lx - 5, ly - 3, 13, 13);
    ctx.fillStyle = `rgba(255, 224, 130, ${(0.4 * duskOrNight * flicker).toFixed(2)})`;
    ctx.fillRect(lx - 2, ly, 7, 7);
  }
  ctx.fillStyle = '#2e1a0e';
  ctx.fillRect(lx, ly + 1, 4, 5);
  ctx.fillStyle = lit ? '#ffdf6b' : '#c9b387';
  ctx.fillRect(lx + 1, ly + 2, 2, 3);
}

function drawLocationBackdrop(
  ctx: CanvasRenderingContext2D,
  location: LocationId,
  vw: number,
  waterY: number,
  hillFar: [number, number, number],
  hillNear: [number, number, number],
  t: number,
  duskOrNight: number
) {
  if (location === 'lake') {
    // Rolling soft lakeside hills
    ctx.fillStyle = rgbStr(hillFar);
    for (let x = 0; x < vw; x += 4) {
      const h = Math.floor(14 + Math.sin(x * 0.028) * 8 + Math.cos(x * 0.015) * 5);
      ctx.fillRect(x, waterY - h, 4, h);
    }
    // Closer tree-lined bank
    ctx.fillStyle = rgbStr(hillNear);
    ctx.fillRect(0, waterY - 7, vw, 7);
    // Cozy rounded lakeside trees
    const treeXs = [16, 42, 74, 148, 178, 212];
    for (const tx of treeXs) {
      if (tx > vw - 10) continue;
      ctx.fillStyle = '#3b2518';
      ctx.fillRect(tx, waterY - 12, 3, 6);
      ctx.fillStyle = rgbStr(hillNear);
      ctx.fillRect(tx - 5, waterY - 21, 13, 10);
      ctx.fillRect(tx - 3, waterY - 24, 9, 4);
    }
  } else if (location === 'river') {
    // Distant mountain peaks
    ctx.fillStyle = rgbStr(hillFar);
    for (let x = 0; x < vw; x += 2) {
      const peak = Math.floor(
        Math.abs(Math.sin(x * 0.022 + 0.5)) * 22 + Math.abs(Math.cos(x * 0.045)) * 9
      );
      ctx.fillRect(x, waterY - peak - 6, 2, peak + 6);
    }
    // Pine forest silhouette along river bank
    ctx.fillStyle = rgbStr(hillNear);
    ctx.fillRect(0, waterY - 6, vw, 6);
    for (let px = 4; px < vw; px += 14) {
      const h = 14 + ((px * 7) % 10);
      for (let row = 0; row < h; row += 2) {
        const w = Math.max(2, Math.floor(((row + 2) / h) * 10));
        ctx.fillRect(px - Math.floor(w / 2), waterY - h - 4 + row, w, 2);
      }
    }
    // Mossy river rocks along the far edge
    const rockXs = [28, 92, 164, 210];
    for (const rx of rockXs) {
      if (rx > vw - 8) continue;
      ctx.fillStyle = '#4e595e';
      ctx.fillRect(rx, waterY - 4, 14, 6);
      ctx.fillRect(rx + 2, waterY - 6, 10, 3);
      ctx.fillStyle = '#4e7d4b';
      ctx.fillRect(rx + 2, waterY - 6, 9, 2);
    }
  } else if (location === 'coral') {
    // Distant tropical island silhouette
    ctx.fillStyle = rgbStr(hillFar);
    ctx.fillRect(vw - 88, waterY - 6, 68, 6);
    ctx.fillRect(vw - 76, waterY - 10, 44, 4);
    // Warm sandy beach edge
    ctx.fillStyle = rgbStr(hillNear);
    ctx.fillRect(vw - 84, waterY - 3, 60, 3);
    // Swaying pixel palm trees on the tropical islet
    const palms = [vw - 68, vw - 44];
    for (let i = 0; i < palms.length; i++) {
      const px = palms[i];
      const sway = Math.round(Math.sin(t * 1.4 + i) * 1);
      ctx.fillStyle = '#5c3c24';
      for (let s = 0; s < 16; s += 2) {
        ctx.fillRect(px + Math.floor(s * 0.25) + (s > 10 ? sway : 0), waterY - 8 - s, 2, 2);
      }
      const topX = px + 4 + sway;
      const topY = waterY - 24;
      ctx.fillStyle = '#2d6e4c';
      ctx.fillRect(topX - 8, topY + 1, 16, 2);
      ctx.fillRect(topX - 6, topY - 2, 12, 3);
      ctx.fillRect(topX - 9, topY + 3, 4, 2);
      ctx.fillRect(topX + 5, topY + 3, 4, 2);
    }
  } else if (location === 'deepsea') {
    // Distant misty rocky headland
    ctx.fillStyle = rgbStr(hillFar);
    ctx.fillRect(vw - 72, waterY - 9, 72, 9);
    ctx.fillRect(vw - 56, waterY - 14, 56, 6);

    // Classic red-and-white pixel Lighthouse!
    const lx = vw - 36;
    const ly = waterY - 14;
    ctx.fillStyle = '#d9dfe6';
    ctx.fillRect(lx - 4, ly - 22, 8, 22);
    ctx.fillStyle = '#b83c35';
    ctx.fillRect(lx - 4, ly - 18, 8, 4);
    ctx.fillRect(lx - 4, ly - 10, 8, 4);
    // Lantern dome
    ctx.fillStyle = '#222b3d';
    ctx.fillRect(lx - 5, ly - 25, 10, 3);
    ctx.fillRect(lx - 3, ly - 30, 6, 3);
    ctx.fillStyle = '#ffe57d';
    ctx.fillRect(lx - 3, ly - 27, 6, 3);

    // Sweeping golden lighthouse beam (stronger at dusk & night!)
    const sweep = Math.sin(t * 0.85);
    const beamAlpha = (0.12 + duskOrNight * 0.26) * (0.55 + 0.45 * Math.abs(sweep));
    ctx.fillStyle = `rgba(255, 240, 168, ${beamAlpha.toFixed(2)})`;
    ctx.beginPath();
    ctx.moveTo(lx, ly - 26);
    if (sweep < 0) {
      ctx.lineTo(lx - 135, ly - 44);
      ctx.lineTo(lx - 135, ly - 8);
    } else {
      ctx.lineTo(lx - 75, ly - 34);
      ctx.lineTo(lx - 75, ly - 18);
    }
    ctx.closePath();
    ctx.fill();
  }
}

function drawWaterDecorations(
  ctx: CanvasRenderingContext2D,
  location: LocationId,
  vw: number,
  vh: number,
  waterY: number,
  t: number,
  nightFactor: number
) {
  if (location === 'lake') {
    // Floating pixel lily pads with occasional pink lotus blossoms
    const pads = [
      { x: vw - 46, y: waterY + 14, flower: true },
      { x: vw - 26, y: waterY + 24, flower: false },
      { x: 14, y: waterY + 28, flower: true },
    ];
    for (const pad of pads) {
      const bob = Math.round(Math.sin(t * 1.8 + pad.x) * 1);
      ctx.fillStyle = '#2d6b47';
      ctx.fillRect(pad.x, pad.y + bob, 12, 4);
      ctx.fillStyle = '#47945e';
      ctx.fillRect(pad.x + 1, pad.y + bob, 9, 3);
      if (pad.flower) {
        ctx.fillStyle = '#f29cb5';
        ctx.fillRect(pad.x + 4, pad.y - 2 + bob, 4, 2);
        ctx.fillStyle = '#ffe67d';
        ctx.fillRect(pad.x + 5, pad.y - 1 + bob, 2, 1);
      }
    }
  } else if (location === 'coral') {
    // Visible underwater coral silhouettes & swaying kelp
    const corals = [
      { x: 18, y: vh - 12, col: 'rgba(227, 98, 128, 0.38)' },
      { x: 86, y: vh - 10, col: 'rgba(240, 152, 74, 0.36)' },
      { x: 162, y: vh - 13, col: 'rgba(176, 102, 214, 0.34)' },
      { x: 205, y: vh - 11, col: 'rgba(232, 114, 114, 0.36)' },
    ];
    for (const c of corals) {
      if (c.x > vw - 10) continue;
      ctx.fillStyle = c.col;
      ctx.fillRect(c.x, c.y, 12, 8);
      ctx.fillRect(c.x - 3, c.y - 5, 4, 8);
      ctx.fillRect(c.x + 5, c.y - 7, 4, 10);
      ctx.fillRect(c.x + 11, c.y - 4, 3, 7);
    }
  } else if (location === 'deepsea' && nightFactor > 0.25) {
    // Glowing bioluminescent plankton sparkles in the deep indigo waves!
    for (let i = 0; i < 24; i++) {
      const px = Math.floor(((i * 31 + t * 4) % (vw - 8)) + 4);
      const py = waterY + 8 + ((i * 23) % Math.max(12, vh - waterY - 12));
      const pulse = (0.3 + 0.7 * Math.sin(t * 2.5 + i * 1.3)) * nightFactor;
      ctx.fillStyle = `rgba(105, 255, 232, ${(pulse * 0.72).toFixed(2)})`;
      ctx.fillRect(px, py, i % 4 === 0 ? 2 : 1, 1);
    }
  }
}

function drawForegroundReeds(
  ctx: CanvasRenderingContext2D,
  vw: number,
  vh: number,
  t: number,
  duskOrNight: number
) {
  const stalkCol = duskOrNight > 0.5 ? '#1c3b2e' : '#356b43';
  const headCol = duskOrNight > 0.5 ? '#3d251a' : '#6e4027';

  const clusters = [4, 10, 16, vw - 16, vw - 10, vw - 5];
  for (let i = 0; i < clusters.length; i++) {
    const bx = clusters[i];
    const h = 18 + (i % 3) * 6;
    const sway = Math.round(Math.sin(t * 1.6 + i) * 1.5);
    ctx.fillStyle = stalkCol;
    for (let s = 0; s < h; s += 2) {
      const ox = s > h * 0.5 ? sway : 0;
      ctx.fillRect(bx + ox, vh - s - 2, 2, 2);
    }
    if (i % 2 === 0) {
      ctx.fillStyle = headCol;
      ctx.fillRect(bx + sway - 1, vh - h - 4, 4, 6);
    }
  }
}

function drawFogLayer(
  ctx: CanvasRenderingContext2D,
  vw: number,
  waterY: number,
  t: number,
  duskOrNight: number
) {
  const fogRgb = duskOrNight > 0.5 ? '130, 155, 194' : '212, 224, 235';
  for (let i = 0; i < 4; i++) {
    const fx = Math.floor(((i * 80 + t * (4 + i)) % (vw + 90)) - 45);
    const fy = waterY - 8 + (i % 2) * 5;
    ctx.fillStyle = `rgba(${fogRgb}, 0.16)`;
    ctx.fillRect(fx, fy, 68, 6);
    ctx.fillRect(fx + 10, fy - 3, 46, 3);
  }
}
