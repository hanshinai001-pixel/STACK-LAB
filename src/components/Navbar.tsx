import React, { useState } from 'react';
import { User } from '../types/burger';
import { ShoppingBag, Volume2, VolumeX, Sparkles, ChefHat, LogIn, LogOut, Menu, X, ArrowRight } from 'lucide-react';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  isMuted: boolean;
  onToggleMute: () => void;
  currentUser: User | null;
  onOpenAuth: () => void;
  onLogout: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  cartCount,
  onOpenCart,
  isMuted,
  onToggleMute,
  currentUser,
  onOpenAuth,
  onLogout,
}) => {
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-40 backdrop-blur-md bg-[#120F0D]/85 border-b border-white/10 transition-all max-w-full">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 h-20 flex items-center justify-between w-full">
        {/* Brand Logo */}
        <a href="#hero" className="flex items-center gap-2 sm:gap-3 group shrink-0">
          <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-2xl bg-amber-500 flex items-center justify-center text-[#120F0D] font-display text-xl sm:text-2xl tracking-wider group-hover:rotate-12 transition-transform shadow-lg shadow-amber-500/25">
            S
          </div>
          <div>
            <span className="font-display text-lg sm:text-2xl tracking-wider text-amber-50 block leading-none">
              STACK LAB
            </span>
            <span className="hidden sm:block font-mono text-xs text-amber-400 font-semibold tracking-wider mt-0.5">
              CUSTOM BURGER STUDIO
            </span>
          </div>
        </a>

        {/* Navigation Links (Desktop) */}
        <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-white/70">
          <a href="#hero" className="hover:text-amber-400 transition-colors">
            쇼케이스
          </a>
          <a href="#bento-showcase" className="hover:text-amber-400 transition-colors">
            연구소 벤토
          </a>
          <a
            href="#builder-workspace"
            className="text-amber-400 font-bold flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-400/10 border border-amber-400/30"
          >
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping"></span>
            3단 커스텀 빌더
          </a>
          <a href="#community-recipes" className="hover:text-amber-400 transition-colors">
            레시피 갤러리
          </a>
          <a href="#interactive-pricing" className="hover:text-amber-400 transition-colors">
            세트 & 정기패스
          </a>
          <a href="#store-location" className="hover:text-amber-400 transition-colors">
            오시는 길
          </a>
        </nav>

        {/* Action Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          {/* Mute Toggle */}
          <button
            onClick={onToggleMute}
            title={isMuted ? '효과음 켜기' : '효과음 끄기'}
            aria-label={isMuted ? '효과음 켜기' : '효과음 끄기'}
            className="w-10 h-10 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-white/70 hover:text-amber-400 transition-colors cursor-pointer"
          >
            {isMuted ? <VolumeX className="w-4 h-4 text-white/40" /> : <Volume2 className="w-4 h-4 text-amber-400" />}
          </button>

          {/* User Account / Profile */}
          {currentUser ? (
            <div className="relative">
              <button
                onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                className="flex items-center gap-1.5 sm:gap-2 px-3 py-2 min-h-[40px] rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-bold transition-all text-amber-50 cursor-pointer"
              >
                <span className="text-base">{currentUser.avatarEmoji || '👨‍🍳'}</span>
                <span className="hidden sm:inline font-mono">{currentUser.name}</span>
                <span className="hidden md:inline px-2 py-0.5 rounded bg-amber-400/20 text-amber-400 text-xs font-mono">
                  {currentUser.roleTitle.split(' ')[0]}
                </span>
              </button>

              {/* User Dropdown */}
              {isUserMenuOpen && (
                <>
                  <div
                    onClick={() => setIsUserMenuOpen(false)}
                    className="fixed inset-0 z-40"
                  />
                  <div className="absolute right-0 mt-2 w-52 bg-[#1C1714] border border-white/15 rounded-2xl p-2 shadow-2xl z-50 text-xs font-mono space-y-1">
                    <div className="px-3 py-2 border-b border-white/10">
                      <div className="font-bold text-amber-400">{currentUser.name}</div>
                      <div className="text-xs text-white/50 mt-0.5">{currentUser.roleTitle}</div>
                    </div>
                    <a
                      href="#community-recipes"
                      onClick={() => setIsUserMenuOpen(false)}
                      className="block px-3 py-2.5 rounded-xl hover:bg-white/5 text-white/80 hover:text-amber-400 transition-colors"
                    >
                      내가 올린 레시피 보기
                    </a>
                    <button
                      onClick={() => {
                        setIsUserMenuOpen(false);
                        onLogout();
                      }}
                      className="w-full text-left px-3 py-2.5 rounded-xl hover:bg-red-500/10 text-red-400 transition-colors flex items-center gap-1.5 cursor-pointer"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      <span>로그아웃</span>
                    </button>
                  </div>
                </>
              )}
            </div>
          ) : (
            <button
              onClick={onOpenAuth}
              className="px-3 sm:px-3.5 py-2 sm:py-2.5 min-h-[40px] rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-bold transition-all flex items-center gap-1.5 text-amber-400 hover:text-amber-300 cursor-pointer"
            >
              <LogIn className="w-4 h-4" />
              <span className="text-xs">로그인</span>
            </button>
          )}

          {/* Cart Drawer Trigger */}
          <button
            onClick={onOpenCart}
            aria-label={`장바구니 (${cartCount}개)`}
            className="relative px-3 sm:px-4 py-2 sm:py-2.5 min-h-[40px] rounded-xl bg-amber-500 text-[#120F0D] font-extrabold text-xs sm:text-sm hover:bg-amber-400 active:scale-95 transition-all flex items-center gap-1.5 sm:gap-2 shadow-lg shadow-amber-500/20 shrink-0 cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4" />
            <span className="hidden sm:inline">장바구니</span>
            <span className="font-mono text-xs bg-[#120F0D] text-amber-400 px-2 py-0.5 rounded-full">
              {cartCount}
            </span>
          </button>

          {/* Mobile & Tablet Hamburger Button (< lg) */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="전체 메뉴 열기"
            className="lg:hidden w-10 h-10 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-amber-400 hover:text-white transition-colors cursor-pointer"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Nav Menu Drawer (Full Content Access on Mobile & Tablet) */}
      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-20 bg-[#120F0D]/95 backdrop-blur-xl border-b border-white/10 p-5 space-y-3 z-50 shadow-2xl animate-in slide-in-from-top-2 duration-200">
          <nav className="flex flex-col space-y-1 text-sm font-medium">
            <a
              href="#hero"
              onClick={() => setIsMobileMenuOpen(false)}
              className="px-4 py-3 rounded-xl hover:bg-white/5 text-amber-50 hover:text-amber-400 flex items-center justify-between transition-colors"
            >
              <span>🍔 쇼케이스 & 실물 샷</span>
              <ArrowRight className="w-4 h-4 text-white/30" />
            </a>
            <a
              href="#bento-showcase"
              onClick={() => setIsMobileMenuOpen(false)}
              className="px-4 py-3 rounded-xl hover:bg-white/5 text-amber-50 hover:text-amber-400 flex items-center justify-between transition-colors"
            >
              <span>🔬 연구소 벤토 아키텍처</span>
              <ArrowRight className="w-4 h-4 text-white/30" />
            </a>
            <a
              href="#builder-workspace"
              onClick={() => setIsMobileMenuOpen(false)}
              className="px-4 py-3 rounded-xl bg-amber-400/10 border border-amber-400/30 text-amber-400 font-bold flex items-center justify-between transition-colors"
            >
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping"></span>
                <span>🛠️ 3단 라이브 수제버거 빌더</span>
              </span>
              <ArrowRight className="w-4 h-4 text-amber-400" />
            </a>
            <a
              href="#community-recipes"
              onClick={() => setIsMobileMenuOpen(false)}
              className="px-4 py-3 rounded-xl hover:bg-white/5 text-amber-50 hover:text-amber-400 flex items-center justify-between transition-colors"
            >
              <span>👑 명예의 전당 레시피 갤러리</span>
              <ArrowRight className="w-4 h-4 text-white/30" />
            </a>
            <a
              href="#interactive-pricing"
              onClick={() => setIsMobileMenuOpen(false)}
              className="px-4 py-3 rounded-xl hover:bg-white/5 text-amber-50 hover:text-amber-400 flex items-center justify-between transition-colors"
            >
              <span>🍟 사이드 세트 & 캠퍼스 정기패스</span>
              <ArrowRight className="w-4 h-4 text-white/30" />
            </a>
            <a
              href="#store-location"
              onClick={() => setIsMobileMenuOpen(false)}
              className="px-4 py-3 rounded-xl hover:bg-white/5 text-amber-50 hover:text-amber-400 flex items-center justify-between transition-colors"
            >
              <span>📍 스택 랩 오시는 길</span>
              <ArrowRight className="w-4 h-4 text-white/30" />
            </a>
          </nav>

          <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs font-mono text-white/50">
            <span>STACK LAB MOBILE & TABLET EDITION</span>
            <span className="text-amber-400 font-bold">V2.4</span>
          </div>
        </div>
      )}
    </header>
  );
};
