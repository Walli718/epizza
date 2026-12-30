import { ShoppingBag, Plus, Minus, Trash2, Sparkles, Truck, ArrowRight, X } from 'lucide-react'
import { STORE_INFO } from '../data/epizzaMenu'

export default function CartPanel({
  items,
  totalCount,
  subtotal,
  discount,
  total,
  hasBundleDiscount,
  onUpdateQty,
  onRemove,
  onClear,
  onCheckout,
  onClose,
  isDrawer = false,
}) {
  const remainingForDiscount = Math.max(0, STORE_INFO.bundleMinQty - totalCount)
  const progressPct = Math.min(100, Math.round((totalCount / STORE_INFO.bundleMinQty) * 100))

  return (
    <div
      className={`flex flex-col ${
        isDrawer
          ? 'h-full w-full bg-[#FFF7E6]'
          : 'rounded-3xl bg-white/95 backdrop-blur-xl border border-[#F0C987]/70 shadow-[0_14px_34px_-12px_rgba(140,78,8,0.18)] overflow-hidden max-h-[calc(100vh-190px)]'
      }`}
    >
      {/* Header */}
      <div className="px-6 py-5 border-b border-[#F0C987]/60 bg-gradient-to-r from-[#FFF7E6] to-[#FEF0C7]/70 flex items-center justify-between gap-2">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-[#DC1E28] text-white flex items-center justify-center shadow-sm">
            <ShoppingBag className="w-4 h-4" />
          </div>
          <div>
            <h2 className="font-editorial text-lg font-semibold text-[#1A0F05] leading-none">
              Your Order
            </h2>
            <p className="text-[11px] text-[#7C4304] font-medium mt-1">
              {totalCount} {totalCount === 1 ? 'item' : 'items'} selected
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          {items.length > 0 && (
            <button
              type="button"
              onClick={onClear}
              className="text-[11px] font-semibold text-[#8A7E73] hover:text-[#C81E2B] px-2.5 py-1 rounded-full hover:bg-[#C81E2B]/5 transition-colors cursor-pointer"
            >
              Clear
            </button>
          )}
          {isDrawer && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Close cart"
              className="p-1.5 rounded-full text-[#645B54] hover:bg-[#EDE6DC]/60 hover:text-[#1F1B18] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>

      {/* Black & Gold Flyer-Style 15% OFF Bundle Banner */}
      <div className="mx-5 mt-5 p-3.5 rounded-2xl bg-[#1A0F05] border border-[#F5B841]/35 shadow-sm">
        <div className="flex items-center gap-2 text-xs font-semibold text-[#FFF4DF]">
          <Sparkles className="w-3.5 h-3.5 text-[#F5B841] shrink-0" />
          {hasBundleDiscount ? (
            <span className="text-[#F5B841]">15% OFF Unlocked — Make Your Own Deal</span>
          ) : (
            <span>
              Add <strong className="text-[#F5B841]">{remainingForDiscount}</strong> more{' '}
              {remainingForDiscount === 1 ? 'item' : 'items'} for{' '}
              <strong className="text-[#F5B841]">15% OFF</strong>
            </span>
          )}
        </div>
        <div className="mt-2.5 h-1.5 w-full rounded-full bg-white/15 overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-500 ${
              hasBundleDiscount ? 'bg-[#F5B841]' : 'bg-[#D98A1C]'
            }`}
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      {/* Items List */}
      <div className="flex-1 overflow-y-auto px-5 py-5 space-y-3 min-h-[160px]">
        {items.length === 0 ? (
          <div className="h-full min-h-[180px] flex flex-col items-center justify-center text-center px-4">
            <div className="w-12 h-12 rounded-2xl bg-white border border-[#EDE6DC] flex items-center justify-center text-[#D97706] mb-3 shadow-sm">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <p className="font-editorial text-base font-medium text-[#1F1B18]">
              Your basket is empty
            </p>
            <p className="mt-1 text-xs text-[#645B54] max-w-[200px] leading-relaxed">
              Add your favourite pizzas, deals &amp; sides. Any 3+ items unlock 15% OFF.
            </p>
          </div>
        ) : (
          items.map((item) => (
            <div
              key={item.cartKey}
              className="p-3.5 rounded-2xl bg-white border border-[#EDE6DC] shadow-[0_6px_18px_-12px_rgba(68,46,24,0.08)]"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="font-editorial text-[15px] font-semibold text-[#1F1B18] leading-snug">
                    {item.name}
                  </p>
                  <div className="mt-0.5 flex flex-wrap items-center gap-1">
                    {item.optionLabel && (
                      <span className="text-[11px] font-semibold text-[#C81E2B]">
                        {item.optionLabel}
                      </span>
                    )}
                    {item.addons?.length > 0 && (
                      <span className="text-[11px] text-[#645B54]">
                        ({item.addons.join(', ')})
                      </span>
                    )}
                  </div>
                  {item.notes && (
                    <p className="mt-1 text-[10.5px] italic text-[#7C4304] bg-[#FFF7E6] border border-[#F0C987]/50 rounded-lg px-2 py-0.5">
                      Note: {item.notes}
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => onRemove(item.cartKey)}
                  aria-label={`Remove ${item.name}`}
                  className="p-1 rounded-full text-[#A89E93] hover:text-[#C81E2B] hover:bg-[#C81E2B]/5 transition-colors cursor-pointer shrink-0"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="mt-3 flex items-center justify-between gap-2">
                <div className="inline-flex items-center rounded-full bg-[#FAF6F0] border border-[#EDE6DC] p-0.5">
                  <button
                    type="button"
                    onClick={() => onUpdateQty(item.cartKey, item.quantity - 1)}
                    aria-label="Decrease quantity"
                    className="w-6 h-6 rounded-full flex items-center justify-center text-[#645B54] hover:bg-white hover:text-[#C81E2B] cursor-pointer transition-colors"
                  >
                    <Minus className="w-3 h-3" />
                  </button>
                  <span className="w-7 text-center text-xs font-bold text-[#1F1B18]">
                    {item.quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => onUpdateQty(item.cartKey, item.quantity + 1)}
                    aria-label="Increase quantity"
                    className="w-6 h-6 rounded-full flex items-center justify-center text-[#645B54] hover:bg-white hover:text-[#C81E2B] cursor-pointer transition-colors"
                  >
                    <Plus className="w-3 h-3" />
                  </button>
                </div>

                <p className="font-display text-sm font-bold text-[#1F1B18]">
                  Rs. {(item.unitPrice * item.quantity).toLocaleString('en-US')}
                </p>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Totals & CTA */}
      <div className="px-6 py-5 border-t border-[#EDE6DC] bg-white/70 space-y-2.5">
        <div className="flex items-center justify-between text-xs text-[#645B54]">
          <span>Subtotal</span>
          <span className="font-semibold text-[#1F1B18]">
            Rs. {subtotal.toLocaleString('en-US')}
          </span>
        </div>

        {hasBundleDiscount && (
          <div className="flex items-center justify-between text-xs font-semibold text-[#1F6F54]">
            <span>Bundle Discount (15% OFF)</span>
            <span>− Rs. {discount.toLocaleString('en-US')}</span>
          </div>
        )}

        <div className="flex items-center justify-between text-xs text-[#645B54]">
          <span className="inline-flex items-center gap-1.5">
            <Truck className="w-3.5 h-3.5 text-[#D97706]" />
            Delivery (5km radius)
          </span>
          <span className="font-semibold text-[#1F6F54]">Complimentary</span>
        </div>

        <div className="pt-3 border-t border-[#F0C987]/70 flex items-baseline justify-between">
          <span className="font-editorial text-base font-semibold text-[#1A0F05]">Total</span>
          <span className="font-display text-xl font-extrabold text-[#DC1E28] tracking-tight">
            Rs. {total.toLocaleString('en-US')}
          </span>
        </div>

        <button
          type="button"
          disabled={items.length === 0}
          onClick={onCheckout}
          className="mt-2 w-full py-3.5 rounded-full bg-[#DC1E28] hover:bg-[#B8161F] disabled:bg-[#E2D2BA] disabled:cursor-not-allowed text-white font-bold text-sm shadow-[0_10px_25px_rgba(220,30,40,0.3)] active:scale-[0.98] transition-all inline-flex items-center justify-center gap-2 cursor-pointer"
        >
          <span>Proceed to Checkout</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  )
}
