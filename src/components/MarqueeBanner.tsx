import React from 'react';

export const MarqueeBanner: React.FC = () => {
  return (
    <div className="bg-amber-500 text-[#120F0D] py-3.5 border-y-2 border-[#120F0D] overflow-hidden select-none w-full max-w-full">
      <div className="animate-marquee font-display text-lg sm:text-xl tracking-wider uppercase flex items-center">
        <div className="flex items-center justify-around w-1/2 shrink-0">
          <span>🍔 BUILD YOUR OWN BURGER</span>
          <span>⚡ 0.1s REAL-TIME MACROS</span>
          <span>🔥 100% ANGUS BEEF PATTY</span>
          <span>🧀 CODE: APLUS2026 (20% OFF)</span>
          <span>🧾 INSTANT RECEIPT TICKET</span>
        </div>
        <div className="flex items-center justify-around w-1/2 shrink-0">
          <span>🍔 BUILD YOUR OWN BURGER</span>
          <span>⚡ 0.1s REAL-TIME MACROS</span>
          <span>🔥 100% ANGUS BEEF PATTY</span>
          <span>🧀 CODE: APLUS2026 (20% OFF)</span>
          <span>🧾 INSTANT RECEIPT TICKET</span>
        </div>
      </div>
    </div>
  );
};
