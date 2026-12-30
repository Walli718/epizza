import { useState } from 'react'
import { Plus, Check, SlidersHorizontal, ChevronDown } from 'lucide-react'
import FoodVisual from './FoodVisual'
import {
  EXTRA_TOPPINGS,
  SPECIAL_SAUCES,
  PIZZA_SIZES,
  CLASSIC_FLAVOURS,
  ELEGANCE_FLAVOURS,
} from '../data/epizzaMenu'

export default function MenuCard({ item, onAddToCart }) {
  const [dealFlavour, setDealFlavour] = useState('classic')
  const [pizzaFlavour1, setPizzaFlavour1] = useState(CLASSIC_FLAVOURS[0])
  const [pizzaFlavour2, setPizzaFlavour2] = useState(CLASSIC_FLAVOURS[1])
  const [selectedSize, setSelectedSize] = useState('Regular')
  const [selectedVariant, setSelectedVariant] = useState(() =>
    item.variants ? Object.keys(item.variants)[0] : ''
  )
  const [showExtras, setShowExtras] = useState(false)
  const [selectedToppings, setSelectedToppings] = useState([])
  const [selectedSauces, setSelectedSauces] = useState([])
  const [justAdded, setJustAdded] = useState(false)

  const activeFlavourList =
    dealFlavour === 'classic' ? CLASSIC_FLAVOURS : ELEGANCE_FLAVOURS

  const handleDealTierChange = (tier) => {
    setDealFlavour(tier)
    const list = tier === 'classic' ? CLASSIC_FLAVOURS : ELEGANCE_FLAVOURS
    setPizzaFlavour1(list[0])
    setPizzaFlavour2(list[1] || list[0])
  }

  const toggleTopping = (id) => {
    setSelectedToppings((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    )
  }

  const toggleSauce = (id) => {
    setSelectedSauces((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    )
  }

  const hasPizzaInDeal = item.type === 'deal' && item.pizzaCount >= 1

  let basePrice = 0
  let originalPrice = null
  let optionLabel = ''

  if (item.type === 'deal') {
    if (hasPizzaInDeal) {
      basePrice = item.prices[dealFlavour]
      originalPrice = item.originalPrices?.[dealFlavour] || null
      optionLabel = dealFlavour === 'classic' ? 'Classic Flv' : 'Elegance Flv'
    } else {
      basePrice = item.prices.classic
      originalPrice = item.originalPrices?.classic || null
    }
  } else if (item.type === 'pizza') {
    basePrice = item.sizes[selectedSize]
    optionLabel = selectedSize
  } else if (item.type === 'variant') {
    basePrice = item.variants[selectedVariant]
    optionLabel = selectedVariant
  } else {
    basePrice = item.price
  }

  const toppingsTotal =
    item.type === 'pizza'
      ? selectedToppings.reduce((sum, tid) => {
          const t = EXTRA_TOPPINGS.find((x) => x.id === tid)
          return sum + (t ? t.prices[selectedSize] : 0)
        }, 0)
      : 0

  const saucesTotal = selectedSauces.reduce((sum, sid) => {
    const s = SPECIAL_SAUCES.find((x) => x.id === sid)
    return sum + (s ? s.price : 0)
  }, 0)

  const finalPrice = basePrice + toppingsTotal + saucesTotal

  const handleAdd = () => {
    const addonLabels = []
    if (item.type === 'deal' && item.pizzaCount === 1) {
      addonLabels.push(pizzaFlavour1)
    } else if (item.type === 'deal' && item.pizzaCount === 2) {
      addonLabels.push(`1: ${pizzaFlavour1}`, `2: ${pizzaFlavour2}`)
    }
    if (item.type === 'pizza') {
      selectedToppings.forEach((tid) => {
        const t = EXTRA_TOPPINGS.find((x) => x.id === tid)
        if (t) addonLabels.push(`+${t.name}`)
      })
    }
    selectedSauces.forEach((sid) => {
      const s = SPECIAL_SAUCES.find((x) => x.id === sid)
      if (s) addonLabels.push(`+${s.name.replace('Épizza ', '')}`)
    })

    const cartKey = [
      item.id,
      optionLabel,
      item.type === 'deal' && item.pizzaCount >= 1 ? pizzaFlavour1 : '',
      item.type === 'deal' && item.pizzaCount === 2 ? pizzaFlavour2 : '',
      ...selectedToppings.sort(),
      ...selectedSauces.sort(),
    ].join('|')

    onAddToCart({
      cartKey,
      id: item.id,
      name: item.name,
      optionLabel,
      addons: addonLabels,
      unitPrice: finalPrice,
      visual: item.visual,
      category: item.category,
    })

    setJustAdded(true)
    setTimeout(() => setJustAdded(false), 1200)
  }

  return (
    <article className="group flex flex-col boutique-card rounded-3xl overflow-hidden">
      <FoodVisual visual={item.visual} badge={item.badge} />

      <div className="flex-1 flex flex-col p-5 sm:p-6">
        <h3 className="font-editorial text-[19px] font-semibold text-[#1A0F05] leading-snug tracking-[-0.01em]">
          {item.name}
        </h3>
        <p className="mt-2 text-[13px] text-[#5B432A] leading-relaxed line-clamp-2 min-h-[42px]">
          {item.description}
        </p>

        {/* Smooth Pill Segmented Selectors */}
        <div className="mt-5 space-y-3">
          {/* Deals WITH Pizza ONLY: Classic vs Elegance Toggle + Flavour Selectors */}
          {hasPizzaInDeal && (
            <div className="space-y-2.5">
              <div className="grid grid-cols-2 p-1 rounded-full bg-[#FEF0C7]/75 border border-[#F0C987] gap-1">
                <button
                  type="button"
                  onClick={() => handleDealTierChange('classic')}
                  className={`py-1.5 px-3 rounded-full text-[11.5px] font-bold transition-all duration-300 cursor-pointer ${
                    dealFlavour === 'classic'
                      ? 'bg-[#DC1E28] text-white shadow-sm'
                      : 'text-[#7C4304] hover:text-[#1A0F05]'
                  }`}
                >
                  Classic Flv
                </button>
                <button
                  type="button"
                  onClick={() => handleDealTierChange('elegance')}
                  className={`py-1.5 px-3 rounded-full text-[11.5px] font-bold transition-all duration-300 cursor-pointer ${
                    dealFlavour === 'elegance'
                      ? 'bg-[#1A0F05] text-[#F5B841] shadow-sm'
                      : 'text-[#7C4304] hover:text-[#1A0F05]'
                  }`}
                >
                  Elegance Flv
                </button>
              </div>

              <div className="space-y-2">
                <div>
                  <label
                    htmlFor={`${item.id}-flv1`}
                    className="block text-[10.5px] font-bold uppercase tracking-wider text-[#7C4304] mb-1 pl-1"
                  >
                    {item.pizzaCount === 2 ? 'Pizza 1 Flavour' : 'Choose Pizza Flavour'} (
                    {dealFlavour === 'classic' ? 'Classic' : 'Elegance'})
                  </label>
                  <select
                    id={`${item.id}-flv1`}
                    value={pizzaFlavour1}
                    onChange={(e) => setPizzaFlavour1(e.target.value)}
                    className="w-full h-9 px-3 rounded-xl bg-[#FFF7E6] border border-[#F0C987] text-xs font-semibold text-[#1A0F05] focus:outline-none focus:border-[#D98A1C] focus:ring-2 focus:ring-[#F0A830]/20 cursor-pointer"
                  >
                    {activeFlavourList.map((flv) => (
                      <option key={flv} value={flv}>
                        {flv}
                      </option>
                    ))}
                  </select>
                </div>

                {item.pizzaCount === 2 && (
                  <div>
                    <label
                      htmlFor={`${item.id}-flv2`}
                      className="block text-[10.5px] font-bold uppercase tracking-wider text-[#7C4304] mb-1 pl-1"
                    >
                      Pizza 2 Flavour ({dealFlavour === 'classic' ? 'Classic' : 'Elegance'})
                    </label>
                    <select
                      id={`${item.id}-flv2`}
                      value={pizzaFlavour2}
                      onChange={(e) => setPizzaFlavour2(e.target.value)}
                      className="w-full h-9 px-3 rounded-xl bg-[#FFF7E6] border border-[#F0C987] text-xs font-semibold text-[#1A0F05] focus:outline-none focus:border-[#D98A1C] focus:ring-2 focus:ring-[#F0A830]/20 cursor-pointer"
                    >
                      {activeFlavourList.map((flv) => (
                        <option key={flv} value={flv}>
                          {flv}
                        </option>
                      ))}
                    </select>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Pizzas: Smooth Segmented Pill Size Selector (Rich Amber / Gold) */}
          {item.type === 'pizza' && (
            <div className="grid grid-cols-4 p-1 rounded-full bg-[#FEF0C7]/75 border border-[#F0C987] gap-0.5">
              {PIZZA_SIZES.map((sz) => {
                const active = selectedSize === sz
                return (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => setSelectedSize(sz)}
                    className={`py-1.5 px-1 rounded-full text-[10.5px] sm:text-[11px] font-bold transition-all duration-300 cursor-pointer ${
                      active
                        ? 'bg-[#D98A1C] text-white shadow-sm'
                        : 'text-[#7C4304] hover:text-[#1A0F05]'
                    }`}
                  >
                    {sz}
                  </button>
                )
              })}
            </div>
          )}

          {/* Variants */}
          {item.type === 'variant' && (
            <div className="inline-flex flex-wrap p-1 rounded-full bg-[#FEF0C7]/75 border border-[#F0C987] gap-1">
              {Object.keys(item.variants).map((v) => {
                const active = selectedVariant === v
                return (
                  <button
                    key={v}
                    type="button"
                    onClick={() => setSelectedVariant(v)}
                    className={`px-3.5 py-1.5 rounded-full text-[11px] font-bold transition-all duration-300 cursor-pointer ${
                      active
                        ? 'bg-[#D98A1C] text-white shadow-sm'
                        : 'text-[#7C4304] hover:text-[#1A0F05]'
                    }`}
                  >
                    {v}
                  </button>
                )
              })}
            </div>
          )}

          {/* Extra Toppings & Sauces Upsell Drawer */}
          {(item.type === 'pizza' || item.category === 'burgers' || item.category === 'sides') && (
            <div>
              <button
                type="button"
                onClick={() => setShowExtras((prev) => !prev)}
                className="w-full flex items-center justify-between px-3.5 py-2 rounded-full bg-[#FFF7E6] hover:bg-[#FEF0C7] border border-[#F0C987]/80 text-[11.5px] font-semibold text-[#7C4304] hover:text-[#1A0F05] transition-colors cursor-pointer"
              >
                <span className="inline-flex items-center gap-1.5">
                  <SlidersHorizontal className="w-3 h-3 text-[#D98A1C]" />
                  {item.type === 'pizza' ? 'Customize toppings & dips' : 'Add dipping sauce (+75)'}
                  {selectedToppings.length + selectedSauces.length > 0 && (
                    <span className="px-1.5 py-0.5 rounded-full bg-[#1A0F05] text-[#F5B841] text-[10px] font-bold">
                      {selectedToppings.length + selectedSauces.length}
                    </span>
                  )}
                </span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-300 ${
                    showExtras ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {showExtras && (
                <div className="mt-2.5 p-3.5 rounded-2xl bg-[#FFF7E6] border border-[#F0C987]/80 space-y-2.5 animate-pop-in">
                  {item.type === 'pizza' && (
                    <div className="space-y-1.5">
                      <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#8C6A3E]">
                        Extra Toppings ({selectedSize})
                      </p>
                      {EXTRA_TOPPINGS.map((t) => {
                        const checked = selectedToppings.includes(t.id)
                        return (
                          <button
                            key={t.id}
                            type="button"
                            onClick={() => toggleTopping(t.id)}
                            className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-[11.5px] font-semibold border transition-all cursor-pointer ${
                              checked
                                ? 'bg-[#FEF0C7] border-[#D98A1C] text-[#1A0F05]'
                                : 'bg-white border-[#F0C987]/60 text-[#5B432A] hover:border-[#D98A1C]/60'
                            }`}
                          >
                            <span>{t.name}</span>
                            <span className="font-bold text-[#7C4304]">
                              +Rs. {t.prices[selectedSize]}
                            </span>
                          </button>
                        )
                      })}
                    </div>
                  )}

                  <div className="space-y-1.5">
                    <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#8C6A3E]">
                      Signature Dips
                    </p>
                    {SPECIAL_SAUCES.map((s) => {
                      const checked = selectedSauces.includes(s.id)
                      return (
                        <button
                          key={s.id}
                          type="button"
                          onClick={() => toggleSauce(s.id)}
                          className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-[11.5px] font-semibold border transition-all cursor-pointer ${
                            checked
                              ? 'bg-[#FEF0C7] border-[#D98A1C] text-[#1A0F05]'
                              : 'bg-white border-[#F0C987]/60 text-[#5B432A] hover:border-[#D98A1C]/60'
                          }`}
                        >
                          <span>{s.name.replace('Épizza ', '')}</span>
                          <span className="font-bold text-[#7C4304]">+Rs. {s.price}</span>
                        </button>
                      )
                    })}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Price + Add to Cart */}
        <div className="mt-auto pt-5 flex items-center justify-between gap-3">
          <div>
            {originalPrice && (
              <span className="block text-[11px] text-[#9C7B4F] line-through leading-none mb-1">
                Rs. {originalPrice.toLocaleString('en-US')}
              </span>
            )}
            <p className="font-display text-[19px] font-extrabold tracking-tight text-[#1A0F05] leading-none">
              Rs. {finalPrice.toLocaleString('en-US')}
            </p>
          </div>

          <button
            type="button"
            onClick={handleAdd}
            className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-bold transition-all duration-300 active:scale-[0.94] hover:scale-[1.03] cursor-pointer ${
              justAdded
                ? 'bg-[#1F6F54] text-white shadow-[0_8px_18px_-6px_rgba(31,111,84,0.45)]'
                : 'bg-[#DC1E28] hover:bg-[#B8161F] text-white shadow-[0_10px_25px_rgba(220,30,40,0.3)]'
            }`}
          >
            {justAdded ? (
              <>
                <Check className="w-3.5 h-3.5" strokeWidth={2.6} />
                <span>Added</span>
              </>
            ) : (
              <>
                <Plus className="w-3.5 h-3.5" strokeWidth={2.6} />
                <span>Add to Cart</span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  )
}
