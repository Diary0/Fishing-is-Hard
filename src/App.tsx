import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  BookOpen,
  ChevronDown,
  ChevronUp,
  Compass,
  Fish,
  Settings,
  Shirt,
  ShoppingBag,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { soundEngine } from './audio/soundEngine';
import { CatchModal } from './components/CatchModal';
import { CharacterSetupModal } from './components/CharacterSetupModal';
import { EncyclopediaPanel } from './components/EncyclopediaPanel';
import { LocationsPanel } from './components/LocationsPanel';
import { MinigameOverlay } from './components/MinigameOverlay';
import { ShopPanel } from './components/ShopPanel';
import { WardrobePanel } from './components/WardrobePanel';
import {
  createInitialSaveData,
  FISH_SPECIES,
  getEquippedBaitStats,
  getEquippedHookStats,
  getEquippedRodStats,
  getGearUpgradePrice,
  getXpForNextLevel,
  LOCATIONS,
  migrateGearInventory,
  SAVE_STORAGE_KEY,
  selectFishForCatch,
  TIME_LABELS,
  WEATHER_LABELS,
} from './data/gameData';
import {
  createInitialSceneEntities,
  getSceneBackdropColor,
  renderGameScene,
  SceneState,
  spawnSplashParticles,
  updateSceneSimulation,
} from './graphics/sceneRenderer';
import {
  CaughtFishResult,
  CharacterAppearance,
  ClothingItem,
  ClothingSlot,
  EquippedWardrobe,
  FishingPhase,
  FishSpecies,
  FloatingText,
  GameTab,
  GearItemDefinition,
  LocationId,
  SaveData,
  TimeOfDay,
  WeatherType,
} from './types/game';

const TIME_ORDER: TimeOfDay[] = ['morning', 'sunset', 'night'];
const PHASE_DURATION_SEC = 65; // Smooth cozy day/night cycle
const BLEND_WINDOW_SEC = 8;

function loadSaveData(): SaveData {
  try {
    const raw = localStorage.getItem(SAVE_STORAGE_KEY);
    if (!raw) return createInitialSaveData();
    const parsed = JSON.parse(raw) as Partial<SaveData>;
    const fallback = createInitialSaveData();
    const migratedGearInventory = migrateGearInventory(parsed);
    const merged: SaveData = {
      ...fallback,
      ...parsed,
      appearance: { ...fallback.appearance, ...(parsed.appearance ?? {}) },
      equippedWardrobe: {
        ...fallback.equippedWardrobe,
        ...(parsed.equippedWardrobe ?? {}),
      },
      gearInventory: migratedGearInventory,
      encyclopedia: parsed.encyclopedia ?? {},
      ownedClothing: Array.isArray(parsed.ownedClothing)
        ? Array.from(new Set([...fallback.ownedClothing, ...parsed.ownedClothing]))
        : fallback.ownedClothing,
    };
    delete merged.gear;
    return merged;
  } catch {
    return createInitialSaveData();
  }
}

export default function App() {
  const [save, setSave] = useState<SaveData>(() => loadSaveData());
  const [activeTab, setActiveTab] = useState<GameTab>('fish');
  const [phase, setPhase] = useState<FishingPhase>('idle');
  const [hookedFish, setHookedFish] = useState<FishSpecies | null>(null);
  const [catchResult, setCatchResult] = useState<CaughtFishResult | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [floatingTexts, setFloatingTexts] = useState<FloatingText[]>([]);

  // Dynamic time of day & weather state (synced with canvas simulation)
  const [timeOfDay, setTimeOfDay] = useState<TimeOfDay>('morning');
  const [weather, setWeather] = useState<WeatherType>('clear');

  // Modals & Drawer
  const [showAppearanceModal, setShowAppearanceModal] = useState<boolean>(
    () => !loadSaveData().appearanceSet
  );
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [confirmResetStep, setConfirmResetStep] = useState(false);
  const [isMenuCollapsed, setIsMenuCollapsed] = useState(false);

  // Canvas & game loop refs
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const viewportContainerRef = useRef<HTMLDivElement | null>(null);
  const isHoldingRef = useRef(false);
  const biteTimerRef = useRef<number | null>(null);
  const biteTimeoutRef = useRef<number | null>(null);
  const castAnimRef = useRef<number | null>(null);
  const statusTimerRef = useRef<number | null>(null);
  const floatIdRef = useRef(1);

  // Keep latest values accessible inside animation frame without re-initializing canvas
  const sceneRef = useRef<SceneState | null>(null);
  const virtualSizeRef = useRef<{ w: number; h: number }>({ w: 240, h: 176 });
  const cycleClockRef = useRef<number>(8); // starts nicely in morning
  const weatherClockRef = useRef<number>(52); // first weather roll after ~52s
  const timeOfDayRef = useRef<TimeOfDay>('morning');
  const weatherRef = useRef<WeatherType>('clear');

  // Persist save automatically to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(SAVE_STORAGE_KEY, JSON.stringify(save));
    } catch {
      // ignore storage quota errors
    }
  }, [save]);

  // Sync mute, weather, location, and time of day to procedural sound engine
  useEffect(() => {
    soundEngine.setMuted(save.muted);
  }, [save.muted]);

  useEffect(() => {
    soundEngine.setWeather(weather);
  }, [weather]);

  useEffect(() => {
    soundEngine.setLocation(save.currentLocation);
  }, [save.currentLocation]);

  useEffect(() => {
    soundEngine.setTimeOfDay(timeOfDay);
  }, [timeOfDay]);

  // Sync mutable save/phase props into sceneRef
  useEffect(() => {
    if (!sceneRef.current) return;
    sceneRef.current.location = save.currentLocation;
    sceneRef.current.appearance = save.appearance;
    sceneRef.current.wardrobe = save.equippedWardrobe;
    sceneRef.current.rodColor = getEquippedRodStats(save.gearInventory).item.color;
    sceneRef.current.phase = phase;
  }, [save.currentLocation, save.appearance, save.equippedWardrobe, save.gearInventory, phase]);

  const showToast = useCallback((msg: string, durationMs = 2600) => {
    setStatusMessage(msg);
    if (statusTimerRef.current !== null) {
      window.clearTimeout(statusTimerRef.current);
    }
    statusTimerRef.current = window.setTimeout(() => {
      setStatusMessage(null);
    }, durationMs);
  }, []);

  const addFloatingText = useCallback((text: string, color: string, x: number, y: number) => {
    const id = floatIdRef.current++;
    setFloatingTexts((prev) => [...prev, { id, text, color, x, y, createdAt: performance.now() }]);
    window.setTimeout(() => {
      setFloatingTexts((prev) => prev.filter((item) => item.id !== id));
    }, 1500);
  }, []);

  const clearFishingTimers = useCallback(() => {
    if (biteTimerRef.current !== null) {
      window.clearTimeout(biteTimerRef.current);
      biteTimerRef.current = null;
    }
    if (biteTimeoutRef.current !== null) {
      window.clearTimeout(biteTimeoutRef.current);
      biteTimeoutRef.current = null;
    }
    if (castAnimRef.current !== null) {
      window.cancelAnimationFrame(castAnimRef.current);
      castAnimRef.current = null;
    }
  }, []);

  // Main 16-bit HTML5 Canvas Game World Loop
  useEffect(() => {
    const canvas = canvasRef.current;
    const container = viewportContainerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const computeVirtualSize = () => {
      const rect = container.getBoundingClientRect();
      const vw = 240;
      const vh =
        rect.width > 0 && rect.height > 0
          ? Math.max(148, Math.min(460, Math.round((rect.height / rect.width) * vw)))
          : virtualSizeRef.current.h;
      return { w: vw, h: vh };
    };

    const initialSize = computeVirtualSize();
    virtualSizeRef.current = initialSize;
    const entities = createInitialSceneEntities(initialSize.w, initialSize.h);

    sceneRef.current = {
      location: save.currentLocation,
      timeOfDay: 'morning',
      nextTimeOfDay: 'sunset',
      timeBlend: 0,
      weather: 'clear',
      rainIntensity: 0,
      phase: 'idle',
      appearance: save.appearance,
      wardrobe: save.equippedWardrobe,
      rodColor: getEquippedRodStats(save.gearInventory).item.color,
      bobberX: Math.floor(initialSize.w * 0.64),
      bobberY: Math.floor(initialSize.h * 0.68),
      castProgress: 0,
      particles: [],
      ripples: [],
      shadows: entities.shadows,
      fireflies: entities.fireflies,
      raindrops: entities.raindrops,
      snowflakes: entities.snowflakes,
      embers: entities.embers,
      timeSec: 0,
    };

    const updateVirtualResolution = (forceRender = false) => {
      const rect = container.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;

      const prevH = virtualSizeRef.current.h;
      const vw = 240;
      const vh = Math.max(148, Math.min(460, Math.round((rect.height / rect.width) * vw)));
      const sizeChanged = canvas.width !== vw || canvas.height !== vh;

      if (!sizeChanged && !forceRender) return;

      virtualSizeRef.current = { w: vw, h: vh };

      // Keep bobber and underwater shadows proportionally positioned when canvas resizes
      if (sceneRef.current && prevH > 0 && prevH !== vh) {
        const ratio = vh / prevH;
        const nextWaterY = Math.floor(vh * 0.56);
        sceneRef.current.bobberY = Math.max(
          nextWaterY + 10,
          Math.min(vh - 16, Math.round(sceneRef.current.bobberY * ratio))
        );
        for (const s of sceneRef.current.shadows) {
          s.y = Math.max(nextWaterY + 10, Math.min(vh - 8, s.y * ratio));
        }
      }

      if (sizeChanged) {
        canvas.width = vw;
        canvas.height = vh;
      }

      // Immediately draw a full frame in the exact same tick so resizing never flickers blank/blue
      if (sceneRef.current) {
        ctx.imageSmoothingEnabled = false;
        renderGameScene(ctx, sceneRef.current, vw, vh);
      }
    };

    updateVirtualResolution(true);
    const observer = new ResizeObserver(() => updateVirtualResolution(false));
    observer.observe(container);

    let rafId = 0;
    let lastNow = performance.now();

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - lastNow) / 1000);
      lastNow = now;

      const scene = sceneRef.current;
      if (scene && ctx) {
        const { w: vw, h: vh } = virtualSizeRef.current;

        // Advance day/night cycle smoothly
        cycleClockRef.current += dt;
        const totalCycle = PHASE_DURATION_SEC * TIME_ORDER.length;
        const wrapped = cycleClockRef.current % totalCycle;
        const idx = Math.floor(wrapped / PHASE_DURATION_SEC);
        const inPhase = wrapped - idx * PHASE_DURATION_SEC;
        const curTime = TIME_ORDER[idx];
        const nxtTime = TIME_ORDER[(idx + 1) % TIME_ORDER.length];

        let blend = 0;
        if (inPhase > PHASE_DURATION_SEC - BLEND_WINDOW_SEC) {
          blend = (inPhase - (PHASE_DURATION_SEC - BLEND_WINDOW_SEC)) / BLEND_WINDOW_SEC;
        }

        scene.timeOfDay = curTime;
        scene.nextTimeOfDay = nxtTime;
        scene.timeBlend = blend;

        if (timeOfDayRef.current !== curTime) {
          timeOfDayRef.current = curTime;
          setTimeOfDay(curTime);
        }

        // Organic weather cycle (clear <-> cozy rain)
        weatherClockRef.current -= dt;
        if (weatherClockRef.current <= 0) {
          const nextW: WeatherType =
            weatherRef.current === 'clear'
              ? Math.random() < 0.36
                ? 'rain'
                : 'clear'
              : 'clear';
          weatherRef.current = nextW;
          scene.weather = nextW;
          setWeather(nextW);
          weatherClockRef.current = nextW === 'rain' ? 42 + Math.random() * 20 : 55 + Math.random() * 35;
        }

        updateSceneSimulation(scene, dt, vw, vh);
        renderGameScene(ctx, scene, vw, vh);
      }

      rafId = requestAnimationFrame(frame);
    };

    rafId = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Cleanup timers on unmount
  useEffect(() => {
    return () => {
      clearFishingTimers();
      if (statusTimerRef.current !== null) window.clearTimeout(statusTimerRef.current);
    };
  }, [clearFishingTimers]);

  // --- CORE FISHING LOOP HANDLERS ---

  const startCast = useCallback(() => {
    if (phase !== 'idle') return;
    soundEngine.initAndStart(save.muted);
    soundEngine.playCast();
    clearFishingTimers();

    const baitStats = getEquippedBaitStats(save.gearInventory);
    const { w: vw, h: vh } = virtualSizeRef.current;
    const targetX = Math.floor(vw * (0.56 + Math.random() * 0.2));
    const targetY = Math.floor(vh * (0.64 + Math.random() * 0.14));

    if (sceneRef.current) {
      sceneRef.current.bobberX = targetX;
      sceneRef.current.bobberY = targetY;
      sceneRef.current.castProgress = 0;
      sceneRef.current.shadows.forEach((s) => (s.attracted = false));
    }

    setPhase('casting');
    const castStart = performance.now();
    const castDur = 420;

    const animateCast = (now: number) => {
      const p = Math.min(1, (now - castStart) / castDur);
      if (sceneRef.current) {
        sceneRef.current.castProgress = p;
      }
      if (p < 1) {
        castAnimRef.current = requestAnimationFrame(animateCast);
      } else {
        // Bobber lands in the water!
        soundEngine.playSplash();
        if (sceneRef.current) {
          spawnSplashParticles(
            sceneRef.current.particles,
            sceneRef.current.ripples,
            targetX,
            targetY,
            10,
            false
          );
          // Attract 1 or 2 nearby underwater shadows toward the bobber
          if (sceneRef.current.shadows.length > 0) {
            const pick = Math.floor(Math.random() * sceneRef.current.shadows.length);
            sceneRef.current.shadows[pick].attracted = true;
          }
        }
        setPhase('waiting');

        // Schedule suspenseful bite delay, reduced by equipped Bait (Yem) & its level
        const baseWaitMs = 2200 + Math.random() * 3000;
        const waitMs = Math.max(850, Math.round(baseWaitMs * baitStats.waitMultiplier));
        biteTimerRef.current = window.setTimeout(() => {
          const fish = selectFishForCatch(
            save.currentLocation,
            timeOfDayRef.current,
            weatherRef.current,
            baitStats.rarityBonus
          );
          setHookedFish(fish);
          setPhase('bite');
          soundEngine.playBite();
          soundEngine.playSplash();

          if (sceneRef.current) {
            spawnSplashParticles(
              sceneRef.current.particles,
              sceneRef.current.ripples,
              sceneRef.current.bobberX,
              sceneRef.current.bobberY,
              14,
              false
            );
          }

          // Generous reaction window (~2.4s) before fish swims off
          biteTimeoutRef.current = window.setTimeout(() => {
            setPhase('idle');
            setHookedFish(null);
            soundEngine.playEscape();
            showToast('Geç kaldın! Balık yemi bırakıp kaçtı.');
          }, 2400);
        }, waitMs);
      }
    };

    castAnimRef.current = requestAnimationFrame(animateCast);
  }, [phase, save.muted, save.currentLocation, save.gearInventory, clearFishingTimers, showToast]);

  const cancelWaiting = useCallback(() => {
    clearFishingTimers();
    soundEngine.playUiClick();
    if (sceneRef.current) {
      sceneRef.current.shadows.forEach((s) => (s.attracted = false));
    }
    setPhase('idle');
    setHookedFish(null);
  }, [clearFishingTimers]);

  const hookFishAndStartMinigame = useCallback(() => {
    if (phase !== 'bite' || !hookedFish) return;
    clearFishingTimers();
    soundEngine.playSplash();
    isHoldingRef.current = true;
    setPhase('minigame');
    // Release initial hold nudge slightly after start if not held
    window.setTimeout(() => {
      // Allow natural pointer/spacebar state to govern
    }, 50);
  }, [phase, hookedFish, clearFishingTimers]);

  const handleMinigameSuccess = useCallback(() => {
    isHoldingRef.current = false;
    if (!hookedFish) {
      setPhase('idle');
      return;
    }

    const fish = hookedFish;
    // Generate realistic size (skewed slightly toward mid/large with occasional trophy!)
    const sizeRoll = Math.pow(Math.random(), 1.15);
    const size = Math.round(fish.minSize + sizeRoll * (fish.maxSize - fish.minSize));
    const sizeFactor = 0.85 + (size - fish.minSize) / Math.max(1, fish.maxSize - fish.minSize) * 0.45;

    const goldEarned = Math.max(5, Math.round(fish.baseGold * sizeFactor));
    const xpEarned = Math.max(5, Math.round(fish.baseXp * sizeFactor));

    soundEngine.playCatch(fish.rarity);

    // Sparkle celebration particles on the canvas!
    if (sceneRef.current) {
      const { w: vw, h: vh } = virtualSizeRef.current;
      const isSpecial = fish.rarity === 'epic' || fish.rarity === 'legendary';
      spawnSplashParticles(
        sceneRef.current.particles,
        sceneRef.current.ripples,
        Math.floor(vw * 0.34),
        Math.floor(vh * 0.5),
        isSpecial ? 28 : 16,
        true
      );
      sceneRef.current.shadows.forEach((s) => (s.attracted = false));
    }

    addFloatingText(`+${goldEarned} Altın`, '#ffe066', 0.34, 0.38);
    window.setTimeout(() => {
      addFloatingText(`+${xpEarned} XP`, '#80f5b5', 0.4, 0.32);
    }, 180);

    // Compute discovery, record, and level-up deterministically from current save
    const existing = save.encyclopedia[fish.id];
    const isNewDiscovery = !existing;
    const isNewRecord = existing ? size > existing.maxSize : true;

    let nextXp = save.xp + xpEarned;
    let nextLevel = save.level;
    let leveledUpTo: number | undefined;

    while (nextXp >= getXpForNextLevel(nextLevel)) {
      nextXp -= getXpForNextLevel(nextLevel);
      nextLevel += 1;
      leveledUpTo = nextLevel;
    }

    if (leveledUpTo) {
      window.setTimeout(() => soundEngine.playLevelUp(), 350);
    }

    const computedResult: CaughtFishResult = {
      fish,
      size,
      gold: goldEarned,
      xp: xpEarned,
      isNewDiscovery,
      isNewRecord,
      previousRecord: existing?.maxSize,
      leveledUpTo,
    };

    setSave((prev) => ({
      ...prev,
      gold: prev.gold + goldEarned,
      xp: nextXp,
      level: nextLevel,
      totalCaught: prev.totalCaught + 1,
      encyclopedia: {
        ...prev.encyclopedia,
        [fish.id]: {
          caughtCount: (existing?.caughtCount ?? 0) + 1,
          maxSize: Math.max(existing?.maxSize ?? 0, size),
          firstCaughtAt: existing?.firstCaughtAt ?? Date.now(),
        },
      },
    }));

    setPhase('caught');
    setCatchResult(computedResult);
  }, [hookedFish, save, addFloatingText]);

  const handleMinigameFail = useCallback(() => {
    isHoldingRef.current = false;
    soundEngine.playEscape();
    if (sceneRef.current) {
      sceneRef.current.shadows.forEach((s) => (s.attracted = false));
    }
    setPhase('idle');
    setHookedFish(null);
    showToast('Misina boşaldı, balık kaçtı! Tekrar dene.');
  }, [showToast]);

  const handleCloseCatchModal = useCallback(() => {
    soundEngine.playUiClick();
    setCatchResult(null);
    setHookedFish(null);
    setPhase('idle');
  }, []);

  // Primary button / canvas click action
  const handlePrimaryTap = useCallback(() => {
    soundEngine.initAndStart(save.muted);
    if (phase === 'idle') {
      startCast();
    } else if (phase === 'waiting') {
      cancelWaiting();
    } else if (phase === 'bite') {
      hookFishAndStartMinigame();
    }
  }, [phase, save.muted, startCast, cancelWaiting, hookFishAndStartMinigame]);

  // Desktop Spacebar support for casting, hooking, and holding the tension bar
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.code !== 'Space') return;
      if (showAppearanceModal || showSettingsModal || catchResult) return;
      e.preventDefault();
      if (e.repeat) return;

      if (phase === 'minigame') {
        isHoldingRef.current = true;
      } else {
        handlePrimaryTap();
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      if (e.code !== 'Space') return;
      isHoldingRef.current = false;
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, [phase, showAppearanceModal, showSettingsModal, catchResult, handlePrimaryTap]);

  // Release hold safely on window blur
  useEffect(() => {
    const onBlur = () => {
      isHoldingRef.current = false;
    };
    window.addEventListener('blur', onBlur);
    return () => window.removeEventListener('blur', onBlur);
  }, []);

  // --- SHOP, WARDROBE, LOCATIONS, SETTINGS HANDLERS ---

  const handleBuyGearItem = useCallback(
    (item: GearItemDefinition) => {
      soundEngine.initAndStart(save.muted);
      const alreadyOwned = (save.gearInventory.ownedLevels[item.id] ?? 0) > 0;
      if (alreadyOwned || save.gold < item.buyPrice) return;

      soundEngine.playCoin();
      setSave((prev) => ({
        ...prev,
        gold: prev.gold - item.buyPrice,
        gearInventory: {
          equipped: {
            ...prev.gearInventory.equipped,
            [item.category]: item.id,
          },
          ownedLevels: {
            ...prev.gearInventory.ownedLevels,
            [item.id]: 1,
          },
        },
      }));
      showToast(`${item.name} alındı ve kuşanıldı!`);
    },
    [save.muted, save.gearInventory, save.gold, showToast]
  );

  const handleUpgradeGearItem = useCallback(
    (item: GearItemDefinition) => {
      soundEngine.initAndStart(save.muted);
      const currentLv = save.gearInventory.ownedLevels[item.id] ?? 0;
      if (currentLv <= 0 || currentLv >= item.maxLevel) return;
      const cost = getGearUpgradePrice(item, currentLv);
      if (save.gold < cost) return;

      const nextLv = currentLv + 1;
      soundEngine.playCoin();
      setSave((prev) => ({
        ...prev,
        gold: prev.gold - cost,
        gearInventory: {
          ...prev.gearInventory,
          ownedLevels: {
            ...prev.gearInventory.ownedLevels,
            [item.id]: nextLv,
          },
        },
      }));
      showToast(`${item.name} Sv. ${nextLv} seviyesine geliştirildi!`);
    },
    [save.muted, save.gearInventory, save.gold, showToast]
  );

  const handleEquipGearItem = useCallback(
    (item: GearItemDefinition) => {
      soundEngine.initAndStart(save.muted);
      if ((save.gearInventory.ownedLevels[item.id] ?? 0) <= 0) return;

      soundEngine.playEquip();
      setSave((prev) => ({
        ...prev,
        gearInventory: {
          ...prev.gearInventory,
          equipped: {
            ...prev.gearInventory.equipped,
            [item.category]: item.id,
          },
        },
      }));
      showToast(`${item.name} kuşanıldı!`);
    },
    [save.muted, save.gearInventory, showToast]
  );

  const handleBuyClothing = useCallback(
    (item: ClothingItem) => {
      soundEngine.initAndStart(save.muted);
      if (save.ownedClothing.includes(item.id) || save.gold < item.price) return;

      soundEngine.playCoin();
      setSave((prev) => ({
        ...prev,
        gold: prev.gold - item.price,
        ownedClothing: [...prev.ownedClothing, item.id],
        equippedWardrobe: {
          ...prev.equippedWardrobe,
          [item.slot]: item.id,
        },
      }));
      showToast(`${item.name} alındı ve kuşanıldı!`);
    },
    [save.muted, save.ownedClothing, save.gold, showToast]
  );

  const handleEquipClothing = useCallback(
    (slot: ClothingSlot, itemId: string | null) => {
      soundEngine.initAndStart(save.muted);
      soundEngine.playEquip();
      setSave((prev) => ({
        ...prev,
        equippedWardrobe: {
          ...prev.equippedWardrobe,
          [slot]: itemId,
        },
      }));
    },
    [save.muted]
  );

  const handleSelectLocation = useCallback(
    (locId: LocationId) => {
      if (phase !== 'idle') {
        showToast('Önce oltanı geri çekmelisin.');
        return;
      }
      soundEngine.initAndStart(save.muted);
      soundEngine.playSplash();
      const locInfo = LOCATIONS.find((l) => l.id === locId);
      setSave((prev) => ({ ...prev, currentLocation: locId }));
      setActiveTab('fish');
      if (locInfo) {
        showToast(`${locInfo.name} bölgesine yelken açıldı!`);
      }
    },
    [phase, save.muted, showToast]
  );

  const handleConfirmAppearance = useCallback(
    (appearance: CharacterAppearance, updatedWardrobe: EquippedWardrobe) => {
      soundEngine.initAndStart(save.muted);
      soundEngine.playEquip();
      setSave((prev) => ({
        ...prev,
        appearance,
        equippedWardrobe: updatedWardrobe,
        appearanceSet: true,
      }));
      setShowAppearanceModal(false);
    },
    [save.muted]
  );

  const handleToggleMute = useCallback(() => {
    const nextMuted = !save.muted;
    soundEngine.initAndStart(nextMuted);
    setSave((prev) => ({ ...prev, muted: nextMuted }));
  }, [save.muted]);

  const handleResetSave = useCallback(() => {
    clearFishingTimers();
    isHoldingRef.current = false;
    const fresh = createInitialSaveData();
    try {
      localStorage.removeItem(SAVE_STORAGE_KEY);
    } catch {
      // ignore
    }
    setSave(fresh);
    setPhase('idle');
    setHookedFish(null);
    setCatchResult(null);
    setActiveTab('fish');
    setShowSettingsModal(false);
    setConfirmResetStep(false);
    setShowAppearanceModal(true);
    showToast('Kayıt sıfırlandı. Yeni bir yolculuğa hoş geldin!');
  }, [clearFishingTimers, showToast]);

  const currentLocInfo =
    LOCATIONS.find((l) => l.id === save.currentLocation) ?? LOCATIONS[0];
  const xpNeeded = getXpForNextLevel(save.level);
  const xpPct = Math.min(100, Math.round((save.xp / xpNeeded) * 100));
  const discoveredCount = Object.keys(save.encyclopedia).length;

  const equippedRod = getEquippedRodStats(save.gearInventory);
  const equippedHook = getEquippedHookStats(save.gearInventory);
  const equippedBait = getEquippedBaitStats(save.gearInventory);
  const backdropColor = getSceneBackdropColor(save.currentLocation, timeOfDay);

  // Primary button visual configuration
  const getPrimaryButtonConfig = () => {
    switch (phase) {
      case 'idle':
        return {
          label: 'Olta At',
          sublabel: 'Oltayı suya bırakmak için dokun veya Boşluk’a bas',
          bg: 'bg-[#3e8c68] hover:bg-[#49a178] text-white',
        };
      case 'casting':
        return {
          label: 'Olta Atılıyor...',
          sublabel: 'Mantar suya düşüyor',
          bg: 'bg-[#7d6852] text-[#f5ebd6]',
        };
      case 'waiting':
        return {
          label: 'Bekleniyor... (Geri Çek)',
          sublabel: 'Su altındaki balıkların yaklaşmasını izle',
          bg: 'bg-[#b57c3a] hover:bg-[#c78b44] text-white',
        };
      case 'bite':
        return {
          label: 'ÇEK!',
          sublabel: 'Balık vurdu! Hemen dokun veya Boşluk’a bas!',
          bg: 'bg-[#d94432] hover:bg-[#e85341] text-white animate-gentle-bob',
        };
      case 'minigame':
        return {
          label: 'BASILI TUT!',
          sublabel: 'Yeşil çubuğu balığın üzerinde tutmak için basılı tut',
          bg: 'bg-[#2c7a4b] active:bg-[#3aa364] text-white',
        };
      case 'caught':
      default:
        return {
          label: 'Yakalandı!',
          sublabel: 'Harika av!',
          bg: 'bg-[#499959] text-white',
        };
    }
  };

  const primaryBtn = getPrimaryButtonConfig();

  const navTabs: Array<{ id: GameTab; label: string; icon: React.ReactNode }> = [
    { id: 'fish', label: 'Balık Tut', icon: <Fish className="w-4 h-4" /> },
    { id: 'encyclopedia', label: 'Ansiklopedi', icon: <BookOpen className="w-4 h-4" /> },
    { id: 'shop', label: 'Market', icon: <ShoppingBag className="w-4 h-4" /> },
    { id: 'wardrobe', label: 'Gardırop', icon: <Shirt className="w-4 h-4" /> },
    { id: 'locations', label: 'Bölgeler', icon: <Compass className="w-4 h-4" /> },
  ];

  return (
    <div className="h-[100dvh] w-full bg-[#18120e] flex items-center justify-center overflow-hidden">
      {/* Mobile-first vertical portrait container centered on desktop */}
      <div className="relative w-full max-w-[500px] h-[100dvh] flex flex-col bg-[#f3e5c8] md:border-x-4 md:border-[#3b2314] shadow-[0_0_48px_rgba(0,0,0,0.75)] overflow-hidden">
        {/* ==================== TOP VIEWPORT: GAME WORLD ==================== */}
        <div
          ref={viewportContainerRef}
          className="relative flex-1 min-h-0 w-full overflow-hidden select-none"
          style={{ backgroundColor: backdropColor }}
          onPointerDown={() => {
            if (phase === 'minigame') {
              isHoldingRef.current = true;
            } else if (phase === 'idle' || phase === 'bite') {
              handlePrimaryTap();
            }
          }}
          onPointerUp={() => {
            isHoldingRef.current = false;
          }}
          onPointerLeave={() => {
            isHoldingRef.current = false;
          }}
          onPointerCancel={() => {
            isHoldingRef.current = false;
          }}
        >
          {/* Crisp 16-bit Pixel Canvas */}
          <canvas
            ref={canvasRef}
            className="pixelated block w-full h-full cursor-pointer"
            style={{ backgroundColor: backdropColor }}
          />

          {/* Top Sleek Wooden HUD Bar */}
          <header
            className="absolute top-0 inset-x-0 z-20 flex items-center justify-between gap-2 px-3 py-2 bg-[#3d2415]/90 border-b-2 border-[#24140a] text-[#fff6e5]"
            onPointerDown={(e) => e.stopPropagation()}
          >
            {/* Level & XP Bar */}
            <div className="flex items-center gap-2 min-w-0">
              <span className="font-pixel text-sm font-bold text-[#ffd86b] whitespace-nowrap shrink-0 tabular-nums">
                Sv. {save.level}
              </span>
              <div className="w-20 sm:w-24">
                <div className="h-2.5 bg-[#24140a] border border-[#7d5232] overflow-hidden">
                  <div
                    className="h-full bg-[#5ec978] transition-[width] duration-300"
                    style={{ width: `${xpPct}%` }}
                  />
                </div>
                <div className="text-[10px] leading-none text-[#e3cba5] tabular-nums mt-0.5">
                  {save.xp}/{xpNeeded} XP
                </div>
              </div>
            </div>

            {/* Gold Counter */}
            <div className="font-pixel text-sm sm:text-base font-bold text-[#ffdf75] tabular-nums whitespace-nowrap shrink-0">
              {save.gold} Altın
            </div>

            {/* Audio Mute & Settings */}
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={handleToggleMute}
                aria-label={save.muted ? 'Sesi Aç' : 'Sesi Kapat'}
                title={save.muted ? 'Sesi Aç' : 'Sesi Kapat'}
                className="w-8 h-8 flex items-center justify-center bg-[#5c3922] hover:bg-[#73482b] border-2 border-[#26150a] text-[#fff3d6] cursor-pointer"
              >
                {save.muted ? (
                  <VolumeX className="w-4 h-4" />
                ) : (
                  <Volume2 className="w-4 h-4" />
                )}
              </button>
              <button
                type="button"
                onClick={() => {
                  soundEngine.playUiClick();
                  setConfirmResetStep(false);
                  setShowSettingsModal(true);
                }}
                aria-label="Ayarlar"
                title="Ayarlar"
                className="w-8 h-8 flex items-center justify-center bg-[#5c3922] hover:bg-[#73482b] border-2 border-[#26150a] text-[#fff3d6] cursor-pointer"
              >
                <Settings className="w-4 h-4" />
              </button>
            </div>
          </header>

          {/* Quiet Location · Time · Weather Scrim Caption */}
          <div
            className={`pointer-events-none absolute left-2.5 z-10 px-2.5 py-1 bg-[#26160c]/78 border border-[#6e462a]/80 text-[#f7ebd4] text-[11px] font-semibold flex items-center gap-1.5 transition-[top,bottom] duration-200 ${
              isMenuCollapsed ? 'top-14' : 'bottom-2'
            }`}
          >
            <span className="font-pixel text-xs font-bold text-[#ffe299]">
              {currentLocInfo.name}
            </span>
            <span className="opacity-60" aria-hidden="true">
              ·
            </span>
            <span>{TIME_LABELS[timeOfDay]}</span>
            <span className="opacity-60" aria-hidden="true">
              ·
            </span>
            <span>{WEATHER_LABELS[weather]}</span>
          </div>

          {/* Floating Compact Action Button (visible when menu drawer is collapsed) */}
          {isMenuCollapsed && (
            <div
              className="absolute bottom-11 left-1/2 -translate-x-1/2 z-20 animate-pop-in"
              onPointerDown={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                disabled={phase === 'casting' || phase === 'caught'}
                onPointerDown={(e) => {
                  e.stopPropagation();
                  e.preventDefault();
                  if (phase === 'minigame') {
                    isHoldingRef.current = true;
                  } else {
                    handlePrimaryTap();
                  }
                }}
                onPointerUp={(e) => {
                  e.stopPropagation();
                  isHoldingRef.current = false;
                }}
                onPointerLeave={() => {
                  isHoldingRef.current = false;
                }}
                onPointerCancel={() => {
                  isHoldingRef.current = false;
                }}
                className={`pixel-btn px-6 py-2.5 font-pixel text-lg font-bold tracking-wide whitespace-nowrap cursor-pointer touch-none shadow-[0_4px_14px_rgba(0,0,0,0.45)] ${primaryBtn.bg}`}
              >
                {primaryBtn.label}
              </button>
            </div>
          )}

          {/* Sleek Pixel-Art Drawer Toggle Button attached above top-right of nav bar */}
          <button
            type="button"
            onPointerDown={(e) => e.stopPropagation()}
            onClick={() => {
              soundEngine.initAndStart(save.muted);
              soundEngine.playUiClick();
              setIsMenuCollapsed((prev) => !prev);
            }}
            aria-expanded={!isMenuCollapsed}
            aria-label={isMenuCollapsed ? 'Menüyü Göster' : 'Menüyü Gizle'}
            className="absolute bottom-0 right-2.5 z-20 flex items-center gap-1 px-2.5 py-1 bg-[#4d2f1b] hover:bg-[#613b22] text-[#ffe9bf] border-t-[3px] border-x-[3px] border-[#2e1a0d] font-pixel text-[11px] font-bold tracking-wide cursor-pointer whitespace-nowrap shadow-[inset_0_2px_0_#754b2e]"
          >
            {isMenuCollapsed ? (
              <>
                <ChevronUp className="w-3.5 h-3.5" />
                <span>Menüyü Göster</span>
              </>
            ) : (
              <>
                <ChevronDown className="w-3.5 h-3.5" />
                <span>Menüyü Gizle</span>
              </>
            )}
          </button>

          {/* Floating +XP / +Altın Pixel Feedback */}
          {floatingTexts.map((ft) => (
            <div
              key={ft.id}
              className="pointer-events-none absolute z-30 font-pixel text-base font-bold drop-shadow-[0_2px_0_rgba(20,10,4,0.95)] animate-float-up whitespace-nowrap"
              style={{
                left: `${ft.x * 100}%`,
                top: `${ft.y * 100}%`,
                color: ft.color,
              }}
            >
              {ft.text}
            </div>
          ))}

          {/* Transient Toast Notification */}
          {statusMessage && (
            <div className="pointer-events-none absolute top-14 left-1/2 -translate-x-1/2 z-30 max-w-[90%] px-3 py-1.5 bg-[#311c0f]/92 border-2 border-[#b88954] text-[#fff6e5] font-pixel text-xs sm:text-sm text-center shadow-md animate-pop-in">
              {statusMessage}
            </div>
          )}

          {/* Stardew-Style Tension Bar Minigame */}
          {phase === 'minigame' && hookedFish && (
            <MinigameOverlay
              fish={hookedFish}
              locationId={save.currentLocation}
              gearInventory={save.gearInventory}
              isHoldingRef={isHoldingRef}
              onSuccess={handleMinigameSuccess}
              onFail={handleMinigameFail}
            />
          )}
        </div>

        {/* ==================== BOTTOM VIEWPORT: COLLAPSIBLE CONTROLS & TABS ==================== */}
        <section className="shrink-0 flex flex-col bg-[#f3e5c8] border-t-4 border-[#3b2314]">
          {/* Wooden Navigation Tabs */}
          <nav
            className="grid grid-cols-5 bg-[#4d2f1b] border-b-3 border-[#2e1a0d] shrink-0"
            aria-label="Oyun menüsü"
          >
            {navTabs.map((tab) => {
              const isActive = activeTab === tab.id && !isMenuCollapsed;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    soundEngine.initAndStart(save.muted);
                    soundEngine.playUiClick();
                    setActiveTab(tab.id);
                    setIsMenuCollapsed(false);
                  }}
                  className={`flex flex-col items-center justify-center gap-0.5 py-2 px-1 text-[10px] sm:text-[11px] font-bold whitespace-nowrap cursor-pointer transition-colors border-r border-[#331d10] last:border-r-0 ${
                    isActive
                      ? 'bg-[#f3e5c8] text-[#331e10]'
                      : 'bg-[#5c3922] text-[#ead3b0] hover:bg-[#6e452a]'
                  }`}
                >
                  {tab.icon}
                  <span className="font-pixel tracking-tight">{tab.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Collapsible Active Tab Content Drawer */}
          <div
            className={`transition-[height,opacity] duration-250 ease-out overflow-hidden flex flex-col ${
              isMenuCollapsed
                ? 'h-0 opacity-0 pointer-events-none'
                : 'h-[34dvh] min-h-[215px] max-h-[300px] opacity-100'
            }`}
          >
            <div className="flex-1 min-h-0 p-3 flex flex-col overflow-hidden">
            {activeTab === 'fish' && (
              <div className="flex flex-col justify-between h-full gap-2.5">
                {/* Quiet status & active gear strip */}
                <div className="flex items-center justify-between gap-2 text-[11px] text-[#69482c] px-0.5">
                  <span className="truncate font-semibold">
                    {equippedRod.item.name} (Sv.{equippedRod.level}) · {equippedHook.item.name} (Sv.{equippedHook.level})
                  </span>
                  <span className="shrink-0 font-semibold text-[#7a542f] tabular-nums">
                    {equippedBait.item.name} (Sv.{equippedBait.level})
                  </span>
                </div>

                {/* Primary Thumb-Friendly Fishing Action Button */}
                <div className="flex-1 flex flex-col items-center justify-center">
                  <button
                    type="button"
                    disabled={phase === 'casting' || phase === 'caught'}
                    onPointerDown={(e) => {
                      e.preventDefault();
                      if (phase === 'minigame') {
                        isHoldingRef.current = true;
                      } else {
                        handlePrimaryTap();
                      }
                    }}
                    onPointerUp={() => {
                      isHoldingRef.current = false;
                    }}
                    onPointerLeave={() => {
                      isHoldingRef.current = false;
                    }}
                    onPointerCancel={() => {
                      isHoldingRef.current = false;
                    }}
                    className={`w-full max-w-[360px] py-4 px-6 pixel-btn font-pixel text-2xl font-bold tracking-wide cursor-pointer touch-none ${primaryBtn.bg}`}
                  >
                    {primaryBtn.label}
                  </button>

                  <p className="mt-2 text-xs font-medium text-[#614228] text-center">
                    {primaryBtn.sublabel}
                  </p>
                </div>

                {/* Quiet bottom summary line */}
                <div className="flex items-center justify-between pt-2 border-t border-[#d8c39b] text-[11px] font-semibold text-[#755537]">
                  <span className="tabular-nums">
                    Toplam Av: {save.totalCaught}
                  </span>
                  <span className="tabular-nums">
                    Ansiklopedi: {discoveredCount}/{FISH_SPECIES.length} Tür
                  </span>
                </div>
              </div>
            )}

            {activeTab === 'encyclopedia' && (
              <EncyclopediaPanel encyclopedia={save.encyclopedia} />
            )}

            {activeTab === 'shop' && (
              <ShopPanel
                gold={save.gold}
                level={save.level}
                discoveredSpeciesCount={discoveredCount}
                gearInventory={save.gearInventory}
                ownedClothing={save.ownedClothing}
                equippedWardrobe={save.equippedWardrobe}
                onBuyGearItem={handleBuyGearItem}
                onUpgradeGearItem={handleUpgradeGearItem}
                onEquipGearItem={handleEquipGearItem}
                onBuyClothing={handleBuyClothing}
                onEquipClothing={handleEquipClothing}
              />
            )}

            {activeTab === 'wardrobe' && (
              <WardrobePanel
                appearance={save.appearance}
                ownedClothing={save.ownedClothing}
                equippedWardrobe={save.equippedWardrobe}
                onEquip={handleEquipClothing}
                onEditAppearance={() => {
                  soundEngine.playUiClick();
                  setShowAppearanceModal(true);
                }}
              />
            )}

            {activeTab === 'locations' && (
              <LocationsPanel
                currentLocation={save.currentLocation}
                level={save.level}
                encyclopedia={save.encyclopedia}
                isFishingBusy={phase !== 'idle'}
                onSelectLocation={handleSelectLocation}
              />
            )}
            </div>
          </div>
        </section>

        {/* ==================== MODALS ==================== */}

        {showAppearanceModal && (
          <CharacterSetupModal
            initialAppearance={save.appearance}
            wardrobe={save.equippedWardrobe}
            isFirstLaunch={!save.appearanceSet}
            onConfirm={handleConfirmAppearance}
            onCancel={save.appearanceSet ? () => setShowAppearanceModal(false) : undefined}
          />
        )}

        {catchResult && (
          <CatchModal result={catchResult} onClose={handleCloseCatchModal} />
        )}

        {showSettingsModal && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
            onClick={() => setShowSettingsModal(false)}
            role="dialog"
            aria-modal="true"
            aria-label="Ayarlar"
          >
            <div
              className="pixel-panel w-full max-w-[340px] p-4 text-[#3a2618] animate-pop-in"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between pb-2 border-b-2 border-[#d4be94]">
                <h2 className="font-pixel text-lg font-bold text-[#331e10]">
                  Ayarlar ve Kayıt
                </h2>
                <button
                  type="button"
                  onClick={() => setShowSettingsModal(false)}
                  className="font-pixel text-sm font-bold text-[#6e4c30] hover:text-[#2e1a0e] px-1 cursor-pointer"
                >
                  Kapat
                </button>
              </div>

              <div className="mt-3 space-y-3 text-xs text-[#593c24]">
                <div className="pixel-card p-2.5 space-y-1">
                  <div className="font-pixel text-sm font-bold text-[#331e10]">
                    Nasıl Oynanır?
                  </div>
                  <p className="leading-relaxed">
                    <strong>Olta At</strong> ile misinayı bırak. Ünlem (<strong>!</strong>)
                    çıktığında hemen çek ve yeşil çubuğu basılı tutarak balığın üzerinde
                    dengede tut. Bazı nadir balıklar yalnızca <strong>Gün Batımı</strong>,{' '}
                    <strong>Gece</strong> veya <strong>Yağmurlu</strong> havada görünür!
                  </p>
                </div>

                <div className="flex items-center justify-between pixel-card p-2.5">
                  <span className="font-semibold text-[#3a2618]">Müzik ve Sesler</span>
                  <button
                    type="button"
                    onClick={handleToggleMute}
                    className="pixel-btn bg-[#6b4426] hover:bg-[#7d512f] text-[#fff6e5] font-pixel text-xs font-bold px-3 py-1 cursor-pointer"
                  >
                    {save.muted ? 'Kapalı (Aç)' : 'Açık (Kapat)'}
                  </button>
                </div>

                <div className="pixel-card p-2.5">
                  <div className="font-semibold text-[#3a2618] mb-1">
                    İlerleme Otomatik Kaydedilir
                  </div>
                  {!confirmResetStep ? (
                    <button
                      type="button"
                      onClick={() => setConfirmResetStep(true)}
                      className="mt-1 w-full pixel-btn bg-[#b84035] hover:bg-[#cc4a3e] text-white font-pixel text-xs font-bold py-2 cursor-pointer"
                    >
                      Kaydı Sıfırla
                    </button>
                  ) : (
                    <div className="mt-1.5 space-y-2">
                      <p className="text-[11px] font-bold text-[#9c2d23]">
                        Tüm altınların, kıyafetlerin ve ansiklopedin silinecek. Emin misin?
                      </p>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => setConfirmResetStep(false)}
                          className="flex-1 pixel-btn bg-[#d4bc94] text-[#3a2618] font-pixel text-xs font-bold py-1.5 cursor-pointer"
                        >
                          Vazgeç
                        </button>
                        <button
                          type="button"
                          onClick={handleResetSave}
                          className="flex-1 pixel-btn bg-[#b84035] text-white font-pixel text-xs font-bold py-1.5 cursor-pointer"
                        >
                          Evet, Sıfırla
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
