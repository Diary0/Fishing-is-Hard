import React, { useState } from 'react';
import {
  FEMALE_STARTER_OUTFIT,
  HAIR_COLORS,
  HAIR_STYLES,
  MALE_STARTER_OUTFIT,
  SKIN_TONES,
} from '../data/gameData';
import { CharacterAppearance, EquippedWardrobe } from '../types/game';
import { CharacterPixelPreview } from './PixelCanvasIcon';

interface CharacterSetupModalProps {
  initialAppearance: CharacterAppearance;
  wardrobe: EquippedWardrobe;
  isFirstLaunch: boolean;
  onConfirm: (appearance: CharacterAppearance, updatedWardrobe: EquippedWardrobe) => void;
  onCancel?: () => void;
}

export const CharacterSetupModal: React.FC<CharacterSetupModalProps> = ({
  initialAppearance,
  wardrobe,
  isFirstLaunch,
  onConfirm,
  onCancel,
}) => {
  const [appearance, setAppearance] = useState<CharacterAppearance>({
    gender: initialAppearance.gender ?? 'male',
    skinTone: initialAppearance.skinTone,
    hairStyle: initialAppearance.hairStyle,
    hairColor: initialAppearance.hairColor,
  });

  const [previewWardrobe, setPreviewWardrobe] = useState<EquippedWardrobe>({
    ...wardrobe,
  });

  const handleSelectGender = (gender: 'male' | 'female') => {
    setAppearance((prev) => {
      let nextHair = prev.hairStyle;
      if (gender === 'female' && prev.hairStyle === 0) {
        nextHair = 5; // At Kuyruğu
      } else if (gender === 'male' && (prev.hairStyle === 5 || prev.hairStyle === 6)) {
        nextHair = 0; // Kısa Dalgalı
      }
      return { ...prev, gender, hairStyle: nextHair };
    });

    // Swap starter clothing pieces cleanly while preserving any custom store-bought items!
    setPreviewWardrobe((prev) => {
      if (gender === 'female') {
        return {
          ...prev,
          top:
            prev.top === MALE_STARTER_OUTFIT.top
              ? FEMALE_STARTER_OUTFIT.top
              : prev.top,
          bottom:
            prev.bottom === MALE_STARTER_OUTFIT.bottom
              ? FEMALE_STARTER_OUTFIT.bottom
              : prev.bottom,
          shoes:
            prev.shoes === MALE_STARTER_OUTFIT.shoes
              ? FEMALE_STARTER_OUTFIT.shoes
              : prev.shoes,
        };
      }
      return {
        ...prev,
        top:
          prev.top === FEMALE_STARTER_OUTFIT.top
            ? MALE_STARTER_OUTFIT.top
            : prev.top,
        bottom:
          prev.bottom === FEMALE_STARTER_OUTFIT.bottom
            ? MALE_STARTER_OUTFIT.bottom
            : prev.bottom,
        shoes:
          prev.shoes === FEMALE_STARTER_OUTFIT.shoes
            ? MALE_STARTER_OUTFIT.shoes
            : prev.shoes,
      };
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-3"
      role="dialog"
      aria-modal="true"
      aria-label="Balıkçını Tasarla"
    >
      <div className="pixel-panel w-full max-w-[390px] max-h-[92dvh] overflow-y-auto cozy-scroll p-4 text-[#3a2618] animate-pop-in">
        <div className="flex items-center justify-between pb-2 border-b-2 border-[#d4be94]">
          <div>
            <h1 className="font-pixel text-xl font-bold text-[#331e10]">
              {isFirstLaunch ? 'Huzurlu Olta’ya Hoş Geldin!' : 'Görünümü Düzenle'}
            </h1>
            <p className="text-xs text-[#6e4c30]">
              {isFirstLaunch
                ? 'Yelken açmadan önce balıkçının görünümünü seç.'
                : 'Cinsiyet, ten rengi ve saç stilini istediğin zaman değiştirebilirsin.'}
            </p>
          </div>
        </div>

        {/* Live pixel chibi preview */}
        <div className="mt-3 flex flex-col items-center">
          <div className="pixel-card px-8 py-3 flex flex-col items-center bg-[#e7f1ee] border-[#73948d]">
            <CharacterPixelPreview
              appearance={appearance}
              wardrobe={previewWardrobe}
              width={78}
              height={100}
            />
          </div>
        </div>

        {/* Gender selector (Cinsiyet) */}
        <div className="mt-3.5">
          <label className="block font-pixel text-sm font-bold text-[#4a2e1b] mb-1.5">
            Cinsiyet
          </label>
          <div className="grid grid-cols-2 gap-2">
            {(
              [
                { id: 'male', label: 'Erkek' },
                { id: 'female', label: 'Kadın' },
              ] as const
            ).map((opt) => {
              const active = appearance.gender === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handleSelectGender(opt.id)}
                  className={`py-2 px-3 font-pixel text-sm font-bold border-2 cursor-pointer transition-colors ${
                    active
                      ? 'bg-[#6b4426] text-[#fff6e5] border-[#311d10]'
                      : 'bg-[#fbf3e2] text-[#4a2e1b] border-[#b08d63] hover:bg-[#f2e2c2]'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Skin tone selector */}
        <div className="mt-3.5">
          <label className="block font-pixel text-sm font-bold text-[#4a2e1b] mb-1.5">
            Ten Rengi
          </label>
          <div className="flex items-center gap-2.5 flex-wrap">
            {SKIN_TONES.map((tone) => {
              const active = appearance.skinTone === tone.hex;
              return (
                <button
                  key={tone.id}
                  type="button"
                  onClick={() => setAppearance((prev) => ({ ...prev, skinTone: tone.hex }))}
                  title={tone.name}
                  aria-label={tone.name}
                  className={`w-9 h-9 border-2 cursor-pointer transition-transform ${
                    active
                      ? 'border-[#26150a] scale-110 ring-2 ring-[#d98a3c]'
                      : 'border-[#7a5b3e] hover:scale-105'
                  }`}
                  style={{ backgroundColor: tone.hex }}
                />
              );
            })}
          </div>
        </div>

        {/* Hair style selector */}
        <div className="mt-3.5">
          <label className="block font-pixel text-sm font-bold text-[#4a2e1b] mb-1.5">
            Saç Modeli
          </label>
          <div className="flex flex-wrap gap-1.5">
            {HAIR_STYLES.map((style) => {
              const active = appearance.hairStyle === style.id;
              return (
                <button
                  key={style.id}
                  type="button"
                  onClick={() => setAppearance((prev) => ({ ...prev, hairStyle: style.id }))}
                  className={`py-1.5 px-2.5 text-xs font-semibold border-2 cursor-pointer whitespace-nowrap transition-colors ${
                    active
                      ? 'bg-[#6b4426] text-[#fff6e5] border-[#311d10]'
                      : 'bg-[#fbf3e2] text-[#4a2e1b] border-[#b08d63] hover:bg-[#f2e2c2]'
                  }`}
                >
                  {style.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Hair color selector */}
        <div className="mt-3.5">
          <label className="block font-pixel text-sm font-bold text-[#4a2e1b] mb-1.5">
            Saç Rengi
          </label>
          <div className="flex items-center gap-2.5 flex-wrap">
            {HAIR_COLORS.map((hc) => {
              const active = appearance.hairColor === hc.hex;
              return (
                <button
                  key={hc.id}
                  type="button"
                  onClick={() => setAppearance((prev) => ({ ...prev, hairColor: hc.hex }))}
                  title={hc.name}
                  aria-label={hc.name}
                  className={`w-9 h-9 border-2 cursor-pointer transition-transform ${
                    active
                      ? 'border-[#26150a] scale-110 ring-2 ring-[#d98a3c]'
                      : 'border-[#7a5b3e] hover:scale-105'
                  }`}
                  style={{ backgroundColor: hc.hex }}
                />
              );
            })}
          </div>
        </div>

        {/* Actions */}
        <div className="mt-5 flex items-center gap-2">
          {!isFirstLaunch && onCancel && (
            <button
              type="button"
              onClick={onCancel}
              className="flex-1 pixel-btn bg-[#d4bc94] hover:bg-[#dfc9a4] text-[#3a2618] font-pixel text-base font-bold py-2.5 cursor-pointer"
            >
              Vazgeç
            </button>
          )}
          <button
            type="button"
            onClick={() => onConfirm(appearance, previewWardrobe)}
            className="flex-1 pixel-btn bg-[#3e8c68] hover:bg-[#49a178] text-white font-pixel text-lg font-bold py-2.5 cursor-pointer"
          >
            {isFirstLaunch ? 'Yelken Aç!' : 'Kaydet'}
          </button>
        </div>
      </div>
    </div>
  );
};
