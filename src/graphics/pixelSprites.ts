import { HAIR_COLORS, SKIN_TONES } from '../data/gameData';
import {
  CharacterAppearance,
  ClothingItem,
  EquippedWardrobe,
  FishSpecies,
  FishingPhase,
  GearItemDefinition,
} from '../types/game';

/** Helper to draw crisp integer pixel rectangles */
function px(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  color: string
) {
  ctx.fillStyle = color;
  ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
}

function getSkinShadow(hex: string): string {
  const found = SKIN_TONES.find((s) => s.hex.toLowerCase() === hex.toLowerCase());
  return found ? found.shadow : '#b57d56';
}

function getHairHighlight(hex: string): string {
  const found = HAIR_COLORS.find((h) => h.hex.toLowerCase() === hex.toLowerCase());
  return found ? found.highlight : '#7a5840';
}

/**
 * Draws the customizable chibi pixel-art character in a 24x32 virtual coordinate frame
 * centered around (ox, oy) where oy is the bottom of the character's shoes.
 * Facing right (towards the fishing rod / water).
 */
export function drawChibiCharacter(
  ctx: CanvasRenderingContext2D,
  ox: number,
  oy: number,
  appearance: CharacterAppearance,
  wardrobe: EquippedWardrobe,
  options?: {
    phase?: FishingPhase;
    rodColor?: string;
    timeSec?: number;
    hideRod?: boolean;
    facingBoatSeat?: boolean;
  }
) {
  const phase = options?.phase ?? 'idle';
  const rodColor = options?.rodColor ?? '#a8733e';
  const timeSec = options?.timeSec ?? 0;
  const hideRod = options?.hideRod ?? false;

  const skin = appearance.skinTone;
  const skinShadow = getSkinShadow(skin);
  const hair = appearance.hairColor;
  const hairHi = getHairHighlight(hair);
  const outline = '#261710';
  const isFemale = appearance.gender === 'female';

  // Subtle breathing bob
  const breathe = Math.sin(timeSec * 2.4) > 0.55 ? 1 : 0;
  const tugOffset = phase === 'minigame' ? Math.round(Math.sin(timeSec * 18) * 1) : 0;
  const x = Math.round(ox) + tugOffset;
  const y = Math.round(oy);

  // --- Back Hair Layer (for long hair / ponytail / buns) ---
  if (appearance.hairStyle === 1) {
    // Uzun Düz (long straight hair behind shoulders)
    px(ctx, x - 7, y - 22 + breathe, 13, 12, outline);
    px(ctx, x - 6, y - 21 + breathe, 11, 10, hair);
    px(ctx, x - 5, y - 19 + breathe, 2, 7, hairHi);
  } else if (appearance.hairStyle === 2) {
    // Sevimli Topuz (cute bun on back/top of head)
    px(ctx, x - 7, y - 28 + breathe, 5, 5, outline);
    px(ctx, x - 6, y - 27 + breathe, 3, 3, hair);
    px(ctx, x - 5, y - 27 + breathe, 2, 1, hairHi);
  } else if (appearance.hairStyle === 4) {
    // Kıvırcık (fluffy curly back)
    px(ctx, x - 8, y - 24 + breathe, 15, 9, outline);
    px(ctx, x - 7, y - 23 + breathe, 13, 7, hair);
  } else if (appearance.hairStyle === 5) {
    // At Kuyruğu (flowing ponytail on the back with hair tie)
    const sway = Math.sin(timeSec * 2.2) > 0.4 ? 1 : 0;
    px(ctx, x - 10, y - 25 + breathe, 5, 4, outline);
    px(ctx, x - 11 - sway, y - 22 + breathe, 5, 8, outline);
    px(ctx, x - 9, y - 24 + breathe, 3, 3, hair);
    px(ctx, x - 10 - sway, y - 21 + breathe, 3, 6, hair);
    px(ctx, x - 9 - sway, y - 20 + breathe, 1, 4, hairHi);
    // Cute coral hair tie
    px(ctx, x - 7, y - 24 + breathe, 2, 2, '#e36b64');
  } else if (appearance.hairStyle === 6) {
    // İkili Topuz (twin buns on left & right of crown)
    px(ctx, x - 9, y - 28 + breathe, 5, 5, outline);
    px(ctx, x - 8, y - 27 + breathe, 3, 3, hair);
    px(ctx, x - 7, y - 27 + breathe, 2, 1, hairHi);
    px(ctx, x + 4, y - 28 + breathe, 5, 5, outline);
    px(ctx, x + 5, y - 27 + breathe, 3, 3, hair);
    px(ctx, x + 6, y - 27 + breathe, 2, 1, hairHi);
  }

  // --- Shoes (Ayakkabı) ---
  const shoeY = y - 3;
  drawShoesLayer(ctx, x, shoeY, wardrobe.shoes, skin, outline);

  // --- Bottoms (Alt) ---
  const bottomY = y - 9;
  drawBottomLayer(ctx, x, bottomY, wardrobe.bottom, skin, outline, isFemale);

  // --- Top / Torso (Üst) ---
  const topY = y - 15 + breathe;
  drawTopLayer(ctx, x, topY, wardrobe.top, wardrobe.bottom, outline, isFemale);

  // --- Neck & Chibi Head ---
  const headY = y - 26 + breathe;
  if (isFemale) {
    // Clean, soft female chibi head silhouette with NO dark chin/jawline border
    px(ctx, x - 6, headY, 12, 9, outline); // side outlines from headY..headY+8
    px(ctx, x - 5, headY - 1, 10, 10, outline); // crown outline & lower cheeks
    // Clean skin-tone face fill through the chin (no beard/stubble shading)
    px(ctx, x - 5, headY + 1, 10, 8, skin);
    px(ctx, x - 4, headY, 8, 10, skin);
    // Subtle, soft 1-pixel neck shadow centered beneath the head
    px(ctx, x - 2, headY + 10, 4, 1, skinShadow);
  } else {
    // Classic male chibi head outline & subtle jawline shading
    px(ctx, x - 6, headY, 12, 11, outline);
    px(ctx, x - 5, headY - 1, 10, 12, outline);
    // Face fill
    px(ctx, x - 5, headY + 1, 10, 9, skin);
    px(ctx, x - 4, headY, 8, 10, skin);
    // Jaw subtle shading
    px(ctx, x - 5, headY + 8, 10, 2, skinShadow);
    px(ctx, x - 4, headY + 9, 8, 1, skinShadow);
  }
  // Warm rosy cheek (slightly softer blush for female)
  px(ctx, x + 2, headY + 6, 2, 1, isFemale ? '#eb9491' : '#e68c85');
  px(ctx, x - 3, headY + 6, isFemale ? 2 : 1, 1, isFemale ? '#eb9491' : '#e68c85');

  // Blinking cute pixel eyes (facing slightly right)
  const isBlinking = Math.sin(timeSec * 0.9) > 0.96;
  if (phase === 'caught') {
    // Happy curved eyes ^ ^
    px(ctx, x - 2, headY + 4, 2, 1, '#221510');
    px(ctx, x + 2, headY + 4, 2, 1, '#221510');
    if (isFemale) {
      px(ctx, x - 3, headY + 4, 1, 1, '#3b241c');
      px(ctx, x + 4, headY + 4, 1, 1, '#3b241c');
    }
    // Happy smile
    px(ctx, x, headY + 7, 2, 1, '#9c4c43');
  } else if (isBlinking) {
    px(ctx, x - 2, headY + 5, 2, 1, '#221510');
    px(ctx, x + 2, headY + 5, 2, 1, '#221510');
    if (isFemale) {
      px(ctx, x - 3, headY + 4, 1, 1, '#3b241c');
      px(ctx, x + 4, headY + 4, 1, 1, '#3b241c');
    }
  } else {
    // Crisp expressive chibi eyes with white sparkle pixel
    px(ctx, x - 2, headY + 4, 2, 2, '#1f1512');
    px(ctx, x - 2, headY + 4, 1, 1, '#ffffff');
    px(ctx, x + 2, headY + 4, 2, 2, '#1f1512');
    px(ctx, x + 2, headY + 4, 1, 1, '#ffffff');
    if (isFemale) {
      // Delicate 1px outer eyelash accents
      px(ctx, x - 3, headY + 4, 1, 1, '#291a14');
      px(ctx, x + 4, headY + 4, 1, 1, '#291a14');
    }
  }

  // --- Front Hair Layer ---
  drawHairLayer(ctx, x, headY, appearance.hairStyle, hair, hairHi, outline);

  // --- Hat Layer (Şapka) ---
  if (wardrobe.hat) {
    drawHatLayer(ctx, x, headY, wardrobe.hat, outline);
  }

  // --- Front Arm + Fishing Rod ---
  const armBaseX = isFemale ? x + 2 : x + 3;
  const armBaseY = topY + 2;
  const sleeveColor = getSleeveColor(wardrobe.top);

  let handX = armBaseX + 3;
  let handY = armBaseY + 1;
  if (phase === 'casting') {
    handX = armBaseX + 2;
    handY = armBaseY - 3;
  } else if (phase === 'minigame') {
    handX = armBaseX + 3;
    handY = armBaseY - 1 + (Math.sin(timeSec * 18) > 0 ? -1 : 1);
  } else if (phase === 'caught') {
    handX = armBaseX + 2;
    handY = armBaseY - 4;
  }

  // Draw sleeve & hand
  px(ctx, armBaseX - 1, armBaseY - 1, 4, 4, outline);
  px(ctx, armBaseX, armBaseY, 3, 2, sleeveColor);
  px(ctx, handX - 1, handY - 1, 3, 3, outline);
  px(ctx, handX, handY, 2, 2, skin);

  // Draw fishing rod if not hidden (e.g. in boat)
  if (!hideRod) {
    return drawFishingRod(ctx, handX + 1, handY, rodColor, phase, timeSec);
  }
  return { tipX: handX + 1, tipY: handY };
}

function getSleeveColor(topId: string): string {
  switch (topId) {
    case 'top_blouse':
      return '#f2a2b3';
    case 'top_sweater':
      return '#4876a8';
    case 'top_flannel':
      return '#b83c34';
    case 'top_raincoat':
      return '#ebb934';
    case 'top_captain':
      return '#223557';
    case 'top_cloak':
      return '#344c7a';
    case 'top_striped':
    default:
      return '#f2efe6';
  }
}

function drawShoesLayer(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  shoesId: string,
  skin: string,
  outline: string
) {
  // Left & Right feet outlines
  px(ctx, x - 5, y, 5, 4, outline);
  px(ctx, x + 1, y, 5, 4, outline);

  switch (shoesId) {
    case 'shoes_flats':
      // Cute red Mary Janes / flats with cream sock peek & strap
      px(ctx, x - 4, y + 1, 3, 1, '#fff5e6');
      px(ctx, x + 2, y + 1, 3, 1, '#fff5e6');
      px(ctx, x - 4, y + 2, 4, 1, '#c93842');
      px(ctx, x + 2, y + 2, 4, 1, '#c93842');
      px(ctx, x - 3, y + 1, 2, 1, '#c93842');
      px(ctx, x + 3, y + 1, 2, 1, '#c93842');
      break;
    case 'shoes_sandals':
      px(ctx, x - 4, y + 1, 3, 1, skin);
      px(ctx, x + 2, y + 1, 3, 1, skin);
      px(ctx, x - 4, y + 2, 4, 1, '#a66b38');
      px(ctx, x + 2, y + 2, 4, 1, '#a66b38');
      break;
    case 'shoes_leather':
      px(ctx, x - 4, y, 3, 3, '#6e3f22');
      px(ctx, x + 2, y, 3, 3, '#6e3f22');
      px(ctx, x - 4, y + 2, 4, 1, '#3d2212');
      px(ctx, x + 2, y + 2, 4, 1, '#3d2212');
      break;
    case 'shoes_rainboots':
      px(ctx, x - 4, y - 1, 3, 4, '#f0be2e');
      px(ctx, x + 2, y - 1, 3, 4, '#f0be2e');
      px(ctx, x - 4, y + 2, 4, 1, '#c48616');
      px(ctx, x + 2, y + 2, 4, 1, '#c48616');
      break;
    case 'shoes_captain':
      px(ctx, x - 4, y - 1, 3, 4, '#242936');
      px(ctx, x + 2, y - 1, 3, 4, '#242936');
      px(ctx, x - 3, y, 1, 1, '#f0c446');
      px(ctx, x + 3, y, 1, 1, '#f0c446');
      break;
    case 'shoes_sneakers':
    default:
      px(ctx, x - 4, y + 1, 3, 2, '#c94c4c');
      px(ctx, x + 2, y + 1, 3, 2, '#c94c4c');
      px(ctx, x - 4, y + 2, 4, 1, '#f5f2ea');
      px(ctx, x + 2, y + 2, 4, 1, '#f5f2ea');
      break;
  }
}

function drawBottomLayer(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  bottomId: string,
  skin: string,
  outline: string,
  isFemale = false
) {
  if (isFemale && bottomId !== 'bottom_skirt' && bottomId !== 'bottom_skirt_starter') {
    // Slightly sleeker waist contour on female silhouette
    px(ctx, x - 4, y, 8, 2, outline);
    px(ctx, x - 5, y + 2, 10, 5, outline);
  } else {
    px(ctx, x - 5, y, 10, 7, outline);
  }

  switch (bottomId) {
    case 'bottom_shorts':
      px(ctx, x - 4, y + 1, 8, 3, '#8c5e35');
      px(ctx, x - 4, y + 1, 8, 1, '#a87648');
      // bare legs below shorts
      px(ctx, x - 4, y + 4, 3, 2, skin);
      px(ctx, x + 1, y + 4, 3, 2, skin);
      break;
    case 'bottom_skirt_starter':
      // Cute crimson/berry pleated skirt
      px(ctx, x - 6, y + 1, 12, 4, outline);
      px(ctx, x - 5, y + 1, 10, 3, '#b83b4a');
      px(ctx, x - 3, y + 1, 1, 3, '#822330');
      px(ctx, x + 2, y + 1, 1, 3, '#822330');
      px(ctx, x - 4, y + 4, 3, 2, skin);
      px(ctx, x + 1, y + 4, 3, 2, skin);
      break;
    case 'bottom_skirt':
      px(ctx, x - 6, y + 1, 12, 4, outline);
      px(ctx, x - 5, y + 1, 10, 3, '#364d7a');
      px(ctx, x - 3, y + 1, 1, 3, '#253659');
      px(ctx, x + 2, y + 1, 1, 3, '#253659');
      px(ctx, x - 4, y + 4, 3, 2, skin);
      px(ctx, x + 1, y + 4, 3, 2, skin);
      break;
    case 'bottom_overalls':
      px(ctx, x - 4, y + 1, 8, 5, '#4c7559');
      px(ctx, x - 4, y + 4, 3, 2, '#3a5c45');
      px(ctx, x + 1, y + 4, 3, 2, '#3a5c45');
      px(ctx, x - 1, y + 2, 2, 2, '#629171');
      break;
    case 'bottom_sailor':
      px(ctx, x - 4, y + 1, 8, 5, '#edf0f5');
      px(ctx, x - 4, y + 4, 3, 2, '#cfd7e3');
      px(ctx, x + 1, y + 4, 3, 2, '#cfd7e3');
      break;
    case 'bottom_jeans':
    default:
      px(ctx, x - 4, y + 1, 8, 5, '#466a94');
      px(ctx, x - 4, y + 4, 3, 2, '#345275');
      px(ctx, x + 1, y + 4, 3, 2, '#345275');
      break;
  }
}

function drawTopLayer(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  topId: string,
  bottomId: string,
  outline: string,
  isFemale = false
) {
  // Subtle narrower shoulder/waist contour when female body type is selected
  const halfW = isFemale ? 4 : 5;
  const fullW = halfW * 2;

  if (topId === 'top_cloak') {
    px(ctx, x - (halfW + 2), y + 1, fullW + 4, 7, outline);
    px(ctx, x - (halfW + 1), y + 1, fullW + 2, 6, '#2a406b');
    px(ctx, x - (halfW - 1), y + 2, fullW - 2, 4, '#3d5e99');
    px(ctx, x - 2, y + 3, 1, 1, '#7cf7e4');
    px(ctx, x + 2, y + 5, 1, 1, '#7cf7e4');
    px(ctx, x, y + 1, 2, 1, '#f0c446');
  } else {
    px(ctx, x - (halfW + 1), y, fullW + 2, 8, outline);

    switch (topId) {
      case 'top_blouse':
        // Pastel pink blouse with soft cream Peter Pan collar & subtle bow
        px(ctx, x - halfW, y + 1, fullW, 6, '#f2a2b3');
        px(ctx, x - halfW, y + 6, fullW, 1, '#d97e92');
        px(ctx, x - 3, y + 1, 6, 2, '#fff5e6');
        px(ctx, x - 1, y + 3, 2, 1, '#c94b63');
        break;
      case 'top_sweater':
        px(ctx, x - halfW, y + 1, fullW, 6, '#4876a8');
        px(ctx, x - halfW, y + 1, fullW, 1, '#6c99c9');
        px(ctx, x - (halfW - 1), y + 3, fullW - 2, 1, '#8fb8e0');
        px(ctx, x - halfW, y + 6, fullW, 1, '#32567d');
        break;
      case 'top_flannel':
        px(ctx, x - halfW, y + 1, fullW, 6, '#b83c34');
        px(ctx, x - 3, y + 1, 1, 6, '#5c1e1a');
        px(ctx, x + 1, y + 1, 1, 6, '#5c1e1a');
        px(ctx, x - halfW, y + 3, fullW, 1, '#5c1e1a');
        px(ctx, x - halfW, y + 5, fullW, 1, '#8c2822');
        break;
      case 'top_raincoat':
        px(ctx, x - halfW, y + 1, fullW, 7, '#ebb934');
        px(ctx, x - halfW, y + 1, fullW, 1, '#fae078');
        px(ctx, x, y + 2, 1, 5, '#b87d14');
        px(ctx, x + 1, y + 3, 1, 1, '#4a2e1b');
        px(ctx, x + 1, y + 5, 1, 1, '#4a2e1b');
        break;
      case 'top_captain':
        px(ctx, x - halfW, y + 1, fullW, 7, '#223557');
        px(ctx, x - 1, y + 1, 2, 6, '#f2f4f7');
        px(ctx, x - 3, y + 3, 1, 1, '#f0c446');
        px(ctx, x + 2, y + 3, 1, 1, '#f0c446');
        px(ctx, x - 3, y + 5, 1, 1, '#f0c446');
        px(ctx, x + 2, y + 5, 1, 1, '#f0c446');
        break;
      case 'top_striped':
      default:
        px(ctx, x - halfW, y + 1, fullW, 6, '#f5f2e6');
        px(ctx, x - halfW, y + 2, fullW, 1, '#396294');
        px(ctx, x - halfW, y + 4, fullW, 1, '#396294');
        px(ctx, x - halfW, y + 6, fullW, 1, '#396294');
        break;
    }
  }

  // If wearing overalls, draw cute straps over the shirt!
  if (bottomId === 'bottom_overalls') {
    px(ctx, x - 3, y + 1, 2, 6, '#4c7559');
    px(ctx, x + 1, y + 1, 2, 6, '#4c7559');
    px(ctx, x - 3, y + 4, 6, 3, '#4c7559');
    px(ctx, x - 2, y + 3, 1, 1, '#f0c446');
    px(ctx, x + 1, y + 3, 1, 1, '#f0c446');
  }
}

function drawHairLayer(
  ctx: CanvasRenderingContext2D,
  x: number,
  headY: number,
  hairStyle: number,
  hair: string,
  hairHi: string,
  outline: string
) {
  // Crown base
  px(ctx, x - 6, headY - 1, 12, 4, outline);
  px(ctx, x - 5, headY - 1, 10, 3, hair);
  px(ctx, x - 3, headY - 1, 5, 1, hairHi);

  switch (hairStyle) {
    case 0: // Kısa Dalgalı
      px(ctx, x - 6, headY + 1, 2, 5, hair);
      px(ctx, x - 4, headY + 1, 3, 2, hair);
      px(ctx, x, headY + 1, 3, 2, hair);
      px(ctx, x + 3, headY + 1, 2, 3, hair);
      break;
    case 1: // Uzun Düz
      px(ctx, x - 6, headY + 1, 2, 9, hair);
      px(ctx, x - 4, headY + 1, 7, 2, hair);
      px(ctx, x + 4, headY + 1, 2, 7, hair);
      break;
    case 2: // Sevimli Topuz
      px(ctx, x - 6, headY + 1, 2, 4, hair);
      px(ctx, x - 4, headY + 1, 8, 2, hair);
      px(ctx, x + 4, headY + 1, 1, 3, hair);
      break;
    case 3: // Küt Bob
      px(ctx, x - 6, headY + 1, 2, 7, hair);
      px(ctx, x + 4, headY + 1, 2, 6, hair);
      px(ctx, x - 4, headY + 1, 8, 2, hair);
      break;
    case 4: // Kıvırcık
      px(ctx, x - 7, headY, 3, 6, hair);
      px(ctx, x + 4, headY, 3, 5, hair);
      px(ctx, x - 4, headY - 2, 8, 3, hair);
      px(ctx, x - 2, headY - 2, 4, 1, hairHi);
      px(ctx, x - 4, headY + 1, 2, 2, hair);
      px(ctx, x + 1, headY + 1, 2, 2, hair);
      break;
    case 5: // At Kuyruğu (soft side-swept bangs + face-framing strands)
      px(ctx, x - 6, headY + 1, 2, 6, hair);
      px(ctx, x - 4, headY + 1, 6, 2, hair);
      px(ctx, x + 2, headY + 1, 3, 3, hair);
      px(ctx, x + 4, headY + 2, 2, 4, hair);
      break;
    case 6: // İkili Topuz (cute parted bangs + side wisps)
      px(ctx, x - 6, headY + 1, 2, 5, hair);
      px(ctx, x - 4, headY + 1, 3, 2, hair);
      px(ctx, x + 1, headY + 1, 3, 2, hair);
      px(ctx, x + 4, headY + 1, 2, 5, hair);
      break;
  }
}

function drawHatLayer(
  ctx: CanvasRenderingContext2D,
  x: number,
  headY: number,
  hatId: string,
  outline: string
) {
  switch (hatId) {
    case 'hat_straw':
      // Wide cozy straw brim + red ribbon
      px(ctx, x - 9, headY - 1, 18, 3, outline);
      px(ctx, x - 8, headY, 16, 1, '#e6c36c');
      px(ctx, x - 6, headY - 4, 12, 4, outline);
      px(ctx, x - 5, headY - 3, 10, 3, '#f0d27f');
      px(ctx, x - 5, headY - 1, 10, 1, '#c9443e');
      break;
    case 'hat_beanie':
      // Cozy red beanie with pom-pom
      px(ctx, x - 6, headY - 4, 12, 5, outline);
      px(ctx, x - 5, headY - 3, 10, 3, '#c93e38');
      px(ctx, x - 5, headY - 1, 10, 2, '#e35d54');
      px(ctx, x - 2, headY - 6, 4, 3, outline);
      px(ctx, x - 1, headY - 5, 2, 2, '#f7e9d7');
      break;
    case 'hat_rain':
      // Yellow fisherman's sou'wester hat
      px(ctx, x - 8, headY - 1, 16, 3, outline);
      px(ctx, x - 7, headY, 14, 1, '#d99e1e');
      px(ctx, x - 6, headY - 4, 12, 4, outline);
      px(ctx, x - 5, headY - 3, 10, 3, '#f5c73b');
      px(ctx, x - 4, headY - 3, 6, 1, '#ffe680');
      break;
    case 'hat_frog':
      // Adorable green frog beanie with two big eyes!
      px(ctx, x - 6, headY - 4, 12, 5, outline);
      px(ctx, x - 5, headY - 3, 10, 3, '#58a852');
      px(ctx, x - 5, headY - 1, 10, 1, '#7bc96f');
      // Frog eye bumps
      px(ctx, x - 5, headY - 6, 4, 3, outline);
      px(ctx, x + 1, headY - 6, 4, 3, outline);
      px(ctx, x - 4, headY - 5, 2, 2, '#ffffff');
      px(ctx, x + 2, headY - 5, 2, 2, '#ffffff');
      px(ctx, x - 3, headY - 5, 1, 1, '#1a1a1a');
      px(ctx, x + 3, headY - 5, 1, 1, '#1a1a1a');
      break;
    case 'hat_captain':
      // Crisp white & navy captain's cap with gold anchor badge
      px(ctx, x - 6, headY - 5, 13, 5, outline);
      px(ctx, x - 5, headY - 4, 11, 3, '#f2f5fa');
      px(ctx, x - 5, headY - 1, 12, 2, '#1e3054');
      px(ctx, x + 4, headY, 4, 1, '#162440'); // visor
      px(ctx, x, headY - 3, 2, 2, '#f0c446'); // gold anchor
      break;
    case 'hat_star':
      // Starry night wizard fisherman hat
      px(ctx, x - 8, headY - 1, 16, 3, outline);
      px(ctx, x - 7, headY, 14, 1, '#313d75');
      px(ctx, x - 5, headY - 4, 10, 4, outline);
      px(ctx, x - 4, headY - 3, 8, 3, '#2d3a70');
      px(ctx, x - 3, headY - 7, 6, 4, outline);
      px(ctx, x - 2, headY - 6, 4, 3, '#3b4c8f');
      px(ctx, x - 1, headY - 8, 2, 2, '#3b4c8f');
      // Golden stars
      px(ctx, x - 2, headY - 3, 1, 1, '#ffe46b');
      px(ctx, x + 2, headY - 2, 1, 1, '#ffe46b');
      px(ctx, x, headY - 5, 1, 1, '#ffe46b');
      break;
  }
}

function drawFishingRod(
  ctx: CanvasRenderingContext2D,
  handX: number,
  handY: number,
  color: string,
  phase: FishingPhase,
  timeSec: number
): { tipX: number; tipY: number } {

  // Angle rod based on phase
  let tipDx = 24;
  let tipDy = -16;

  if (phase === 'casting') {
    tipDx = 14;
    tipDy = -24;
  } else if (phase === 'waiting') {
    tipDx = 26;
    tipDy = -13 + Math.round(Math.sin(timeSec * 2) * 1);
  } else if (phase === 'bite') {
    tipDx = 27;
    tipDy = -8 + Math.round(Math.sin(timeSec * 25) * 2);
  } else if (phase === 'minigame') {
    tipDx = 25;
    tipDy = -7 + Math.round(Math.sin(timeSec * 16) * 2);
  } else if (phase === 'caught') {
    tipDx = 16;
    tipDy = -25;
  }

  // Draw stepped pixel rod with bend during bite/minigame
  const bend = phase === 'minigame' || phase === 'bite' ? 6 : 1.5;
  const steps = 14;
  let lastX = handX;
  let lastY = handY;

  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const rx = Math.round(handX + tipDx * t);
    const ry = Math.round(handY + tipDy * t + bend * t * t);
    px(ctx, rx, ry, i < 4 ? 2 : 1, i < 4 ? 2 : 1, i < 3 ? '#4a2b18' : color);
    lastX = rx;
    lastY = ry;
  }

  return { tipX: lastX, tipY: lastY };
}

/**
 * Draws a crisp 16-bit pixel-art fish sprite centered inside a 24x24 virtual box.
 * Supports silhouette mode for undiscovered Encyclopedia entries.
 */
export function drawFishSprite(
  ctx: CanvasRenderingContext2D,
  fish: FishSpecies,
  sizePx: number,
  silhouette = false
) {
  ctx.imageSmoothingEnabled = false;
  ctx.clearRect(0, 0, sizePx, sizePx);

  const scale = Math.max(1, Math.floor(sizePx / 24));
  const offsetX = Math.floor((sizePx - 24 * scale) / 2);
  const offsetY = Math.floor((sizePx - 24 * scale) / 2);

  ctx.save();
  ctx.translate(offsetX, offsetY);
  ctx.scale(scale, scale);

  const out = silhouette ? '#594230' : '#241712';
  const c1 = silhouette ? '#755a44' : fish.colors.primary;
  const c2 = silhouette ? '#694f3b' : fish.colors.secondary;
  const acc = silhouette ? '#755a44' : fish.colors.accent;
  const bel = silhouette ? '#755a44' : fish.colors.belly;

  const p = (x: number, y: number, w: number, h: number, col: string) => {
    ctx.fillStyle = col;
    ctx.fillRect(x, y, w, h);
  };

  switch (fish.shape) {
    case 'carp':
    case 'bass':
    case 'trout':
    case 'salmon': {
      // Classic plump pixel fish facing right
      // Tail
      p(2, 9, 3, 6, out);
      p(1, 8, 2, 8, out);
      p(2, 9, 2, 6, c2);
      // Dorsal fin
      p(9, 5, 6, 3, out);
      p(10, 6, 4, 2, c2);
      // Bottom fin
      p(10, 16, 4, 3, out);
      p(11, 16, 2, 2, c2);
      // Main body outline
      p(5, 7, 13, 10, out);
      p(4, 9, 16, 6, out);
      p(18, 10, 3, 4, out);
      // Main body fill
      p(5, 9, 14, 6, c1);
      p(6, 8, 11, 8, c1);
      p(7, 13, 9, 3, bel);
      // Markings
      if (fish.shape === 'carp') {
        p(8, 9, 2, 2, acc);
        p(12, 10, 2, 2, acc);
        p(14, 8, 2, 2, c2);
      } else if (fish.shape === 'bass') {
        p(8, 8, 2, 4, c2);
        p(12, 8, 2, 4, c2);
        p(15, 9, 1, 3, c2);
      } else if (fish.shape === 'trout') {
        p(7, 11, 9, 1, acc);
        p(9, 9, 1, 1, c2);
        p(13, 9, 1, 1, c2);
        p(11, 10, 1, 1, c2);
      } else {
        // salmon
        p(6, 11, 11, 2, acc);
        p(18, 11, 2, 2, c1);
      }
      // Eye
      if (!silhouette) {
        p(16, 10, 2, 2, '#1b1412');
        p(16, 10, 1, 1, '#ffffff');
      }
      break;
    }

    case 'sunfish': {
      // Round radiant sunfish
      p(2, 9, 3, 6, out);
      p(2, 10, 2, 4, c2);
      p(8, 4, 8, 16, out);
      p(6, 6, 12, 12, out);
      p(5, 8, 15, 8, out);
      p(7, 7, 10, 10, c1);
      p(6, 9, 13, 6, c1);
      p(9, 6, 6, 12, acc);
      p(8, 12, 8, 4, bel);
      p(10, 8, 4, 2, c2);
      if (!silhouette) {
        p(16, 10, 2, 2, '#1b1412');
        p(16, 10, 1, 1, '#ffffff');
      }
      break;
    }

    case 'monster': {
      // Cute Nessie-like baby lake monster!
      p(3, 14, 15, 5, out);
      p(13, 6, 6, 10, out);
      p(14, 5, 7, 5, out);
      // Flippers
      p(7, 18, 3, 2, out);
      p(13, 18, 3, 2, out);
      // Fill
      p(4, 15, 13, 3, c1);
      p(6, 14, 8, 2, c1);
      p(14, 7, 4, 9, c1);
      p(15, 6, 5, 3, c1);
      // Belly & cute dorsal bumps
      p(16, 9, 2, 7, bel);
      p(6, 13, 2, 1, acc);
      p(9, 12, 2, 2, acc);
      p(12, 13, 2, 1, acc);
      // Cute blush + eye
      if (!silhouette) {
        p(17, 7, 2, 2, '#1a1514');
        p(17, 7, 1, 1, '#ffffff');
        p(19, 8, 1, 1, '#f2949c');
      }
      break;
    }

    case 'catfish': {
      // Wide whiskered catfish
      p(2, 9, 4, 6, out);
      p(2, 10, 3, 4, c2);
      p(5, 8, 14, 8, out);
      p(16, 9, 5, 6, out);
      p(6, 9, 13, 6, c1);
      p(8, 13, 9, 2, bel);
      p(9, 7, 4, 2, c2);
      // Whiskers!
      p(19, 13, 3, 1, out);
      p(20, 15, 2, 1, out);
      p(18, 15, 2, 2, out);
      if (!silhouette) {
        p(16, 10, 2, 2, '#1a1412');
        p(16, 10, 1, 1, '#ffffff');
      }
      break;
    }

    case 'pike':
    case 'sturgeon': {
      // Sleek elongated predator / crystal armored sturgeon
      p(1, 9, 3, 6, out);
      p(2, 10, 2, 4, c2);
      p(4, 9, 17, 6, out);
      p(18, 10, 4, 4, out);
      p(8, 7, 6, 2, out);
      p(5, 10, 15, 4, c1);
      p(7, 12, 11, 2, bel);
      if (fish.shape === 'sturgeon') {
        // Shimmering crystal ridge scutes
        p(7, 8, 2, 2, acc);
        p(10, 8, 2, 2, acc);
        p(13, 8, 2, 2, acc);
        p(16, 9, 2, 1, acc);
      } else {
        p(7, 10, 10, 1, acc);
      }
      if (!silhouette) {
        p(18, 11, 2, 1, '#1a1412');
      }
      break;
    }

    case 'clownfish': {
      // Cute vibrant striped clownfish
      p(2, 9, 3, 6, out);
      p(3, 10, 2, 4, c1);
      p(5, 7, 13, 10, out);
      p(4, 9, 16, 6, out);
      p(6, 8, 12, 8, c1);
      // White bands with dark edge
      p(8, 8, 3, 8, c2);
      p(9, 8, 1, 8, acc);
      p(13, 8, 3, 8, c2);
      p(14, 8, 1, 8, acc);
      if (!silhouette) {
        p(16, 10, 2, 2, '#1a1412');
        p(16, 10, 1, 1, '#ffffff');
      }
      break;
    }

    case 'puffer': {
      // Adorable round spiky pufferfish
      p(2, 10, 3, 4, out);
      p(3, 11, 2, 2, c2);
      p(6, 6, 12, 12, out);
      p(5, 8, 14, 8, out);
      p(8, 5, 8, 14, out);
      // Spikes
      p(9, 4, 1, 1, out);
      p(14, 4, 1, 1, out);
      p(9, 19, 1, 1, out);
      p(14, 19, 1, 1, out);
      p(19, 11, 1, 2, out);
      // Fill
      p(7, 7, 10, 10, c1);
      p(6, 9, 12, 6, c1);
      p(8, 13, 8, 4, bel);
      p(9, 8, 2, 1, c2);
      p(12, 9, 2, 1, c2);
      if (!silhouette) {
        p(15, 10, 2, 2, '#1a1412');
        p(15, 10, 1, 1, '#ffffff');
      }
      break;
    }

    case 'seahorse': {
      // Graceful golden pixel seahorse
      p(9, 3, 6, 5, out);
      p(14, 5, 4, 3, out); // snout
      p(8, 8, 7, 7, out);
      p(9, 15, 5, 4, out);
      p(11, 18, 4, 3, out);
      p(13, 16, 2, 3, out); // curled tail
      // Fill
      p(10, 4, 4, 4, c1);
      p(14, 6, 3, 1, c1);
      p(9, 9, 5, 5, c1);
      p(10, 14, 3, 4, c1);
      p(12, 18, 2, 2, c2);
      // Belly ridges & dorsal fin
      p(12, 9, 2, 5, bel);
      p(7, 9, 2, 4, acc);
      if (!silhouette) {
        p(12, 5, 1, 1, '#1a1412');
      }
      break;
    }

    case 'eel': {
      // Wavy emerald moray eel
      p(2, 12, 6, 5, out);
      p(6, 9, 7, 6, out);
      p(11, 11, 6, 5, out);
      p(15, 8, 7, 6, out);
      // Fill
      p(3, 13, 5, 3, c1);
      p(7, 10, 5, 4, c1);
      p(11, 12, 5, 3, c1);
      p(16, 9, 5, 4, c1);
      // Bright yellow-green ridge
      p(7, 9, 4, 1, acc);
      p(16, 8, 4, 1, acc);
      if (!silhouette) {
        p(19, 10, 2, 1, '#fff375');
        p(20, 10, 1, 1, '#1a1412');
      }
      break;
    }

    case 'ray': {
      // Wide diamond rainbow manta ray
      p(2, 12, 6, 2, out); // tail
      p(3, 12, 4, 1, c2);
      p(10, 4, 4, 16, out);
      p(8, 6, 8, 12, out);
      p(6, 8, 12, 8, out);
      p(5, 10, 15, 4, out);
      // Rainbow shimmer wings
      p(7, 9, 10, 6, c1);
      p(9, 7, 6, 10, c2);
      p(11, 5, 2, 14, acc);
      p(12, 9, 5, 6, bel);
      if (!silhouette) {
        p(16, 10, 1, 1, '#1a1412');
        p(16, 13, 1, 1, '#1a1412');
      }
      break;
    }

    case 'angler': {
      // Round deepsea anglerfish with glowing lantern lure!
      p(2, 10, 3, 5, out);
      p(3, 11, 2, 3, c2);
      p(5, 7, 13, 11, out);
      p(6, 8, 11, 9, c1);
      p(8, 14, 7, 3, c2);
      // Mouth & little pixel teeth
      p(15, 13, 3, 3, out);
      if (!silhouette) {
        p(16, 13, 1, 1, '#ffffff');
        p(17, 15, 1, 1, '#ffffff');
      }
      // Fishing lure stalk & glowing bulb
      p(15, 5, 2, 3, out);
      p(17, 4, 3, 2, out);
      p(19, 6, 3, 3, silhouette ? out : acc);
      if (!silhouette) {
        p(20, 7, 1, 1, '#ffffff');
        p(14, 10, 2, 2, '#9cf5ff');
        p(15, 10, 1, 1, '#1a1412');
      }
      break;
    }

    case 'swordfish': {
      // Sleek swordfish with long blade bill and tall dorsal fin
      p(1, 9, 3, 7, out);
      p(2, 10, 1, 5, c2);
      p(9, 4, 4, 6, out);
      p(10, 5, 2, 5, c2);
      p(4, 9, 13, 6, out);
      p(17, 11, 6, 2, out); // long sword!
      p(5, 10, 12, 4, c1);
      p(7, 12, 9, 2, bel);
      p(17, 11, 5, 1, acc);
      if (!silhouette) {
        p(14, 11, 2, 1, '#1a1412');
      }
      break;
    }

    case 'squid': {
      // Crimson giant squid
      p(4, 7, 11, 10, out);
      p(2, 9, 5, 6, out); // fins
      p(5, 8, 9, 8, c1);
      p(3, 10, 3, 4, c2);
      p(7, 9, 4, 2, acc);
      // Tentacles reaching right
      p(15, 8, 6, 2, out);
      p(15, 11, 7, 2, out);
      p(15, 14, 6, 2, out);
      p(15, 9, 5, 1, c1);
      p(15, 12, 6, 1, c1);
      p(15, 15, 5, 1, c1);
      if (!silhouette) {
        p(12, 10, 2, 2, '#ffe875');
        p(13, 11, 1, 1, '#1a1412');
      }
      break;
    }

    case 'jellyfish': {
      // Bioluminescent moonlight jellyfish
      p(6, 4, 12, 8, out);
      p(8, 3, 8, 9, out);
      p(7, 5, 10, 6, c1);
      p(9, 4, 6, 4, acc);
      p(7, 10, 10, 2, c2);
      // Trailing glowing tendrils
      p(7, 12, 2, 7, c1);
      p(11, 12, 2, 9, acc);
      p(15, 12, 2, 7, c1);
      p(9, 13, 1, 5, c2);
      p(14, 13, 1, 6, c2);
      break;
    }

    case 'leviathan': {
      // Majestic coiled ancient sea dragon / leviathan with glowing runes!
      p(2, 11, 5, 6, out);
      p(5, 8, 8, 8, out);
      p(11, 10, 6, 6, out);
      p(15, 5, 7, 9, out);
      // Horns & fins
      p(16, 3, 2, 3, acc);
      p(19, 3, 2, 3, acc);
      // Body fill
      p(3, 12, 4, 4, c2);
      p(6, 9, 6, 6, c1);
      p(11, 11, 5, 4, c1);
      p(16, 6, 5, 7, c1);
      // Glowing bioluminescent spots
      p(7, 10, 2, 1, acc);
      p(10, 12, 2, 1, acc);
      p(13, 12, 1, 1, acc);
      p(17, 10, 3, 2, bel);
      if (!silhouette) {
        p(19, 7, 2, 2, '#75ffd6');
        p(20, 7, 1, 1, '#ffffff');
      }
      break;
    }

    case 'frogfish': {
      // Plump spotted swamp frogfish with broad jaw & lure spine
      p(2, 10, 4, 5, out);
      p(5, 7, 13, 11, out);
      p(16, 9, 4, 8, out);
      // Lure antenna on forehead
      p(17, 5, 2, 3, acc);
      p(19, 4, 2, 2, acc);
      // Tail & plump body fill
      p(3, 11, 3, 3, c2);
      p(6, 8, 11, 9, c1);
      p(16, 10, 3, 6, c1);
      p(7, 14, 9, 3, bel);
      // Mottled swamp spots
      p(8, 9, 2, 2, acc);
      p(12, 11, 2, 2, c2);
      p(9, 13, 2, 1, acc);
      p(14, 9, 1, 1, acc);
      // Wide frog mouth + expressive eye
      p(17, 14, 2, 1, out);
      if (!silhouette) {
        p(16, 10, 2, 2, '#1d1912');
        p(16, 10, 1, 1, '#e8ff9c');
      }
      break;
    }

    case 'ghostcat': {
      // Translucent spectral swamp catfish with trailing ghostly fins & long barbels
      p(1, 11, 5, 4, out);
      p(4, 9, 7, 7, out);
      p(9, 7, 9, 9, out);
      p(16, 9, 4, 6, out);
      // Spectral misty tail wisps
      p(2, 12, 4, 2, acc);
      p(5, 10, 5, 5, c2);
      p(10, 8, 7, 7, c1);
      p(16, 10, 3, 4, c1);
      p(11, 12, 6, 3, bel);
      // Ethereal glowing spine & whiskers
      p(11, 7, 4, 1, acc);
      p(19, 12, 3, 1, acc);
      p(18, 15, 3, 1, acc);
      p(15, 16, 2, 2, c2);
      if (!silhouette) {
        p(16, 10, 2, 2, '#ffffff');
        p(17, 10, 1, 1, '#7cf7e4');
      }
      break;
    }

    case 'swampdragon': {
      // Ancient mossy horned swamp dragon with glowing lime-emerald spines
      p(2, 12, 5, 5, out);
      p(5, 8, 7, 8, out);
      p(10, 10, 6, 6, out);
      p(14, 5, 7, 9, out);
      // Antler-like mossy horns & glowing dorsal moss
      p(15, 3, 2, 3, acc);
      p(18, 2, 2, 4, acc);
      p(7, 6, 3, 2, acc);
      p(11, 8, 3, 2, acc);
      // Coiled scaly body
      p(3, 13, 4, 3, c2);
      p(6, 9, 5, 6, c1);
      p(11, 11, 4, 4, c1);
      p(15, 6, 5, 7, c1);
      // Belly plates & bioluminescent swamp runes
      p(15, 10, 4, 3, bel);
      p(7, 11, 2, 1, acc);
      p(12, 12, 2, 1, acc);
      if (!silhouette) {
        p(18, 7, 2, 2, '#d6ff66');
        p(19, 7, 1, 1, '#ffffff');
      }
      break;
    }

    case 'cod': {
      // Sturdy Arctic cod with triple dorsal ridge, chin barbel & frost speckles
      p(2, 9, 4, 6, out);
      p(5, 7, 13, 10, out);
      p(16, 9, 5, 7, out);
      // Dorsal fins
      p(8, 5, 3, 2, c2);
      p(12, 5, 3, 2, c2);
      // Body fill
      p(3, 10, 3, 4, c2);
      p(6, 8, 11, 8, c1);
      p(16, 10, 4, 5, c1);
      p(7, 13, 11, 3, bel);
      // Lateral ice line & speckles
      p(7, 11, 8, 1, acc);
      p(9, 9, 1, 1, acc);
      p(13, 9, 1, 1, acc);
      // Signature cod chin barbel
      p(18, 15, 1, 2, bel);
      if (!silhouette) {
        p(17, 10, 2, 2, '#161f29');
        p(17, 10, 1, 1, '#ffffff');
      }
      break;
    }

    case 'herring': {
      // Sleek, fast silver-blue glacial herring with sharp forked tail
      p(2, 8, 3, 3, out);
      p(2, 13, 3, 3, out);
      p(4, 10, 3, 4, out);
      p(6, 9, 13, 6, out);
      p(18, 10, 3, 4, out);
      // Forked tail fill
      p(3, 9, 2, 2, c2);
      p(3, 13, 2, 2, c2);
      p(5, 11, 2, 2, c2);
      // Streamlined shimmering body
      p(7, 10, 11, 4, c1);
      p(18, 11, 2, 2, c1);
      p(8, 12, 10, 2, bel);
      p(9, 10, 6, 1, acc);
      if (!silhouette) {
        p(18, 11, 1, 1, '#101d2b');
      }
      break;
    }

    case 'iceray': {
      // Faceted crystalline ice manta ray with glowing frost core & slender tail
      p(2, 11, 6, 2, out);
      p(6, 8, 12, 8, out);
      p(9, 4, 6, 16, out);
      p(17, 10, 4, 4, out);
      // Tail + diamond ice wings
      p(2, 11, 5, 2, c2);
      p(7, 9, 10, 6, c1);
      p(10, 5, 4, 14, c1);
      p(17, 11, 3, 2, c1);
      // Glowing crystalline facets
      p(10, 9, 4, 6, acc);
      p(11, 10, 2, 4, bel);
      p(11, 6, 2, 2, acc);
      p(11, 16, 2, 2, acc);
      if (!silhouette) {
        p(17, 11, 1, 1, '#1b3d5c');
        p(17, 12, 1, 1, '#ffffff');
      }
      break;
    }

    case 'auroraleviathan': {
      // Majestic shimmering Northern Lights Leviathan with prismatic aurora crest
      p(2, 12, 5, 5, out);
      p(5, 8, 8, 8, out);
      p(11, 10, 6, 6, out);
      p(15, 5, 7, 9, out);
      // Shimmering aurora crown & ribbon fins (emerald, cyan, soft violet)
      p(6, 5, 4, 3, acc);
      p(10, 7, 3, 3, '#c894ff');
      p(16, 2, 2, 4, acc);
      p(19, 3, 2, 3, '#c894ff');
      // Body fill
      p(3, 13, 4, 3, c2);
      p(6, 9, 6, 6, c1);
      p(11, 11, 5, 4, c1);
      p(16, 6, 5, 7, c1);
      // Prismatic aurora stripes
      p(7, 10, 3, 2, acc);
      p(12, 12, 3, 1, '#c894ff');
      p(17, 10, 3, 2, bel);
      if (!silhouette) {
        p(19, 7, 2, 2, '#9effea');
        p(20, 7, 1, 1, '#ffffff');
      }
      break;
    }

    case 'phoenix': {
      // Blazing golden-crimson Phoenix Firefish with swept flame-wing fins & fiery tail
      p(1, 7, 5, 4, out);
      p(1, 13, 5, 4, out);
      p(4, 9, 4, 6, out);
      p(7, 6, 11, 12, out);
      p(17, 8, 4, 8, out);
      // Flame crest on crown & back
      p(10, 3, 5, 4, acc);
      p(14, 4, 4, 3, c2);
      // Flowing flame tail plumes
      p(2, 8, 3, 2, acc);
      p(2, 14, 3, 2, acc);
      p(4, 10, 4, 4, c2);
      // Radiant golden-crimson body
      p(8, 7, 9, 10, c1);
      p(17, 9, 3, 6, c1);
      // Glowing amber wing fin & golden belly
      p(9, 10, 6, 4, acc);
      p(11, 11, 3, 2, bel);
      p(10, 15, 7, 2, bel);
      if (!silhouette) {
        p(18, 10, 2, 2, '#fff9bd');
        p(19, 10, 1, 1, '#ffffff');
      }
      break;
    }
  }

  ctx.restore();
}

/**
 * Draws a crisp 16x16 pixel icon for any clothing item in Market / Wardrobe cards
 */
export function drawClothingIcon(
  ctx: CanvasRenderingContext2D,
  item: ClothingItem,
  sizePx: number
) {
  ctx.imageSmoothingEnabled = false;
  ctx.clearRect(0, 0, sizePx, sizePx);

  const scale = Math.max(1, Math.floor(sizePx / 20));
  const ox = Math.floor((sizePx - 20 * scale) / 2);
  const oy = Math.floor((sizePx - 20 * scale) / 2);

  ctx.save();
  ctx.translate(ox, oy);
  ctx.scale(scale, scale);

  const out = '#261710';
  if (item.slot === 'hat') {
    drawHatLayer(ctx, 10, 13, item.id, out);
  } else if (item.slot === 'top') {
    drawTopLayer(ctx, 10, 6, item.id, '', out);
  } else if (item.slot === 'bottom') {
    drawBottomLayer(ctx, 10, 7, item.id, '#ecc09b', out);
  } else if (item.slot === 'shoes') {
    drawShoesLayer(ctx, 10, 9, item.id, '#ecc09b', out);
  }

  ctx.restore();
}

/**
 * Draws a crisp 16-bit pixel icon for any individual Rod, Hook, or Bait item in Market
 */
export function drawGearIcon(
  ctx: CanvasRenderingContext2D,
  item: GearItemDefinition,
  sizePx: number
) {
  ctx.imageSmoothingEnabled = false;
  ctx.clearRect(0, 0, sizePx, sizePx);

  const scale = Math.max(1, Math.floor(sizePx / 20));
  const ox = Math.floor((sizePx - 20 * scale) / 2);
  const oy = Math.floor((sizePx - 20 * scale) / 2);

  ctx.save();
  ctx.translate(ox, oy);
  ctx.scale(scale, scale);

  const out = '#261710';
  const col = item.color;
  const acc = item.accentColor;

  if (item.category === 'rod') {
    for (let i = 0; i < 12; i++) {
      px(ctx, 3 + i, 15 - i, 2, 2, out);
      px(ctx, 3 + i, 15 - i, 1, 1, i < 3 ? '#5c361d' : i % 3 === 0 ? acc : col);
    }
    // Reel seat detail on higher tier rods
    if (item.tier >= 2) {
      px(ctx, 6, 13, 3, 3, out);
      px(ctx, 7, 14, 1, 1, acc);
    }
    // Line + bobber (glows uniquely for tiers 4-7!)
    px(ctx, 15, 5, 1, 8, '#e8f4fa');
    const bobberCol =
      item.id === 'rod_obsidian'
        ? '#ff7336'
        : item.id === 'rod_glacial'
          ? '#a8f6ff'
          : item.id === 'rod_willow'
            ? '#9cff6b'
            : item.tier >= 4
              ? '#75f5ff'
              : '#d9483b';
    px(ctx, 14, 13, 3, 2, bobberCol);
    if (item.tier >= 5) {
      px(ctx, 15, 4, 1, 1, acc);
      px(ctx, 12, 4, 1, 1, '#ffffff');
    }
  } else if (item.category === 'hook') {
    // Gleaming curved pixel fishing hook (Kanca)
    px(ctx, 10, 3, 4, 3, out);
    px(ctx, 11, 4, 2, 1, acc); // eyelet
    px(ctx, 11, 6, 3, 8, out);
    px(ctx, 12, 6, 1, 8, col); // shank
    px(ctx, 6, 13, 8, 4, out);
    px(ctx, 7, 14, 6, 2, col); // curve
    px(ctx, 5, 10, 3, 5, out);
    px(ctx, 6, 11, 1, 3, col); // hook tip
    px(ctx, 7, 10, 2, 2, acc); // sharp barb shine
    if (item.tier >= 3) {
      // Extra metallic / elemental sparkle on high-tier hooks
      px(ctx, 14, 7, 1, 1, '#ffffff');
      px(ctx, 4, 9, 1, 1, acc);
    }
    if (item.tier >= 5) {
      px(ctx, 15, 11, 1, 1, acc);
      px(ctx, 9, 17, 1, 1, '#ffffff');
    }
  } else {
    // Distinct pixel icons for each Bait (Yem)
    if (item.id === 'bait_worm') {
      // Cute wiggly garden worm
      px(ctx, 4, 11, 5, 4, out);
      px(ctx, 7, 8, 6, 4, out);
      px(ctx, 11, 10, 5, 4, out);
      px(ctx, 5, 12, 3, 2, col);
      px(ctx, 8, 9, 4, 2, col);
      px(ctx, 12, 11, 3, 2, col);
      px(ctx, 9, 9, 2, 1, acc);
      px(ctx, 13, 11, 1, 1, acc);
    } else if (item.id === 'bait_spoon') {
      // Gleaming metallic spoon lure
      px(ctx, 9, 3, 2, 3, '#f5d469');
      px(ctx, 6, 6, 8, 9, out);
      px(ctx, 7, 7, 6, 7, col);
      px(ctx, 8, 8, 2, 4, acc);
      px(ctx, 10, 11, 2, 2, '#e04f43');
      px(ctx, 9, 15, 2, 3, out);
      px(ctx, 11, 16, 2, 1, out);
    } else if (item.id === 'bait_shrimp') {
      // Plump curved shrimp bait
      px(ctx, 5, 6, 8, 4, out);
      px(ctx, 10, 8, 5, 6, out);
      px(ctx, 7, 12, 6, 4, out);
      px(ctx, 6, 7, 6, 2, col);
      px(ctx, 11, 9, 3, 4, col);
      px(ctx, 8, 13, 4, 2, col);
      px(ctx, 8, 7, 1, 2, acc);
      px(ctx, 12, 10, 1, 2, acc);
      px(ctx, 6, 8, 1, 1, '#1c120d'); // eye
      px(ctx, 4, 5, 2, 1, acc); // whisker
    } else if (item.id === 'bait_firefly') {
      // Glowing swamp firefly lantern bait
      px(ctx, 7, 3, 6, 3, out);
      px(ctx, 8, 4, 4, 1, '#9e6b3b'); // cork
      px(ctx, 5, 6, 10, 10, out);
      px(ctx, 6, 7, 8, 8, '#284a3b'); // jar glass
      px(ctx, 8, 9, 4, 4, col); // glowing firefly core
      px(ctx, 9, 10, 2, 2, acc); // bright center
      px(ctx, 7, 8, 2, 1, '#d8ffe8'); // tiny wing
      px(ctx, 4, 8, 1, 1, col);
      px(ctx, 15, 11, 1, 1, acc);
    } else if (item.id === 'bait_krill') {
      // Frost-dusted Arctic Krill bait
      px(ctx, 4, 7, 9, 4, out);
      px(ctx, 10, 9, 6, 5, out);
      px(ctx, 7, 12, 6, 4, out);
      px(ctx, 5, 8, 7, 2, col);
      px(ctx, 11, 10, 4, 3, col);
      px(ctx, 8, 13, 4, 2, acc);
      px(ctx, 7, 8, 2, 1, '#ffffff'); // frost shimmer
      px(ctx, 5, 9, 1, 1, '#102436'); // eye
      px(ctx, 3, 6, 2, 1, acc); // frost antennae
      px(ctx, 15, 6, 1, 1, '#ffffff');
      px(ctx, 14, 5, 1, 1, acc);
    } else if (item.id === 'bait_phoenix') {
      // Blazing golden-crimson Phoenix Essence feather lure
      px(ctx, 9, 3, 4, 4, out);
      px(ctx, 6, 5, 9, 8, out);
      px(ctx, 5, 9, 8, 7, out);
      px(ctx, 4, 14, 4, 3, out);
      px(ctx, 7, 6, 7, 6, col); // crimson flame
      px(ctx, 6, 10, 6, 5, col);
      px(ctx, 9, 6, 4, 5, acc); // golden core
      px(ctx, 8, 10, 3, 3, acc);
      px(ctx, 10, 7, 2, 2, '#fff9bd'); // white-hot center
      px(ctx, 5, 15, 2, 1, '#f5d469'); // quill
      px(ctx, 15, 4, 1, 1, acc);
      px(ctx, 4, 7, 1, 1, '#fff9bd');
    } else {
      // Glowing Crystal Lure (bait_crystal)
      px(ctx, 9, 2, 2, 3, '#f5d469');
      px(ctx, 8, 5, 4, 11, out);
      px(ctx, 6, 7, 8, 7, out);
      px(ctx, 7, 8, 6, 5, col);
      px(ctx, 9, 6, 2, 9, col);
      px(ctx, 8, 8, 2, 3, acc);
      px(ctx, 11, 11, 1, 1, '#ffffff');
      px(ctx, 4, 6, 1, 1, acc);
      px(ctx, 15, 13, 1, 1, acc);
    }
  }

  ctx.restore();
}
