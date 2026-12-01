import React, { useState, useEffect, useMemo, useCallback } from 'react';
import {
  CategoryId,
  Ingredient,
  BurgerStats,
  CartItem,
  PricingPlan,
  User,
  CommunityRecipe,
} from './types/burger';
import { INGREDIENTS_DB, INGREDIENT_LOOKUP, PRESET_RECIPES } from './data/ingredients';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { MarqueeBanner } from './components/MarqueeBanner';
import { BentoGrid } from './components/BentoGrid';
import { Workspace } from './components/BurgerBuilder/Workspace';
import { CommunityRecipes } from './components/CommunityRecipes';
import { PricingSection } from './components/PricingSection';
import { LocationSection } from './components/LocationSection';
import { CartDrawer } from './components/CartDrawer';
import { ReceiptModal } from './components/ReceiptModal';
import { AuthModal } from './components/AuthModal';
import { UploadRecipeModal } from './components/UploadRecipeModal';
import { playSound, getAudioMuted, setAudioMuted } from './utils/audio';
import { ShoppingBag, Layers, Sparkles } from 'lucide-react';

const STORAGE_KEY_CART = 'stacklab_cart_v2';
const STORAGE_KEY_USER = 'stacklab_current_user';
const STORAGE_KEY_COMMUNITY = 'stacklab_community_recipes_v1';

// Seed initial community recipes from presets
const INITIAL_COMMUNITY_RECIPES: CommunityRecipe[] = PRESET_RECIPES.map((p, idx) => ({
  id: p.id,
  name: p.name,
  subtitle: p.subtitle,
  description: p.description,
  bunId: p.bunId,
  layers: p.layers,
  kcal: p.kcal,
  protein: p.protein,
  height: 9.8 + idx * 0.8,
  price: p.price,
  tag: p.tag,
  badgeColor: p.badgeColor,
  authorId: 'official_stacklab',
  authorName: '스택 랩 총괄 셰프',
  authorRole: '마스터 크래프트 팀',
  authorEmoji: '👨‍🍳',
  likesCount: 142 - idx * 28,
  isLikedByMe: false,
  createdAt: Date.now() - (idx + 1) * 86400000,
  isCustomUpload: false,
}));

export default function App() {
  // Builder state
  const [activeCategory, setActiveCategory] = useState<CategoryId>('bun');
  const [selectedBun, setSelectedBun] = useState<Ingredient>(INGREDIENTS_DB.bun[0]);
  const [stackedLayers, setStackedLayers] = useState<string[]>([
    'patty_beef',
    'cheese_cheddar',
    'top_bacon',
    'top_lettuce',
    'top_tomato',
    'sauce_bbq',
  ]);
  const [burgerName, setBurgerName] = useState('');

  // User Authentication state
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  // Upload Recipe modal state
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);

  // Community recipes state
  const [communityRecipes, setCommunityRecipes] = useState<CommunityRecipe[]>(INITIAL_COMMUNITY_RECIPES);

  // Cart & Modals
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isReceiptOpen, setIsReceiptOpen] = useState(false);
  const [receiptOrders, setReceiptOrders] = useState<CartItem[]>([]);
  const [receiptDiscounted, setReceiptDiscounted] = useState(false);

  // Audio mute
  const [isMuted, setIsMuted] = useState(getAudioMuted());

  // Toast
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => {
      setToastMessage(null);
    }, 2500);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  // Load User, Cart & Community Recipes from LocalStorage
  useEffect(() => {
    try {
      // User
      const savedUser = localStorage.getItem(STORAGE_KEY_USER);
      if (savedUser) {
        setCurrentUser(JSON.parse(savedUser));
      }

      // Cart
      const savedCart = localStorage.getItem(STORAGE_KEY_CART);
      if (savedCart) {
        setCart(JSON.parse(savedCart));
      }

      // Community Recipes
      const savedRecipes = localStorage.getItem(STORAGE_KEY_COMMUNITY);
      if (savedRecipes) {
        const parsed = JSON.parse(savedRecipes);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setCommunityRecipes(parsed);
        }
      }
    } catch {}
  }, []);

  // Save Cart to LocalStorage
  const updateCart = useCallback((newCart: CartItem[]) => {
    setCart(newCart);
    try {
      localStorage.setItem(STORAGE_KEY_CART, JSON.stringify(newCart));
    } catch {}
  }, []);

  // Save Community recipes to LocalStorage
  const updateCommunityRecipes = useCallback((newRecipes: CommunityRecipe[]) => {
    setCommunityRecipes(newRecipes);
    try {
      localStorage.setItem(STORAGE_KEY_COMMUNITY, JSON.stringify(newRecipes));
    } catch {}
  }, []);

  const toggleMute = () => {
    const next = !isMuted;
    setIsMuted(next);
    setAudioMuted(next);
    if (!next) {
      playSound('pop');
    }
  };

  // Auth Handlers
  const handleLoginSuccess = (user: User) => {
    setCurrentUser(user);
    showToast(`환영합니다, ${user.name} 셰프님!`);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    try {
      localStorage.removeItem(STORAGE_KEY_USER);
    } catch {}
    playSound('remove');
    showToast('로그아웃되었습니다.');
  };

  // Compute live burger stats
  const stats: BurgerStats = useMemo(() => {
    let price = selectedBun.price;
    let kcal = selectedBun.kcal;
    let protein = selectedBun.protein;
    let height = selectedBun.height;

    stackedLayers.forEach((id) => {
      const item = INGREDIENT_LOOKUP[id];
      if (item) {
        price += item.price;
        kcal += item.kcal;
        protein += item.protein;
        height += item.height;
      }
    });

    return { price, kcal, protein, height };
  }, [selectedBun, stackedLayers]);

  // Add / remove layers
  const handleSelectBun = (bunId: string) => {
    const found = INGREDIENTS_DB.bun.find((b) => b.id === bunId);
    if (found) {
      setSelectedBun(found);
      playSound('pop');
    }
  };

  const handleAddLayer = (itemId: string) => {
    if (stackedLayers.length >= 16) {
      showToast('⚠️ 최대 16층까지만 쌓을 수 있습니다!');
      playSound('warning');
      return;
    }
    setStackedLayers((prev) => [...prev, itemId]);
    playSound('pop');
  };

  const handleRemoveLayerById = (itemId: string) => {
    setStackedLayers((prev) => {
      const idx = prev.lastIndexOf(itemId);
      if (idx === -1) return prev;
      const copy = [...prev];
      copy.splice(idx, 1);
      return copy;
    });
    playSound('remove');
  };

  const handleRemoveLayerByIndex = (index: number) => {
    setStackedLayers((prev) => {
      const copy = [...prev];
      copy.splice(index, 1);
      return copy;
    });
    playSound('remove');
  };

  // Random Omakase recipe generator
  const handleRandomOmakase = () => {
    const buns = INGREDIENTS_DB.bun;
    const patties = INGREDIENTS_DB.patty;
    const cheeses = INGREDIENTS_DB.cheese;
    const toppings = INGREDIENTS_DB.topping;
    const sauces = INGREDIENTS_DB.sauce;

    const randomBun = buns[Math.floor(Math.random() * buns.length)];
    const newLayers: string[] = [];

    // 1-2 patties
    const pattyCount = Math.floor(Math.random() * 2) + 1;
    for (let i = 0; i < pattyCount; i++) {
      newLayers.push(patties[Math.floor(Math.random() * patties.length)].id);
    }

    // 1-2 cheeses
    newLayers.push(cheeses[Math.floor(Math.random() * cheeses.length)].id);

    // 2-3 toppings
    const toppingCount = Math.floor(Math.random() * 2) + 2;
    for (let i = 0; i < toppingCount; i++) {
      newLayers.push(toppings[Math.floor(Math.random() * toppings.length)].id);
    }

    // 1 sauce
    newLayers.push(sauces[Math.floor(Math.random() * sauces.length)].id);

    setSelectedBun(randomBun);
    setStackedLayers(newLayers);

    const randomNames = [
      '교수님도 감탄한 수제 오마카세 버거',
      '학점 A+ 기원 럭키 몬스터 버거',
      '새벽 3시 코딩 수혈용 비프 앤 치즈',
      '성수동 힙스터 시크릿 크래프트 버거',
      '단짠극락 멜팅 체다 스페셜',
    ];
    const generatedName = randomNames[Math.floor(Math.random() * randomNames.length)];
    setBurgerName(generatedName);

    playSound('pop');
    showToast(`🎲 [${generatedName}] 조합 완성!`);
  };

  // Reset to default
  const handleResetBurger = () => {
    setSelectedBun(INGREDIENTS_DB.bun[0]);
    setStackedLayers(['patty_beef', 'cheese_cheddar', 'top_lettuce', 'top_tomato']);
    setBurgerName('');
    playSound('remove');
    showToast('기본 버거 상태로 초기화되었습니다.');
  };

  // Load Recipe from Community or Preset
  const handleLoadRecipe = (recipe: CommunityRecipe | { bunId: string; layers: string[]; name: string }) => {
    const bun = INGREDIENT_LOOKUP[recipe.bunId] || INGREDIENTS_DB.bun[0];
    setSelectedBun(bun);
    setStackedLayers([...recipe.layers]);
    setBurgerName(recipe.name);

    playSound('pop');
    showToast(`🍔 [${recipe.name}] 레시피가 세팅되었습니다!`);

    const workspaceEl = document.getElementById('builder-workspace');
    if (workspaceEl) {
      workspaceEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleLoadPresetById = (presetId: string) => {
    const found = communityRecipes.find((r) => r.id === presetId) || PRESET_RECIPES.find((p) => p.id === presetId);
    if (found) {
      handleLoadRecipe(found);
    }
  };

  // Recipe Upload
  const handleRecipeUploaded = (newRecipe: CommunityRecipe) => {
    const updated = [newRecipe, ...communityRecipes];
    updateCommunityRecipes(updated);
    showToast(`🎉 [${newRecipe.name}] 레시피가 명예의 전당에 등록되었습니다!`);

    // Smooth scroll to community section
    const el = document.getElementById('community-recipes');
    if (el) {
      setTimeout(() => {
        el.scrollIntoView({ behavior: 'smooth' });
      }, 300);
    }
  };

  // Toggle Recipe Likes
  const handleToggleLike = (recipeId: string) => {
    const updated = communityRecipes.map((r) => {
      if (r.id === recipeId) {
        const isLiked = !r.isLikedByMe;
        return {
          ...r,
          isLikedByMe: isLiked,
          likesCount: isLiked ? r.likesCount + 1 : Math.max(0, r.likesCount - 1),
        };
      }
      return r;
    });
    updateCommunityRecipes(updated);
    playSound('pop');
  };

  // Delete Recipe
  const handleDeleteRecipe = (recipeId: string) => {
    const updated = communityRecipes.filter((r) => r.id !== recipeId);
    updateCommunityRecipes(updated);
    playSound('remove');
    showToast('레시피가 삭제되었습니다.');
  };

  // Build Cart item object from current builder state
  const buildCurrentBurgerCartItem = (): CartItem => {
    const name = burgerName.trim() || '나만의 시그니처 커스텀 버거';
    const itemSummaries = [
      selectedBun.name,
      ...stackedLayers.map((id) => INGREDIENT_LOOKUP[id]?.name || id),
    ];

    return {
      id: `burger_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
      name,
      bunId: selectedBun.id,
      layers: [...stackedLayers],
      itemsSummary: itemSummaries,
      price: stats.price,
      kcal: stats.kcal,
      protein: stats.protein,
      height: stats.height,
      type: 'custom_burger',
      createdAt: Date.now(),
    };
  };

  const handleAddToCart = () => {
    const item = buildCurrentBurgerCartItem();
    updateCart([...cart, item]);
    playSound('cash');
    showToast(`🛒 [${item.name}] 장바구니에 담겼습니다!`);
  };

  const handleQuickOrder = () => {
    const item = buildCurrentBurgerCartItem();
    setReceiptOrders([item]);
    setReceiptDiscounted(false);
    setIsReceiptOpen(true);
  };

  const handleRemoveCartItem = (id: string) => {
    updateCart(cart.filter((item) => item.id !== id));
  };

  const handleSelectPricingPlan = (plan: PricingPlan) => {
    if (plan.id === 'plan_solo') {
      const workspaceEl = document.getElementById('builder-workspace');
      if (workspaceEl) {
        workspaceEl.scrollIntoView({ behavior: 'smooth' });
      }
      showToast('🍔 빌더 스테이지에서 나만의 버거를 조립해 보세요!');
      return;
    }

    const packageItem: CartItem = {
      id: `plan_${Date.now()}`,
      name: `[패키지] ${plan.title}`,
      itemsSummary: plan.features,
      price: plan.price,
      kcal: plan.kcal,
      protein: plan.pro,
      height: 0,
      type: 'package_plan',
      createdAt: Date.now(),
    };

    updateCart([...cart, packageItem]);
    showToast(`🛒 [${plan.title}] 장바구니에 담겼습니다!`);
  };

  const handleCheckout = (isDiscounted: boolean) => {
    if (cart.length === 0) return;
    setReceiptOrders([...cart]);
    setReceiptDiscounted(isDiscounted);
    setIsReceiptOpen(true);
    setIsCartOpen(false);
    updateCart([]);
  };

  return (
    <div className="min-h-screen bg-[#120F0D] text-[#FFFBEB] relative selection:bg-amber-400 selection:text-[#120F0D]">
      {/* 1. Fixed Header GNB with User Profile & Cart */}
      <Navbar
        cartCount={cart.length}
        onOpenCart={() => setIsCartOpen(true)}
        isMuted={isMuted}
        onToggleMute={toggleMute}
        currentUser={currentUser}
        onOpenAuth={() => setIsAuthModalOpen(true)}
        onLogout={handleLogout}
      />

      <main className="pb-16 lg:pb-0">
        {/* 2. Hero Section with 3D Exploded Hamburger */}
        <HeroSection onRandomOmakase={handleRandomOmakase} />

        {/* 3. Infinite Rolling Marquee Banner */}
        <MarqueeBanner />

        {/* 4. Bento Grid Showcase */}
        <BentoGrid
          onLoadPreset={handleLoadPresetById}
          onOpenSoundDemo={() => playSound('pop')}
        />

        {/* 5. 3-Column Live Studio Workspace */}
        <Workspace
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          selectedBun={selectedBun}
          onSelectBun={handleSelectBun}
          stackedLayers={stackedLayers}
          stats={stats}
          burgerName={burgerName}
          onBurgerNameChange={setBurgerName}
          onAddLayer={handleAddLayer}
          onRemoveLayerById={handleRemoveLayerById}
          onRemoveLayerByIndex={handleRemoveLayerByIndex}
          onRandomOmakase={handleRandomOmakase}
          onResetBurger={handleResetBurger}
          onAddToCart={handleAddToCart}
          onQuickOrder={handleQuickOrder}
          onOpenUploadModal={() => setIsUploadModalOpen(true)}
        />

        {/* 6. Community Custom Recipes Hall of Fame */}
        <CommunityRecipes
          recipes={communityRecipes}
          currentUserId={currentUser?.id}
          onLoadRecipe={handleLoadRecipe}
          onToggleLike={handleToggleLike}
          onDeleteRecipe={handleDeleteRecipe}
          onOpenUploadModal={() => setIsUploadModalOpen(true)}
        />

        {/* 7. Interactive Pricing & Campus Combo Pass */}
        <PricingSection onSelectPlan={handleSelectPricingPlan} />

        {/* 8. Store Location & Directions */}
        <LocationSection onCopyNotify={showToast} />
      </main>

      {/* 8. Slide-out Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cart}
        onRemoveItem={handleRemoveCartItem}
        onCheckout={handleCheckout}
      />

      {/* 9. Thermal Receipt Modal */}
      <ReceiptModal
        isOpen={isReceiptOpen}
        onClose={() => setIsReceiptOpen(false)}
        orderList={receiptOrders}
        isDiscounted={receiptDiscounted}
      />

      {/* 10. Auth Modal (Login / Signup / Guest) */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onLoginSuccess={handleLoginSuccess}
      />

      {/* 11. Upload Custom Recipe Modal */}
      <UploadRecipeModal
        isOpen={isUploadModalOpen}
        onClose={() => setIsUploadModalOpen(false)}
        currentUser={currentUser}
        onOpenLogin={() => {
          setIsUploadModalOpen(false);
          setIsAuthModalOpen(true);
        }}
        selectedBun={selectedBun}
        stackedLayers={stackedLayers}
        stats={stats}
        currentBurgerName={burgerName}
        onRecipeUploaded={handleRecipeUploaded}
      />

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 px-5 py-3.5 rounded-2xl bg-amber-400 text-[#120F0D] font-extrabold text-xs shadow-2xl animate-in slide-in-from-bottom duration-200 pointer-events-none">
          {toastMessage}
        </div>
      )}

      {/* 12. Mobile & Tablet Floating Live Spec Dock (Zero Loss of Context & Quick Order) */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-30 bg-[#1C1714]/95 backdrop-blur-md border-t border-white/10 px-3.5 py-2.5 flex items-center justify-between gap-2 shadow-2xl">
        <div className="flex items-center gap-2 truncate pr-1">
          <span className="font-mono text-sm font-extrabold text-amber-400 shrink-0">
            ₩{stats.price.toLocaleString()}
          </span>
          <span className="text-xs font-mono text-white/55 truncate">
            {stats.kcal}kcal · {stats.protein}g P · {stackedLayers.length + 2}층
          </span>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <a
            href="#panel-canvas"
            className="px-3.5 py-2.5 min-h-[40px] rounded-xl bg-white/10 hover:bg-white/15 text-amber-50 text-xs font-bold transition-colors flex items-center gap-1.5"
          >
            <Layers className="w-3.5 h-3.5 text-amber-400" />
            <span>버거</span>
          </a>
          <button
            onClick={handleAddToCart}
            className="px-3.5 py-2.5 min-h-[40px] rounded-xl bg-amber-400 text-[#120F0D] text-xs font-extrabold transition-all hover:bg-amber-300 active:scale-95 flex items-center gap-1.5 shadow-md shadow-amber-400/20 cursor-pointer"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>담기</span>
          </button>
        </div>
      </div>

      {/* Footer & AI Usage Credits */}
      <footer className="pt-14 pb-28 lg:pb-14 border-t border-white/10 bg-[#0E0C0A] w-full overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 w-full space-y-10">
          {/* AI Credits Card */}
          <div className="rounded-3xl bg-[#1C1714]/80 border border-white/10 p-6 sm:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-5">
              <div className="space-y-1">
                <span className="font-mono text-xs text-amber-400 tracking-widest uppercase font-bold inline-flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  AI USAGE DISCLOSURE & CREDITS
                </span>
                <h3 className="text-lg sm:text-xl font-extrabold text-amber-50 break-keep">
                  AI 활용 영역 및 제작 크레딧
                </h3>
              </div>
              <p className="text-xs text-white/55 break-keep sm:text-right max-w-md leading-relaxed">
                본 웹사이트는 생성형 AI 도구를 활용하여 기획·디자인·기능 구현 과정을 투명하게 기록했습니다.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6">
              {/* Column 1: Google Gemini AI */}
              <div className="lg:col-span-4 min-w-0 rounded-2xl bg-[#120F0D] border border-white/10 p-5 flex flex-col justify-between gap-4">
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-full bg-amber-400/15 text-amber-400 border border-amber-400/30">
                      BASE ARCHITECTURE
                    </span>
                    <span className="font-mono text-xs text-white/45">STEP 01</span>
                  </div>
                  <h4 className="text-base font-extrabold text-amber-50 break-keep">
                    Google Gemini AI
                  </h4>
                  <p className="text-xs text-white/65 leading-relaxed break-keep text-pretty">
                    웹사이트의 기본이 되는 전체 골격과 브랜드 콘셉트, 핵심 페이지 레이아웃(히어로, 벤토 그리드, 3단 커스텀 빌더, 가격 섹션)의 초기 형태를 설계하고 생성하는 데 사용했습니다.
                  </p>
                </div>
                <div className="pt-3 border-t border-white/5 text-xs font-mono text-white/50">
                  초기 웹사이트 구조 · 기본 UI 프로토타입 제작
                </div>
              </div>

              {/* Column 2: Google AI Studio */}
              <div className="lg:col-span-8 min-w-0 rounded-2xl bg-[#120F0D] border border-white/10 p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                      BUILD & ITERATION
                    </span>
                    <h4 className="text-base font-extrabold text-amber-50">
                      Google AI Studio
                    </h4>
                  </div>
                  <span className="font-mono text-xs text-white/45">STEP 02 · INTERACTIVE REFINEMENT</span>
                </div>

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-white/70">
                  <li className="p-3.5 rounded-xl bg-white/[0.03] border border-white/5 space-y-1">
                    <div className="font-bold text-amber-200 break-keep">
                      1. 회원 인증 & 커스텀 레시피 공유 기능
                    </div>
                    <p className="text-xs text-white/60 leading-relaxed break-keep text-pretty">
                      로그인·간편 회원가입(비밀번호 표시/숨기기 토글 포함), 나만의 레시피 업로드·좋아요·삭제 기능 및 커뮤니티 레시피 갤러리 구현
                    </p>
                  </li>
                  <li className="p-3.5 rounded-xl bg-white/[0.03] border border-white/5 space-y-1">
                    <div className="font-bold text-amber-200 break-keep">
                      2. AI 음식 화보 생성 & 실사형 버거 레이어
                    </div>
                    <p className="text-xs text-white/60 leading-relaxed break-keep text-pretty">
                      스튜디오 수제버거 화보 이미지 생성, 빌더 캔버스 및 히어로 3D 분해 뷰의 실사형 재료 레이어(번 4종 디테일 구분, 딜 피클·토마토 케찹 추가) 제작
                    </p>
                  </li>
                  <li className="p-3.5 rounded-xl bg-white/[0.03] border border-white/5 space-y-1">
                    <div className="font-bold text-amber-200 break-keep">
                      3. PC·태블릿·모바일 반응형 UI/UX 개선
                    </div>
                    <p className="text-xs text-white/60 leading-relaxed break-keep text-pretty">
                      모바일 햄버거 메뉴·플로팅 스펙 독 추가, 좁은 화면 잘림/오버플로우 수정, 중앙 정렬 여백 밸런스 및 한글 띄어쓰기 기준 줄바꿈 정비
                    </p>
                  </li>
                  <li className="p-3.5 rounded-xl bg-white/[0.03] border border-white/5 space-y-1">
                    <div className="font-bold text-amber-200 break-keep">
                      4. 매장 오시는 길 지도 섹션 통합
                    </div>
                    <p className="text-xs text-white/60 leading-relaxed break-keep text-pretty">
                      도산공원 위치 구글 지도 임베드, 길찾기 바로가기, 위치 복사 기능 및 상단 내비게이션 연동 구현
                    </p>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Copyright Bar */}
          <div className="text-center text-xs text-white/45 font-mono space-y-2 pt-2">
            <p>STACK LAB — INTERACTIVE CUSTOM BURGER STUDIO © 2026</p>
            <p className="text-xs text-white/35 break-keep">
              BUILT WITH REACT 19 & TAILWIND CSS · POWERED BY GOOGLE GEMINI AI & GOOGLE AI STUDIO
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
