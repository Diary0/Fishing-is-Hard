import React, { useEffect, useRef } from 'react';
import {
  drawChibiCharacter,
  drawClothingIcon,
  drawFishSprite,
  drawGearIcon,
} from '../graphics/pixelSprites';
import {
  CharacterAppearance,
  ClothingItem,
  EquippedWardrobe,
  FishSpecies,
} from '../types/game';

interface FishSpriteProps {
  fish: FishSpecies;
  size?: number;
  silhouette?: boolean;
  className?: string;
}

export const FishPixelSprite: React.FC<FishSpriteProps> = ({
  fish,
  size = 48,
  silhouette = false,
  className = '',
}) => {
  const ref = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    drawFishSprite(ctx, fish, size, silhouette);
  }, [fish, size, silhouette]);

  return (
    <canvas
      ref={ref}
      width={size}
      height={size}
      className={`pixelated block shrink-0 ${className}`}
      style={{ width: size, height: size }}
    />
  );
};

interface ClothingIconProps {
  item: ClothingItem;
  size?: number;
  className?: string;
}

export const ClothingPixelIcon: React.FC<ClothingIconProps> = ({
  item,
  size = 40,
  className = '',
}) => {
  const ref = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    drawClothingIcon(ctx, item, size);
  }, [item, size]);

  return (
    <canvas
      ref={ref}
      width={size}
      height={size}
      className={`pixelated block shrink-0 ${className}`}
      style={{ width: size, height: size }}
    />
  );
};

interface GearIconProps {
  type: 'rod' | 'reel' | 'bait';
  level: number;
  size?: number;
  className?: string;
}

export const GearPixelIcon: React.FC<GearIconProps> = ({
  type,
  level,
  size = 40,
  className = '',
}) => {
  const ref = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    drawGearIcon(ctx, type, level, size);
  }, [type, level, size]);

  return (
    <canvas
      ref={ref}
      width={size}
      height={size}
      className={`pixelated block shrink-0 ${className}`}
      style={{ width: size, height: size }}
    />
  );
};

interface CharacterPreviewProps {
  appearance: CharacterAppearance;
  wardrobe: EquippedWardrobe;
  width?: number;
  height?: number;
  className?: string;
}

export const CharacterPixelPreview: React.FC<CharacterPreviewProps> = ({
  appearance,
  wardrobe,
  width = 84,
  height = 104,
  className = '',
}) => {
  const ref = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    const start = performance.now();

    const draw = (now: number) => {
      const vw = 28;
      const vh = 36;
      ctx.imageSmoothingEnabled = false;
      ctx.clearRect(0, 0, vw, vh);

      // Subtle warm wooden platform shadow under character
      ctx.fillStyle = 'rgba(74, 46, 27, 0.22)';
      ctx.fillRect(7, 32, 14, 3);

      drawChibiCharacter(ctx, 14, 33, appearance, wardrobe, {
        phase: 'idle',
        timeSec: (now - start) / 1000,
        hideRod: true,
      });

      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(rafId);
  }, [appearance, wardrobe]);

  return (
    <canvas
      ref={ref}
      width={28}
      height={36}
      className={`pixelated block shrink-0 ${className}`}
      style={{ width, height }}
    />
  );
};
