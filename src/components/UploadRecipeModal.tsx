import React, { useState } from 'react';
import { User, Ingredient, BurgerStats, CommunityRecipe } from '../types/burger';
import { INGREDIENT_LOOKUP } from '../data/ingredients';
import { X, Upload, Sparkles, ChefHat, Check, Flame, Dumbbell } from 'lucide-react';
import confetti from 'canvas-confetti';
import { playSound } from '../utils/audio';

interface UploadRecipeModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: User | null;
  onOpenLogin: () => void;
  selectedBun: Ingredient;
  stackedLayers: string[];
  stats: BurgerStats;
  currentBurgerName: string;
  onRecipeUploaded: (newRecipe: CommunityRecipe) => void;
}

const TAG_OPTIONS = [
  { label: '👑 시그니처 추천', color: 'border-amber-400 text-amber-400 bg-amber-400/10' },
  { label: '💪 단백질 폭탄', color: 'border-emerald-400 text-emerald-400 bg-emerald-400/10' },
  { label: '🔥 맵부심 폭발', color: 'border-red-400 text-red-400 bg-red-400/10' },
  { label: '🧀 치즈러버 극락', color: 'border-amber-300 text-amber-300 bg-amber-300/10' },
  { label: '🌿 클린 & 헬시', color: 'border-green-400 text-green-400 bg-green-400/10' },
  { label: '💰 가성비 킹', color: 'border-sky-400 text-sky-400 bg-sky-400/10' },
];

export const UploadRecipeModal: React.FC<UploadRecipeModalProps> = ({
  isOpen,
  onClose,
  currentUser,
  onOpenLogin,
  selectedBun,
  stackedLayers,
  stats,
  currentBurgerName,
  onRecipeUploaded,
}) => {
  const [recipeName, setRecipeName] = useState(currentBurgerName || '');
  const [subtitle, setSubtitle] = useState('');
  const [description, setDescription] = useState('');
  const [guestName, setGuestName] = useState('');
  const [selectedTag, setSelectedTag] = useState(TAG_OPTIONS[0]);
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  const handleUpload = (e: React.FormEvent) => {
    e.preventDefault();

    if (!recipeName.trim()) {
      setErrorMsg('레시피 이름을 입력해 주세요.');
      playSound('warning');
      return;
    }

    if (stackedLayers.length === 0) {
      setErrorMsg('최소 1개 이상의 속재료를 쌓아야 레시피를 업로드할 수 있습니다.');
      playSound('warning');
      return;
    }

    const authorName = currentUser ? currentUser.name : (guestName.trim() || '익명 셰프');
    const authorRole = currentUser ? currentUser.roleTitle : '스택 랩 크루';
    const authorEmoji = currentUser ? currentUser.avatarEmoji : '👨‍🍳';

    const newRecipe: CommunityRecipe = {
      id: `recipe_custom_${Date.now()}`,
      name: recipeName.trim(),
      subtitle: subtitle.trim() || `${authorName}의 오리지널 커스텀 조합`,
      description:
        description.trim() ||
        `${selectedBun.name} 번에 ${stackedLayers.length}개의 풍성한 재료를 얹어 완성한 특제 수제버거 레시피입니다.`,
      bunId: selectedBun.id,
      layers: [...stackedLayers],
      kcal: stats.kcal,
      protein: stats.protein,
      height: stats.height,
      price: stats.price,
      tag: selectedTag.label,
      badgeColor: selectedTag.color,
      authorId: currentUser ? currentUser.id : `guest_${Date.now()}`,
      authorName,
      authorRole,
      authorEmoji,
      likesCount: 1,
      isLikedByMe: true,
      createdAt: Date.now(),
      isCustomUpload: true,
    };

    playSound('cash');
    try {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#F59E0B', '#10B981', '#EF4444', '#ffffff'],
      });
    } catch {}

    onRecipeUploaded(newRecipe);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 overflow-y-auto animate-in fade-in duration-200">
      <div className="w-full max-w-[calc(100vw-24px)] sm:max-w-lg bg-[#1C1714] border border-white/10 rounded-3xl p-4 sm:p-8 shadow-2xl relative text-amber-50">
        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label="업로드 창 닫기"
          className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-white/60 hover:text-white transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-11 h-11 rounded-2xl bg-amber-400 text-[#120F0D] flex items-center justify-center font-bold text-xl shadow-lg shadow-amber-400/20">
            <Upload className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-display text-2xl tracking-wide">나만의 수제버거 레시피 업로드</h3>
            <p className="text-xs text-white/50">
              현재 조립한 버거를 전 세계 스택 랩 커뮤니티에 공개하고 자랑해 보세요!
            </p>
          </div>
        </div>

        {/* Recipe Summary Box */}
        <div className="p-4 rounded-2xl bg-[#120F0D] border border-white/10 space-y-2 mb-6">
          <div className="flex justify-between items-center text-xs font-mono">
            <span className="text-white/60">BUN: {selectedBun.name}</span>
            <span className="text-amber-400 font-bold">
              총 {stackedLayers.length + 2}개 층 ({stats.height.toFixed(1)} cm)
            </span>
          </div>

          <div className="flex flex-wrap gap-1 py-1">
            {stackedLayers.map((id, idx) => {
              const item = INGREDIENT_LOOKUP[id];
              return (
                <span
                  key={idx}
                  className="text-xs px-2.5 py-1 rounded-md bg-[#1C1714] border border-white/5 text-amber-100"
                >
                  {item?.name || id}
                </span>
              );
            })}
          </div>

          <div className="pt-2 border-t border-white/5 flex justify-between items-center text-xs font-mono">
            <span className="text-amber-400 font-bold flex items-center gap-1">
              <Flame className="w-3.5 h-3.5" /> {stats.kcal} kcal
            </span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <Dumbbell className="w-3.5 h-3.5" /> {stats.protein}g PRO
            </span>
            <span className="text-amber-50 font-bold">₩{stats.price.toLocaleString()}</span>
          </div>
        </div>

        {errorMsg && (
          <div className="mb-4 p-3 rounded-xl bg-red-500/15 border border-red-500/30 text-red-400 text-xs font-semibold">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleUpload} className="space-y-4">
          {/* Recipe Name */}
          <div>
            <label className="block text-xs font-mono text-white/60 mb-1">
              레시피 공식 이름 *
            </label>
            <input
              type="text"
              required
              maxLength={28}
              value={recipeName}
              onChange={(e) => setRecipeName(e.target.value)}
              placeholder="예: 시험기간 밤샘 수혈용 몬스터 버거"
              className="w-full px-4 py-2.5 rounded-xl bg-[#120F0D] border border-white/15 text-sm focus:outline-none focus:border-amber-400 text-amber-50"
            />
          </div>

          {/* Subtitle / Slogan */}
          <div>
            <label className="block text-xs font-mono text-white/60 mb-1">
              한 줄 슬로건 / 부제
            </label>
            <input
              type="text"
              maxLength={40}
              value={subtitle}
              onChange={(e) => setSubtitle(e.target.value)}
              placeholder="예: 비프 2장에 통새우 패티가 어우러진 육즙 폭탄"
              className="w-full px-4 py-2.5 rounded-xl bg-[#120F0D] border border-white/15 text-sm focus:outline-none focus:border-amber-400 text-amber-50"
            />
          </div>

          {/* Description & Secret Tips */}
          <div>
            <label className="block text-xs font-mono text-white/60 mb-1">
              조합 비법 & 셰프 코멘트
            </label>
            <textarea
              rows={3}
              maxLength={150}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="왜 이 재료들을 조합했는지, 소스와 토핑의 꿀조합 비결을 크루들에게 들려주세요."
              className="w-full px-4 py-2.5 rounded-xl bg-[#120F0D] border border-white/15 text-xs focus:outline-none focus:border-amber-400 text-amber-50 resize-none"
            />
          </div>

          {/* Tag Selector */}
          <div>
            <label className="block text-xs font-mono text-white/60 mb-1.5">
              레시피 카테고리 태그
            </label>
            <div className="flex flex-wrap gap-2">
              {TAG_OPTIONS.map((tag) => (
                <button
                  key={tag.label}
                  type="button"
                  onClick={() => {
                    setSelectedTag(tag);
                    playSound('pop');
                  }}
                  className={`px-3.5 py-2 min-h-[40px] rounded-xl text-xs font-mono transition-all border cursor-pointer ${
                    selectedTag.label === tag.label
                      ? `${tag.color} ring-2 ring-amber-400/50 font-bold scale-105`
                      : 'border-white/10 text-white/55 hover:text-white'
                  }`}
                >
                  {tag.label}
                </button>
              ))}
            </div>
          </div>

          {/* Creator Profile Info */}
          <div className="pt-2 border-t border-white/10 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="text-2xl">{currentUser ? currentUser.avatarEmoji : '👨‍🍳'}</span>
              <div>
                <span className="font-bold text-xs block text-amber-400">
                  {currentUser ? currentUser.name : '비로그인 작성자'}
                </span>
                <span className="text-xs text-white/50">
                  {currentUser ? currentUser.roleTitle : '게스트 셰프'}
                </span>
              </div>
            </div>

            {!currentUser && (
              <button
                type="button"
                onClick={onOpenLogin}
                className="text-xs text-amber-400 hover:underline font-mono py-2 px-1 min-h-[40px] inline-flex items-center cursor-pointer"
              >
                로그인하고 내 프로필로 올리기 →
              </button>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full py-4 rounded-2xl bg-gradient-to-r from-amber-400 to-amber-500 text-[#120F0D] font-extrabold text-base hover:scale-[1.01] active:scale-95 transition-all shadow-xl shadow-amber-400/20 flex items-center justify-center gap-2"
          >
            <Sparkles className="w-5 h-5" />
            <span>커뮤니티 명예의 전당에 레시피 업로드하기</span>
          </button>
        </form>
      </div>
    </div>
  );
};
