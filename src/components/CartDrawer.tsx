import React, { useState } from 'react';
import { CartItem } from '../types/burger';
import { X, ShoppingBag, Trash2, Tag, Check, ArrowRight } from 'lucide-react';
import { playSound } from '../utils/audio';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onRemoveItem: (id: string) => void;
  onCheckout: (discounted: boolean) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onRemoveItem,
  onCheckout,
}) => {
  const [couponCode, setCouponCode] = useState('');
  const [isCouponApplied, setIsCouponApplied] = useState(false);
  const [couponFeedback, setCouponFeedback] = useState<{ status: 'success' | 'error' | ''; msg: string }>({
    status: '',
    msg: '',
  });

  const handleApplyCoupon = () => {
    const code = couponCode.trim().toUpperCase();
    if (code === 'APLUS2026' || code === 'STUDENT20') {
      setIsCouponApplied(true);
      setCouponFeedback({ status: 'success', msg: '✓ 학생 20% 할인 쿠폰이 적용되었습니다!' });
      playSound('cash');
    } else {
      setIsCouponApplied(false);
      setCouponFeedback({ status: 'error', msg: '✕ 유효하지 않은 코드입니다. (추천: APLUS2026)' });
      playSound('remove');
    }
  };

  const subtotal = items.reduce((acc, cur) => acc + cur.price, 0);
  const discount = isCouponApplied ? Math.round(subtotal * 0.2) : 0;
  const finalTotal = subtotal - discount;

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm transition-opacity"
      />

      {/* Drawer */}
      <aside className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-full sm:max-w-md bg-[#1C1714] border-l border-white/10 flex flex-col justify-between p-4 sm:p-6 shadow-2xl animate-in slide-in-from-right duration-300">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-white/10">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-6 h-6 text-amber-400" />
            <h3 className="font-display text-2xl tracking-wide text-amber-50">MY CUSTOM CART</h3>
          </div>
          <button
            onClick={onClose}
            aria-label="장바구니 닫기"
            className="w-10 h-10 rounded-xl bg-white/5 hover:bg-white/10 flex items-center justify-center text-white/70 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Cart Item List */}
        <div className="flex-1 overflow-y-auto py-4 space-y-3 pr-1">
          {items.length === 0 ? (
            <div className="text-center py-24 text-white/40 space-y-3">
              <ShoppingBag className="w-12 h-12 mx-auto text-white/20" />
              <p className="text-sm">
                장바구니가 비어 있습니다.
                <br />
                나만의 수제버거를 조립해 담아보세요!
              </p>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.id}
                className="p-4 rounded-2xl bg-[#120F0D] border border-white/10 space-y-2 group"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-bold text-sm text-amber-400">{item.name}</h4>
                    <span className="font-mono text-xs text-white/55">
                      {item.kcal} kcal · {item.protein}g PRO
                      {item.height > 0 ? ` · ${item.height.toFixed(1)}cm` : ''}
                    </span>
                  </div>
                  <button
                    onClick={() => {
                      onRemoveItem(item.id);
                      playSound('remove');
                    }}
                    title="항목 삭제"
                    aria-label="항목 삭제"
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-white/45 hover:text-red-400 hover:bg-red-500/10 transition-colors shrink-0 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <p className="text-xs text-white/60 leading-relaxed">
                  {item.itemsSummary.join(' + ')}
                </p>

                <div className="text-right font-mono font-bold text-sm text-amber-50">
                  ₩{item.price.toLocaleString()}
                </div>
              </div>
            ))
          )}
        </div>

        {/* Coupon & Total Calculation */}
        <div className="pt-4 border-t border-white/10 space-y-4">
          {/* Coupon input */}
          <div>
            <div className="flex justify-between text-xs mb-1.5 font-mono">
              <span className="text-white/60 flex items-center gap-1">
                <Tag className="w-3.5 h-3.5 text-amber-400" />
                <span>할인 쿠폰 코드 입력</span>
              </span>
              <span className="text-amber-400">코드: APLUS2026 (20% OFF)</span>
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
                placeholder="APLUS2026 또는 STUDENT20"
                className="flex-1 px-3.5 py-2.5 rounded-xl bg-[#120F0D] border border-white/15 text-xs uppercase font-mono text-amber-50 focus:outline-none focus:border-amber-400"
              />
              <button
                onClick={handleApplyCoupon}
                className="px-4 py-2.5 min-h-[42px] rounded-xl bg-white/10 hover:bg-amber-400 hover:text-[#120F0D] text-xs font-bold transition-colors cursor-pointer"
              >
                적용
              </button>
            </div>
            {couponFeedback.msg && (
              <p
                className={`text-xs font-mono mt-1.5 ${
                  couponFeedback.status === 'success' ? 'text-emerald-400' : 'text-red-400'
                }`}
              >
                {couponFeedback.msg}
              </p>
            )}
          </div>

          {/* Pricing summary box */}
          <div className="bg-[#120F0D] rounded-2xl p-4 space-y-2 text-xs font-mono border border-white/5">
            <div className="flex justify-between text-white/60">
              <span>상품 합계</span>
              <span>₩{subtotal.toLocaleString()}</span>
            </div>
            {isCouponApplied && (
              <div className="flex justify-between text-emerald-400">
                <span>학생 프로모션 할인 (20%)</span>
                <span>-₩{discount.toLocaleString()}</span>
              </div>
            )}
            <div className="flex justify-between text-base font-bold text-amber-400 pt-2 border-t border-white/10">
              <span>최종 결제 예정 금액</span>
              <span>₩{finalTotal.toLocaleString()}</span>
            </div>
          </div>

          {/* Checkout CTA */}
          <button
            onClick={() => onCheckout(isCouponApplied)}
            disabled={items.length === 0}
            className={`w-full py-4 rounded-2xl font-extrabold text-base transition-all flex items-center justify-center gap-2 ${
              items.length > 0
                ? 'bg-gradient-to-r from-amber-400 to-amber-500 text-[#120F0D] shadow-lg shadow-amber-400/20 hover:scale-[1.01] active:scale-95 cursor-pointer'
                : 'bg-white/10 text-white/30 cursor-not-allowed'
            }`}
          >
            <span>주문 확정 및 감열지 영수증 출력</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </aside>
    </>
  );
};
