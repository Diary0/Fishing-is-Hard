import React, { useState } from 'react';
import {
  CLOTHING_ITEMS,
  GEAR_UPGRADES,
  SLOT_LABELS,
} from '../data/gameData';
import { ClothingItem, ClothingSlot, EquippedWardrobe, GearLevels } from '../types/game';
import { ClothingPixelIcon, GearPixelIcon } from './PixelCanvasIcon';

interface ShopPanelProps {
  gold: number;
  level: number;
  discoveredSpeciesCount: number;
  gear: GearLevels;
  ownedClothing: string[];
  equippedWardrobe: EquippedWardrobe;
  onBuyGear: (type: 'rod' | 'reel' | 'bait') => void;
  onBuyClothing: (item: ClothingItem) => void;
  onEquipClothing: (slot: ClothingSlot, itemId: string | null) => void;
}

export const ShopPanel: React.FC<ShopPanelProps> = ({
  gold,
  level,
  discoveredSpeciesCount,
  gear,
  ownedClothing,
  equippedWardrobe,
  onBuyGear,
  onBuyClothing,
  onEquipClothing,
}) => {
  const [section, setSection] = useState<'gear' | 'clothing'>('gear');
  const [slotFilter, setSlotFilter] = useState<ClothingSlot>('hat');

  const gearConfigs: Array<{
    type: 'rod' | 'reel' | 'bait';
    title: string;
    currentLevel: number;
  }> = [
    { type: 'rod', title: 'Olta', currentLevel: gear.rod },
    { type: 'reel', title: 'Makara', currentLevel: gear.reel },
    { type: 'bait', title: 'Şanslı Yem', currentLevel: gear.bait },
  ];

  const clothingForSlot = CLOTHING_ITEMS.filter(
    (item) => item.slot === slotFilter && !item.starter
  );

  return (
    <div className="flex flex-col h-full">
      {/* Segmented switch: Ekipman / Kıyafetler */}
      <div className="flex items-center justify-between gap-2 pb-2 shrink-0">
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setSection('gear')}
            className={`px-3 py-1 font-pixel text-sm font-bold border-2 cursor-pointer whitespace-nowrap transition-colors ${
              section === 'gear'
                ? 'bg-[#6b4426] text-[#fff6e5] border-[#311d10]'
                : 'bg-[#fbf3e2] text-[#5c3a21] border-[#b08d63] hover:bg-[#f0dfbf]'
            }`}
          >
            Ekipman
          </button>
          <button
            type="button"
            onClick={() => setSection('clothing')}
            className={`px-3 py-1 font-pixel text-sm font-bold border-2 cursor-pointer whitespace-nowrap transition-colors ${
              section === 'clothing'
                ? 'bg-[#6b4426] text-[#fff6e5] border-[#311d10]'
                : 'bg-[#fbf3e2] text-[#5c3a21] border-[#b08d63] hover:bg-[#f0dfbf]'
            }`}
          >
            Kıyafetler
          </button>
        </div>

        <span className="font-pixel text-sm font-bold tabular-nums text-[#a66608]">
          {gold} Altın
        </span>
      </div>

      {section === 'gear' ? (
        <div className="flex-1 overflow-y-auto cozy-scroll pr-1 space-y-2 pb-1">
          {gearConfigs.map(({ type, title, currentLevel }) => {
            const tiers = GEAR_UPGRADES[type];
            const currentTier = tiers[currentLevel - 1];
            const nextTier = tiers[currentLevel];
            const isMax = !nextTier;
            const canAfford = nextTier ? gold >= nextTier.price : false;

            return (
              <div
                key={type}
                className="pixel-card p-2.5 flex items-center justify-between gap-2.5"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-11 h-11 bg-[#ead8b7] border border-[#b8976a] flex items-center justify-center shrink-0">
                    <GearPixelIcon
                      type={type}
                      level={nextTier ? nextTier.level : currentLevel}
                      size={36}
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="font-pixel text-sm font-bold text-[#331e10] truncate">
                        {nextTier ? nextTier.name : currentTier.name}
                      </span>
                      <span className="text-[11px] font-bold text-[#7a5b3e] tabular-nums shrink-0">
                        Sv. {currentLevel}/{tiers.length}
                      </span>
                    </div>
                    <div className="text-[11px] text-[#5c4028] truncate">
                      {nextTier ? nextTier.description : 'En yüksek seviyeye ulaştın!'}
                    </div>
                    <div className="text-[11px] font-bold text-[#2d6e4e] mt-0.5">
                      {nextTier ? `${title}: ${nextTier.statLabel}` : currentTier.statLabel}
                    </div>
                  </div>
                </div>

                <div className="shrink-0">
                  {isMax ? (
                    <span className="font-pixel text-xs font-bold text-[#2d6e4e] px-2">
                      SON SEVİYE
                    </span>
                  ) : (
                    <button
                      type="button"
                      disabled={!canAfford}
                      onClick={() => onBuyGear(type)}
                      className="pixel-btn bg-[#d48f2a] hover:bg-[#e39c34] text-[#291505] font-pixel text-xs font-bold px-2.5 py-1.5 cursor-pointer whitespace-nowrap tabular-nums"
                    >
                      {nextTier.price} Altın
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="flex flex-col flex-1 min-h-0">
          {/* Slot filter bar */}
          <div className="flex items-center gap-1 pb-2 shrink-0">
            {(['hat', 'top', 'bottom', 'shoes'] as ClothingSlot[]).map((slot) => (
              <button
                key={slot}
                type="button"
                onClick={() => setSlotFilter(slot)}
                className={`flex-1 py-1 text-[11px] font-bold border cursor-pointer whitespace-nowrap transition-colors ${
                  slotFilter === slot
                    ? 'bg-[#8c5a32] text-[#fff6e5] border-[#3d2412]'
                    : 'bg-[#fbf3e2] text-[#5c3a21] border-[#b59469] hover:bg-[#f0dfbf]'
                }`}
              >
                {SLOT_LABELS[slot]}
              </button>
            ))}
          </div>

          {/* Clothing item list */}
          <div className="flex-1 overflow-y-auto cozy-scroll pr-1 space-y-2 pb-1">
            {clothingForSlot.map((item) => {
              const owned = ownedClothing.includes(item.id);
              const equipped = equippedWardrobe[item.slot] === item.id;
              const lockedByLevel =
                item.requiredLevel !== undefined && level < item.requiredLevel;
              const lockedBySpecies =
                item.requiredSpeciesCount !== undefined &&
                discoveredSpeciesCount < item.requiredSpeciesCount;
              const isLocked = !owned && (lockedByLevel || lockedBySpecies);
              const canAfford = gold >= item.price;

              return (
                <div
                  key={item.id}
                  className={`pixel-card p-2 flex items-center justify-between gap-2.5 ${
                    isLocked ? 'opacity-75' : ''
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-11 h-11 bg-[#ead8b7] border border-[#b8976a] flex items-center justify-center shrink-0">
                      <ClothingPixelIcon item={item} size={36} />
                    </div>
                    <div className="min-w-0">
                      <div className="font-pixel text-sm font-bold text-[#331e10] truncate">
                        {item.name}
                      </div>
                      <div className="text-[11px] text-[#5c4028] leading-snug line-clamp-2">
                        {item.description}
                      </div>
                      {isLocked && (
                        <div className="text-[10px] font-bold text-[#a63d2b] mt-0.5">
                          {lockedByLevel
                            ? `Seviye ${item.requiredLevel} Gerekli`
                            : `${item.requiredSpeciesCount} Tür Keşfi Gerekli (${discoveredSpeciesCount}/${item.requiredSpeciesCount})`}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="shrink-0">
                    {owned ? (
                      <button
                        type="button"
                        onClick={() => onEquipClothing(item.slot, item.id)}
                        disabled={equipped}
                        className={`pixel-btn font-pixel text-xs font-bold px-2.5 py-1.5 whitespace-nowrap cursor-pointer ${
                          equipped
                            ? 'bg-[#6e8f75] text-white'
                            : 'bg-[#3e8c68] hover:bg-[#49a178] text-white'
                        }`}
                      >
                        {equipped ? 'Kuşanıldı' : 'Giy'}
                      </button>
                    ) : isLocked ? (
                      <span className="font-pixel text-xs font-bold text-[#8a6d4f] px-2">
                        Kilitli
                      </span>
                    ) : (
                      <button
                        type="button"
                        disabled={!canAfford}
                        onClick={() => onBuyClothing(item)}
                        className="pixel-btn bg-[#d48f2a] hover:bg-[#e39c34] text-[#291505] font-pixel text-xs font-bold px-2.5 py-1.5 cursor-pointer whitespace-nowrap tabular-nums"
                      >
                        {item.price} Altın
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
