import React, { useEffect } from 'react';
import { LOCATIONS, RARITY_META } from '../data/gameData';
import { CaughtFishResult } from '../types/game';
import { FishPixelSprite } from './PixelCanvasIcon';

interface CatchModalProps {
  result: CaughtFishResult;
  onClose: () => void;
}

export const CatchModal: React.FC<CatchModalProps> = ({ result, onClose }) => {
  const { fish, size, gold, xp, isNewDiscovery, isNewRecord, leveledUpTo } = result;
  const rarity = RARITY_META[fish.rarity];

  const unlockedLocation = leveledUpTo
    ? LOCATIONS.find((loc) => loc.unlockLevel === leveledUpTo)
    : undefined;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.code === 'Space' || e.code === 'Enter' || e.code === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Yakalanan balık"
    >
      <div
        className="pixel-panel w-full max-w-[360px] p-4 text-[#3a2618] animate-pop-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top discovery banner */}
        <div className="flex items-center justify-between gap-2 pb-2 border-b-2 border-[#d4be94]">
          <span className="font-pixel text-sm font-bold tracking-wide text-[#6b4426]">
            BALIK YAKALANDI!
          </span>
          {isNewDiscovery && (
            <span className="font-pixel text-xs font-bold px-2 py-0.5 bg-[#e6a82e] text-[#331d08] border-2 border-[#593511]">
              YENİ KEŞİF!
            </span>
          )}
        </div>

        {/* Fish pixel showcase */}
        <div className="mt-3 flex flex-col items-center">
          <div
            className={`relative flex items-center justify-center w-28 h-24 border-2 ${rarity.borderClass} ${rarity.bgClass}`}
          >
            <div className="animate-gentle-bob">
              <FishPixelSprite fish={fish} size={76} />
            </div>
          </div>

          <h2 className="mt-2.5 font-pixel text-2xl font-bold text-[#331e10] text-center">
            {fish.name}
          </h2>

          {/* Rarity + Size clean metadata row */}
          <div className="mt-0.5 flex items-center gap-2 text-xs font-semibold">
            <span className={rarity.textClass}>{rarity.label}</span>
            <span className="text-[#9e805d]" aria-hidden="true">
              ·
            </span>
            <span className="tabular-nums text-[#4a321f]">{size} cm</span>
            {isNewRecord && !isNewDiscovery && (
              <>
                <span className="text-[#9e805d]" aria-hidden="true">
                  ·
                </span>
                <span className="font-pixel text-[#b85d19] font-bold">YENİ REKOR!</span>
              </>
            )}
          </div>
        </div>

        {/* Rewards grid */}
        <div className="mt-3 grid grid-cols-2 gap-2.5">
          <div className="pixel-card py-2 px-3 flex flex-col items-center">
            <span className="text-[11px] font-semibold text-[#7a5b3e]">Kazanç</span>
            <span className="font-pixel text-lg font-bold tabular-nums text-[#a66608]">
              +{gold} Altın
            </span>
          </div>
          <div className="pixel-card py-2 px-3 flex flex-col items-center">
            <span className="text-[11px] font-semibold text-[#7a5b3e]">Deneyim</span>
            <span className="font-pixel text-lg font-bold tabular-nums text-[#2d6e4e]">
              +{xp} XP
            </span>
          </div>
        </div>

        {/* Lore note */}
        <p className="mt-3 text-xs leading-relaxed text-[#5c4028] text-center px-1">
          {fish.lore}
        </p>

        {/* Level up celebration block */}
        {leveledUpTo && (
          <div className="mt-3 bg-[#fceec8] border-2 border-[#b87414] px-3 py-2 text-center">
            <div className="font-pixel text-sm font-bold text-[#7c4b07]">
              SEVİYE ATLADIN! — SEVİYE {leveledUpTo}
            </div>
            {unlockedLocation ? (
              <div className="text-xs font-semibold text-[#5c390b] mt-0.5">
                Yeni bölge açıldı: {unlockedLocation.name}!
              </div>
            ) : (
              <div className="text-xs text-[#694414] mt-0.5">
                Markette yeni kıyafetlerin kilidi açılmış olabilir!
              </div>
            )}
          </div>
        )}

        <button
          type="button"
          onClick={onClose}
          className="mt-4 w-full pixel-btn bg-[#499959] hover:bg-[#53ab65] text-white font-pixel text-lg font-bold py-2.5 cursor-pointer"
        >
          Devam Et
        </button>
      </div>
    </div>
  );
};
