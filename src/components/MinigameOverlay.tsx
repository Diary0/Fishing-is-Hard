import React, { useEffect, useRef, useState } from 'react';
import { soundEngine } from '../audio/soundEngine';
import { getReelDecayMultiplier, getRodBarHeight } from '../data/gameData';
import { FishSpecies } from '../types/game';
import { FishPixelSprite } from './PixelCanvasIcon';

interface MinigameOverlayProps {
  fish: FishSpecies;
  rodLevel: number;
  reelLevel: number;
  isHoldingRef: React.MutableRefObject<boolean>;
  onSuccess: () => void;
  onFail: () => void;
}

/**
 * Stardew-Valley-inspired vertical pixel-art tension bar fishing minigame.
 * Coordinate system: 0 = bottom of track, 1 = top of track.
 */
export const MinigameOverlay: React.FC<MinigameOverlayProps> = ({
  fish,
  rodLevel,
  reelLevel,
  isHoldingRef,
  onSuccess,
  onFail,
}) => {
  const barHeight = getRodBarHeight(rodLevel); // 0.26..0.52
  const decayMult = getReelDecayMultiplier(reelLevel);

  const [barBottom, setBarBottom] = useState(0.18);
  const [fishPos, setFishPos] = useState(0.35);
  const [progress, setProgress] = useState(0.32);
  const [isOverlapping, setIsOverlapping] = useState(true);

  const doneRef = useRef(false);

  useEffect(() => {
    doneRef.current = false;
    let bBottom = 0.16;
    let bVel = 0;

    let fPos = 0.38;
    let fTarget = 0.55;
    let fVel = 0;
    let fTimer = 0.4;

    let prog = 0.34;
    let lastTime = performance.now();
    let rafId = 0;

    const diff = fish.difficulty; // 0.25..0.94

    const pickNextFishTarget = (current: number): number => {
      switch (fish.behavior) {
        case 'steady': {
          const delta = (Math.random() - 0.5) * (0.35 + diff * 0.25);
          return Math.max(0.08, Math.min(0.9, current + delta));
        }
        case 'floater': {
          // Prefers upper water column
          return Math.max(0.35, Math.min(0.92, 0.5 + Math.random() * 0.42));
        }
        case 'sinker': {
          // Heavy pull toward bottom with sudden upward jolts
          return Math.random() < 0.72
            ? 0.06 + Math.random() * 0.34
            : 0.45 + Math.random() * 0.38;
        }
        case 'darting': {
          // Sharp jumps across the column
          const jump = (Math.random() > 0.5 ? 1 : -1) * (0.28 + Math.random() * 0.36);
          return Math.max(0.07, Math.min(0.92, current + jump));
        }
        case 'chaotic':
        default: {
          return 0.06 + Math.random() * 0.88;
        }
      }
    };

    const tick = (now: number) => {
      if (doneRef.current) return;
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      // 1. Player green bar physics (rise while holding, gravity + gentle bounce at bottom)
      const accel = isHoldingRef.current ? 2.45 : -2.15;
      bVel += accel * dt;
      bVel *= Math.pow(0.24, dt); // smooth water drag
      bBottom += bVel * dt;

      if (bBottom <= 0) {
        bBottom = 0;
        if (bVel < -0.18) {
          bVel = -bVel * 0.38; // satisfying bottom bounce
        } else {
          bVel = 0;
        }
      } else if (bBottom + barHeight >= 1) {
        bBottom = 1 - barHeight;
        if (bVel > 0) bVel = 0;
      }

      // 2. Fish AI movement inside track
      fTimer -= dt;
      if (fTimer <= 0) {
        fTarget = pickNextFishTarget(fPos);
        const baseInterval =
          fish.behavior === 'darting' || fish.behavior === 'chaotic'
            ? 0.55 - diff * 0.22
            : 1.05 - diff * 0.35;
        fTimer = Math.max(0.28, baseInterval + Math.random() * 0.55);
      }

      const fishSpeed = 1.15 + diff * 2.15;
      const diffToTarget = fTarget - fPos;
      fVel += diffToTarget * fishSpeed * 3.8 * dt;
      fVel *= Math.pow(0.08, dt);
      const maxFishVel = 0.55 + diff * 0.85;
      fVel = Math.max(-maxFishVel, Math.min(maxFishVel, fVel));
      fPos = Math.max(0.05, Math.min(0.94, fPos + fVel * dt));

      // 3. Overlap check (generous slight forgiveness margin for cozy feel)
      const margin = 0.032;
      const inside = fPos >= bBottom - margin && fPos <= bBottom + barHeight + margin;

      if (inside) {
        const fillRate = 0.28 + (1 - diff) * 0.08;
        prog = Math.min(1, prog + fillRate * dt);
        soundEngine.playReelTick(prog);
      } else {
        const drainRate = (0.17 + diff * 0.11) * decayMult;
        prog = Math.max(0, prog - drainRate * dt);
      }

      setBarBottom(bBottom);
      setFishPos(fPos);
      setProgress(prog);
      setIsOverlapping(inside);

      if (prog >= 1) {
        doneRef.current = true;
        onSuccess();
        return;
      }
      if (prog <= 0) {
        doneRef.current = true;
        onFail();
        return;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      doneRef.current = true;
      cancelAnimationFrame(rafId);
    };
  }, [fish, barHeight, decayMult, isHoldingRef, onSuccess, onFail]);

  const barHeightPct = `${(barHeight * 100).toFixed(1)}%`;
  const barBottomPct = `${(barBottom * 100).toFixed(1)}%`;
  const fishBottomPct = `${(fishPos * 100).toFixed(1)}%`;
  const progPct = `${(progress * 100).toFixed(1)}%`;

  const progressColor =
    progress > 0.65
      ? '#49b85c'
      : progress > 0.3
        ? '#e8b339'
        : '#d9483b';

  return (
    <div
      className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 z-20 flex items-center gap-2 animate-pop-in"
      aria-label="Balık yakalama göstergesi"
    >
      {/* Main Vertical Water Track */}
      <div
        className={`relative h-[215px] w-[42px] bg-[#1e4359] border-[3px] transition-colors duration-100 ${
          isOverlapping
            ? 'border-[#382112] shadow-[0_0_0_2px_rgba(116,227,132,0.55),0_4px_0_rgba(20,12,8,0.5)]'
            : 'border-[#382112] shadow-[0_0_0_2px_rgba(235,120,82,0.55),0_4px_0_rgba(20,12,8,0.5)]'
        }`}
      >
        {/* Subtle water depth shading inside gauge */}
        <div
          className="absolute inset-0 opacity-60"
          style={{
            background:
              'linear-gradient(180deg, #56b6d4 0%, #2b799c 45%, #173f59 100%)',
          }}
        />

        {/* Green Player Catch Bar */}
        <div
          className="absolute left-[2px] right-[2px] border-2 border-[#1f4d27] transition-opacity duration-75"
          style={{
            height: barHeightPct,
            bottom: barBottomPct,
            backgroundColor: isOverlapping ? '#63d471' : '#85c46c',
            opacity: isOverlapping ? 0.94 : 0.72,
            boxShadow:
              'inset 0 2px 0 rgba(255,255,255,0.45), inset 0 -2px 0 rgba(24,80,36,0.35)',
          }}
        />

        {/* Target Fish Icon moving inside the track */}
        <div
          className="absolute left-1/2 -translate-x-1/2 translate-y-1/2 flex items-center justify-center"
          style={{ bottom: fishBottomPct }}
        >
          <div className="drop-shadow-[0_1px_1px_rgba(0,0,0,0.75)]">
            <FishPixelSprite fish={fish} size={28} />
          </div>
        </div>
      </div>

      {/* Side Progress Meter */}
      <div className="relative h-[215px] w-[14px] bg-[#2e1c11] border-[3px] border-[#382112] shadow-[0_4px_0_rgba(20,12,8,0.5)] overflow-hidden">
        <div
          className="absolute bottom-0 left-0 right-0 transition-[background-color] duration-150"
          style={{
            height: progPct,
            backgroundColor: progressColor,
            boxShadow: 'inset 2px 0 0 rgba(255,255,255,0.3)',
          }}
        />
      </div>
    </div>
  );
};
