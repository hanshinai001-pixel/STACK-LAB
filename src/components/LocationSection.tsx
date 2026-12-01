import React, { useState } from 'react';
import { MapPin, Clock, Navigation, Copy, Check, UtensilsCrossed, ExternalLink } from 'lucide-react';
import { playSound } from '../utils/audio';

interface LocationSectionProps {
  onCopyNotify?: (message: string) => void;
}

const GOOGLE_MAPS_EMBED_SRC =
  'https://www.google.com/maps/embed?pb=!1m5!3m3!1m2!1s0x357ca38948301749%3A0x977800859bab77c9!2z64-E7IKw6rO17JuQ!5e0!3m2!1sko!2skr!4v1795500394623!5m2!1sko!2skr';

const GOOGLE_MAPS_DIRECTIONS_URL =
  'https://www.google.com/maps/search/?api=1&query=%EB%8F%84%EC%82%B0%EA%B3%B5%EC%9B%90';

const STORE_LOCATION_LABEL = '도산공원 (STACK LAB 플래그십 스튜디오)';

export const LocationSection: React.FC<LocationSectionProps> = ({ onCopyNotify }) => {
  const [copied, setCopied] = useState(false);

  const handleCopyLocation = async () => {
    try {
      await navigator.clipboard.writeText('도산공원');
      setCopied(true);
      playSound('pop');
      onCopyNotify?.('매장 위치(도산공원)가 클립보드에 복사되었습니다.');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      onCopyNotify?.('위치 복사에 실패했습니다. 지도에서 직접 확인해 주세요.');
    }
  };

  return (
    <section
      id="store-location"
      className="py-20 sm:py-28 bg-[#1C1714]/35 border-t border-white/10 w-full overflow-hidden scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 w-full">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-10 sm:mb-14">
          <div className="space-y-2">
            <span className="font-mono text-xs text-amber-400 tracking-widest uppercase font-bold inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5" />
              STORE LOCATION & DIRECTIONS
            </span>
            <h2 className="font-display text-3xl sm:text-5xl tracking-wide text-amber-50 break-keep">
              스택 랩 오시는 길
            </h2>
          </div>
          <p className="text-white/60 text-xs sm:text-sm max-w-md leading-relaxed break-keep text-pretty">
            직접 설계한 커스텀 수제버거를 갓 구워낸 상태로 즐길 수 있는 스택 랩 플래그십 스튜디오 위치 안내입니다.
          </p>
        </div>

        {/* Map + Store Details Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch w-full min-w-0">
          {/* Embedded Google Map (7 cols) */}
          <div className="lg:col-span-7 min-w-0 rounded-3xl bg-[#1C1714] border border-white/10 overflow-hidden shadow-2xl flex flex-col">
            <div className="px-5 py-3.5 border-b border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
              <span className="flex items-center gap-2 text-amber-50 font-bold">
                <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
                <span>GOOGLE MAPS · 도산공원</span>
              </span>
              <span className="text-xs text-white/45">확대/축소 및 길찾기 지원</span>
            </div>
            <div className="relative w-full flex-1 min-h-[320px] sm:min-h-[420px] lg:min-h-[460px] bg-[#120F0D]">
              <iframe
                title="STACK LAB 오시는 길 — 도산공원"
                src={GOOGLE_MAPS_EMBED_SRC}
                className="w-full h-full min-h-[320px] sm:min-h-[420px] lg:min-h-[460px] border-0 block"
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>
          </div>

          {/* Store Info & Directions Panel (5 cols) */}
          <div className="lg:col-span-5 min-w-0 rounded-3xl bg-[#1C1714] border border-white/10 p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-6">
              <div>
                <span className="px-3 py-1 rounded-full bg-amber-400/15 text-amber-400 font-mono text-xs font-bold inline-flex items-center gap-1.5">
                  <Navigation className="w-3.5 h-3.5" />
                  FLAGSHIP STUDIO
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-amber-50 mt-3 break-keep">
                  {STORE_LOCATION_LABEL}
                </h3>
                <p className="text-white/60 text-xs sm:text-sm mt-2 leading-relaxed break-keep text-pretty">
                  웹 빌더에서 조합한 레시피 그대로 오픈 키친에서 즉시 스매쉬드 조리해 드립니다.
                </p>
              </div>

              <div className="space-y-3.5 pt-4 border-t border-white/10">
                <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-[#120F0D] border border-white/5">
                  <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <div className="min-w-0">
                    <div className="text-xs font-mono text-white/45 uppercase">LOCATION</div>
                    <div className="text-sm font-bold text-amber-50 mt-0.5 break-keep">
                      도산공원 (지도 핀 위치)
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-[#120F0D] border border-white/5">
                  <Clock className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <div className="min-w-0">
                    <div className="text-xs font-mono text-white/45 uppercase">OPENING HOURS</div>
                    <div className="text-sm font-bold text-amber-50 mt-0.5 break-keep">
                      매일 11:00 – 22:00
                    </div>
                    <div className="text-xs text-white/50 mt-0.5 break-keep">
                      라스트 오더 21:30 · 연중무휴 운영
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-[#120F0D] border border-white/5">
                  <UtensilsCrossed className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
                  <div className="min-w-0">
                    <div className="text-xs font-mono text-white/45 uppercase">PICKUP & DINE-IN</div>
                    <div className="text-sm font-bold text-amber-50 mt-0.5 break-keep">
                      매장 식사 · 빠른 픽업 · 감열지 영수증 발급
                    </div>
                    <div className="text-xs text-white/50 mt-0.5 break-keep">
                      주문 완료 후 발급된 영수증 번호로 픽업 카운터에서 수령하세요.
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <a
                href={GOOGLE_MAPS_DIRECTIONS_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => playSound('pop')}
                className="w-full py-3.5 px-4 rounded-2xl bg-amber-400 hover:bg-amber-300 text-[#120F0D] font-extrabold text-xs sm:text-sm transition-all flex items-center justify-center gap-2 shadow-lg shadow-amber-400/20"
              >
                <Navigation className="w-4 h-4 shrink-0" />
                <span>구글 지도 길찾기</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" />
              </a>

              <button
                type="button"
                onClick={handleCopyLocation}
                className="w-full py-3.5 px-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/15 text-amber-50 font-bold text-xs sm:text-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span className="text-emerald-400">위치 복사 완료</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-amber-400 shrink-0" />
                    <span>위치 이름 복사</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
