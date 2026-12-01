import React, { useEffect } from 'react';
import { CartItem } from '../types/burger';
import confetti from 'canvas-confetti';
import { Printer, X, Sparkles, CheckCircle2 } from 'lucide-react';
import { playSound } from '../utils/audio';

interface ReceiptModalProps {
  isOpen: boolean;
  onClose: () => void;
  orderList: CartItem[];
  isDiscounted: boolean;
}

export const ReceiptModal: React.FC<ReceiptModalProps> = ({
  isOpen,
  onClose,
  orderList,
  isDiscounted,
}) => {
  useEffect(() => {
    if (isOpen) {
      playSound('cash');
      try {
        confetti({
          particleCount: 120,
          spread: 80,
          origin: { y: 0.6 },
          colors: ['#F59E0B', '#EF4444', '#10B981', '#ffffff'],
        });
      } catch {}
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const orderNo = Math.floor(1000 + Math.random() * 9000);
  const nowStr = new Date().toLocaleString('ko-KR');

  const totalKcal = orderList.reduce((a, b) => a + b.kcal, 0);
  const totalPro = orderList.reduce((a, b) => a + b.protein, 0);
  const maxHeight = Math.max(0, ...orderList.map((i) => i.height || 0));

  const subtotal = orderList.reduce((a, b) => a + b.price, 0);
  const discount = isDiscounted ? Math.round(subtotal * 0.2) : 0;
  const finalTotal = subtotal - discount;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 overflow-y-auto animate-in fade-in duration-200">
      <div className="w-full max-w-[calc(100vw-24px)] sm:max-w-sm my-6 sm:my-8 relative">
        {/* Zigzag Top Edge */}
        <div className="receipt-zigzag-top" />

        {/* Thermal Receipt Body */}
        <div className="bg-[#FFFBEB] text-stone-900 px-6 py-6 font-mono text-xs space-y-4 shadow-2xl relative">
          {/* Close button in corner */}
          <button
            onClick={onClose}
            aria-label="영수증 닫기"
            className="absolute top-3 right-3 w-10 h-10 rounded-full flex items-center justify-center text-stone-500 hover:text-stone-900 hover:bg-stone-200/70 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Receipt Header */}
          <div className="text-center border-b-2 border-dashed border-stone-400 pb-4 pt-1">
            <h3 className="font-display text-3xl tracking-wider text-stone-900">STACK LAB</h3>
            <p className="text-xs text-stone-600 font-sans font-medium">
              CUSTOM BURGER STUDIO — CAMPUS
            </p>
            <p className="text-xs text-stone-500 mt-1">
              ORDER #SL-{orderNo} | {nowStr}
            </p>
          </div>

          {/* Items breakdown */}
          <div className="space-y-3 border-b-2 border-dashed border-stone-400 pb-4 max-h-60 overflow-y-auto pr-1">
            {orderList.map((item, idx) => (
              <div key={item.id} className="space-y-1">
                <div className="flex justify-between font-bold text-stone-900 text-xs">
                  <span>
                    {idx + 1}. {item.name}
                  </span>
                  <span>₩{item.price.toLocaleString()}</span>
                </div>
                <div className="text-xs text-stone-600 pl-3 leading-relaxed">
                  └ {item.itemsSummary.join(', ')}
                </div>
              </div>
            ))}
          </div>

          {/* Nutrition Spec */}
          <div className="bg-stone-200/80 p-3 rounded-lg text-xs space-y-1 font-sans">
            <div className="font-bold text-stone-800 font-mono text-xs flex items-center justify-between">
              <span>TOTAL NUTRITION SPEC</span>
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" />
            </div>
            <div className="flex justify-between text-stone-700">
              <span>총 열량 (Calories):</span>
              <span className="font-mono font-bold">{totalKcal.toLocaleString()} kcal</span>
            </div>
            <div className="flex justify-between text-stone-700">
              <span>총 단백질 (Protein):</span>
              <span className="font-mono font-bold">{totalPro} g</span>
            </div>
            {maxHeight > 0 && (
              <div className="flex justify-between text-stone-700">
                <span>최대 버거 높이:</span>
                <span className="font-mono font-bold">{maxHeight.toFixed(1)} cm</span>
              </div>
            )}
          </div>

          {/* Pricing breakdown */}
          <div className="space-y-1.5 text-xs border-b-2 border-dashed border-stone-400 pb-4">
            <div className="flex justify-between text-stone-700">
              <span>SUBTOTAL:</span>
              <span>₩{subtotal.toLocaleString()}</span>
            </div>
            {isDiscounted && (
              <div className="flex justify-between text-emerald-700 font-bold">
                <span>STUDENT DISCOUNT (20%):</span>
                <span>-₩{discount.toLocaleString()}</span>
              </div>
            )}
            <div className="flex justify-between font-extrabold text-sm pt-1 border-t border-stone-300 text-stone-900">
              <span>TOTAL PAID:</span>
              <span>₩{finalTotal.toLocaleString()}</span>
            </div>
          </div>

          {/* Barcode and Footnote */}
          <div className="text-center pt-1 space-y-2">
            <div className="h-10 w-full flex items-center justify-center gap-[2px] overflow-hidden px-4">
              <span className="w-1 h-full bg-stone-900" />
              <span className="w-0.5 h-full bg-stone-900" />
              <span className="w-2 h-full bg-stone-900" />
              <span className="w-0.5 h-full bg-stone-900" />
              <span className="w-1.5 h-full bg-stone-900" />
              <span className="w-0.5 h-full bg-stone-900" />
              <span className="w-2 h-full bg-stone-900" />
              <span className="w-1 h-full bg-stone-900" />
              <span className="w-0.5 h-full bg-stone-900" />
              <span className="w-1.5 h-full bg-stone-900" />
              <span className="w-2 h-full bg-stone-900" />
              <span className="w-0.5 h-full bg-stone-900" />
              <span className="w-1 h-full bg-stone-900" />
              <span className="w-1.5 h-full bg-stone-900" />
              <span className="w-0.5 h-full bg-stone-900" />
              <span className="w-2 h-full bg-stone-900" />
            </div>
            <p className="text-xs tracking-wider text-stone-500 font-mono">
              * THANK YOU FOR STACKING WITH US! *
            </p>
          </div>

          {/* Action buttons */}
          <div className="space-y-2 pt-2">
            <button
              onClick={handlePrint}
              className="w-full py-3 min-h-[44px] rounded-xl bg-stone-200 hover:bg-stone-300 text-stone-800 font-sans font-bold text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>영수증 출력 / PDF 저장</span>
            </button>
            <button
              onClick={onClose}
              className="w-full py-3 min-h-[44px] rounded-xl bg-stone-900 text-[#FFFBEB] font-sans font-bold text-xs hover:bg-stone-800 transition-colors cursor-pointer"
            >
              영수증 닫기 (새 버거 만들기)
            </button>
          </div>
        </div>

        {/* Zigzag Bottom Edge */}
        <div className="receipt-zigzag-bottom" />
      </div>
    </div>
  );
};
