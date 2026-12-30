import { SlidersHorizontal, Plus } from 'lucide-react'
import FoodVisual from './FoodVisual'

export default function MenuCard({ item, onSelect }) {
  let displayPrice = 0
  let originalPrice = null
  let pricePrefix = ''
  let optionHint = ''

  if (item.type === 'deal') {
    displayPrice = item.prices.classic
    originalPrice = item.originalPrices?.classic || null
    optionHint = 'Classic / Elegance Flv'
  } else if (item.type === 'pizza') {
    displayPrice = Math.min(...Object.values(item.sizes))
    pricePrefix = 'From '
    optionHint = '4 sizes • Crust & Toppings'
  } else if (item.type === 'variant') {
    const vals = Object.values(item.variants)
    const min = Math.min(...vals)
    const max = Math.max(...vals)
    displayPrice = min
    if (min !== max) pricePrefix = 'From '
    optionHint = Object.keys(item.variants).join(' / ')
  } else {
    displayPrice = item.price
    optionHint = item.category === 'desserts' ? 'Tap to select quantity' : 'Customize & add dips'
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      onSelect(item)
    }
  }

  return (
    <article
      role="button"
      tabIndex={0}
      onClick={() => onSelect(item)}
      onKeyDown={handleKeyDown}
      aria-label={`Customize ${item.name}`}
      className="group flex flex-col boutique-card rounded-3xl overflow-hidden cursor-pointer focus:outline-none focus:ring-3 focus:ring-[#D98A1C]/40"
    >
      <FoodVisual visual={item.visual} badge={item.badge} />

      <div className="flex-1 flex flex-col p-5 sm:p-6">
        <h3 className="font-editorial text-[19px] font-semibold text-[#1A0F05] leading-snug tracking-[-0.01em] group-hover:text-[#DC1E28] transition-colors">
          {item.name}
        </h3>
        <p className="mt-2 text-[13px] text-[#5B432A] leading-relaxed line-clamp-2 min-h-[40px]">
          {item.description}
        </p>

        {/* Subtle Customization Pill */}
        <div className="mt-4">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFF7E6] border border-[#F0C987]/80 text-[11px] font-semibold text-[#7C4304] group-hover:bg-[#FEF0C7] group-hover:border-[#D98A1C] transition-colors max-w-full truncate">
            <SlidersHorizontal className="w-3 h-3 text-[#D98A1C] shrink-0" />
            <span className="truncate">{optionHint}</span>
          </span>
        </div>

        {/* Price + Customize Button */}
        <div className="mt-auto pt-5 flex items-center justify-between gap-3">
          <div>
            {originalPrice && (
              <span className="block text-[11px] text-[#9C7B4F] line-through leading-none mb-1">
                Rs. {originalPrice.toLocaleString('en-US')}
              </span>
            )}
            <p className="font-display text-[18px] sm:text-[19px] font-extrabold tracking-tight text-[#1A0F05] leading-none">
              {pricePrefix && (
                <span className="text-[11px] font-semibold text-[#7C4304] mr-0.5">
                  {pricePrefix}
                </span>
              )}
              Rs. {displayPrice.toLocaleString('en-US')}
            </p>
          </div>

          <span className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#DC1E28] group-hover:bg-[#B8161F] text-white text-xs font-bold shadow-[0_10px_25px_rgba(220,30,40,0.28)] group-hover:scale-[1.03] transition-all duration-300 shrink-0">
            <Plus className="w-3.5 h-3.5" strokeWidth={2.6} />
            <span>{item.type === 'simple' && item.category === 'desserts' ? 'Select' : 'Customize'}</span>
          </span>
        </div>
      </div>
    </article>
  )
}
