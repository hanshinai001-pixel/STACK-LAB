import React from 'react';
import { Activity, Sparkles, AlertTriangle, Volume2, Receipt, ArrowRight, Zap } from 'lucide-react';
import { playSound } from '../utils/audio';

interface BentoGridProps {
  onLoadPreset: (presetId: string) => void;
  onOpenSoundDemo: () => void;
}

export const BentoGrid: React.FC<BentoGridProps> = ({ onLoadPreset }) => {
  return (
    <section id="bento-showcase" className="py-20 sm:py-28 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 w-full overflow-hidden">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 sm:mb-14 gap-5">
        <div>
          <span className="font-mono text-xs text-amber-400 tracking-widest uppercase font-semibold">
            BENTO GRID ARCHITECTURE
          </span>
          <h2 className="font-display text-3xl sm:text-5xl mt-1 tracking-wide text-amber-50">
            왜 ‘스택 랩’에서 직접 조립해야 할까요?
          </h2>
        </div>
        <p className="text-white/60 text-xs sm:text-sm max-w-md leading-relaxed break-keep">
          단순한 배달 주문을 넘어 영양학적 실시간 계산과 게이미피케이션을 결합한 스택 랩만의 5가지 인터랙티브 스튜디오 기능을 경험해 보세요.
        </p>
      </div>

      {/* 12-column asymmetric Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 w-full">
        {/* Bento 1: 0.1s Real-time Macro Engine (7 cols) */}
        <div className="md:col-span-7 min-w-0 rounded-3xl bg-gradient-to-br from-[#1C1714] to-[#26201C] border border-white/10 p-6 sm:p-9 lg:p-10 flex flex-col justify-between relative overflow-hidden hover:border-amber-400/50 transition-all group">
          <div className="space-y-3 max-w-lg z-10">
            <span className="px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-400 font-mono text-xs font-bold inline-flex items-center gap-1.5">
              <Activity className="w-3.5 h-3.5" />
              MACRO TRACKING ENGINE
            </span>
            <h3 className="text-xl sm:text-3xl font-extrabold text-amber-50">
              0.1초 실시간 칼로리 & 단백질 트래커
            </h3>
            <p className="text-white/60 text-xs sm:text-sm leading-relaxed break-keep">
              벌크업 중인 헬스인도, 식단 관리 중인 대학생도 걱정 마세요. 재료를 올리거나 뺄 때마다 총 열량(kcal), 순수 단백질(g), 버거 높이(cm)가 실시간 다이내믹 게이지로 시뮬레이션됩니다.
            </p>
          </div>

          <div className="mt-6 sm:mt-8 bg-[#120F0D]/90 border border-white/10 rounded-2xl p-3.5 sm:p-4 grid grid-cols-3 gap-2 sm:gap-4 z-10">
            <div className="min-w-0">
              <span className="text-xs text-white/50 font-mono block truncate">CALORIES</span>
              <div className="font-mono text-sm sm:text-lg font-bold text-amber-400 mt-0.5 truncate">
                840 kcal
              </div>
              <div className="w-full h-1.5 bg-white/10 rounded-full mt-1.5 overflow-hidden">
                <div className="w-2/3 h-full bg-amber-400"></div>
              </div>
            </div>
            <div className="min-w-0">
              <span className="text-xs text-white/50 font-mono block truncate">PROTEIN</span>
              <div className="font-mono text-sm sm:text-lg font-bold text-emerald-400 mt-0.5 truncate">
                58g PRO
              </div>
              <div className="w-full h-1.5 bg-white/10 rounded-full mt-1.5 overflow-hidden">
                <div className="w-4/5 h-full bg-emerald-400"></div>
              </div>
            </div>
            <div className="min-w-0">
              <span className="text-xs text-white/50 font-mono block truncate">HEIGHT</span>
              <div className="font-mono text-sm sm:text-lg font-bold text-sky-400 mt-0.5 truncate">
                11.4 cm
              </div>
              <div className="w-full h-1.5 bg-white/10 rounded-full mt-1.5 overflow-hidden">
                <div className="w-3/5 h-full bg-sky-400"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Bento 2: 1-Click Chef Presets (5 cols) */}
        <div className="md:col-span-5 min-w-0 rounded-3xl bg-[#1C1714] border border-white/10 p-6 sm:p-9 flex flex-col justify-between hover:border-amber-400/50 transition-all">
          <div>
            <span className="px-3 py-1 rounded-full bg-amber-400/15 text-amber-400 font-mono text-xs font-bold inline-flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5" />
              1-CLICK PRESETS
            </span>
            <h3 className="text-2xl font-extrabold mt-3 text-amber-50">사장님 추천 프리셋 3선</h3>
            <p className="text-white/60 text-xs sm:text-sm mt-1.5 leading-relaxed break-keep text-pretty">
              버튼을 누르면 아래 커스텀 빌더 스테이지에 연구소 베스트 조합이 즉시 세팅됩니다.
            </p>
          </div>

          <div className="space-y-2.5 mt-5">
            <button
              onClick={() => onLoadPreset('preset_classic')}
              className="w-full p-3.5 rounded-2xl bg-[#120F0D] hover:bg-amber-400 hover:text-[#120F0D] border border-white/10 flex items-center justify-between transition-all text-left group"
            >
              <div className="min-w-0">
                <div className="font-bold text-sm truncate">🧀 클래식 아메리칸 더블치즈</div>
                <div className="text-xs opacity-60 font-mono truncate mt-0.5">1,095 kcal · 66g PRO · 브리오슈 번</div>
              </div>
              <span className="font-mono text-xs font-extrabold whitespace-nowrap ml-2 shrink-0 flex items-center gap-1">
                ₩14,700 <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </span>
            </button>

            <button
              onClick={() => onLoadPreset('preset_protein')}
              className="w-full p-3.5 rounded-2xl bg-[#120F0D] hover:bg-emerald-400 hover:text-[#120F0D] border border-white/10 flex items-center justify-between transition-all text-left group"
            >
              <div className="min-w-0">
                <div className="font-bold text-sm truncate">💪 헬스장 관장님 프로틴 몬스터</div>
                <div className="text-xs opacity-60 font-mono truncate mt-0.5">1,320 kcal · 88g PRO · 오징어먹물 번</div>
              </div>
              <span className="font-mono text-xs font-extrabold whitespace-nowrap ml-2 shrink-0 flex items-center gap-1">
                ₩16,900 <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </span>
            </button>

            <button
              onClick={() => onLoadPreset('preset_spicy')}
              className="w-full p-3.5 rounded-2xl bg-[#120F0D] hover:bg-red-500 hover:text-white border border-white/10 flex items-center justify-between transition-all text-left group"
            >
              <div className="min-w-0">
                <div className="font-bold text-sm truncate">🔥 시험기간 스트레스 폭격기</div>
                <div className="text-xs opacity-60 font-mono truncate mt-0.5">985 kcal · 43g PRO · 통새우+치킨</div>
              </div>
              <span className="font-mono text-xs font-extrabold whitespace-nowrap ml-2 shrink-0 flex items-center gap-1">
                ₩13,400 <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </span>
            </button>
          </div>
        </div>

        {/* Bento 3: 15cm Jaw Hazard Sensor (Tablet: 6 cols, Desktop: 4 cols) */}
        <div className="md:col-span-6 lg:col-span-4 min-w-0 rounded-3xl bg-[#1C1714] border border-red-500/30 p-6 sm:p-8 flex flex-col justify-between hover:border-red-500 transition-all">
          <div>
            <span className="px-3 py-1 rounded-full bg-red-500/15 text-red-400 font-mono text-xs font-bold inline-flex items-center gap-1.5">
              <AlertTriangle className="w-3.5 h-3.5" />
              PHYSICS SENSOR
            </span>
            <h3 className="text-xl font-extrabold mt-3 text-amber-50">15cm 한계 돌파 감지 센서</h3>
            <p className="text-white/60 text-sm mt-2 leading-relaxed break-keep">
              버거 높이가 15cm를 넘거나 열량이 1,300kcal를 초과하면 화면에 경고등이 켜지며 ‘턱관절 주의보’ 경고 애니메이션이 발동합니다.
            </p>
          </div>
          <div className="mt-6 px-4 py-3 rounded-2xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-bold flex items-center justify-between">
            <span>⚠️ 턱관절 한계선: 15.0cm</span>
            <span className="font-mono text-red-300 animate-pulse">ACTIVE SENSOR</span>
          </div>
        </div>

        {/* Bento 4: Web Audio & Physics (Tablet: 6 cols, Desktop: 4 cols) */}
        <div className="md:col-span-6 lg:col-span-4 min-w-0 rounded-3xl bg-[#1C1714] border border-white/10 p-6 sm:p-8 flex flex-col justify-between hover:border-amber-400/50 transition-all">
          <div>
            <span className="px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 font-mono text-xs font-bold inline-flex items-center gap-1.5">
              <Volume2 className="w-3.5 h-3.5" />
              SYNTHESIZED SOUND
            </span>
            <h3 className="text-xl font-extrabold mt-3 text-amber-50">중력 낙하 모션 & 신디사이저</h3>
            <p className="text-white/60 text-sm mt-2 leading-relaxed break-keep">
              무거운 외부 오디오 파일 없이 순수 Web Audio API 주파수 합성으로 재료를 쌓을 때마다 경쾌한 타격음과 탄성 드롭 모션을 제공합니다.
            </p>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-2.5">
            <button
              onClick={() => playSound('pop')}
              className="py-3 px-3 min-h-[44px] rounded-xl bg-white/5 hover:bg-amber-400 hover:text-[#120F0D] border border-white/10 text-xs font-mono font-bold text-amber-400 transition-colors truncate cursor-pointer"
            >
              🔊 스택음 (Pop)
            </button>
            <button
              onClick={() => playSound('sizzle')}
              className="py-3 px-3 min-h-[44px] rounded-xl bg-white/5 hover:bg-amber-400 hover:text-[#120F0D] border border-white/10 text-xs font-mono font-bold text-amber-400 transition-colors truncate cursor-pointer"
            >
              🔥 지글음 (Sizzle)
            </button>
          </div>
        </div>

        {/* Bento 5: Thermal Receipt & Custom Naming (Tablet: 12 cols, Desktop: 4 cols) */}
        <div className="md:col-span-12 lg:col-span-4 min-w-0 rounded-3xl bg-[#1C1714] border border-white/10 p-6 sm:p-8 flex flex-col justify-between hover:border-emerald-400/50 transition-all">
          <div>
            <span className="px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-400 font-mono text-xs font-bold inline-flex items-center gap-1.5">
              <Receipt className="w-3.5 h-3.5" />
              THERMAL RECEIPT
            </span>
            <h3 className="text-xl font-extrabold mt-3 text-amber-50">감열지 영수증 & 버거 작명소</h3>
            <p className="text-white/60 text-sm mt-2 leading-relaxed break-keep">
              내가 직접 지은 버거 이름과 층별 재료 세부내역, 실시간 바코드가 각인된 아날로그 감열지 영수증을 폭죽과 함께 즉시 발급합니다.
            </p>
          </div>
          <div className="mt-6 font-mono text-xs text-white/70 bg-[#120F0D] p-3 rounded-xl border border-white/10 flex justify-between items-center">
            <span>20% STUDENT CODE:</span>
            <span className="text-amber-400 font-bold bg-amber-400/10 px-2 py-0.5 rounded border border-amber-400/30">
              APLUS2026
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
