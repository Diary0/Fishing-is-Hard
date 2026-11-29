import React, { useState } from 'react';
import {
  CLOTHING_ITEMS,
  GEAR_CATEGORY_LABELS,
  GEAR_ITEMS,
  getGearStatSummary,
  getGearUpgradePrice,
  SLOT_LABELS,
} from '../data/gameData';
import {
  ClothingItem,
  ClothingSlot,
  EquippedWardrobe,
  GearCategory,
  GearInventory,
  GearItemDefinition,
} from '../types/game';
import { ClothingPixelIcon, GearPixelIcon } from './PixelCanvasIcon';

interface ShopPanelProps {
  gold: number;
  level: number;
  discoveredSpeciesCount: number;
  gearInventory: GearInventory;
  ownedClothing: string[];
  equippedWardrobe: EquippedWardrobe;
  onBuyGearItem: (item: GearItemDefinition) => void;
  onUpgradeGearItem: (item: GearItemDefinition) => void;
  onEquipGearItem: (item: GearItemDefinition) => void;
  onBuyClothing: (item: ClothingItem) => void;
  onEquipClothing: (slot: ClothingSlot, itemId: string | null) => void;
}

const GEAR_CATEGORIES: GearCategory[] = ['rod', 'hook', 'bait'];

export const ShopPanel: React.FC<ShopPanelProps> = ({
  gold,
  level,
  discoveredSpeciesCount,
  gearInventory,
  ownedClothing,
  equippedWardrobe,
  onBuyGearItem,
  onUpgradeGearItem,
  onEquipGearItem,
  onBuyClothing,
  onEquipClothing,
}) => {
  const [section, setSection] = useState<'gear' | 'clothing'>('gear');
  const [gearCategory, setGearCategory] = useState<GearCategory>('rod');
  const [slotFilter, setSlotFilter] = useState<ClothingSlot>('hat');

  const gearForCategory = GEAR_ITEMS.filter((item) => item.category === gearCategory);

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
        <div className="flex flex-col flex-1 min-h-0">
          {/* Gear category sub-tabs: Oltalar / Kancalar / Yemler */}
          <div className="flex items-center gap-1 pb-2 shrink-0">
            {GEAR_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setGearCategory(cat)}
                className={`flex-1 py-1 text-[11px] font-bold border cursor-pointer whitespace-nowrap transition-colors ${
                  gearCategory === cat
                    ? 'bg-[#8c5a32] text-[#fff6e5] border-[#3d2412]'
                    : 'bg-[#fbf3e2] text-[#5c3a21] border-[#b59469] hover:bg-[#f0dfbf]'
                }`}
              >
                {GEAR_CATEGORY_LABELS[cat]}
              </button>
            ))}
          </div>

          {/* Individual purchasable & upgradable gear items */}
          <div className="flex-1 overflow-y-auto cozy-scroll pr-1 space-y-2 pb-1">
            {gearForCategory.map((item) => {
              const ownedLevel = gearInventory.ownedLevels[item.id] ?? 0;
              const isOwned = ownedLevel > 0;
              const isEquipped = gearInventory.equipped[item.category] === item.id;
              const isMax = ownedLevel >= item.maxLevel;
              const upgradePrice = isOwned && !isMax ? getGearUpgradePrice(item, ownedLevel) : 0;
              const canBuy = !isOwned && gold >= item.buyPrice;
              const canUpgrade = isOwned && !isMax && gold >= upgradePrice;

              return (
                <div
                  key={item.id}
                  className={`pixel-card p-2 flex items-center justify-between gap-2 ${
                    isEquipped ? 'border-[#3e8c68] bg-[#f7f2e3]' : ''
                  }`}
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <div className="w-11 h-11 bg-[#ead8b7] border border-[#b8976a] flex items-center justify-center shrink-0">
                      <GearPixelIcon item={item} size={36} />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="font-pixel text-sm font-bold text-[#331e10] truncate">
                          {item.name}
                        </span>
                        {isOwned && (
                          <span className="text-[10px] font-bold text-[#6b4426] bg-[#e8d5b3] border border-[#b8976a] px-1 py-0.25 tabular-nums shrink-0">
                            Sv. {ownedLevel}/{item.maxLevel}
                          </span>
                        )}
                      </div>
                      <div className="text-[11px] text-[#5c4028] leading-snug line-clamp-1">
                        {item.description}
                      </div>
                      <div className="text-[10px] font-bold text-[#2d6e4e] mt-0.5 truncate">
                        {getGearStatSummary(item, isOwned ? ownedLevel : 1)}
                      </div>
                    </div>
                  </div>

                  <div className="shrink-0 flex flex-col items-end gap-1">
                    {!isOwned ? (
                      <button
                        type="button"
                        disabled={!canBuy}
                        onClick={() => onBuyGearItem(item)}
                        className="pixel-btn bg-[#d48f2a] hover:bg-[#e39c34] text-[#291505] font-pixel text-xs font-bold px-2.5 py-1.5 cursor-pointer whitespace-nowrap tabular-nums"
                      >
                        Satın Al · {item.buyPrice}
                      </button>
                    ) : (
                      <>
                        {isEquipped ? (
                          <span className="font-pixel text-[11px] font-bold text-[#2d6e4e] px-1 whitespace-nowrap">
                            Kuşanıldı
                          </span>
                        ) : (
                          <button
                            type="button"
                            onClick={() => onEquipGearItem(item)}
                            className="pixel-btn bg-[#3e8c68] hover:bg-[#49a178] text-white font-pixel text-[11px] font-bold px-2.5 py-1 cursor-pointer whitespace-nowrap"
                          >
                            Kuşan
                          </button>
                        )}

                        {isMax ? (
                          <span className="font-pixel text-[10px] font-bold text-[#7a5b3e] px-1 whitespace-nowrap">
                            SON SEVİYE
                          </span>
                        ) : (
                          <button
                            type="button"
                            disabled={!canUpgrade}
                            onClick={() => onUpgradeGearItem(item)}
                            className="pixel-btn bg-[#d48f2a] hover:bg-[#e39c34] text-[#291505] font-pixel text-[11px] font-bold px-2 py-1 cursor-pointer whitespace-nowrap tabular-nums"
                          >
                            Geliştir · {upgradePrice}
                          </button>
                        )}
                      </>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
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
