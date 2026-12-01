import React from 'react';
import { CategoryId, Ingredient, BurgerStats } from '../../types/burger';
import { IngredientDeck } from './IngredientDeck';
import { BurgerCanvas } from './BurgerCanvas';
import { NutritionReport } from './NutritionReport';
import { Dices, RotateCcw, Sparkles } from 'lucide-react';
import { playSound } from '../../utils/audio';

interface WorkspaceProps {
  activeCategory: CategoryId;
  onSelectCategory: (cat: CategoryId) => void;
  selectedBun: Ingredient;
  onSelectBun: (bunId: string) => void;
  stackedLayers: string[];
  stats: BurgerStats;
  burgerName: string;
  onBurgerNameChange: (name: string) => void;
  onAddLayer: (itemId: string) => void;
  onRemoveLayerById: (itemId: string) => void;
  onRemoveLayerByIndex: (index: number) => void;
  onRandomOmakase: () => void;
  onResetBurger: () => void;
  onAddToCart: () => void;
  onQuickOrder: () => void;
  onOpenUploadModal: () => void;
}

export const Workspace: React.FC<WorkspaceProps> = ({
  activeCategory,
  onSelectCategory,
  selectedBun,
  onSelectBun,
  stackedLayers,
  stats,
  burgerName,
  onBurgerNameChange,
  onAddLayer,
  onRemoveLayerById,
  onRemoveLayerByIndex,
  onRandomOmakase,
  onResetBurger,
  onAddToCart,
  onQuickOrder,
  onOpenUploadModal,
}) => {
  return (
    <section id="builder-workspace" className="py-20 sm:py-24 bg-[#1C1714]/40 border-y border-white/10 w-full overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 w-full">
        {/* Workspace Top Header & Actions */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-white/10 text-center md:text-left">
          <div className="space-y-2">
            <span className="font-mono text-xs text-amber-400 tracking-widest uppercase font-bold flex items-center justify-center md:justify-start gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              LIVE STUDIO WORKSPACE
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl tracking-wide text-amber-50">
              3단 인터랙티브 수제버거 빌더
            </h2>
          </div>

          <div className="flex flex-wrap items-center justify-center md:justify-end gap-2.5 sm:gap-3">
            <button
              onClick={onOpenUploadModal}
              className="px-4 py-2.5 sm:px-5 sm:py-3 rounded-xl bg-gradient-to-r from-purple-600/30 to-pink-600/30 hover:from-purple-600/50 hover:to-pink-600/50 border border-purple-400/40 text-purple-200 text-xs sm:text-sm font-bold transition-all flex items-center gap-2 shadow-lg shadow-purple-600/10 cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-purple-300" />
              <span>✨ 나만의 레시피 업로드</span>
            </button>
            <button
              onClick={onRandomOmakase}
              className="px-4 py-2.5 sm:px-5 sm:py-3 rounded-xl bg-purple-600/20 border border-purple-400/40 text-purple-300 hover:bg-purple-600 hover:text-white text-xs sm:text-sm font-bold transition-all flex items-center gap-2 cursor-pointer"
            >
              <Dices className="w-4 h-4" />
              <span>랜덤 오마카세</span>
            </button>
            <button
              onClick={onResetBurger}
              className="px-4 py-2.5 sm:px-5 sm:py-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-white/70 hover:text-white text-xs sm:text-sm font-bold transition-all flex items-center gap-2 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>초기화</span>
            </button>
          </div>
        </div>

        {/* Mobile & Tablet Quick-Jump Navigation Tabs */}
        <div className="flex lg:hidden items-center justify-between gap-1.5 p-1.5 bg-[#120F0D] rounded-2xl border border-white/10 mt-6 text-xs font-mono w-full min-w-0">
          <a
            href="#panel-deck"
            className="flex-1 min-w-0 truncate py-2.5 px-2 min-h-[42px] flex items-center justify-center text-center rounded-xl bg-white/5 hover:bg-amber-400 hover:text-[#120F0D] text-white/80 font-bold transition-colors"
          >
            1. 재료 덱
          </a>
          <a
            href="#panel-canvas"
            className="flex-1 min-w-0 truncate py-2.5 px-2 min-h-[42px] flex items-center justify-center text-center rounded-xl bg-amber-400/10 border border-amber-400/30 text-amber-400 font-bold hover:bg-amber-400 hover:text-[#120F0D] transition-colors"
          >
            2. 실사 버거
          </a>
          <a
            href="#panel-nutrition"
            className="flex-1 min-w-0 truncate py-2.5 px-2 min-h-[42px] flex items-center justify-center text-center rounded-xl bg-white/5 hover:bg-amber-400 hover:text-[#120F0D] text-white/80 font-bold transition-colors"
          >
            3. 영양 & 주문
          </a>
        </div>

        {/* 3-Panel Responsive Studio Grid (Tablet: 6:6:12, Desktop: 4:4:4) */}
        <div className="grid grid-cols-1 md:grid-cols-12 lg:grid-cols-12 gap-5 sm:gap-8 mt-6 sm:mt-8 items-start w-full max-w-full">
          {/* Left Panel: Ingredient Deck (Tablet 6 cols, Desktop 4 cols) */}
          <div id="panel-deck" className="min-w-0 w-full md:col-span-6 lg:col-span-4 scroll-mt-24">
            <IngredientDeck
              activeCategory={activeCategory}
              onSelectCategory={onSelectCategory}
              selectedBunId={selectedBun.id}
              onSelectBun={onSelectBun}
              stackedLayers={stackedLayers}
              onAddLayer={onAddLayer}
              onRemoveLayerById={onRemoveLayerById}
            />
          </div>

          {/* Center Stage: Burger Canvas (Tablet 6 cols, Desktop 4 cols) */}
          <div id="panel-canvas" className="min-w-0 w-full md:col-span-6 lg:col-span-4 scroll-mt-24">
            <BurgerCanvas
              selectedBun={selectedBun}
              stackedLayers={stackedLayers}
              stats={stats}
              burgerName={burgerName}
              onBurgerNameChange={onBurgerNameChange}
              onRemoveLayerByIndex={onRemoveLayerByIndex}
            />
          </div>

          {/* Right Panel: Nutrition Spec Report (Tablet 12 cols, Desktop 4 cols) */}
          <div id="panel-nutrition" className="min-w-0 w-full md:col-span-12 lg:col-span-4 scroll-mt-24">
            <NutritionReport
              stats={stats}
              stackedLayers={stackedLayers}
              onRemoveLayerByIndex={onRemoveLayerByIndex}
              onAddToCart={onAddToCart}
              onQuickOrder={onQuickOrder}
              onOpenUploadModal={onOpenUploadModal}
            />
          </div>
        </div>
      </div>
    </section>
  );
};
