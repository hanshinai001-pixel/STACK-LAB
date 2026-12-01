import React, { useState } from 'react';
import { CommunityRecipe } from '../types/burger';
import { Sparkles, ArrowRight, Heart, Trash2, Plus, ChefHat, Filter } from 'lucide-react';
import { playSound } from '../utils/audio';

interface CommunityRecipesProps {
  recipes: CommunityRecipe[];
  currentUserId?: string;
  onLoadRecipe: (recipe: CommunityRecipe) => void;
  onToggleLike: (recipeId: string) => void;
  onDeleteRecipe: (recipeId: string) => void;
  onOpenUploadModal: () => void;
}

export const CommunityRecipes: React.FC<CommunityRecipesProps> = ({
  recipes,
  currentUserId,
  onLoadRecipe,
  onToggleLike,
  onDeleteRecipe,
  onOpenUploadModal,
}) => {
  const [filter, setFilter] = useState<'all' | 'mine' | 'signature' | 'protein' | 'spicy'>('all');

  const filteredRecipes = recipes.filter((r) => {
    if (filter === 'mine') return r.authorId === currentUserId;
    if (filter === 'signature') return r.tag.includes('시그니처');
    if (filter === 'protein') return r.tag.includes('단백질');
    if (filter === 'spicy') return r.tag.includes('맵부심');
    return true;
  });

  return (
    <section id="community-recipes" className="py-20 sm:py-24 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 w-full overflow-hidden">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
        <div>
          <span className="font-mono text-xs text-amber-400 tracking-widest uppercase font-bold flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            COMMUNITY CUSTOM HALL OF FAME
          </span>
          <h2 className="font-display text-3xl sm:text-5xl mt-1 tracking-wide text-amber-50">
            실시간 인기 커스텀 레시피 갤러리
          </h2>
          <p className="text-white/60 text-xs sm:text-sm max-w-xl mt-2 leading-relaxed break-keep">
            스택 랩 크루들이 직접 조합해 먹고 업로드한 명예의 전당 레시피입니다. 클릭 한 번으로 조립기에 즉시 불러와 커스텀할 수 있습니다.
          </p>
        </div>

        {/* Upload CTA Button */}
        <button
          onClick={onOpenUploadModal}
          className="px-4 py-2.5 sm:px-5 sm:py-3 rounded-2xl bg-gradient-to-r from-amber-400 to-amber-500 text-[#120F0D] font-extrabold text-xs sm:text-sm hover:scale-[1.02] active:scale-95 transition-all shadow-lg shadow-amber-400/20 flex items-center justify-center gap-2 shrink-0 cursor-pointer self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>나만의 레시피 업로드하기</span>
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2 pb-2 mb-6 sm:mb-8 text-xs font-mono w-full min-w-0">
        <button
          onClick={() => {
            setFilter('all');
            playSound('pop');
          }}
          className={`px-3.5 py-2.5 sm:px-4 min-h-[40px] rounded-xl transition-all shrink-0 font-bold cursor-pointer ${
            filter === 'all'
              ? 'bg-amber-400 text-[#120F0D]'
              : 'bg-[#1C1714] text-white/60 hover:text-white border border-white/5'
          }`}
        >
          전체 레시피 ({recipes.length})
        </button>
        <button
          onClick={() => {
            setFilter('signature');
            playSound('pop');
          }}
          className={`px-3.5 py-2.5 sm:px-4 min-h-[40px] rounded-xl transition-all shrink-0 font-bold cursor-pointer ${
            filter === 'signature'
              ? 'bg-amber-400 text-[#120F0D]'
              : 'bg-[#1C1714] text-white/60 hover:text-white border border-white/5'
          }`}
        >
          👑 시그니처
        </button>
        <button
          onClick={() => {
            setFilter('protein');
            playSound('pop');
          }}
          className={`px-3.5 py-2.5 sm:px-4 min-h-[40px] rounded-xl transition-all shrink-0 font-bold cursor-pointer ${
            filter === 'protein'
              ? 'bg-amber-400 text-[#120F0D]'
              : 'bg-[#1C1714] text-white/60 hover:text-white border border-white/5'
          }`}
        >
          💪 고단백 헬스
        </button>
        <button
          onClick={() => {
            setFilter('spicy');
            playSound('pop');
          }}
          className={`px-3.5 py-2.5 sm:px-4 min-h-[40px] rounded-xl transition-all shrink-0 font-bold cursor-pointer ${
            filter === 'spicy'
              ? 'bg-amber-400 text-[#120F0D]'
              : 'bg-[#1C1714] text-white/60 hover:text-white border border-white/5'
          }`}
        >
          🔥 맵부심
        </button>
        {currentUserId && (
          <button
            onClick={() => {
              setFilter('mine');
              playSound('pop');
            }}
            className={`px-3.5 py-2.5 sm:px-4 min-h-[40px] rounded-xl transition-all shrink-0 font-bold cursor-pointer ${
              filter === 'mine'
                ? 'bg-purple-500 text-white'
                : 'bg-[#1C1714] text-purple-300 hover:text-white border border-purple-400/20'
            }`}
          >
            ⭐ 내가 올린 레시피 ({recipes.filter((r) => r.authorId === currentUserId).length})
          </button>
        )}
      </div>

      {/* Recipe Cards Grid */}
      {filteredRecipes.length === 0 ? (
        <div className="text-center py-20 bg-[#1C1714] border border-white/10 rounded-3xl p-8 space-y-3 w-full min-w-0">
          <ChefHat className="w-12 h-12 mx-auto text-white/20" />
          <h4 className="font-bold text-base text-amber-50">해당 조건의 레시피가 없습니다.</h4>
          <p className="text-xs text-white/50">
            지금 빌더에서 나만의 특별한 레시피를 만들어 첫 번째 주인공이 되어보세요!
          </p>
          <button
            onClick={onOpenUploadModal}
            className="px-5 py-2.5 rounded-xl bg-amber-400 text-[#120F0D] font-bold text-xs mt-2"
          >
            첫 레시피 업로드하기
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 w-full min-w-0">
          {filteredRecipes.map((recipe) => {
            const isMine = currentUserId && recipe.authorId === currentUserId;
            return (
              <div
                key={recipe.id}
                className="rounded-3xl bg-[#1C1714] border border-white/10 p-4 sm:p-6 flex flex-col justify-between hover:border-amber-400/50 hover:-translate-y-1 transition-all group relative w-full min-w-0 overflow-hidden"
              >
                <div className="break-keep">
                  {/* Badge & Creator */}
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5 min-w-0">
                    <span
                      className={`text-xs font-mono font-bold px-2.5 py-1 rounded-full border max-w-full truncate ${recipe.badgeColor}`}
                    >
                      {recipe.tag}
                    </span>
                    <button
                      onClick={() => onToggleLike(recipe.id)}
                      className={`flex items-center gap-1.5 text-xs font-mono px-3 py-2 min-h-[38px] rounded-full transition-colors cursor-pointer ${
                        recipe.isLikedByMe
                          ? 'text-red-400 bg-red-500/15 font-bold'
                          : 'text-white/50 hover:text-red-400 hover:bg-white/5'
                      }`}
                    >
                      <Heart
                        className={`w-4 h-4 ${recipe.isLikedByMe ? 'fill-red-400' : ''}`}
                      />
                      <span>{recipe.likesCount}</span>
                    </button>
                  </div>

                  {/* Title & Subtitle */}
                  <h3 className="font-bold text-lg text-amber-50 group-hover:text-amber-400 transition-colors line-clamp-1">
                    {recipe.name}
                  </h3>
                  <p className="font-mono text-xs text-white/50 mb-3 truncate">
                    {recipe.subtitle}
                  </p>

                  {/* Chef Info */}
                  <div className="flex items-center gap-2 mb-3.5 py-2 px-2.5 rounded-xl bg-[#120F0D] border border-white/5 min-w-0">
                    <span className="text-lg shrink-0">{recipe.authorEmoji || '👨‍🍳'}</span>
                    <div className="min-w-0 flex-1">
                      <span className="text-xs font-bold text-amber-300 block truncate">
                        {recipe.authorName}
                      </span>
                      <span className="text-xs text-white/45 block truncate">
                        {recipe.authorRole}
                      </span>
                    </div>
                  </div>

                  <p className="text-xs text-white/60 leading-relaxed mb-4 break-keep text-pretty">
                    {recipe.description}
                  </p>
                </div>

                {/* Footer specs & Action buttons */}
                <div className="pt-4 border-t border-white/10 space-y-3 min-w-0">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                    <span className="text-amber-400 font-bold">{recipe.kcal} kcal</span>
                    <span className="text-emerald-400 font-bold">{recipe.protein}g PRO</span>
                    <span className="text-amber-50 font-bold">₩{recipe.price.toLocaleString()}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => {
                        onLoadRecipe(recipe);
                        playSound('pop');
                      }}
                      className="flex-1 py-3 min-h-[44px] rounded-xl bg-white/5 group-hover:bg-amber-400 group-hover:text-[#120F0D] border border-white/10 text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <span>이 레시피 조립하기</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </button>

                    {isMine && recipe.isCustomUpload && (
                      <button
                        onClick={() => onDeleteRecipe(recipe.id)}
                        title="내 레시피 삭제"
                        className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl bg-white/5 hover:bg-red-500/20 text-white/40 hover:text-red-400 border border-white/10 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
};
