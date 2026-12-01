import React from 'react';
import { BurgerStats } from '../../types/burger';
import { INGREDIENT_LOOKUP } from '../../data/ingredients';
import { ShoppingBag, Receipt, Flame, Dumbbell, Ruler, X, ChevronRight } from 'lucide-react';
import { playSound } from '../../utils/audio';

interface NutritionReportProps {
  stats: BurgerStats;
  stackedLayers: string[];
  onRemoveLayerByIndex: (index: number) => void;
  onAddToCart: () => void;
  onQuickOrder: () => void;
  onOpenUploadModal: () => void;
}

export const NutritionReport: React.FC<NutritionReportProps> = ({
  stats,
  stackedLayers,
  onRemoveLayerByIndex,
  onAddToCart,
  onQuickOrder,
  onOpenUploadModal,
}) => {
  const kcalPercent = Math.min(100, Math.round((stats.kcal / 2000) * 100));
  const proteinPercent = Math.min(100, Math.round((stats.protein / 100) * 100));
  const heightPercent = Math.min(100, Math.round((stats.height / 18) * 100));

  return (
    <div className="bg-[#1C1714] border border-white/10 rounded-3xl p-3 sm:p-6 space-y-5 sm:space-y-6 w-full min-w-0 max-w-full overflow-hidden">
      {/* Real-time Pricing Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4 w-full min-w-0">
        <div className="min-w-0">
          <span className="font-mono text-xs text-white/50 block font-semibold">
            REAL-TIME NUTRITION
          </span>
          <h3 className="font-bold text-base sm:text-lg text-amber-50 truncate">📊 영양 & 스펙 리포트</h3>
        </div>
        <div className="text-right shrink-0">
          <span className="text-xs text-white/50 block font-mono">예상 조립가</span>
          <span className="font-mono text-xl sm:text-2xl font-extrabold text-amber-400">
            ₩{stats.price.toLocaleString()}
          </span>
        </div>
      </div>

      {/* Responsive Subgrid: 2 columns on Tablet (md), 1 column on Mobile & Desktop */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-5 sm:gap-6 items-start w-full min-w-0">
        {/* Left Column on Tablet / Top on Mobile: 3 Real-time Macro Gauges */}
        <div className="space-y-4 w-full min-w-0">
          {/* Calories */}
          <div className="w-full min-w-0">
            <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5 text-xs font-mono mb-1.5">
              <span className="text-white/70 flex items-center gap-1.5 shrink-0">
                <Flame className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span>총 열량</span>
              </span>
              <span className="font-bold text-amber-400">
                {stats.kcal.toLocaleString()} / 2,000 kcal ({kcalPercent}%)
              </span>
            </div>
            <div className="w-full h-2.5 bg-[#120F0D] rounded-full overflow-hidden border border-white/5">
              <div
                className="h-full bg-gradient-to-r from-amber-400 via-amber-500 to-red-500 transition-all duration-300"
                style={{ width: `${kcalPercent}%` }}
              />
            </div>
          </div>

          {/* Protein */}
          <div className="w-full min-w-0">
            <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5 text-xs font-mono mb-1.5">
              <span className="text-white/70 flex items-center gap-1.5 shrink-0">
                <Dumbbell className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>순수 단백질</span>
              </span>
              <span className="font-bold text-emerald-400">
                {stats.protein} g / 100 g ({proteinPercent}%)
              </span>
            </div>
            <div className="w-full h-2.5 bg-[#120F0D] rounded-full overflow-hidden border border-white/5">
              <div
                className="h-full bg-emerald-400 transition-all duration-300"
                style={{ width: `${proteinPercent}%` }}
              />
            </div>
          </div>

          {/* Height */}
          <div className="w-full min-w-0">
            <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5 text-xs font-mono mb-1.5">
              <span className="text-white/70 flex items-center gap-1.5 shrink-0">
                <Ruler className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                <span>버거 높이</span>
              </span>
              <span
                className={`font-bold ${
                  stats.height > 15 ? 'text-red-400 animate-pulse' : 'text-sky-400'
                }`}
              >
                {stats.height.toFixed(1)} cm (한계 15cm)
              </span>
            </div>
            <div className="w-full h-2.5 bg-[#120F0D] rounded-full overflow-hidden border border-white/5">
              <div
                className={`h-full transition-all duration-300 ${
                  stats.height > 15 ? 'bg-red-500' : 'bg-sky-400'
                }`}
                style={{ width: `${heightPercent}%` }}
              />
            </div>
          </div>
        </div>

        {/* Right Column on Tablet / Bottom on Mobile: Stacked Layers & Order Buttons */}
        <div className="space-y-4 w-full min-w-0">
          {/* Stacked Layers Pill List */}
          <div className="bg-[#120F0D] rounded-2xl p-3 sm:p-4 border border-white/5 w-full min-w-0">
            <div className="flex flex-wrap justify-between items-center gap-1 mb-2.5">
              <span className="text-xs font-mono text-white/50 font-semibold">
                STACKED LAYERS ({stackedLayers.length})
              </span>
              <span className="text-xs text-white/40">클릭 시 즉시 삭제</span>
            </div>

            {stackedLayers.length === 0 ? (
              <div className="text-xs text-white/30 py-2">추가된 속재료가 없습니다.</div>
            ) : (
              <div className="flex flex-wrap gap-2 max-h-36 overflow-y-auto pr-1">
                {stackedLayers.map((id, idx) => {
                  const item = INGREDIENT_LOOKUP[id];
                  if (!item) return null;
                  return (
                    <button
                      key={`${id}-${idx}`}
                      onClick={() => {
                        onRemoveLayerByIndex(idx);
                        playSound('remove');
                      }}
                      className="px-3 py-2 min-h-[38px] rounded-xl bg-[#1C1714] border border-white/10 hover:border-red-400/80 hover:bg-red-500/10 text-xs flex items-center gap-1.5 transition-all text-amber-50 group max-w-full cursor-pointer"
                    >
                      <span className="shrink-0">{item.emoji}</span>
                      <span className="truncate max-w-[110px]">{item.name}</span>
                      <X className="w-3.5 h-3.5 text-white/40 group-hover:text-red-400 transition-colors shrink-0" />
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Action Order & Upload Buttons */}
          <div className="space-y-2.5 pt-1 w-full min-w-0">
            <button
              onClick={onAddToCart}
              className="w-full py-3.5 min-h-[48px] px-3 rounded-2xl bg-amber-400 text-[#120F0D] font-extrabold text-sm hover:bg-amber-300 active:scale-95 transition-all shadow-lg shadow-amber-400/20 flex items-center justify-center gap-2 cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4 shrink-0" />
              <span className="truncate">이 레시피로 장바구니 담기</span>
            </button>

            <div className="grid grid-cols-2 gap-2 w-full min-w-0">
              <button
                onClick={onOpenUploadModal}
                className="min-w-0 py-3.5 min-h-[44px] px-3 rounded-2xl bg-gradient-to-r from-purple-600/30 to-pink-600/30 hover:from-purple-600/50 hover:to-pink-600/50 border border-purple-400/40 text-purple-200 font-bold text-xs transition-all flex items-center justify-center gap-1 cursor-pointer"
              >
                <span className="truncate">✨ 레시피 업로드</span>
              </button>

              <button
                onClick={onQuickOrder}
                className="min-w-0 py-3.5 min-h-[44px] px-3 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/15 text-amber-50 font-bold text-xs transition-all flex items-center justify-center gap-1 cursor-pointer"
              >
                <Receipt className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span className="truncate">감열지 영수증</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

