import React, { useState } from 'react';
import { Sparkles, Dices, ArrowDown, Layers, Camera } from 'lucide-react';
import { playSound } from '../utils/audio';
import heroBurgerPhoto from '../assets/images/gourmet_custom_cheeseburger_1793687475957.jpg';
import { RealisticBurgerLayer } from './BurgerBuilder/RealisticBurgerLayer';

interface HeroSectionProps {
  onRandomOmakase: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onRandomOmakase }) => {
  const [viewMode, setViewMode] = useState<'exploded' | 'photo'>('photo');
  const [isExploded, setIsExploded] = useState(false);

  const toggleExplode = () => {
    setIsExploded(!isExploded);
    playSound('pop');
  };

  const handleOmakaseClick = () => {
    onRandomOmakase();
    const target = document.getElementById('builder-workspace');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative min-h-screen pt-24 sm:pt-28 pb-16 flex items-center bg-grid-pattern overflow-hidden w-full max-w-full">
      {/* Ambient background glow */}
      <div className="absolute top-1/4 right-1/4 w-72 sm:w-96 h-72 sm:h-96 bg-amber-500/12 rounded-full blur-[100px] sm:blur-[130px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/3 w-64 sm:w-80 h-64 sm:h-80 bg-red-500/10 rounded-full blur-[90px] sm:blur-[110px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center w-full overflow-hidden">
        {/* Left Copy Section (7 cols) */}
        <div className="lg:col-span-7 space-y-5 sm:space-y-6 text-center lg:text-left w-full min-w-0">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-amber-400/30 text-amber-400 text-xs font-semibold max-w-full truncate">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping shrink-0"></span>
            <span className="truncate">INTERACTIVE CUSTOM BURGER BUILDER</span>
          </div>

          <h1 className="font-display text-4xl xs:text-5xl sm:text-7xl xl:text-8xl tracking-tight leading-[0.98] uppercase break-words">
            STACK YOUR <span className="text-amber-400">VIBE,</span>
            <br />
            BITE YOUR{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-300 to-red-500">
              OWN!
            </span>
          </h1>

          <p className="text-white/70 text-sm sm:text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed px-1 sm:px-0 break-keep">
            정해진 메뉴판에 당신의 취향을 가두지 마세요. 버터 브리오슈 번부터 앵거스 비프,
            치즈와 야채, 시그니처 소스까지 눈앞에서 층층이 쌓이는 그래픽과 실시간 칼로리·단백질 스펙을 확인하며
            나만의 수제버거를 직접 설계하는 인터랙티브 버거 연구소입니다.
          </p>

          {/* Action CTAs */}
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 w-full">
            <a
              href="#builder-workspace"
              className="w-full sm:w-auto px-7 py-3.5 sm:px-8 sm:py-4 rounded-2xl bg-gradient-to-r from-amber-400 to-amber-500 text-[#120F0D] font-extrabold text-sm sm:text-lg shadow-xl shadow-amber-500/25 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2.5"
            >
              <span>지금 나만의 버거 조립하기</span>
              <ArrowDown className="w-4 h-4 sm:w-5 sm:h-5 animate-bounce" />
            </a>
            <button
              onClick={handleOmakaseClick}
              className="w-full sm:w-auto px-6 py-3.5 sm:px-7 sm:py-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/15 font-semibold text-xs sm:text-base transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <Dices className="w-4 h-4 sm:w-5 sm:h-5 text-amber-400" />
              <span>랜덤 오마카세 조립</span>
            </button>
          </div>

          {/* Stat metrics */}
          <div className="pt-5 sm:pt-6 grid grid-cols-3 gap-2 sm:gap-4 max-w-lg mx-auto lg:mx-0 border-t border-white/10 text-center sm:text-left">
            <div>
              <div className="font-mono text-xl sm:text-3xl font-bold text-amber-400">14,200+</div>
              <div className="text-xs text-white/50 mt-0.5 truncate">가능한 조합</div>
            </div>
            <div>
              <div className="font-mono text-xl sm:text-3xl font-bold text-emerald-400">100%</div>
              <div className="text-xs text-white/50 mt-0.5 truncate">실시간 영양성분</div>
            </div>
            <div>
              <div className="font-mono text-xl sm:text-3xl font-bold text-red-400">20% OFF</div>
              <div className="text-xs text-white/50 mt-0.5 truncate">쿠폰: APLUS2026</div>
            </div>
          </div>
        </div>

        {/* Right Showcase (5 cols): Toggle between Photo View & 3D Exploded View */}
        <div className="lg:col-span-5 flex flex-col items-center w-full min-w-0">
          {/* Mode Switcher */}
          <div className="mb-4 inline-flex items-center p-1 rounded-2xl bg-[#1C1714] border border-white/10 text-xs font-mono max-w-full">
            <button
              onClick={() => {
                setViewMode('photo');
                playSound('pop');
              }}
              className={`px-3.5 py-2.5 min-h-[40px] rounded-xl font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                viewMode === 'photo'
                  ? 'bg-amber-400 text-[#120F0D]'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              <Camera className="w-3.5 h-3.5" />
              <span>스튜디오 실물 샷</span>
            </button>
            <button
              onClick={() => {
                setViewMode('exploded');
                playSound('pop');
              }}
              className={`px-3.5 py-2.5 min-h-[40px] rounded-xl font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                viewMode === 'exploded'
                  ? 'bg-amber-400 text-[#120F0D]'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>3D 분해 뷰</span>
            </button>
          </div>

          {viewMode === 'photo' ? (
            /* Studio Food Photography View */
            <div className="relative w-full max-w-lg rounded-3xl overflow-hidden border border-white/15 shadow-2xl bg-[#1C1714] group mx-auto">
              <div className="aspect-[4/3] w-full overflow-hidden relative">
                <img
                  src={heroBurgerPhoto}
                  alt="Gourmet Custom Cheeseburger"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30 pointer-events-none" />

                {/* Top Badge */}
                <div className="absolute top-3 sm:top-4 left-3 sm:left-4 right-3 sm:right-4 flex justify-between items-center text-xs font-mono text-white/90 gap-2">
                  <span className="px-2.5 py-1 rounded-lg bg-black/60 backdrop-blur-md border border-white/20 truncate">
                    📸 85mm STUDIO SHOT
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-amber-400 text-black font-extrabold shrink-0">
                    SIGNATURE SL-01
                  </span>
                </div>

                {/* Bottom Overlay Info */}
                <div className="absolute bottom-3 sm:bottom-4 left-3 sm:left-4 right-3 sm:right-4 text-xs font-mono text-white flex justify-between items-end gap-2">
                  <div className="min-w-0">
                    <div className="font-bold text-sm text-amber-300 truncate">더블 앵거스 비프 & 체다</div>
                    <div className="text-xs text-white/60 truncate">Flame-Grilled Custom Craft</div>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="text-amber-400 font-bold block text-sm">985 kcal</span>
                    <span className="text-emerald-400 font-bold text-xs">54g PRO</span>
                  </div>
                </div>
              </div>

              <div className="p-3.5 sm:p-4 bg-[#1C1714] border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                <span className="text-white/50 text-xs">STUDIO ARCHIVE NO. 2026</span>
                <a
                  href="#builder-workspace"
                  className="text-amber-400 hover:underline flex items-center gap-1 font-bold text-xs py-1"
                >
                  <span>이 조합 빌더에서 조립하기 →</span>
                </a>
              </div>
            </div>
          ) : (
            /* 3D Exploded Burger Layer Showcase */
            <div
              onClick={toggleExplode}
              className={`burger-showcase burger-float relative w-full max-w-lg py-16 sm:py-20 px-4 sm:px-8 rounded-3xl bg-gradient-to-b from-white/[0.07] to-transparent border border-white/10 flex flex-col items-center cursor-pointer select-none overflow-hidden lg:overflow-visible mx-auto ${
                isExploded ? 'exploded' : ''
              }`}
            >
              <div className="absolute top-4 left-4 right-4 flex justify-between items-center text-xs font-mono text-white/50 gap-2">
                <span className="flex items-center gap-1.5 truncate">
                  <Layers className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  MODEL: SL-01 MONSTER
                </span>
                <span className="text-amber-400 animate-pulse font-bold shrink-0">
                  {isExploded ? '● ASSEMBLE' : '● EXPLODE'}
                </span>
              </div>

              {/* Layer 1: Top Brioche Bun */}
              <div className="burger-layer layer-top-bun w-full flex items-center justify-center relative z-50 mb-[-4px]">
                <RealisticBurgerLayer isTopBun bunId="bun_brioche" itemId="bun_brioche" />
                <span className="layer-label absolute right-2 lg:-right-20 z-[60] bg-[#1C1714]/95 border border-amber-400/50 text-xs font-mono px-2.5 py-1 rounded-lg text-amber-400 whitespace-nowrap shadow-xl">
                  브리오슈 번 (220kcal)
                </span>
              </div>

              {/* Layer 2: Lettuce */}
              <div className="burger-layer layer-lettuce w-full flex items-center justify-center relative z-40">
                <RealisticBurgerLayer itemId="top_lettuce" />
                <span className="layer-label absolute left-2 lg:-left-20 z-[60] bg-[#1C1714]/95 border border-emerald-400/50 text-xs font-mono px-2.5 py-1 rounded-lg text-emerald-400 whitespace-nowrap shadow-xl">
                  프릴 양상추 (+15kcal)
                </span>
              </div>

              {/* Layer 3: Bacon & Tomato */}
              <div className="burger-layer layer-tomato w-full flex flex-col items-center justify-center relative z-30">
                <RealisticBurgerLayer itemId="top_tomato" />
                <div className="w-full -mt-2.5">
                  <RealisticBurgerLayer itemId="top_bacon" />
                </div>
                <span className="layer-label absolute right-2 lg:-right-20 z-[60] bg-[#1C1714]/95 border border-red-500/50 text-xs font-mono px-2.5 py-1 rounded-lg text-red-400 whitespace-nowrap shadow-xl">
                  스모크 베이컨 & 토마토
                </span>
              </div>

              {/* Layer 4: Melting Cheese */}
              <div className="burger-layer layer-cheese w-full flex items-center justify-center relative z-20">
                <RealisticBurgerLayer itemId="cheese_cheddar" />
                <span className="layer-label absolute left-2 lg:-left-20 z-[60] bg-[#1C1714]/95 border border-amber-300/50 text-xs font-mono px-2.5 py-1 rounded-lg text-amber-300 whitespace-nowrap shadow-xl">
                  멜팅 체다 (+6g PRO)
                </span>
              </div>

              {/* Layer 5: Angus Patty */}
              <div className="burger-layer layer-patty w-full flex items-center justify-center relative z-10">
                <RealisticBurgerLayer itemId="patty_beef" />
                <span className="layer-label absolute right-2 lg:-right-24 z-[60] bg-[#1C1714]/95 border border-white/30 text-xs font-mono px-2.5 py-1 rounded-lg text-white whitespace-nowrap shadow-xl">
                  앵거스 패티 (+24g PRO)
                </span>
              </div>

              {/* Layer 6: Bottom Bun */}
              <div className="burger-layer layer-bottom-bun w-full flex items-center justify-center relative z-0 mt-[-2px]">
                <RealisticBurgerLayer isBottomBun bunId="bun_brioche" itemId="bun_brioche" />
              </div>

              {/* Bottom summary bar */}
              <div className="mt-12 sm:mt-14 w-full pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                <span className="text-white/60">SAMPLE SPEC:</span>
                <div className="flex gap-2 sm:gap-3">
                  <span className="text-amber-400 font-bold">785 kcal</span>
                  <span className="text-emerald-400 font-bold">42g PRO</span>
                  <span className="text-amber-50 font-bold">₩9,800</span>
                </div>
              </div>
            </div>
          )}

          {viewMode === 'exploded' && (
            <button
              onClick={toggleExplode}
              className="mt-3 px-4 py-2.5 min-h-[40px] rounded-xl text-xs font-mono text-white/60 hover:text-amber-400 underline underline-offset-4 flex items-center gap-1.5 cursor-pointer"
            >
              <span>[클릭하여 3D 레이어 분해/결합 토글]</span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
};
