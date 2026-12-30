import { useState, useEffect, useMemo } from 'react'
import { X, Plus, Minus, Check, ShoppingBag, Sparkles, MessageSquareText } from 'lucide-react'
import FoodVisual from './FoodVisual'
import {
  EXTRA_TOPPINGS,
  SPECIAL_SAUCES,
  PIZZA_SIZES,
  CLASSIC_FLAVOURS,
  ELEGANCE_FLAVOURS,
  CRUST_OPTIONS,
  DRINK_OPTIONS,
} from '../data/epizzaMenu'

function getDefaultCrust(item) {
  if (item?.id === 'crown-crust') return 'crown'
  if (item?.category === 'stuffed') return 'stuffed'
  return 'regular'
}

export default function ItemCustomizationModal({ item, isOpen, onClose, onAddToCart }) {
  const [selectedSize, setSelectedSize] = useState('Regular')
  const [selectedCrust, setSelectedCrust] = useState('regular')
  const [selectedToppings, setSelectedToppings] = useState([])
  const [selectedSauces, setSelectedSauces] = useState([])
  const [dealFlavour, setDealFlavour] = useState('classic')
  const [pizzaFlavour1, setPizzaFlavour1] = useState(CLASSIC_FLAVOURS[0])
  const [pizzaFlavour2, setPizzaFlavour2] = useState(CLASSIC_FLAVOURS[1])
  const [selectedDrink, setSelectedDrink] = useState(DRINK_OPTIONS[0])
  const [selectedVariant, setSelectedVariant] = useState('')
  const [specialInstructions, setSpecialInstructions] = useState('')
  const [quantity, setQuantity] = useState(1)

  useEffect(() => {
    if (!item || !isOpen) return
    setSelectedSize('Regular')
    setSelectedCrust(getDefaultCrust(item))
    setSelectedToppings([])
    setSelectedSauces([])
    setDealFlavour('classic')
    setPizzaFlavour1(CLASSIC_FLAVOURS[0])
    setPizzaFlavour2(CLASSIC_FLAVOURS[1])
    setSelectedDrink(DRINK_OPTIONS[0])
    setSelectedVariant(item.variants ? Object.keys(item.variants)[0] : '')
    setSpecialInstructions('')
    setQuantity(1)
  }, [item, isOpen])

  useEffect(() => {
    if (!isOpen) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
    }
  }, [isOpen, onClose])

  const hasDrinkInDeal = useMemo(() => {
    if (!item || item.type !== 'deal') return false
    return /drink|ltr|345\s*ml/i.test(item.description || '')
  }, [item])

  if (!isOpen || !item) return null

  const isPizza = item.type === 'pizza'
  const isDeal = item.type === 'deal'
  const isVariant = item.type === 'variant'
  const showSauces = item.category !== 'desserts'
  const includedCrustId = getDefaultCrust(item)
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

  const getCrustAddonPrice = (crustId, size) => {
    const crust = CRUST_OPTIONS.find((c) => c.id === crustId)
    if (!crust) return 0
    if (crustId === includedCrustId) return 0
    if (includedCrustId === 'stuffed' && crustId === 'regular') return 0
    if (includedCrustId === 'crown' && crustId !== 'crown') return 0
    return crust.prices[size] || 0
  }

  let basePrice = 0
  let originalPrice = null
  let optionLabel = ''

  if (isDeal) {
    basePrice = item.prices[dealFlavour]
    originalPrice = item.originalPrices?.[dealFlavour] || null
    optionLabel = dealFlavour === 'classic' ? 'Classic Flv' : 'Elegance Flv (+10%)'
  } else if (isPizza) {
    basePrice = item.sizes[selectedSize]
    optionLabel = selectedSize
  } else if (isVariant) {
    basePrice = item.variants[selectedVariant] || Object.values(item.variants)[0]
    optionLabel = selectedVariant
  } else {
    basePrice = item.price
  }

  const crustAddon = isPizza ? getCrustAddonPrice(selectedCrust, selectedSize) : 0
  const toppingsTotal = isPizza
    ? selectedToppings.reduce((sum, tid) => {
        const t = EXTRA_TOPPINGS.find((x) => x.id === tid)
        return sum + (t ? t.prices[selectedSize] : 0)
      }, 0)
    : 0

  const saucesTotal = showSauces
    ? selectedSauces.reduce((sum, sid) => {
        const s = SPECIAL_SAUCES.find((x) => x.id === sid)
        return sum + (s ? s.price : 0)
      }, 0)
    : 0

  const unitPrice = basePrice + crustAddon + toppingsTotal + saucesTotal
  const totalPrice = unitPrice * quantity

  const handleConfirmAdd = () => {
    const addons = []
    const trimmedNotes = specialInstructions.trim()

    if (isPizza) {
      const crustObj = CRUST_OPTIONS.find((c) => c.id === selectedCrust)
      if (crustObj && (selectedCrust !== 'regular' || includedCrustId !== 'regular')) {
        addons.push(crustObj.name)
      }
      selectedToppings.forEach((tid) => {
        const t = EXTRA_TOPPINGS.find((x) => x.id === tid)
        if (t) addons.push(`+${t.name}`)
      })
    }

    if (isDeal) {
      if (item.pizzaCount === 1) {
        addons.push(`Flavour: ${pizzaFlavour1}`)
      } else if (item.pizzaCount === 2) {
        addons.push(`P1: ${pizzaFlavour1}`, `P2: ${pizzaFlavour2}`)
      }
      if (hasDrinkInDeal) {
        addons.push(`Drink: ${selectedDrink}`)
      }
    }

    if (showSauces) {
      selectedSauces.forEach((sid) => {
        const s = SPECIAL_SAUCES.find((x) => x.id === sid)
        if (s) addons.push(`+${s.name.replace('Épizza ', '')}`)
      })
    }

    const cartKey = [
      item.id,
      optionLabel,
      isPizza ? selectedCrust : '',
      isDeal && item.pizzaCount >= 1 ? pizzaFlavour1 : '',
      isDeal && item.pizzaCount === 2 ? pizzaFlavour2 : '',
      isDeal && hasDrinkInDeal ? selectedDrink : '',
      ...[...selectedToppings].sort(),
      ...[...selectedSauces].sort(),
      trimmedNotes.toLowerCase(),
    ].join('|')

    onAddToCart({
      cartKey,
      id: item.id,
      name: item.name,
      optionLabel,
      addons,
      notes: trimmedNotes,
      unitPrice,
      quantity,
      visual: item.visual,
      category: item.category,
    })

    onClose()
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4 bg-[#1A0F05]/55 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="customize-modal-title"
    >
      <div
        className="w-full sm:max-w-xl max-h-[92vh] sm:max-h-[90vh] flex flex-col rounded-t-3xl sm:rounded-3xl bg-white border border-[#F0C987]/80 shadow-[0_32px_70px_-18px_rgba(26,15,5,0.45)] overflow-hidden animate-pop-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto">
          {/* Top Visual Hero with Floating Close */}
          <div className="relative bg-[#FFF7E6] border-b border-[#F0C987]/50">
            <FoodVisual visual={item.visual} badge={item.badge} />
            <button
              type="button"
              onClick={onClose}
              aria-label="Close customization modal"
              className="absolute top-5 right-5 z-20 w-9 h-9 rounded-full bg-white/95 hover:bg-[#1A0F05] text-[#1A0F05] hover:text-[#F5B841] border border-[#F0C987] flex items-center justify-center shadow-lg transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-5 sm:p-7 space-y-6">
            {/* Title & Description */}
            <div>
              <div className="flex items-start justify-between gap-3">
                <h2
                  id="customize-modal-title"
                  className="font-editorial text-2xl sm:text-[26px] font-semibold text-[#1A0F05] leading-snug"
                >
                  {item.name}
                </h2>
                <div className="text-right shrink-0">
                  {originalPrice && (
                    <span className="block text-xs text-[#9C7B4F] line-through leading-none mb-1">
                      Rs. {originalPrice.toLocaleString('en-US')}
                    </span>
                  )}
                  <span className="font-display text-lg font-extrabold text-[#DC1E28]">
                    Rs. {unitPrice.toLocaleString('en-US')}
                  </span>
                </div>
              </div>
              <p className="mt-2 text-sm text-[#5B432A] leading-relaxed">
                {item.description}
              </p>
            </div>

            {/* PIZZA: Size Selector */}
            {isPizza && (
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#1A0F05]">
                    Choose Size
                  </h3>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#FEF0C7] text-[#7C4304] text-[10.5px] font-bold">
                    Required
                  </span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {PIZZA_SIZES.map((sz) => {
                    const active = selectedSize === sz
                    return (
                      <button
                        key={sz}
                        type="button"
                        onClick={() => setSelectedSize(sz)}
                        className={`p-3 rounded-2xl border text-center transition-all cursor-pointer ${
                          active
                            ? 'bg-[#DC1E28] border-[#DC1E28] text-white shadow-[0_8px_18px_-6px_rgba(220,30,40,0.45)]'
                            : 'bg-[#FFF9ED] border-[#F0C987] text-[#1A0F05] hover:border-[#D98A1C]'
                        }`}
                      >
                        <span className="block text-xs font-bold">{sz}</span>
                        <span
                          className={`block text-[11px] mt-0.5 font-semibold ${
                            active ? 'text-[#FEF3C7]' : 'text-[#7C4304]'
                          }`}
                        >
                          Rs. {item.sizes[sz].toLocaleString('en-US')}
                        </span>
                      </button>
                    )
                  })}
                </div>
              </div>
            )}

            {/* PIZZA: Crust Selector */}
            {isPizza && (
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#1A0F05]">
                    Crust Option
                  </h3>
                  <span className="text-[11px] font-semibold text-[#7C4304]">
                    Pick your edge
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {CRUST_OPTIONS.map((crust) => {
                    const active = selectedCrust === crust.id
                    const addon = getCrustAddonPrice(crust.id, selectedSize)
                    return (
                      <button
                        key={crust.id}
                        type="button"
                        onClick={() => setSelectedCrust(crust.id)}
                        className={`p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                          active
                            ? 'bg-[#1A0F05] border-[#1A0F05] text-[#FFF4DF] shadow-md'
                            : 'bg-[#FFF9ED] border-[#F0C987] text-[#1A0F05] hover:border-[#D98A1C]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-1">
                          <span className="text-xs font-bold">{crust.short}</span>
                          <span
                            className={`text-[10.5px] font-bold ${
                              active ? 'text-[#F5B841]' : 'text-[#7C4304]'
                            }`}
                          >
                            {addon > 0 ? `+Rs. ${addon}` : 'Included'}
                          </span>
                        </div>
                        <p
                          className={`mt-1 text-[10.5px] leading-snug ${
                            active ? 'text-[#FFF4DF]/75' : 'text-[#5B432A]'
                          }`}
                        >
                          {crust.description}
                        </p>
                      </button>
                    )
                  })}
                </div>
              </div>
            )}

            {/* DEAL: Classic vs Elegance (+10%) + Flavour & Drink Selectors */}
            {isDeal && (
              <div className="space-y-4">
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#1A0F05]">
                      Flavour Tier
                    </h3>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#FEF0C7] text-[#7C4304] text-[10.5px] font-bold">
                      Required
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => handleDealTierChange('classic')}
                      className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                        dealFlavour === 'classic'
                          ? 'bg-[#DC1E28] border-[#DC1E28] text-white shadow-[0_8px_18px_-6px_rgba(220,30,40,0.45)]'
                          : 'bg-[#FFF9ED] border-[#F0C987] text-[#1A0F05] hover:border-[#D98A1C]'
                      }`}
                    >
                      <span className="block text-xs font-bold">Classic Flv</span>
                      <span
                        className={`block text-[11px] font-semibold mt-0.5 ${
                          dealFlavour === 'classic' ? 'text-[#FEF3C7]' : 'text-[#7C4304]'
                        }`}
                      >
                        Rs. {item.prices.classic.toLocaleString('en-US')}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDealTierChange('elegance')}
                      className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                        dealFlavour === 'elegance'
                          ? 'bg-[#1A0F05] border-[#1A0F05] text-[#F5B841] shadow-md'
                          : 'bg-[#FFF9ED] border-[#F0C987] text-[#1A0F05] hover:border-[#D98A1C]'
                      }`}
                    >
                      <span className="block text-xs font-bold">Elegance Flv (+10%)</span>
                      <span
                        className={`block text-[11px] font-semibold mt-0.5 ${
                          dealFlavour === 'elegance' ? 'text-[#FFF4DF]/90' : 'text-[#7C4304]'
                        }`}
                      >
                        Rs. {item.prices.elegance.toLocaleString('en-US')}
                      </span>
                    </button>
                  </div>
                </div>

                {item.pizzaCount >= 1 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label
                        htmlFor="modal-flv-1"
                        className="block text-[11px] font-bold uppercase tracking-wider text-[#7C4304] mb-1.5"
                      >
                        {item.pizzaCount === 2 ? 'Pizza 1 Flavour' : 'Select Pizza Flavour'}
                      </label>
                      <select
                        id="modal-flv-1"
                        value={pizzaFlavour1}
                        onChange={(e) => setPizzaFlavour1(e.target.value)}
                        className="w-full h-10 px-3 rounded-xl bg-[#FFF9ED] border border-[#F0C987] text-xs font-semibold text-[#1A0F05] focus:outline-none focus:border-[#D98A1C] focus:ring-2 focus:ring-[#F0A830]/20 cursor-pointer"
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
                          htmlFor="modal-flv-2"
                          className="block text-[11px] font-bold uppercase tracking-wider text-[#7C4304] mb-1.5"
                        >
                          Pizza 2 Flavour
                        </label>
                        <select
                          id="modal-flv-2"
                          value={pizzaFlavour2}
                          onChange={(e) => setPizzaFlavour2(e.target.value)}
                          className="w-full h-10 px-3 rounded-xl bg-[#FFF9ED] border border-[#F0C987] text-xs font-semibold text-[#1A0F05] focus:outline-none focus:border-[#D98A1C] focus:ring-2 focus:ring-[#F0A830]/20 cursor-pointer"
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
                )}

                {hasDrinkInDeal && (
                  <div className="space-y-2">
                    <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#1A0F05]">
                      Choose Cold Drink
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {DRINK_OPTIONS.map((drink) => {
                        const active = selectedDrink === drink
                        return (
                          <button
                            key={drink}
                            type="button"
                            onClick={() => setSelectedDrink(drink)}
                            className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition-all cursor-pointer ${
                              active
                                ? 'bg-[#1A0F05] border-[#1A0F05] text-[#F5B841]'
                                : 'bg-[#FFF9ED] border-[#F0C987] text-[#5B432A] hover:border-[#D98A1C]'
                            }`}
                          >
                            {drink}
                          </button>
                        )
                      })}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* VARIANTS: Single/Double, Spice Level, Size */}
            {isVariant && (
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#1A0F05]">
                    {item.variantLabel || 'Select Option'}
                  </h3>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#FEF0C7] text-[#7C4304] text-[10.5px] font-bold">
                    Required
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {Object.entries(item.variants).map(([label, price]) => {
                    const active = selectedVariant === label
                    return (
                      <button
                        key={label}
                        type="button"
                        onClick={() => setSelectedVariant(label)}
                        className={`px-4 py-2.5 rounded-2xl border text-xs font-bold transition-all cursor-pointer ${
                          active
                            ? 'bg-[#DC1E28] border-[#DC1E28] text-white shadow-[0_8px_18px_-6px_rgba(220,30,40,0.45)]'
                            : 'bg-[#FFF9ED] border-[#F0C987] text-[#1A0F05] hover:border-[#D98A1C]'
                        }`}
                      >
                        {label}{' '}
                        <span className={active ? 'text-[#FEF3C7]' : 'text-[#7C4304]'}>
                          • Rs. {price.toLocaleString('en-US')}
                        </span>
                      </button>
                    )
                  })}
                </div>
              </div>
            )}

            {/* PIZZA: Extra Toppings Checkboxes (scaled by size) */}
            {isPizza && (
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#1A0F05]">
                    Extra Toppings ({selectedSize})
                  </h3>
                  <span className="text-[11px] font-semibold text-[#7C4304]">Optional</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {EXTRA_TOPPINGS.map((t) => {
                    const checked = selectedToppings.includes(t.id)
                    return (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => toggleTopping(t.id)}
                        className={`flex items-center justify-between px-4 py-3 rounded-2xl border text-xs font-bold transition-all cursor-pointer ${
                          checked
                            ? 'bg-[#FEF0C7] border-[#D98A1C] text-[#1A0F05]'
                            : 'bg-[#FFF9ED] border-[#F0C987]/80 text-[#5B432A] hover:border-[#D98A1C]'
                        }`}
                      >
                        <span className="inline-flex items-center gap-2.5">
                          <span
                            className={`w-4 h-4 rounded-md border flex items-center justify-center transition-colors ${
                              checked
                                ? 'bg-[#DC1E28] border-[#DC1E28] text-white'
                                : 'bg-white border-[#D98A1C]/60'
                            }`}
                          >
                            {checked && <Check className="w-3 h-3" strokeWidth={3} />}
                          </span>
                          {t.name}
                        </span>
                        <span className="text-[#7C4304]">+Rs. {t.prices[selectedSize]}</span>
                      </button>
                    )
                  })}
                </div>
              </div>
            )}

            {/* SPECIAL SAUCES ADD-ONS */}
            {showSauces && (
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#1A0F05]">
                    Signature Sauce Add-ons
                  </h3>
                  <span className="text-[11px] font-semibold text-[#7C4304]">Optional</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {SPECIAL_SAUCES.map((s) => {
                    const checked = selectedSauces.includes(s.id)
                    return (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => toggleSauce(s.id)}
                        className={`flex items-center justify-between px-4 py-3 rounded-2xl border text-xs font-bold transition-all cursor-pointer ${
                          checked
                            ? 'bg-[#FEF0C7] border-[#D98A1C] text-[#1A0F05]'
                            : 'bg-[#FFF9ED] border-[#F0C987]/80 text-[#5B432A] hover:border-[#D98A1C]'
                        }`}
                      >
                        <span className="inline-flex items-center gap-2.5">
                          <span
                            className={`w-4 h-4 rounded-md border flex items-center justify-center transition-colors ${
                              checked
                                ? 'bg-[#DC1E28] border-[#DC1E28] text-white'
                                : 'bg-white border-[#D98A1C]/60'
                            }`}
                          >
                            {checked && <Check className="w-3 h-3" strokeWidth={3} />}
                          </span>
                          <span className="truncate">{s.name.replace('Épizza ', '')}</span>
                        </span>
                        <span className="text-[#7C4304] shrink-0">+Rs. {s.price}</span>
                      </button>
                    )
                  })}
                </div>
              </div>
            )}

            {/* Special Instructions */}
            <div className="space-y-2">
              <label
                htmlFor="special-instructions"
                className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#1A0F05]"
              >
                <MessageSquareText className="w-3.5 h-3.5 text-[#D98A1C]" />
                Special Instructions (Optional)
              </label>
              <textarea
                id="special-instructions"
                rows={2}
                value={specialInstructions}
                onChange={(e) => setSpecialInstructions(e.target.value)}
                placeholder="e.g. Extra crispy, well done, no olives, less spicy..."
                className="w-full px-4 py-2.5 rounded-2xl bg-[#FFF9ED] border border-[#F0C987] text-xs sm:text-sm text-[#1A0F05] placeholder:text-[#9C7B4F] focus:outline-none focus:border-[#D98A1C] focus:ring-3 focus:ring-[#F0A830]/20 resize-none"
              />
            </div>

            {/* Subtle 15% OFF Tip */}
            <div className="flex items-center gap-2 px-3.5 py-2.5 rounded-2xl bg-[#1A0F05] text-[#F5B841] text-[11px] font-bold">
              <Sparkles className="w-3.5 h-3.5 shrink-0" />
              <span>Bundle Bonus: Any 3+ items in your cart automatically unlock 15% OFF!</span>
            </div>
          </div>
        </div>

        {/* Sticky Bottom Footer: Quantity & Live Total CTA */}
        <div className="px-5 py-4 sm:px-7 bg-[#FFF7E6] border-t border-[#F0C987]/80 flex items-center justify-between gap-3 shrink-0">
          <div className="inline-flex items-center rounded-full bg-white border border-[#F0C987] p-1 shadow-sm shrink-0">
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              aria-label="Decrease quantity"
              className="w-8 h-8 rounded-full flex items-center justify-center text-[#5B432A] hover:bg-[#FEF0C7] hover:text-[#DC1E28] transition-colors cursor-pointer"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <span className="w-8 text-center text-sm font-extrabold text-[#1A0F05]">
              {quantity}
            </span>
            <button
              type="button"
              onClick={() => setQuantity((q) => q + 1)}
              aria-label="Increase quantity"
              className="w-8 h-8 rounded-full flex items-center justify-center text-[#5B432A] hover:bg-[#FEF0C7] hover:text-[#DC1E28] transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>

          <button
            type="button"
            onClick={handleConfirmAdd}
            className="flex-1 py-3.5 px-5 rounded-full bg-[#DC1E28] hover:bg-[#B8161F] text-white text-xs sm:text-sm font-bold shadow-[0_10px_25px_rgba(220,30,40,0.35)] active:scale-[0.98] transition-all inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4 shrink-0" />
            <span>Add to Cart</span>
            <span className="px-2 py-0.5 rounded-full bg-[#1A0F05]/25 text-[#FEF3C7] font-extrabold">
              Rs. {totalPrice.toLocaleString('en-US')}
            </span>
          </button>
        </div>
      </div>
    </div>
  )
}
