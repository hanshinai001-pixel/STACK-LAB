import React from 'react';
import { Ingredient, BurgerStats } from '../../types/burger';
import { INGREDIENT_LOOKUP } from '../../data/ingredients';
import { Tag, Sparkles, AlertTriangle, Layers, Trash2 } from 'lucide-react';
import { playSound } from '../../utils/audio';
import { RealisticBurgerLayer } from './RealisticBurgerLayer';

interface BurgerCanvasProps {
  selectedBun: Ingredient;
  stackedLayers: string[];
  stats: BurgerStats;
  burgerName: string;
  onBurgerNameChange: (name: string) => void;
  onRemoveLayerByIndex: (index: number) => void;
}

export const BurgerCanvas: React.FC<BurgerCanvasProps> = ({
  selectedBun,
  stackedLayers,
  stats,
  burgerName,
  onBurgerNameChange,
  onRemoveLayerByIndex,
}) => {
  const isTooTall = stats.height > 15.0;
  const isCalorieBomb = stats.kcal > 1300;
  const hasPatty = stackedLayers.some((id) => INGREDIENT_LOOKUP[id]?.category === 'patty');

  return (
    <div className="bg-[#1C1714] border border-white/10 rounded-3xl p-3 sm:p-6 flex flex-col justify-between min-h-[480px] sm:min-h-[600px] relative overflow-hidden w-full min-w-0 max-w-full">
      {/* Top Header Information */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-white/60 border-b border-white/10 pb-3 w-full min-w-0">
        <span className="flex items-center gap-1.5 font-bold text-amber-50 min-w-0">
          <Layers className="w-3.5 h-3.5 text-amber-400 shrink-0" />
          <span className="truncate">번: {selectedBun.name}</span>
        </span>
        <span className="text-amber-400 font-bold bg-amber-400/10 px-2.5 py-1 rounded-full border border-amber-400/20 text-xs shrink-0">
          총 {stackedLayers.length + 2}개 층 ({stats.height.toFixed(1)} cm)
        </span>
      </div>

      {/* Dynamic Alerts / Easter Eggs */}
      <div className="space-y-2 my-2 min-h-[32px] w-full min-w-0">
        {isTooTall && (
          <div className="px-3 py-2 rounded-xl bg-red-500/20 border border-red-500/40 text-red-400 text-xs font-bold flex items-start sm:items-center gap-2 animate-pulse w-full min-w-0">
            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 sm:mt-0" />
            <span className="break-words min-w-0">⚠️ 턱관절 주의보! 한 입에 베어 물 수 없는 높이(15cm 초과)입니다!</span>
          </div>
        )}
        {isCalorieBomb && (
          <div className="px-3 py-2 rounded-xl bg-amber-500/20 border border-amber-500/40 text-amber-300 text-xs font-bold flex items-start sm:items-center gap-2 w-full min-w-0">
            <Sparkles className="w-4 h-4 shrink-0 mt-0.5 sm:mt-0" />
            <span className="break-words min-w-0">🔥 칼로리 폭탄! 오늘 밤 유산소 운동 +2시간 예약되었습니다.</span>
          </div>
        )}
        {!hasPatty && (
          <div className="px-3 py-2 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-bold flex items-start sm:items-center gap-2 w-full min-w-0">
            <span className="break-words min-w-0">🥬 잠깐만요! 패티가 없으면 이건 버거가 아니라 샌드위치입니다!</span>
          </div>
        )}
      </div>

      {/* Interactive Photorealistic Burger Graphic Stage */}
      <div className="flex-1 flex flex-col items-center justify-center py-4 sm:py-6 select-none relative w-full min-w-0 max-w-full overflow-hidden">
        <div
          className={`w-full max-w-full flex flex-col items-center justify-end min-h-[260px] sm:min-h-[320px] transition-transform ${
            isTooTall ? 'danger-shake' : ''
          }`}
        >
          {/* Photorealistic Top Bun */}
          <div className="relative z-40 mb-[-4px] w-full flex justify-center">
            <RealisticBurgerLayer isTopBun bunId={selectedBun.id} itemId={selectedBun.id} />
          </div>

          {/* Stacked Photorealistic Interactive Layers (rendered from top to bottom) */}
          {stackedLayers.length === 0 ? (
            <div className="py-8 px-4 text-center text-xs font-mono text-white/40 border-2 border-dashed border-white/10 rounded-2xl w-full max-w-[240px] sm:max-w-[260px] my-3">
              재료 선택 덱에서 패티, 치즈, 토핑을 선택하여 실사 버거를 쌓아보세요!
            </div>
          ) : (
            stackedLayers
              .map((id, index) => ({ id, index }))
              .reverse()
              .map(({ id, index }) => {
                const item = INGREDIENT_LOOKUP[id];
                if (!item) return null;
                return (
                  <div
                    key={`${id}-${index}`}
                    onClick={() => {
                      onRemoveLayerByIndex(index);
                      playSound('remove');
                    }}
                    title={`클릭하여 '${item.name}' 제거`}
                    className="ingredient-drop cursor-pointer hover:scale-[1.03] hover:brightness-125 transition-all relative group flex items-center justify-center w-full"
                    style={{ zIndex: index + 2 }}
                  >
                    <RealisticBurgerLayer itemId={id} bunId={selectedBun.id} />
                    {/* Hover indicator tooltip */}
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity absolute inset-0 flex items-center justify-center bg-black/50 rounded-2xl text-xs text-white font-mono gap-1.5 pointer-events-none z-50">
                      <Trash2 className="w-3.5 h-3.5 text-red-400" />
                      <span className="font-bold text-amber-300">{item.name} 삭제</span>
                    </div>
                  </div>
                );
              })
          )}

          {/* Photorealistic Bottom Bun */}
          <div className="relative z-0 mt-[-2px] w-full flex justify-center">
            <RealisticBurgerLayer isBottomBun bunId={selectedBun.id} itemId={selectedBun.id} />
          </div>
        </div>

        <p className="text-xs text-white/50 font-mono mt-4 sm:mt-5 text-center flex items-center justify-center gap-1.5 px-2 leading-relaxed max-w-full">
          <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0" />
          <span className="break-keep">실사 식재료 렌더링 — 각 층을 클릭하면 즉시 제거됩니다.</span>
        </p>
      </div>

      {/* Burger Naming Input */}
      <div className="pt-4 border-t border-white/10 w-full min-w-0">
        <label htmlFor="customBurgerName" className="flex flex-wrap items-center justify-between gap-1 text-xs font-mono text-amber-400 mb-1.5">
          <span className="flex items-center gap-1.5 font-bold min-w-0">
            <Tag className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">CUSTOM BURGER NAME (버거 작명)</span>
          </span>
          <span className="text-xs text-white/40 shrink-0">최대 24자</span>
        </label>
        <input
          id="customBurgerName"
          type="text"
          value={burgerName}
          onChange={(e) => onBurgerNameChange(e.target.value)}
          placeholder="예: 시험기간 밤샘 수혈용 몬스터 버거"
          maxLength={24}
          className="w-full min-w-0 px-3.5 py-2.5 sm:px-4 sm:py-3 rounded-xl bg-[#120F0D] border border-white/15 text-sm text-amber-50 placeholder:text-white/30 focus:outline-none focus:border-amber-400 transition-colors"
        />
      </div>
    </div>
  );
};
