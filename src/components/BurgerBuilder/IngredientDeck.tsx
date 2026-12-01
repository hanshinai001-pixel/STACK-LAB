import React, { useState } from 'react';
import { CategoryId, Ingredient } from '../../types/burger';
import { INGREDIENTS_DB } from '../../data/ingredients';
import { Plus, Minus, Check, Camera, Sparkles, ChevronDown, ChevronUp } from 'lucide-react';
import { playSound } from '../../utils/audio';
import ingredientsSetPhoto from '../../assets/images/burger_ingredients_set_1793687809222.jpg';

interface IngredientDeckProps {
  activeCategory: CategoryId;
  onSelectCategory: (cat: CategoryId) => void;
  selectedBunId: string;
  onSelectBun: (bunId: string) => void;
  stackedLayers: string[];
  onAddLayer: (itemId: string) => void;
  onRemoveLayerById: (itemId: string) => void;
}

const CATEGORY_NAMES: Record<CategoryId, { label: string; icon: string }> = {
  bun: { label: '번(빵)', icon: '🥯' },
  patty: { label: '패티', icon: '🥩' },
  cheese: { label: '치즈', icon: '🧀' },
  topping: { label: '토핑', icon: '🥬' },
  sauce: { label: '소스', icon: '🍯' },
};

export const IngredientDeck: React.FC<IngredientDeckProps> = ({
  activeCategory,
  onSelectCategory,
  selectedBunId,
  onSelectBun,
  stackedLayers,
  onAddLayer,
  onRemoveLayerById,
}) => {
  const [showPhotoPreview, setShowPhotoPreview] = useState(false);
  const currentItems = INGREDIENTS_DB[activeCategory] || [];

  return (
    <div className="bg-[#1C1714] border border-white/10 rounded-3xl p-3 sm:p-5 space-y-4 w-full min-w-0 max-w-full overflow-hidden">
      {/* Header with Photo Preview Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="min-w-0">
          <span className="font-mono text-xs text-amber-400 font-bold block">STEP 1</span>
          <h3 className="font-bold text-base sm:text-lg text-amber-50">재료 선택 덱</h3>
        </div>
        <button
          onClick={() => {
            setShowPhotoPreview(!showPhotoPreview);
            playSound('pop');
          }}
          className="text-xs font-mono px-3 py-2 min-h-[40px] rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-amber-400 flex items-center gap-1.5 transition-colors cursor-pointer shrink-0"
        >
          <Camera className="w-3.5 h-3.5" />
          <span>실물 식재료 컷</span>
          {showPhotoPreview ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
        </button>
      </div>

      {/* Expandable Studio Food Photography Preview */}
      {showPhotoPreview && (
        <div className="relative rounded-2xl overflow-hidden border border-white/15 shadow-xl bg-black animate-in fade-in zoom-in-95 duration-200">
          <div className="aspect-[4/3] w-full overflow-hidden">
            <img
              src={ingredientsSetPhoto}
              alt="Fresh Burger Ingredients Studio Set"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>
          <div className="p-2.5 sm:p-3 bg-[#120F0D] flex items-center justify-between gap-2 text-xs font-mono text-white/70 border-t border-white/10">
            <span className="flex items-center gap-1 text-amber-300 font-bold truncate">
              <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              100% 매일 공수 신선 식재료 세트
            </span>
            <span className="text-white/40 shrink-0">45° SHOT</span>
          </div>
        </div>
      )}

      {/* Category Tabs */}
      <div className="grid grid-cols-5 gap-1 bg-[#120F0D] p-1 sm:p-1.5 rounded-2xl border border-white/5 text-xs font-bold w-full min-w-0">
        {(Object.keys(CATEGORY_NAMES) as CategoryId[]).map((cat) => {
          const isActive = activeCategory === cat;
          const info = CATEGORY_NAMES[cat];
          return (
            <button
              key={cat}
              onClick={() => {
                onSelectCategory(cat);
                playSound('pop');
              }}
              className={`min-w-0 py-2.5 sm:py-2.5 px-0.5 sm:px-1 min-h-[44px] rounded-xl transition-all flex flex-col sm:flex-row items-center justify-center gap-0.5 sm:gap-1 cursor-pointer ${
                isActive
                  ? 'bg-amber-400 text-[#120F0D] font-extrabold shadow-sm'
                  : 'text-white/60 hover:text-white hover:bg-white/5'
              }`}
            >
              <span className="text-sm">{info.icon}</span>
              <span className="truncate max-w-full">{info.label}</span>
            </button>
          );
        })}
      </div>

      {/* Ingredient Items Deck */}
      <div className="space-y-2.5 max-h-[500px] overflow-y-auto overflow-x-hidden w-full">
        {currentItems.map((item) => {
          if (activeCategory === 'bun') {
            const isSelected = selectedBunId === item.id;
            return (
              <div
                key={item.id}
                onClick={() => onSelectBun(item.id)}
                className={`p-3 sm:p-3.5 rounded-2xl border cursor-pointer transition-all w-full min-w-0 ${
                  isSelected
                    ? 'bg-amber-400/15 border-amber-400 shadow-sm'
                    : 'bg-[#26201C] border-white/5 hover:border-white/20'
                } flex items-center justify-between group`}
              >
                <div className="flex items-start sm:items-center gap-2.5 sm:gap-3 min-w-0 flex-1">
                  <span className="text-2xl sm:text-3xl filter group-hover:scale-110 transition-transform shrink-0 mt-0.5 sm:mt-0">
                    {item.emoji}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="font-bold text-sm flex flex-wrap items-center gap-1.5 text-amber-50">
                      <span className="break-words">{item.name}</span>
                      {isSelected && (
                        <span className="text-xs px-2 py-0.5 rounded-full bg-amber-400 text-[#120F0D] font-extrabold flex items-center gap-0.5 shrink-0">
                          <Check className="w-3 h-3" /> 선택됨
                        </span>
                      )}
                    </div>
                    <div className="text-xs text-white/55 mt-0.5 leading-snug break-keep">{item.desc}</div>
                    <div className="font-mono text-xs text-amber-400 mt-1">
                      ₩{item.price.toLocaleString()} · {item.kcal}kcal · {item.protein}g PRO
                    </div>
                  </div>
                </div>
              </div>
            );
          } else {
            const count = stackedLayers.filter((id) => id === item.id).length;
            return (
              <div
                key={item.id}
                className={`p-3 sm:p-3.5 rounded-2xl bg-[#26201C] border transition-all ${
                  count > 0 ? 'border-amber-400/60 bg-amber-400/[0.04]' : 'border-white/5 hover:border-white/15'
                } flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3 group w-full min-w-0`}
              >
                {/* Top / Left Info: Full room on mobile portrait so names and descriptions never crush the stepper */}
                <div className="flex items-start sm:items-center gap-2.5 sm:gap-3 min-w-0 flex-1">
                  <span className="text-2xl sm:text-3xl filter group-hover:scale-110 transition-transform shrink-0 mt-0.5 sm:mt-0">
                    {item.emoji}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="font-bold text-sm text-amber-50 break-words">{item.name}</div>
                    <div className="text-xs text-white/55 mt-0.5 leading-snug break-keep sm:truncate">
                      {item.desc}
                    </div>
                    {/* Desktop/Tablet inline macro line */}
                    <div className="hidden sm:block font-mono text-xs text-amber-400 mt-0.5 truncate">
                      +₩{item.price.toLocaleString()} · +{item.kcal}kcal · +{item.protein}g PRO
                    </div>
                  </div>
                </div>

                {/* Bottom (Mobile) / Right (Desktop): Price/Stats + Spacious Quantity Stepper */}
                <div className="flex items-center justify-between sm:justify-end gap-2 shrink-0 pt-2.5 sm:pt-0 border-t border-white/5 sm:border-t-0">
                  <div className="sm:hidden font-mono text-xs text-amber-400 min-w-0 truncate">
                    +₩{item.price.toLocaleString()} · +{item.kcal}kcal · +{item.protein}g
                  </div>

                  <div className="flex items-center gap-2 sm:gap-1.5 shrink-0">
                    <button
                      onClick={() => onRemoveLayerById(item.id)}
                      disabled={count === 0}
                      aria-label={`${item.name} 1개 감소`}
                      className={`w-10 h-10 sm:w-9 sm:h-9 rounded-xl font-mono font-bold text-sm flex items-center justify-center transition-all ${
                        count > 0
                          ? 'bg-white/10 hover:bg-white/20 active:scale-90 text-white cursor-pointer'
                          : 'bg-white/5 text-white/20 cursor-not-allowed'
                      }`}
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="font-mono text-sm font-bold w-6 text-center text-amber-50 select-none">
                      {count}
                    </span>
                    <button
                      onClick={() => onAddLayer(item.id)}
                      aria-label={`${item.name} 1개 추가`}
                      className="w-10 h-10 sm:w-9 sm:h-9 rounded-xl bg-amber-400 text-[#120F0D] hover:bg-amber-300 active:scale-90 font-mono font-extrabold text-sm flex items-center justify-center transition-all shadow-sm cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          }
        })}
      </div>
    </div>
  );
};
