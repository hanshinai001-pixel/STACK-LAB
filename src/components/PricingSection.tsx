import React, { useState } from 'react';
import { PRICING_DATA } from '../data/ingredients';
import { PricingPlan } from '../types/burger';
import { Check, Sparkles, GraduationCap, ArrowRight } from 'lucide-react';
import { playSound } from '../utils/audio';

interface PricingSectionProps {
  onSelectPlan: (plan: PricingPlan) => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({ onSelectPlan }) => {
  const [billingMode, setBillingMode] = useState<'single' | 'sub'>('single');

  const plans = PRICING_DATA[billingMode];

  return (
    <section id="interactive-pricing" className="py-20 sm:py-28 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 w-full overflow-hidden">
      <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
        <span className="font-mono text-xs text-amber-400 tracking-widest uppercase font-bold">
          INTERACTIVE PRICING & COMBO PASS
        </span>
        <h2 className="font-display text-3xl sm:text-5xl mt-2 tracking-wide text-amber-50 break-keep text-balance">
          사이드 세트 업그레이드 & 캠퍼스 정기패스
        </h2>
        <p className="text-white/60 text-xs sm:text-sm mt-3 leading-relaxed break-keep text-pretty">
          조립한 버거와 함께 즐길 사이드 세트 구성을 고르거나, 학기 중 점심 걱정을 덜어주는 월간 구독 패스로 20% 할인을 받아보세요.
        </p>

        {/* Toggle Mode Switch */}
        <div className="mt-6 sm:mt-8 inline-flex items-center p-1 rounded-2xl bg-[#1C1714] border border-white/10 max-w-full">
          <button
            onClick={() => {
              setBillingMode('single');
              playSound('pop');
            }}
            className={`px-4 sm:px-5 py-2.5 min-h-[42px] rounded-xl text-xs font-extrabold transition-all cursor-pointer ${
              billingMode === 'single'
                ? 'bg-amber-400 text-[#120F0D] shadow-sm'
                : 'text-white/60 hover:text-white'
            }`}
          >
            🍟 1회 세트
          </button>
          <button
            onClick={() => {
              setBillingMode('sub');
              playSound('pop');
            }}
            className={`px-4 sm:px-5 py-2.5 min-h-[42px] rounded-xl text-xs font-extrabold transition-all flex items-center gap-1.5 cursor-pointer ${
              billingMode === 'sub'
                ? 'bg-amber-400 text-[#120F0D] shadow-sm'
                : 'text-white/60 hover:text-white'
            }`}
          >
            <GraduationCap className="w-4 h-4 shrink-0" />
            <span>캠퍼스 패스</span>
            <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 font-mono text-xs">
              -20%
            </span>
          </button>
        </div>
      </div>

      {/* Pricing Cards Container */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 w-full max-w-full min-w-0">
        {plans.map((plan) => {
          const isYellow = plan.accent.includes('brand-yellow');
          return (
            <div
              key={plan.id}
              className={`rounded-3xl bg-[#1C1714] border-2 ${plan.accent} p-5 sm:p-8 flex flex-col justify-between hover:-translate-y-1.5 transition-all group last:md:col-span-2 last:lg:col-span-1 w-full min-w-0`}
            >
              <div>
                <span className="px-3 py-1 rounded-full bg-white/5 text-amber-400 font-mono text-xs font-bold inline-block">
                  {plan.badge}
                </span>
                <h3 className="text-2xl font-extrabold mt-4 text-amber-50">{plan.title}</h3>
                <p className="text-white/60 text-xs mt-2 leading-relaxed break-keep">{plan.desc}</p>

                <div className="mt-6 pt-6 border-t border-white/10">
                  <span className="font-mono text-3xl font-extrabold text-amber-50">
                    ₩{plan.price.toLocaleString()}
                  </span>
                  <span className="text-xs text-white/50 font-mono ml-1.5">{plan.unit}</span>
                </div>

                <ul className="mt-6 space-y-2.5 text-xs text-white/80">
                  {plan.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-emerald-400 font-bold shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={() => {
                  onSelectPlan(plan);
                  playSound('cash');
                }}
                className={`mt-8 w-full py-3.5 rounded-2xl text-xs transition-all font-extrabold flex items-center justify-center gap-1.5 ${
                  isYellow
                    ? 'bg-amber-400 text-[#120F0D] hover:bg-amber-300 shadow-lg shadow-amber-400/20'
                    : 'bg-white/10 hover:bg-white/20 text-amber-50'
                }`}
              >
                <span>{plan.btnText}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
};
