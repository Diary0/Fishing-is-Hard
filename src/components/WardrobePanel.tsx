import React, { useState } from 'react';
import { CLOTHING_ITEMS, SLOT_LABELS } from '../data/gameData';
import {
  CharacterAppearance,
  ClothingSlot,
  EquippedWardrobe,
} from '../types/game';
import { CharacterPixelPreview, ClothingPixelIcon } from './PixelCanvasIcon';

interface WardrobePanelProps {
  appearance: CharacterAppearance;
  ownedClothing: string[];
  equippedWardrobe: EquippedWardrobe;
  onEquip: (slot: ClothingSlot, itemId: string | null) => void;
  onEditAppearance: () => void;
}

export const WardrobePanel: React.FC<WardrobePanelProps> = ({
  appearance,
  ownedClothing,
  equippedWardrobe,
  onEquip,
  onEditAppearance,
}) => {
  const [activeSlot, setActiveSlot] = useState<ClothingSlot>('hat');

  const ownedInSlot = CLOTHING_ITEMS.filter(
    (item) => item.slot === activeSlot && ownedClothing.includes(item.id)
  );

  return (
    <div className="flex h-full gap-3">
      {/* Left column: live character preview + edit appearance button */}
      <div className="w-[106px] shrink-0 flex flex-col items-center justify-between pixel-card p-2 bg-[#e8f0ec]">
        <CharacterPixelPreview
          appearance={appearance}
          wardrobe={equippedWardrobe}
          width={76}
          height={98}
        />
        <button
          type="button"
          onClick={onEditAppearance}
          className="w-full pixel-btn bg-[#6b4426] hover:bg-[#7d512f] text-[#fff6e5] font-pixel text-xs font-bold py-1.5 px-1 cursor-pointer whitespace-nowrap"
        >
          Saç & Ten
        </button>
      </div>

      {/* Right column: 4-slot selector & owned items grid */}
      <div className="flex-1 flex flex-col min-w-0">
        <div className="grid grid-cols-4 gap-1 pb-2 shrink-0">
          {(['hat', 'top', 'bottom', 'shoes'] as ClothingSlot[]).map((slot) => (
            <button
              key={slot}
              type="button"
              onClick={() => setActiveSlot(slot)}
              className={`py-1 text-[11px] font-bold border cursor-pointer whitespace-nowrap transition-colors ${
                activeSlot === slot
                  ? 'bg-[#6b4426] text-[#fff6e5] border-[#311d10]'
                  : 'bg-[#fbf3e2] text-[#5c3a21] border-[#b59469] hover:bg-[#f0dfbf]'
              }`}
            >
              {SLOT_LABELS[slot]}
            </button>
          ))}
        </div>

        <div className="flex-1 overflow-y-auto cozy-scroll pr-1">
          <div className="grid grid-cols-2 gap-1.5 pb-1">
            {activeSlot === 'hat' && (
              <button
                type="button"
                onClick={() => onEquip('hat', null)}
                className={`p-2 border-2 flex items-center gap-2 text-left cursor-pointer transition-colors ${
                  equippedWardrobe.hat === null
                    ? 'bg-[#e3f2e7] border-[#2e7a48]'
                    : 'bg-[#fbf3e2] border-[#b08d63] hover:bg-[#f2e2c2]'
                }`}
              >
                <div className="w-9 h-9 bg-[#e6d5b5] border border-[#b59469] flex items-center justify-center font-pixel text-sm font-bold text-[#7a5b3e] shrink-0">
                  —
                </div>
                <div className="min-w-0">
                  <div className="font-pixel text-xs font-bold text-[#331e10] truncate">
                    Şapkasız
                  </div>
                  <div className="text-[10px] text-[#6e5035]">
                    {equippedWardrobe.hat === null ? 'Seçili' : 'Çıkar'}
                  </div>
                </div>
              </button>
            )}

            {ownedInSlot.map((item) => {
              const isEquipped = equippedWardrobe[activeSlot] === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onEquip(activeSlot, item.id)}
                  className={`p-2 border-2 flex items-center gap-2 text-left cursor-pointer transition-colors ${
                    isEquipped
                      ? 'bg-[#e3f2e7] border-[#2e7a48]'
                      : 'bg-[#fbf3e2] border-[#b08d63] hover:bg-[#f2e2c2]'
                  }`}
                >
                  <div className="w-9 h-9 bg-[#ead8b7] border border-[#b8976a] flex items-center justify-center shrink-0">
                    <ClothingPixelIcon item={item} size={32} />
                  </div>
                  <div className="min-w-0">
                    <div className="font-pixel text-xs font-bold text-[#331e10] truncate">
                      {item.name}
                    </div>
                    <div className="text-[10px] font-semibold text-[#2d6e4e]">
                      {isEquipped ? 'Kuşanıldı' : 'Giy'}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {ownedInSlot.length === 0 && activeSlot === 'hat' && (
            <p className="mt-2 text-xs text-[#6e5035] px-1">
              Marketten şapka satın alarak koleksiyonunu genişletebilirsin!
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
