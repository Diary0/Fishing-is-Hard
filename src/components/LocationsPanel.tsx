import React from 'react';
import { FISH_SPECIES, LOCATIONS } from '../data/gameData';
import { FishRecord, LocationId } from '../types/game';

interface LocationsPanelProps {
  currentLocation: LocationId;
  level: number;
  encyclopedia: Record<string, FishRecord>;
  isFishingBusy: boolean;
  onSelectLocation: (locId: LocationId) => void;
}

const DIFFICULTY_TEXT_COLORS: Record<LocationId, string> = {
  lake: 'text-[#2d6e4e]',
  river: 'text-[#2c668f]',
  coral: 'text-[#9e5c16]',
  deepsea: 'text-[#8c3228]',
  swamp: 'text-[#28634d]',
  fjord: 'text-[#286d8a]',
  volcano: 'text-[#9e2b1c]',
};

export const LocationsPanel: React.FC<LocationsPanelProps> = ({
  currentLocation,
  level,
  encyclopedia,
  isFishingBusy,
  onSelectLocation,
}) => {
  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between pb-2 shrink-0">
        <h2 className="font-pixel text-base font-bold text-[#331e10]">
          Balıkçılık Bölgeleri
        </h2>
        <span className="text-xs font-semibold text-[#6b4426]">
          Seviye {level}
        </span>
      </div>

      <div className="flex-1 overflow-y-auto cozy-scroll pr-1 space-y-2 pb-1">
        {LOCATIONS.map((loc) => {
          const isUnlocked = level >= loc.unlockLevel;
          const isCurrent = currentLocation === loc.id;
          const locFish = FISH_SPECIES.filter((f) => f.locationId === loc.id);
          const discoveredInLoc = locFish.filter((f) => Boolean(encyclopedia[f.id])).length;

          return (
            <div
              key={loc.id}
              className={`pixel-card p-2.5 flex items-center justify-between gap-3 ${
                !isUnlocked ? 'opacity-75' : ''
              }`}
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span
                    className="w-3 h-3 border border-[#311d10] shrink-0"
                    style={{ backgroundColor: loc.themeColor }}
                    aria-hidden="true"
                  />
                  <h3 className="font-pixel text-base font-bold text-[#331e10] truncate">
                    {loc.name}
                  </h3>
                </div>
                <p className="text-[11px] text-[#5c4028] mt-0.5 leading-snug">
                  {loc.subtitle}
                </p>
                <div className="mt-1 flex items-center flex-wrap gap-x-2 gap-y-0.5 text-[11px] font-semibold text-[#7a5b3e]">
                  <span className="tabular-nums">
                    Türler: {discoveredInLoc}/{locFish.length}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>Seviye {loc.unlockLevel}+</span>
                  <span aria-hidden="true">·</span>
                  <span className={DIFFICULTY_TEXT_COLORS[loc.id]}>
                    {loc.difficultyLabel}
                  </span>
                </div>
              </div>

              <div className="shrink-0">
                {isCurrent ? (
                  <span className="font-pixel text-xs font-bold text-[#2d6e4e] px-2">
                    Buradasın
                  </span>
                ) : isUnlocked ? (
                  <button
                    type="button"
                    disabled={isFishingBusy}
                    onClick={() => onSelectLocation(loc.id)}
                    className="pixel-btn bg-[#3c7ea6] hover:bg-[#4991bd] text-white font-pixel text-xs font-bold px-3 py-1.5 cursor-pointer whitespace-nowrap"
                  >
                    Yolculuk Et
                  </button>
                ) : (
                  <span className="font-pixel text-xs font-bold text-[#99432d] px-2 whitespace-nowrap">
                    Sv. {loc.unlockLevel} Gerekli
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
