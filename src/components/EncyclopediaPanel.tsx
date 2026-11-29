import React, { useState } from 'react';
import {
  FISH_SPECIES,
  LOCATIONS,
  RARITY_META,
  TIME_LABELS,
  WEATHER_LABELS,
} from '../data/gameData';
import { FishRecord, FishSpecies, LocationId } from '../types/game';
import { FishPixelSprite } from './PixelCanvasIcon';

interface EncyclopediaPanelProps {
  encyclopedia: Record<string, FishRecord>;
}

export const EncyclopediaPanel: React.FC<EncyclopediaPanelProps> = ({
  encyclopedia,
}) => {
  const [filterLoc, setFilterLoc] = useState<'all' | LocationId>('all');
  const [selectedFish, setSelectedFish] = useState<FishSpecies | null>(null);

  const discoveredTotal = Object.keys(encyclopedia).length;
  const filtered =
    filterLoc === 'all'
      ? FISH_SPECIES
      : FISH_SPECIES.filter((f) => f.locationId === filterLoc);

  const formatTimePref = (fish: FishSpecies) => {
    if (fish.timePreference === 'any') return 'Her Saat';
    return fish.timePreference.map((t) => TIME_LABELS[t]).join(' / ');
  };

  const formatWeatherPref = (fish: FishSpecies) => {
    if (fish.weatherPreference === 'any') return 'Her Hava';
    return WEATHER_LABELS[fish.weatherPreference];
  };

  if (selectedFish) {
    const record = encyclopedia[selectedFish.id];
    const isCaught = Boolean(record);
    const rarity = RARITY_META[selectedFish.rarity];
    const loc = LOCATIONS.find((l) => l.id === selectedFish.locationId);

    return (
      <div className="flex flex-col h-full">
        <div className="flex items-center justify-between pb-2 border-b border-[#d4be94] shrink-0">
          <button
            type="button"
            onClick={() => setSelectedFish(null)}
            className="font-pixel text-sm font-bold text-[#5c3a21] hover:text-[#2e1a0e] cursor-pointer px-1 py-0.5"
          >
            ← Listeye Dön
          </button>
          <span className="text-xs font-semibold text-[#7a5b3e]">
            {loc?.name}
          </span>
        </div>

        <div className="mt-2.5 flex-1 overflow-y-auto cozy-scroll pr-1">
          <div className="flex items-center gap-3">
            <div
              className={`w-20 h-20 flex items-center justify-center border-2 shrink-0 ${
                isCaught
                  ? `${rarity.bgClass} ${rarity.borderClass}`
                  : 'bg-[#e3d2b3] border-[#a88b63]'
              }`}
            >
              <FishPixelSprite fish={selectedFish} size={64} silhouette={!isCaught} />
            </div>

            <div className="min-w-0">
              <h3 className="font-pixel text-xl font-bold text-[#331e10] truncate">
                {isCaught ? selectedFish.name : '???'}
              </h3>
              <div className="flex items-center gap-1.5 text-xs font-semibold mt-0.5">
                <span className={rarity.textClass}>{rarity.label}</span>
                <span className="text-[#a38560]" aria-hidden="true">
                  ·
                </span>
                <span className="text-[#694c33]">{loc?.name}</span>
              </div>
              <div className="mt-1.5 text-[11px] text-[#6e5035] space-y-0.5">
                <div>
                  Vakit: <strong className="text-[#3a2618]">{formatTimePref(selectedFish)}</strong>
                </div>
                <div>
                  Hava: <strong className="text-[#3a2618]">{formatWeatherPref(selectedFish)}</strong>
                </div>
              </div>
            </div>
          </div>

          {isCaught && record ? (
            <>
              <div className="mt-3 grid grid-cols-3 gap-2 text-center">
                <div className="pixel-card py-1.5 px-2">
                  <div className="text-[10px] font-semibold text-[#7a5b3e]">Yakalanan</div>
                  <div className="font-pixel text-base font-bold tabular-nums text-[#331e10]">
                    {record.caughtCount}
                  </div>
                </div>
                <div className="pixel-card py-1.5 px-2">
                  <div className="text-[10px] font-semibold text-[#7a5b3e]">En Büyük</div>
                  <div className="font-pixel text-base font-bold tabular-nums text-[#331e10]">
                    {record.maxSize} cm
                  </div>
                </div>
                <div className="pixel-card py-1.5 px-2">
                  <div className="text-[10px] font-semibold text-[#7a5b3e]">Değer</div>
                  <div className="font-pixel text-base font-bold tabular-nums text-[#a66608]">
                    ~{selectedFish.baseGold} A
                  </div>
                </div>
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-[#4f3622] pixel-card p-2.5">
                {selectedFish.lore}
              </p>
            </>
          ) : (
            <div className="mt-3 pixel-card p-3 text-xs text-[#5c4028] leading-relaxed">
              <div className="font-pixel text-sm font-bold text-[#4a2e1b] mb-1">
                Henüz Keşfedilmedi
              </div>
              <p>{selectedFish.hint}</p>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      {/* Header & progress */}
      <div className="flex items-center justify-between gap-2 pb-1.5 shrink-0">
        <h2 className="font-pixel text-base font-bold text-[#331e10]">
          Balık Ansiklopedisi
        </h2>
        <span className="text-xs font-bold tabular-nums text-[#6b4426]">
          {discoveredTotal} / {FISH_SPECIES.length} Keşfedildi
        </span>
      </div>

      {/* Location filter tabs */}
      <div className="flex items-center gap-1 overflow-x-auto pb-2 shrink-0">
        <button
          type="button"
          onClick={() => setFilterLoc('all')}
          className={`px-2 py-1 text-[11px] font-bold border whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
            filterLoc === 'all'
              ? 'bg-[#6b4426] text-[#fff6e5] border-[#311d10]'
              : 'bg-[#fbf3e2] text-[#5c3a21] border-[#b59469] hover:bg-[#f0dfbf]'
          }`}
        >
          Tümü
        </button>
        {LOCATIONS.map((loc) => (
          <button
            key={loc.id}
            type="button"
            onClick={() => setFilterLoc(loc.id)}
            className={`px-2 py-1 text-[11px] font-bold border whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
              filterLoc === loc.id
                ? 'bg-[#6b4426] text-[#fff6e5] border-[#311d10]'
                : 'bg-[#fbf3e2] text-[#5c3a21] border-[#b59469] hover:bg-[#f0dfbf]'
            }`}
          >
            {loc.name}
          </button>
        ))}
      </div>

      {/* Pixel grid */}
      <div className="flex-1 overflow-y-auto cozy-scroll pr-1">
        <div className="grid grid-cols-4 gap-2 pb-1">
          {filtered.map((fish) => {
            const record = encyclopedia[fish.id];
            const isCaught = Boolean(record);
            const rarity = RARITY_META[fish.rarity];
            return (
              <button
                key={fish.id}
                type="button"
                onClick={() => setSelectedFish(fish)}
                className={`flex flex-col items-center p-1.5 border-2 cursor-pointer transition-transform hover:-translate-y-0.5 ${
                  isCaught
                    ? 'bg-[#fbf3e2] border-[#8a6240]'
                    : 'bg-[#e6d5b5] border-[#b5966b]'
                }`}
              >
                <FishPixelSprite fish={fish} size={42} silhouette={!isCaught} />
                <span className="mt-1 w-full text-center text-[10px] font-bold leading-tight truncate text-[#3a2618]">
                  {isCaught ? fish.name : '???'}
                </span>
                <span
                  className={`text-[9px] font-semibold leading-tight mt-0.5 ${
                    isCaught ? rarity.textClass : 'text-[#876b4c]'
                  }`}
                >
                  {isCaught ? `${record.maxSize} cm` : rarity.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
