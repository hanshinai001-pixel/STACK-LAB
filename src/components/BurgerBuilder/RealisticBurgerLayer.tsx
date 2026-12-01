import React from 'react';

interface RealisticBurgerLayerProps {
  itemId: string;
  isTopBun?: boolean;
  isBottomBun?: boolean;
  bunId?: string;
}

export const RealisticBurgerLayer: React.FC<RealisticBurgerLayerProps> = ({
  itemId,
  isTopBun = false,
  isBottomBun = false,
  bunId = 'bun_brioche',
}) => {
  // Render Top Bun (실사 윗번)
  if (isTopBun) {
    if (bunId === 'bun_squid') {
      // 오징어먹물 윗번
      return (
        <div className="relative w-full max-w-[240px] xs:max-w-[260px] sm:max-w-[280px] mx-auto h-20 filter drop-shadow-xl select-none">
          <svg viewBox="0 0 280 84" className="w-full h-full overflow-visible">
            <defs>
              <linearGradient id="squidBunGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#44403C" />
                <stop offset="25%" stopColor="#292524" />
                <stop offset="70%" stopColor="#1C1917" />
                <stop offset="100%" stopColor="#0C0A09" />
              </linearGradient>
              <linearGradient id="squidHighlight" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#78716C" stopOpacity="0.6" />
                <stop offset="100%" stopColor="#292524" stopOpacity="0" />
              </linearGradient>
            </defs>
            {/* Main Volumetric Bun Dome */}
            <path
              d="M 12 76 Q 16 12, 140 6 Q 264 12, 268 76 Q 266 82, 240 82 L 40 82 Q 14 82, 12 76 Z"
              fill="url(#squidBunGrad)"
            />
            {/* Top Gloss Sheen */}
            <ellipse cx="140" cy="24" rx="80" ry="14" fill="url(#squidHighlight)" />
            {/* Bottom Toasted Rim */}
            <path
              d="M 16 74 Q 140 80, 264 74 Q 260 84, 140 84 Q 20 84, 16 74 Z"
              fill="#0A0A0A"
            />
            {/* Sesame seeds (white and toasted black) */}
            {[
              [80, 26, 12], [110, 18, -8], [140, 16, 20], [170, 20, -15], [200, 30, 25],
              [95, 38, -10], [130, 32, 5], [160, 34, -20], [185, 42, 15], [70, 48, 8],
              [115, 48, 18], [150, 46, -12], [215, 46, -5], [135, 58, 14], [175, 56, 30]
            ].map(([cx, cy, rot], i) => (
              <ellipse
                key={i}
                cx={cx}
                cy={cy}
                rx="3.2"
                ry="1.7"
                transform={`rotate(${rot} ${cx} ${cy})`}
                fill="#FAFAF9"
                stroke="#A8A29E"
                strokeWidth="0.5"
                filter="drop-shadow(0 1px 1px rgba(0,0,0,0.8))"
              />
            ))}
          </svg>
        </div>
      );
    }

    if (bunId === 'bun_oat') {
      // 글루텐프리 귀리번
      return (
        <div className="relative w-full max-w-[240px] xs:max-w-[260px] sm:max-w-[280px] mx-auto h-20 filter drop-shadow-xl select-none">
          <svg viewBox="0 0 280 84" className="w-full h-full overflow-visible">
            <defs>
              <linearGradient id="oatBunGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#F5EBE0" />
                <stop offset="30%" stopColor="#D5BDAF" />
                <stop offset="75%" stopColor="#B08968" />
                <stop offset="100%" stopColor="#7F5539" />
              </linearGradient>
            </defs>
            <path
              d="M 12 76 Q 16 12, 140 6 Q 264 12, 268 76 Q 266 82, 240 82 L 40 82 Q 14 82, 12 76 Z"
              fill="url(#oatBunGrad)"
            />
            {/* Oat flakes */}
            {[
              [90, 24, 15], [130, 18, -25], [170, 22, 35], [105, 36, -10], [150, 32, 20],
              [195, 34, -15], [80, 48, 40], [125, 48, -30], [165, 46, 12], [205, 48, -8]
            ].map(([cx, cy, rot], i) => (
              <rect
                key={i}
                x={cx - 5}
                y={cy - 2}
                width="10"
                height="4"
                rx="2"
                transform={`rotate(${rot} ${cx} ${cy})`}
                fill="#FAF0CA"
                stroke="#C5A880"
                strokeWidth="0.6"
              />
            ))}
          </svg>
        </div>
      );
    }

    const isSesameBun = bunId === 'bun_sesame';

    // Golden Brioche Bun (참깨 없는 매끈한 버터 글레이즈 브리오슈 번) & Classic Sesame Bun (참깨 가득 클래식 번)
    return (
      <div className="relative w-full max-w-[240px] xs:max-w-[260px] sm:max-w-[280px] mx-auto h-20 filter drop-shadow-xl select-none">
        <svg viewBox="0 0 280 84" className="w-full h-full overflow-visible">
          <defs>
            {/* 3D Dome Gradient: richer glossy butter-gold for Brioche, classic toasted amber-tan for Sesame */}
            <linearGradient id={isSesameBun ? 'sesameDome' : 'briocheDome'} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor={isSesameBun ? '#FCD34D' : '#FEF08A'} />
              <stop offset="18%" stopColor={isSesameBun ? '#EA9A28' : '#F59E0B'} />
              <stop offset="60%" stopColor={isSesameBun ? '#C87018' : '#D97706'} />
              <stop offset="90%" stopColor={isSesameBun ? '#9A4B0E' : '#B45309'} />
              <stop offset="100%" stopColor="#78350F" />
            </linearGradient>
            {/* Gloss Specular Highlight */}
            <linearGradient id={isSesameBun ? 'sesameGloss' : 'briocheGloss'} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FEF3C7" stopOpacity={isSesameBun ? '0.45' : '0.9'} />
              <stop offset="45%" stopColor="#FBBF24" stopOpacity={isSesameBun ? '0.18' : '0.45'} />
              <stop offset="100%" stopColor="#D97706" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Volumetric Dome Bun */}
          <path
            d="M 12 76 Q 16 10, 140 5 Q 264 10, 268 76 Q 266 82, 240 82 L 40 82 Q 14 82, 12 76 Z"
            fill={`url(#${isSesameBun ? 'sesameDome' : 'briocheDome'})`}
          />

          {/* Glistening Butter Glaze Light Highlight (extra silky on Brioche) */}
          <ellipse cx="140" cy="22" rx="92" ry="15" fill={`url(#${isSesameBun ? 'sesameGloss' : 'briocheGloss'})`} />
          {!isSesameBun && (
            <>
              <ellipse cx="115" cy="18" rx="52" ry="8" fill="#FFFBEB" opacity="0.65" />
              <ellipse cx="165" cy="20" rx="28" ry="5" fill="#FEF3C7" opacity="0.4" />
            </>
          )}

          {/* Bottom Toasted Edge Rim */}
          <path
            d="M 14 75 Q 140 81, 266 75 Q 262 84, 140 84 Q 18 84, 14 75 Z"
            fill="#78350F"
          />

          {/* Realistic Sesame Seeds: only on Classic Sesame Bun */}
          {isSesameBun &&
            [
              [75, 28, 14], [105, 20, -12], [135, 17, 28], [165, 21, -18], [195, 28, 30],
              [90, 36, -8], [120, 30, 8], [150, 32, -22], [180, 38, 16], [65, 46, 5],
              [105, 48, 22], [140, 46, -14], [170, 48, 10], [210, 44, -12], [128, 58, 15],
              [160, 56, 32], [85, 60, -25], [190, 58, 18], [225, 52, 25]
            ].map(([cx, cy, rot], i) => (
              <ellipse
                key={i}
                cx={cx}
                cy={cy}
                rx="3.4"
                ry="1.8"
                transform={`rotate(${rot} ${cx} ${cy})`}
                fill="#FFFBEB"
                stroke="#D97706"
                strokeWidth="0.6"
                filter="drop-shadow(0 1px 1px rgba(120,53,15,0.7))"
              />
            ))}
        </svg>
      </div>
    );
  }

  // Render Bottom Bun (실사 아랫번)
  if (isBottomBun) {
    if (bunId === 'bun_squid') {
      return (
        <div className="relative w-full max-w-[240px] xs:max-w-[260px] sm:max-w-[280px] mx-auto h-12 filter drop-shadow-2xl select-none -mt-1">
          <svg viewBox="0 0 280 48" className="w-full h-full overflow-visible">
            <defs>
              <linearGradient id="squidBotGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#292524" />
                <stop offset="40%" stopColor="#1C1917" />
                <stop offset="100%" stopColor="#0C0A09" />
              </linearGradient>
            </defs>
            <path
              d="M 18 4 Q 140 2, 262 4 Q 266 32, 230 44 Q 140 48, 50 44 Q 14 32, 18 4 Z"
              fill="url(#squidBotGrad)"
            />
          </svg>
        </div>
      );
    }

    if (bunId === 'bun_oat') {
      return (
        <div className="relative w-full max-w-[240px] xs:max-w-[260px] sm:max-w-[280px] mx-auto h-12 filter drop-shadow-2xl select-none -mt-1">
          <svg viewBox="0 0 280 48" className="w-full h-full overflow-visible">
            <defs>
              <linearGradient id="oatBotGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#D5BDAF" />
                <stop offset="35%" stopColor="#B08968" />
                <stop offset="80%" stopColor="#9C6644" />
                <stop offset="100%" stopColor="#7F5539" />
              </linearGradient>
            </defs>
            {/* Pillowy Rounded Oat Bottom Bun */}
            <path
              d="M 18 4 Q 140 2, 262 4 Q 266 30, 235 43 Q 140 48, 45 43 Q 14 30, 18 4 Z"
              fill="url(#oatBotGrad)"
            />
            {/* Soft Highlight on oat bottom cushion */}
            <ellipse cx="140" cy="16" rx="95" ry="8" fill="#F5EBE0" opacity="0.35" />
            <path
              d="M 22 6 Q 140 4, 258 6"
              stroke="#FAF0CA"
              strokeWidth="1.5"
              strokeOpacity="0.45"
              fill="none"
            />
          </svg>
        </div>
      );
    }

    return (
      <div className="relative w-full max-w-[240px] xs:max-w-[260px] sm:max-w-[280px] mx-auto h-12 filter drop-shadow-2xl select-none -mt-1">
        <svg viewBox="0 0 280 48" className="w-full h-full overflow-visible">
          <defs>
            <linearGradient id="briocheBotGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#D97706" />
              <stop offset="35%" stopColor="#B45309" />
              <stop offset="80%" stopColor="#92400E" />
              <stop offset="100%" stopColor="#78350F" />
            </linearGradient>
          </defs>
          {/* Pillowy Rounded Bottom Bun */}
          <path
            d="M 18 4 Q 140 2, 262 4 Q 266 30, 235 43 Q 140 48, 45 43 Q 14 30, 18 4 Z"
            fill="url(#briocheBotGrad)"
          />
          {/* Soft Highlight on bottom cushion */}
          <ellipse cx="140" cy="16" rx="95" ry="8" fill="#F59E0B" opacity="0.35" />
          <path
            d="M 22 6 Q 140 4, 258 6"
            stroke="#FEF3C7"
            strokeWidth="1.5"
            strokeOpacity="0.4"
            fill="none"
          />
        </svg>
      </div>
    );
  }

  // ==========================================
  // Render Individual Real-Life Ingredients
  // ==========================================

  // 1. 앵거스 비프 패티 (Smash Angus Beef Patty)
  if (itemId === 'patty_beef') {
    return (
      <div className="relative w-full max-w-[240px] xs:max-w-[260px] sm:max-w-[280px] mx-auto h-11 filter drop-shadow-lg select-none -mt-1.5 z-20">
        <svg viewBox="0 0 280 44" className="w-full h-full overflow-visible">
          <defs>
            <linearGradient id="beefPattyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#543322" />
              <stop offset="20%" stopColor="#3C2114" />
              <stop offset="65%" stopColor="#25130A" />
              <stop offset="100%" stopColor="#140904" />
            </linearGradient>
            <linearGradient id="charGlow" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#1C0F08" />
              <stop offset="50%" stopColor="#5A321D" />
              <stop offset="100%" stopColor="#1C0F08" />
            </linearGradient>
          </defs>
          {/* Craggy Irregular Smashed Meat Silhouette */}
          <path
            d="M 10 18 Q 16 8, 45 10 Q 75 7, 115 9 Q 165 7, 215 9 Q 255 8, 270 18 Q 274 30, 258 37 Q 215 41, 140 40 Q 65 41, 22 37 Q 6 30, 10 18 Z"
            fill="url(#beefPattyGrad)"
          />
          {/* Flame Sear Crusted Texture Edge */}
          <path
            d="M 12 24 C 20 20, 35 27, 50 22 C 75 28, 110 22, 140 25 C 180 21, 220 28, 250 22 C 265 26, 268 28, 268 32 C 255 38, 215 40, 140 39 C 65 40, 25 38, 12 32 Z"
            fill="#1F0D05"
            opacity="0.9"
          />
          {/* Sizzling Grill Marks */}
          <path d="M 45 12 L 65 36 M 85 11 L 105 37 M 130 11 L 150 37 M 175 11 L 195 37 M 220 12 L 238 35" stroke="#0A0503" strokeWidth="3.5" strokeLinecap="round" opacity="0.8" />
          {/* Crosshatch diagonal grates */}
          <path d="M 60 12 L 40 36 M 105 11 L 85 37 M 150 11 L 130 37 M 195 11 L 175 37 M 240 12 L 220 35" stroke="#0A0503" strokeWidth="2.5" strokeLinecap="round" opacity="0.65" />
          {/* Juicy specular meat highlights */}
          <ellipse cx="120" cy="18" rx="28" ry="4" fill="#A86C48" opacity="0.45" />
          <ellipse cx="180" cy="20" rx="35" ry="4" fill="#A86C48" opacity="0.4" />
        </svg>
      </div>
    );
  }

  // 2. 크리스피 치킨 패티 (Crispy Fried Chicken Patty)
  if (itemId === 'patty_chicken') {
    return (
      <div className="relative w-full max-w-[240px] xs:max-w-[260px] sm:max-w-[280px] mx-auto h-11 filter drop-shadow-lg select-none -mt-1.5 z-20">
        <svg viewBox="0 0 280 44" className="w-full h-full overflow-visible">
          <defs>
            <linearGradient id="chickenGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#F59E0B" />
              <stop offset="40%" stopColor="#D97706" />
              <stop offset="85%" stopColor="#B45309" />
              <stop offset="100%" stopColor="#78350F" />
            </linearGradient>
          </defs>
          {/* Craggy, Golden Crunchy Breading Silhouette */}
          <path
            d="M 12 18 Q 18 8, 48 11 Q 80 7, 120 10 Q 170 8, 220 11 Q 256 8, 268 18 Q 272 32, 252 38 Q 210 42, 140 41 Q 70 42, 28 38 Q 8 32, 12 18 Z"
            fill="url(#chickenGrad)"
          />
          {/* Crispy golden-brown fried crunch clusters */}
          {[
            [35, 18], [60, 22], [90, 16], [120, 24], [150, 18], [180, 22], [210, 17], [240, 22],
            [45, 30], [80, 32], [110, 30], [140, 32], [170, 31], [200, 33], [230, 30]
          ].map(([cx, cy], i) => (
            <circle key={i} cx={cx} cy={cy} r={Math.sin(i) * 2 + 3} fill="#FEF08A" opacity="0.6" />
          ))}
          {/* Darker golden fried edges */}
          <path
            d="M 15 28 C 35 34, 75 32, 115 35 C 160 32, 210 35, 265 28"
            stroke="#78350F"
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
            opacity="0.7"
          />
        </svg>
      </div>
    );
  }

  // 3. 통새우 패티 (Golden Shrimp Cutlet)
  if (itemId === 'patty_shrimp') {
    return (
      <div className="relative w-full max-w-[240px] xs:max-w-[260px] sm:max-w-[280px] mx-auto h-10 filter drop-shadow-lg select-none -mt-1 z-20">
        <svg viewBox="0 0 280 40" className="w-full h-full overflow-visible">
          <defs>
            <linearGradient id="shrimpPattyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FDBA74" />
              <stop offset="40%" stopColor="#FB923C" />
              <stop offset="85%" stopColor="#EA580C" />
              <stop offset="100%" stopColor="#C2410C" />
            </linearGradient>
          </defs>
          <path
            d="M 16 16 Q 22 7, 52 10 Q 85 6, 130 9 Q 185 7, 230 10 Q 258 7, 264 16 Q 268 28, 248 35 Q 200 39, 140 38 Q 80 39, 32 35 Q 12 28, 16 16 Z"
            fill="url(#shrimpPattyGrad)"
          />
          {/* Pinkish shrimp meat bits peeking through golden panko crust */}
          {[
            [50, 18], [95, 20], [140, 16], [185, 22], [225, 18],
            [70, 28], [120, 27], [165, 28], [210, 28]
          ].map(([cx, cy], i) => (
            <ellipse key={i} cx={cx} cy={cy} rx="5" ry="3" fill="#FDA4AF" opacity="0.75" />
          ))}
        </svg>
      </div>
    );
  }

  // 4. 비욘드 플랜트 패티 (Beyond Plant Patty)
  if (itemId === 'patty_plant') {
    return (
      <div className="relative w-full max-w-[240px] xs:max-w-[260px] sm:max-w-[280px] mx-auto h-10 filter drop-shadow-lg select-none -mt-1 z-20">
        <svg viewBox="0 0 280 40" className="w-full h-full overflow-visible">
          <defs>
            <linearGradient id="plantPattyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#44403C" />
              <stop offset="35%" stopColor="#292524" />
              <stop offset="85%" stopColor="#1C1917" />
              <stop offset="100%" stopColor="#0F172A" />
            </linearGradient>
          </defs>
          <path
            d="M 14 16 Q 20 7, 50 10 Q 85 7, 130 9 Q 180 7, 225 10 Q 256 7, 266 16 Q 270 28, 250 35 Q 205 39, 140 38 Q 75 39, 30 35 Q 10 28, 14 16 Z"
            fill="url(#plantPattyGrad)"
          />
          <path d="M 50 10 L 70 33 M 100 9 L 120 34 M 150 9 L 170 34 M 200 9 L 220 33" stroke="#000000" strokeWidth="3" opacity="0.8" />
        </svg>
      </div>
    );
  }

  // 5. 멜팅 아메리칸 체다 치즈 (Melting American Cheddar)
  if (itemId === 'cheese_cheddar') {
    return (
      <div className="relative w-full max-w-[240px] xs:max-w-[260px] sm:max-w-[280px] mx-auto h-9 filter drop-shadow-md select-none -mt-2 z-25">
        <svg viewBox="0 0 280 36" className="w-full h-full overflow-visible">
          <defs>
            <linearGradient id="cheddarGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FCD34D" />
              <stop offset="35%" stopColor="#FBBF24" />
              <stop offset="85%" stopColor="#F59E0B" />
              <stop offset="100%" stopColor="#D97706" />
            </linearGradient>
          </defs>
          {/* Melted Cheddar Blanket with dripping gooey corners hanging down */}
          <path
            d="M 18 6 
               Q 45 4, 75 6 
               L 85 18 Q 88 28, 92 28 Q 96 28, 98 16 
               L 105 6 
               Q 135 4, 165 6 
               L 175 22 Q 178 34, 183 34 Q 188 34, 190 20 
               L 198 6 
               Q 235 4, 262 6 
               L 266 18 Q 268 25, 270 25 Q 273 25, 274 12
               L 272 6
               Q 275 8, 275 14
               Q 265 18, 255 14
               Q 140 16, 25 14
               Z"
            fill="url(#cheddarGrad)"
          />
          {/* Top Cheese Melt Gloss Line */}
          <path
            d="M 22 8 Q 140 5, 258 8"
            stroke="#FEF3C7"
            strokeWidth="2"
            strokeLinecap="round"
            fill="none"
            opacity="0.75"
          />
        </svg>
      </div>
    );
  }

  // 6. 스위스 모짜렐라 치즈 (Swiss Mozzarella)
  if (itemId === 'cheese_mozza') {
    return (
      <div className="relative w-full max-w-[240px] xs:max-w-[260px] sm:max-w-[280px] mx-auto h-9 filter drop-shadow-md select-none -mt-2 z-25">
        <svg viewBox="0 0 280 36" className="w-full h-full overflow-visible">
          <defs>
            <linearGradient id="mozzaGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="40%" stopColor="#FEF9C3" />
              <stop offset="85%" stopColor="#FEF08A" />
              <stop offset="100%" stopColor="#E2E8F0" />
            </linearGradient>
          </defs>
          <path
            d="M 20 6 Q 60 4, 100 6 L 110 24 Q 114 33, 118 33 Q 122 33, 125 18 L 135 6 Q 180 4, 215 6 L 225 20 Q 228 30, 232 30 Q 236 30, 238 16 L 260 6 Q 140 14, 20 6 Z"
            fill="url(#mozzaGrad)"
          />
          <path d="M 24 8 Q 140 6, 256 8" stroke="#FFFFFF" strokeWidth="2" fill="none" opacity="0.9" />
        </svg>
      </div>
    );
  }

  // 7. 스파이시 페퍼잭 치즈 (Spicy Pepperjack)
  if (itemId === 'cheese_pepperjack') {
    return (
      <div className="relative w-full max-w-[240px] xs:max-w-[260px] sm:max-w-[280px] mx-auto h-9 filter drop-shadow-md select-none -mt-2 z-25">
        <svg viewBox="0 0 280 36" className="w-full h-full overflow-visible">
          <defs>
            <linearGradient id="pepperjackGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FFFBEB" />
              <stop offset="50%" stopColor="#FEF3C7" />
              <stop offset="100%" stopColor="#FDE68A" />
            </linearGradient>
          </defs>
          <path
            d="M 20 6 Q 60 4, 100 6 L 110 24 Q 114 32, 118 32 Q 122 32, 125 18 L 135 6 Q 180 4, 220 6 L 230 22 Q 233 31, 237 31 Q 241 31, 243 17 L 260 6 Q 140 14, 20 6 Z"
            fill="url(#pepperjackGrad)"
          />
          {/* Jalapeño red & green pepper flecks */}
          {[
            [40, 9, '#DC2626'], [75, 8, '#16A34A'], [114, 20, '#DC2626'], [150, 9, '#16A34A'],
            [185, 8, '#DC2626'], [232, 22, '#16A34A'], [250, 8, '#DC2626']
          ].map(([cx, cy, col], i) => (
            <circle key={i} cx={cx as number} cy={cy as number} r="1.8" fill={col as string} />
          ))}
        </svg>
      </div>
    );
  }

  // 8. 스모크 베이컨 (Crispy Smoked Bacon Strips)
  if (itemId === 'top_bacon') {
    return (
      <div className="relative w-full max-w-[240px] xs:max-w-[260px] sm:max-w-[280px] mx-auto h-8 filter drop-shadow-md select-none -mt-1.5 z-28">
        <svg viewBox="0 0 280 32" className="w-full h-full overflow-visible">
          <defs>
            <linearGradient id="baconMeat" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#881337" />
              <stop offset="25%" stopColor="#BE123C" />
              <stop offset="50%" stopColor="#E11D48" />
              <stop offset="75%" stopColor="#9F1239" />
              <stop offset="100%" stopColor="#881337" />
            </linearGradient>
            <linearGradient id="baconFat" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FFE4E6" />
              <stop offset="50%" stopColor="#FECDD3" />
              <stop offset="100%" stopColor="#FFE4E6" />
            </linearGradient>
          </defs>
          {/* Strip 1: Crispy wavy ribbon with ripples */}
          <path
            d="M 12 14 Q 35 4, 60 16 Q 90 28, 120 12 Q 155 2, 190 16 Q 225 28, 255 12 Q 268 7, 272 15 Q 265 24, 240 18 Q 210 10, 180 22 Q 145 32, 110 18 Q 75 6, 40 22 Q 20 28, 12 14 Z"
            fill="url(#baconMeat)"
          />
          {/* Wavy Fat Marbling Strips */}
          <path
            d="M 18 15 Q 40 8, 65 18 Q 95 27, 125 14 Q 160 5, 195 18 Q 230 26, 260 14"
            stroke="url(#baconFat)"
            strokeWidth="2.8"
            strokeLinecap="round"
            fill="none"
            opacity="0.9"
          />
          <path
            d="M 25 18 Q 45 12, 70 20 Q 100 28, 130 16 Q 165 8, 200 20 Q 235 27, 255 17"
            stroke="#4C0519"
            strokeWidth="1.2"
            fill="none"
            opacity="0.7"
          />
        </svg>
      </div>
    );
  }

  // 9. 골든 반숙 계란후라이 (Sunny Side Up Fried Egg)
  if (itemId === 'top_egg') {
    return (
      <div className="relative w-full max-w-[240px] xs:max-w-[260px] sm:max-w-[280px] mx-auto h-10 filter drop-shadow-md select-none -mt-1.5 z-28">
        <svg viewBox="0 0 280 40" className="w-full h-full overflow-visible">
          <defs>
            <linearGradient id="eggYolk" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FEF08A" />
              <stop offset="25%" stopColor="#F59E0B" />
              <stop offset="85%" stopColor="#D97706" />
              <stop offset="100%" stopColor="#B45309" />
            </linearGradient>
            <linearGradient id="eggWhite" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="80%" stopColor="#F8FAFC" />
              <stop offset="100%" stopColor="#E2E8F0" />
            </linearGradient>
          </defs>
          {/* Egg White with crispy lace edges */}
          <path
            d="M 22 20 Q 25 8, 60 12 Q 100 6, 140 10 Q 190 7, 230 12 Q 262 9, 264 22 Q 260 34, 220 36 Q 150 38, 80 35 Q 20 34, 22 20 Z"
            fill="url(#eggWhite)"
            stroke="#D97706"
            strokeWidth="1"
            strokeOpacity="0.4"
          />
          {/* Crispy browned edges */}
          <path
            d="M 24 24 Q 40 32, 60 28 M 225 30 Q 245 28, 260 22"
            stroke="#B45309"
            strokeWidth="1.8"
            strokeLinecap="round"
            fill="none"
          />
          {/* Glossy Volumetric Golden Yolk */}
          <ellipse cx="140" cy="20" rx="30" ry="14" fill="url(#eggYolk)" />
          {/* Specular Light Reflection on Yolk */}
          <ellipse cx="132" cy="16" rx="9" ry="4" fill="#FFFFFF" opacity="0.85" />
        </svg>
      </div>
    );
  }

  // 10. 크리스피 어니언링 (Crispy Onion Rings)
  if (itemId === 'top_onion') {
    return (
      <div className="relative w-full max-w-[240px] xs:max-w-[260px] sm:max-w-[280px] mx-auto h-8 filter drop-shadow-md select-none -mt-1 z-26">
        <svg viewBox="0 0 280 32" className="w-full h-full overflow-visible">
          <defs>
            <linearGradient id="onionRingGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#F59E0B" />
              <stop offset="50%" stopColor="#D97706" />
              <stop offset="100%" stopColor="#78350F" />
            </linearGradient>
          </defs>
          {/* Left Ring */}
          <ellipse cx="90" cy="16" rx="48" ry="12" fill="url(#onionRingGrad)" stroke="#78350F" strokeWidth="2" />
          <ellipse cx="90" cy="16" rx="30" ry="6" fill="#1C1714" />
          {/* Right Ring */}
          <ellipse cx="190" cy="16" rx="48" ry="12" fill="url(#onionRingGrad)" stroke="#78350F" strokeWidth="2" />
          <ellipse cx="190" cy="16" rx="30" ry="6" fill="#1C1714" />
        </svg>
      </div>
    );
  }

  // 11. 프릴 양상추 (Crisp Frilly Green Lettuce)
  if (itemId === 'top_lettuce') {
    return (
      <div className="relative w-full max-w-[255px] xs:max-w-[275px] sm:max-w-[295px] mx-auto h-10 filter drop-shadow-md select-none -mt-2 z-30">
        <svg viewBox="0 0 300 40" className="w-full h-full overflow-visible">
          <defs>
            <linearGradient id="lettuceGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#86EFAC" />
              <stop offset="25%" stopColor="#4ADE80" />
              <stop offset="65%" stopColor="#22C55E" />
              <stop offset="100%" stopColor="#15803D" />
            </linearGradient>
          </defs>
          {/* Fluffy scalloped wavy ruffled leaf edges spreading outwards */}
          <path
            d="M 10 24 
               C 15 14, 30 12, 45 20 
               C 60 10, 80 12, 95 22 
               C 115 8, 140 10, 155 22 
               C 175 8, 205 12, 220 20 
               C 240 10, 260 14, 275 22 
               C 290 14, 298 22, 292 30 
               C 275 38, 240 34, 210 38 
               C 170 34, 130 38, 90 35 
               C 50 38, 25 34, 10 28 
               Z"
            fill="url(#lettuceGrad)"
          />
          {/* Leaf Ribs and Veins */}
          <path
            d="M 25 22 Q 150 18, 275 22 M 65 20 Q 95 28, 120 22 M 175 20 Q 210 28, 245 22"
            stroke="#DCFCE7"
            strokeWidth="1.8"
            strokeLinecap="round"
            fill="none"
            opacity="0.75"
          />
        </svg>
      </div>
    );
  }

  // 12. 완숙 슬라이스 토마토 (Fresh Red Sliced Tomato)
  if (itemId === 'top_tomato') {
    return (
      <div className="relative w-full max-w-[240px] xs:max-w-[260px] sm:max-w-[280px] mx-auto h-9 filter drop-shadow-md select-none -mt-1.5 z-28">
        <svg viewBox="0 0 280 36" className="w-full h-full overflow-visible">
          <defs>
            <linearGradient id="tomatoMeat" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#EF4444" />
              <stop offset="40%" stopColor="#DC2626" />
              <stop offset="85%" stopColor="#B91C1C" />
              <stop offset="100%" stopColor="#991B1B" />
            </linearGradient>
          </defs>
          {/* Tomato Outer Flesh Slab */}
          <ellipse cx="140" cy="18" rx="120" ry="14" fill="url(#tomatoMeat)" stroke="#7F1D1D" strokeWidth="1.5" />
          {/* Inner Seed Jelly Pockets (Translucent with Yellow Seeds) */}
          {[
            [75, 18, 14, 5],
            [110, 18, 15, 6],
            [140, 18, 16, 6],
            [170, 18, 15, 6],
            [205, 18, 14, 5]
          ].map(([cx, cy, rx, ry], i) => (
            <g key={i}>
              <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="#7F1D1D" opacity="0.65" />
              <circle cx={cx - 3} cy={cy} r="2" fill="#FEF08A" opacity="0.9" />
              <circle cx={cx + 3} cy={cy} r="1.8" fill="#FEF08A" opacity="0.9" />
            </g>
          ))}
          {/* Specular Wet Surface Sheen */}
          <ellipse cx="140" cy="12" rx="75" ry="4" fill="#FECACA" opacity="0.45" />
        </svg>
      </div>
    );
  }

  // 13. 매콤 할라피뇨 (Sliced Jalapeño Peppers)
  if (itemId === 'top_jalapeno') {
    return (
      <div className="relative w-full max-w-[225px] xs:max-w-[245px] sm:max-w-[265px] mx-auto h-7 filter drop-shadow select-none -mt-1 z-28">
        <svg viewBox="0 0 260 28" className="w-full h-full overflow-visible">
          <defs>
            <linearGradient id="jalapenoGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#4D7C0F" />
              <stop offset="100%" stopColor="#14532D" />
            </linearGradient>
          </defs>
          {[45, 95, 145, 195].map((cx, i) => (
            <g key={i}>
              <ellipse cx={cx} cy="14" rx="22" ry="9" fill="url(#jalapenoGrad)" stroke="#14532D" strokeWidth="1.5" />
              <ellipse cx={cx} cy="14" rx="12" ry="4" fill="#14532D" />
              <circle cx={cx - 3} cy="14" r="1.5" fill="#FEF08A" />
              <circle cx={cx + 3} cy="14" r="1.5" fill="#FEF08A" />
            </g>
          ))}
        </svg>
      </div>
    );
  }

  // 13-2. 아삭한 딜 피클 (Crispy Dill Pickle Chips)
  if (itemId === 'top_pickle') {
    return (
      <div className="relative w-full max-w-[230px] xs:max-w-[250px] sm:max-w-[270px] mx-auto h-7 filter drop-shadow-md select-none -mt-1 z-28">
        <svg viewBox="0 0 264 28" className="w-full h-full overflow-visible">
          <defs>
            <linearGradient id="pickleOuterGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#65A30D" />
              <stop offset="55%" stopColor="#4D7C0F" />
              <stop offset="100%" stopColor="#365314" />
            </linearGradient>
            <linearGradient id="pickleInnerGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#D9F99D" />
              <stop offset="50%" stopColor="#BEF264" />
              <stop offset="100%" stopColor="#84CC16" />
            </linearGradient>
          </defs>
          {[46, 102, 160, 216].map((cx, i) => (
            <g key={i} transform={`translate(0, ${i % 2 === 0 ? 0 : 1.5})`}>
              {/* Dark olive pickled rind with ridged bottom */}
              <ellipse cx={cx} cy="15" rx="26" ry="8.5" fill="url(#pickleOuterGrad)" stroke="#1A2E05" strokeWidth="1.2" />
              {/* Crisp bright green pickle core */}
              <ellipse cx={cx} cy="13.5" rx="21" ry="6" fill="url(#pickleInnerGrad)" />
              {/* Translucent seed chamber & cucumber seeds */}
              <ellipse cx={cx} cy="13.5" rx="12" ry="3.2" fill="#A3E635" opacity="0.65" />
              <ellipse cx={cx - 6} cy="13.5" rx="2" ry="1.1" fill="#FEF9C3" opacity="0.9" />
              <ellipse cx={cx} cy="12.8" rx="2.1" ry="1.1" fill="#FEF9C3" opacity="0.9" />
              <ellipse cx={cx + 6} cy="13.5" rx="2" ry="1.1" fill="#FEF9C3" opacity="0.9" />
              {/* Briny glossy sheen */}
              <ellipse cx={cx - 4} cy="11.2" rx="9" ry="1.6" fill="#ECFCCB" opacity="0.55" />
            </g>
          ))}
        </svg>
      </div>
    );
  }

  // 14. 그릴드 양송이 버섯 (Grilled Mushrooms)
  if (itemId === 'top_mushroom') {
    return (
      <div className="relative w-full max-w-[225px] xs:max-w-[245px] sm:max-w-[265px] mx-auto h-7 filter drop-shadow select-none -mt-1 z-28">
        <svg viewBox="0 0 260 28" className="w-full h-full overflow-visible">
          <defs>
            <linearGradient id="shroomGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#78716C" />
              <stop offset="50%" stopColor="#57534E" />
              <stop offset="100%" stopColor="#292524" />
            </linearGradient>
          </defs>
          {[50, 105, 160, 215].map((cx, i) => (
            <path
              key={i}
              d={`M ${cx - 20} 18 Q ${cx} 6, ${cx + 20} 18 Q ${cx} 24, ${cx - 20} 18 Z`}
              fill="url(#shroomGrad)"
              stroke="#1C1917"
              strokeWidth="1.2"
            />
          ))}
        </svg>
      </div>
    );
  }

  // 15. 캐러멜라이징 파인애플 (Grilled Pineapple Ring)
  if (itemId === 'top_pineapple') {
    return (
      <div className="relative w-full max-w-[240px] xs:max-w-[260px] sm:max-w-[280px] mx-auto h-8 filter drop-shadow select-none -mt-1 z-28">
        <svg viewBox="0 0 280 32" className="w-full h-full overflow-visible">
          <defs>
            <linearGradient id="pineappleGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FDE047" />
              <stop offset="50%" stopColor="#EAB308" />
              <stop offset="100%" stopColor="#CA8A04" />
            </linearGradient>
          </defs>
          <ellipse cx="140" cy="16" rx="100" ry="12" fill="url(#pineappleGrad)" stroke="#A16207" strokeWidth="1.5" />
          <ellipse cx="140" cy="16" rx="30" ry="6" fill="#1C1714" />
          {/* Char Grill Marks */}
          <path d="M 65 11 L 85 22 M 110 9 L 130 23 M 150 9 L 170 23 M 195 11 L 215 22" stroke="#713F12" strokeWidth="2.5" opacity="0.75" />
        </svg>
      </div>
    );
  }

  // 16-0. 클래식 토마토 케찹 (Classic Tomato Ketchup)
  if (itemId === 'sauce_ketchup') {
    return (
      <div className="relative w-full max-w-[225px] xs:max-w-[245px] sm:max-w-[265px] mx-auto h-5 filter drop-shadow select-none -mt-1.5 z-35">
        <svg viewBox="0 0 260 20" className="w-full h-full overflow-visible">
          <defs>
            <linearGradient id="ketchupGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#EF4444" />
              <stop offset="45%" stopColor="#DC2626" />
              <stop offset="100%" stopColor="#991B1B" />
            </linearGradient>
          </defs>
          <path
            d="M 14 6 Q 48 3, 78 8 Q 84 18, 90 18 Q 96 18, 100 8 Q 138 3, 174 8 Q 180 17, 186 17 Q 192 17, 196 8 Q 228 4, 248 6 Q 140 11, 14 6 Z"
            fill="url(#ketchupGrad)"
          />
          {/* Glossy ketchup shine */}
          <path d="M 24 6.5 Q 135 3.5, 240 6.5" stroke="#FCA5A5" strokeWidth="1.6" strokeLinecap="round" opacity="0.75" fill="none" />
          <circle cx="90" cy="14" r="1.4" fill="#FCA5A5" opacity="0.65" />
          <circle cx="186" cy="13.5" r="1.3" fill="#FCA5A5" opacity="0.65" />
        </svg>
      </div>
    );
  }

  // 16. 스모키 바비큐 소스 (Smoky BBQ Sauce)
  if (itemId === 'sauce_bbq') {
    return (
      <div className="relative w-full max-w-[225px] xs:max-w-[245px] sm:max-w-[265px] mx-auto h-5 filter drop-shadow select-none -mt-1.5 z-35">
        <svg viewBox="0 0 260 20" className="w-full h-full overflow-visible">
          <path
            d="M 15 6 Q 50 4, 80 8 Q 85 18, 90 18 Q 95 18, 98 8 Q 140 4, 180 8 Q 185 17, 190 17 Q 195 17, 198 8 Q 230 4, 250 6 Q 140 10, 15 6 Z"
            fill="#451A03"
          />
          <path d="M 20 7 Q 140 4, 245 7" stroke="#92400E" strokeWidth="1.5" opacity="0.6" fill="none" />
        </svg>
      </div>
    );
  }

  // 17. 트러플 마요 소스 (Truffle Mayo Sauce)
  if (itemId === 'sauce_truffle') {
    return (
      <div className="relative w-full max-w-[225px] xs:max-w-[245px] sm:max-w-[265px] mx-auto h-5 filter drop-shadow select-none -mt-1.5 z-35">
        <svg viewBox="0 0 260 20" className="w-full h-full overflow-visible">
          <path
            d="M 15 6 Q 50 4, 85 8 Q 90 16, 95 16 Q 100 16, 103 8 Q 140 4, 175 8 Q 180 16, 185 16 Q 190 16, 193 8 Q 230 4, 250 6 Q 140 10, 15 6 Z"
            fill="#FFFBEB"
          />
          {/* Black truffle specks */}
          {[40, 70, 95, 120, 150, 185, 210, 235].map((cx, i) => (
            <circle key={i} cx={cx} cy="7" r="1.2" fill="#1C1917" />
          ))}
        </svg>
      </div>
    );
  }

  // 18. 불닭 스파이시 소스 (Fire Spicy Sauce)
  if (itemId === 'sauce_spicy') {
    return (
      <div className="relative w-full max-w-[225px] xs:max-w-[245px] sm:max-w-[265px] mx-auto h-5 filter drop-shadow select-none -mt-1.5 z-35">
        <svg viewBox="0 0 260 20" className="w-full h-full overflow-visible">
          <path
            d="M 15 6 Q 50 4, 80 8 Q 85 18, 90 18 Q 95 18, 98 8 Q 140 4, 180 8 Q 185 17, 190 17 Q 195 17, 198 8 Q 230 4, 250 6 Q 140 10, 15 6 Z"
            fill="#DC2626"
          />
          <path d="M 20 7 Q 140 4, 245 7" stroke="#EF4444" strokeWidth="1.5" opacity="0.8" fill="none" />
        </svg>
      </div>
    );
  }

  // 19. 갈릭 허브 렌치 (Garlic Herb Ranch)
  if (itemId === 'sauce_ranch') {
    return (
      <div className="relative w-full max-w-[225px] xs:max-w-[245px] sm:max-w-[265px] mx-auto h-5 filter drop-shadow select-none -mt-1.5 z-35">
        <svg viewBox="0 0 260 20" className="w-full h-full overflow-visible">
          <path
            d="M 15 6 Q 50 4, 85 8 Q 90 16, 95 16 Q 100 16, 103 8 Q 140 4, 175 8 Q 180 16, 185 16 Q 190 16, 193 8 Q 230 4, 250 6 Q 140 10, 15 6 Z"
            fill="#F0FDF4"
          />
          {[45, 80, 110, 140, 170, 200, 230].map((cx, i) => (
            <circle key={i} cx={cx} cy="7" r="1.3" fill="#15803D" opacity="0.8" />
          ))}
        </svg>
      </div>
    );
  }

  // Default fallback (smooth organic shape)
  return (
    <div className="w-full max-w-[240px] sm:max-w-[260px] mx-auto h-8 bg-amber-800 rounded-2xl shadow-md border-b-2 border-amber-950 -mt-1" />
  );
};
