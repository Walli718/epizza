import { useState, useEffect, useMemo, useCallback } from 'react'
import {
  Sparkles,
  ShoppingBag,
  ArrowRight,
  MapPin,
  MessageCircle,
  Truck,
  CheckCircle2,
  X,
} from 'lucide-react'
import AuthGate, { loadSession, clearSession } from './components/AuthGate'
import EpizzaHeader from './components/EpizzaHeader'
import CategoryBar from './components/CategoryBar'
import MenuCard from './components/MenuCard'
import ItemCustomizationModal from './components/ItemCustomizationModal'
import AboutView from './components/AboutView'
import CartPanel from './components/CartPanel'
import CheckoutModal from './components/CheckoutModal'
import { STORE_INFO, CATEGORIES, MENU_ITEMS } from './data/epizzaMenu'

const CART_STORAGE_KEY = 'epizza_cart_v1'

function loadCart() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

export default function App() {
  const [user, setUser] = useState(loadSession)
  const [activeView, setActiveView] = useState('menu')
  const [activeCategory, setActiveCategory] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [cart, setCart] = useState(loadCart)
  const [selectedItem, setSelectedItem] = useState(null)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [checkoutOpen, setCheckoutOpen] = useState(false)
  const [toast, setToast] = useState(null)

  const notify = useCallback((msg) => setToast(msg), [])

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart))
    } catch {
      // ignore storage errors
    }
  }, [cart])

  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => setToast(null), 2800)
    return () => clearTimeout(timer)
  }, [toast])

  useEffect(() => {
    if (!drawerOpen) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setDrawerOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
    }
  }, [drawerOpen])

  const cartSummary = useMemo(() => {
    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0)
    const subtotal = cart.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0)
    const hasBundleDiscount = totalCount >= STORE_INFO.bundleMinQty
    const discount = hasBundleDiscount
      ? Math.round(subtotal * STORE_INFO.bundleDiscountRate)
      : 0
    const total = Math.max(0, subtotal - discount)
    return { totalCount, subtotal, discount, total, hasBundleDiscount }
  }, [cart])

  const handleAuthenticated = (session) => {
    setUser(session)
    setActiveView('menu')
    window.scrollTo({ top: 0, behavior: 'smooth' })
    notify(
      session.isGuest
        ? 'Welcome! Browsing as Guest.'
        : `Welcome, ${session.name.split(' ')[0]}!`
    )
  }

  const handleLogout = () => {
    clearSession()
    setUser(null)
    setActiveView('menu')
    setSelectedItem(null)
    setDrawerOpen(false)
    setCheckoutOpen(false)
    window.scrollTo({ top: 0 })
  }

  const handleChangeView = (view) => {
    setActiveView(view)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleAddToCart = (newItem) => {
    const qtyToAdd = newItem.quantity && newItem.quantity > 0 ? newItem.quantity : 1
    setCart((prev) => {
      const existing = prev.find((i) => i.cartKey === newItem.cartKey)
      if (existing) {
        return prev.map((i) =>
          i.cartKey === newItem.cartKey
            ? { ...i, quantity: i.quantity + qtyToAdd }
            : i
        )
      }
      return [...prev, { ...newItem, quantity: qtyToAdd }]
    })
    const label = newItem.optionLabel ? ` (${newItem.optionLabel})` : ''
    const qtyPrefix = qtyToAdd > 1 ? `${qtyToAdd}× ` : ''
    notify(`Added ${qtyPrefix}${newItem.name}${label}`)
  }

  const handleUpdateQty = (cartKey, nextQty) => {
    if (nextQty <= 0) {
      setCart((prev) => prev.filter((i) => i.cartKey !== cartKey))
      return
    }
    setCart((prev) =>
      prev.map((i) => (i.cartKey === cartKey ? { ...i, quantity: nextQty } : i))
    )
  }

  const handleRemove = (cartKey) => {
    setCart((prev) => prev.filter((i) => i.cartKey !== cartKey))
  }

  const handleClear = () => {
    setCart([])
    notify('Basket cleared')
  }

  const handleOpenCheckout = () => {
    setDrawerOpen(false)
    setCheckoutOpen(true)
  }

  const handleOrderConfirmed = () => {
    setCart([])
  }

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return MENU_ITEMS.filter((item) => {
      const matchCat = activeCategory === 'all' || item.category === activeCategory
      const matchQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      return matchCat && matchQuery
    })
  }, [activeCategory, searchQuery])

  const groupedSections = useMemo(() => {
    if (activeCategory !== 'all') {
      const catObj = CATEGORIES.find((c) => c.id === activeCategory)
      return [{ id: activeCategory, label: catObj?.label || 'Menu', items: filteredItems }]
    }
    return CATEGORIES.filter((c) => c.id !== 'all')
      .map((cat) => ({
        id: cat.id,
        label: cat.label,
        items: filteredItems.filter((item) => item.category === cat.id),
      }))
      .filter((group) => group.items.length > 0)
  }, [activeCategory, filteredItems])

  const handleResetHome = () => {
    setActiveView('menu')
    setActiveCategory('all')
    setSearchQuery('')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // Entry Screen Gate: Opens FIRST before the main menu when not logged in
  if (!user) {
    return <AuthGate onAuthenticated={handleAuthenticated} />
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#FFF4DF] text-[#1A0F05]">
      <EpizzaHeader
        activeView={activeView}
        onChangeView={handleChangeView}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        cartCount={cartSummary.totalCount}
        onOpenCart={() => setDrawerOpen(true)}
        user={user}
        onLogout={handleLogout}
        onResetHome={handleResetHome}
      />

      {activeView === 'about' ? (
        <AboutView onOrderNow={() => handleChangeView('menu')} />
      ) : (
        <>
          {/* Flyer-Style Golden Amber Hero Section */}
          <section className="relative py-10 sm:py-14 bg-gradient-to-br from-[#F0A830] via-[#D98A1C] to-[#8C4E08] overflow-hidden border-b border-[#1A0F05]/15">
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'radial-gradient(ellipse 75% 80% at 88% 85%, rgba(26,15,5,0.48) 0%, rgba(26,15,5,0.16) 45%, transparent 75%)',
              }}
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#1A0F05]/25 to-transparent" />

            <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
                <div className="max-w-2xl">
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1A0F05] text-[#F5B841] border border-[#F5B841]/35 text-[11.5px] font-bold uppercase tracking-wider shadow-lg mb-5">
                    <Sparkles className="w-3.5 h-3.5 text-[#F5B841]" />
                    <span>Make Your Own Deal • Auto 15% OFF on 3+ items</span>
                  </div>

                  <h1 className="font-editorial text-3xl sm:text-5xl lg:text-[54px] font-semibold tracking-[-0.02em] text-[#1A0F05] leading-[1.08] drop-shadow-[0_2px_10px_rgba(255,244,223,0.2)]">
                    Artisan dough, bold{' '}
                    <em className="italic font-semibold text-white drop-shadow-[0_4px_18px_rgba(26,15,5,0.38)]">
                      Rawalpindi
                    </em>{' '}
                    flavours.
                  </h1>

                  <p className="mt-4 text-sm sm:text-base text-[#1A0F05]/85 font-medium leading-relaxed max-w-xl">
                    Tap any pizza, deal, burger, or side to customize sizes, crusts, toppings &amp;
                    signature dips — baked hot and delivered free within 5km of Mehrabadi.
                  </p>

                  <div className="mt-6 flex flex-wrap items-center gap-3 text-xs font-bold">
                    <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#1A0F05] text-[#F5B841] border border-[#F5B841]/30 shadow-sm">
                      <Truck className="w-3.5 h-3.5 text-[#F5B841]" />
                      {STORE_INFO.deliveryRadius}
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/95 text-[#1A0F05] shadow-sm">
                      <MapPin className="w-3.5 h-3.5 text-[#DC1E28]" />
                      {STORE_INFO.shortAddress}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={() => setActiveCategory('dhamaka')}
                    className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#DC1E28] hover:bg-[#B8161F] text-white text-sm font-bold shadow-[0_10px_25px_rgba(220,30,40,0.38)] active:scale-[0.97] transition-all cursor-pointer"
                  >
                    <span>Explore Dhamaka Deals</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                  </button>
                  <a
                    href={`https://wa.me/${STORE_INFO.whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-[#1A0F05] hover:bg-[#2B1B0C] text-[#FFF4DF] border border-[#F5B841]/40 text-sm font-bold shadow-lg transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-[#F5B841]" />
                    <span>WhatsApp Order</span>
                  </a>
                </div>
              </div>
            </div>
          </section>

          <CategoryBar activeCategory={activeCategory} onSelectCategory={setActiveCategory} />

          {/* Main Content + Sticky Cart Sidebar */}
          <main className="flex-1 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14 pb-28 lg:pb-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Menu Sections */}
              <div className="lg:col-span-8 xl:col-span-9 space-y-14">
                {groupedSections.length === 0 ? (
                  <div className="p-14 rounded-3xl bg-white border border-[#F0C987]/70 text-center shadow-[0_12px_32px_-12px_rgba(140,78,8,0.12)]">
                    <p className="font-editorial text-2xl font-medium text-[#1A0F05]">
                      Nothing matches &ldquo;{searchQuery}&rdquo;
                    </p>
                    <p className="mt-2 text-sm text-[#5B432A]">
                      Try searching for Chicken Tikka, Crown Crust, Dhamaka, or Folded Beast.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSearchQuery('')
                        setActiveCategory('all')
                      }}
                      className="mt-5 px-6 py-2.5 rounded-full bg-[#DC1E28] text-white text-xs font-bold cursor-pointer"
                    >
                      View Full Menu
                    </button>
                  </div>
                ) : (
                  groupedSections.map((section) => (
                    <section key={section.id} className="space-y-6">
                      <div className="flex items-baseline justify-between gap-4 border-b border-[#E5B869]/55 pb-3.5">
                        <h2 className="font-editorial text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[#1A0F05] flex items-center gap-3">
                          <span className="w-1.5 h-7 rounded-full bg-[#DC1E28] inline-block" />
                          {section.label}
                        </h2>
                        <span className="px-3 py-1 rounded-full bg-[#FEF0C7] border border-[#E5B869]/60 text-[11px] font-bold text-[#7C4304] whitespace-nowrap">
                          {section.items.length}{' '}
                          {section.items.length === 1 ? 'selection' : 'selections'}
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 lg:gap-7">
                        {section.items.map((item) => (
                          <MenuCard
                            key={item.id}
                            item={item}
                            onSelect={setSelectedItem}
                          />
                        ))}
                      </div>
                    </section>
                  ))
                )}
              </div>

              {/* Sticky Desktop Cart Sidebar */}
              <aside className="hidden lg:block lg:col-span-4 xl:col-span-3 sticky top-[178px]">
                <CartPanel
                  items={cart}
                  {...cartSummary}
                  onUpdateQty={handleUpdateQty}
                  onRemove={handleRemove}
                  onClear={handleClear}
                  onCheckout={handleOpenCheckout}
                />
              </aside>
            </div>
          </main>
        </>
      )}

      {/* Deep Roasted Espresso Footer */}
      <footer className="bg-[#1A0F05] text-[#FFF4DF] border-t-2 border-[#D98A1C]/60 mt-auto mb-20 md:mb-0">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <span className="font-brand text-3xl text-[#DC1E28] inline-block -rotate-2 drop-shadow-[0_2px_10px_rgba(220,30,40,0.3)]">
              Épizza
            </span>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#F5B841] font-semibold mt-1">
              {STORE_INFO.tagline}
            </p>
            <p className="text-xs text-[#FFF4DF]/75 mt-2">{STORE_INFO.address}</p>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-xs font-semibold">
            <button
              type="button"
              onClick={() => handleChangeView('menu')}
              className="px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-[#FFF4DF] transition-colors cursor-pointer"
            >
              Menu
            </button>
            <button
              type="button"
              onClick={() => handleChangeView('about')}
              className="px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-[#FFF4DF] transition-colors cursor-pointer"
            >
              About Us
            </button>
            <span className="px-3 py-1.5 rounded-full bg-white/10 text-[#F5B841] border border-[#F5B841]/30">
              {STORE_INFO.deliveryRadius}
            </span>
            <a
              href={`https://wa.me/${STORE_INFO.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-1.5 rounded-full bg-[#DC1E28] hover:bg-[#B8161F] text-white transition-colors"
            >
              WhatsApp: {STORE_INFO.phoneDisplay}
            </a>
          </div>
        </div>
      </footer>

      {/* Mobile Sticky Bottom Floating Cart Bar */}
      <div className="md:hidden fixed bottom-3 inset-x-3 z-30 animate-slide-up-bar">
        <button
          type="button"
          onClick={() => setDrawerOpen(true)}
          className="w-full px-5 py-3.5 rounded-full bg-[#DC1E28] hover:bg-[#B8161F] text-white shadow-[0_14px_30px_rgba(220,30,40,0.38)] flex items-center justify-between gap-3 active:scale-[0.98] transition-all cursor-pointer"
        >
          <span className="flex items-center gap-3">
            <span className="relative inline-flex items-center justify-center w-8 h-8 rounded-full bg-white/15">
              <ShoppingBag className="w-4 h-4" />
              <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#1A0F05] text-[#F5B841] text-[10px] font-bold flex items-center justify-center">
                {cartSummary.totalCount}
              </span>
            </span>
            <span className="text-left leading-tight">
              <span className="block text-xs font-semibold">
                {cartSummary.totalCount === 0
                  ? 'View Your Basket'
                  : `${cartSummary.totalCount} ${
                      cartSummary.totalCount === 1 ? 'item' : 'items'
                    }`}
              </span>
              {cartSummary.hasBundleDiscount && (
                <span className="block text-[10px] font-medium text-[#FEF3C7]">
                  15% OFF applied
                </span>
              )}
            </span>
          </span>

          <span className="font-display text-sm font-bold flex items-center gap-1.5">
            Rs. {cartSummary.total.toLocaleString('en-US')}
            <ArrowRight className="w-4 h-4" />
          </span>
        </button>
      </div>

      {/* Item Customization Modal */}
      <ItemCustomizationModal
        item={selectedItem}
        isOpen={Boolean(selectedItem)}
        onClose={() => setSelectedItem(null)}
        onAddToCart={handleAddToCart}
      />

      {/* Slide-Over Cart Drawer */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-[#1A0F05]/45 backdrop-blur-sm"
          onClick={() => setDrawerOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Shopping cart"
        >
          <div
            className="w-full max-w-md h-full bg-[#FFF7E6] shadow-[0_0_60px_rgba(26,15,5,0.45)] animate-slide-in-right"
            onClick={(e) => e.stopPropagation()}
          >
            <CartPanel
              items={cart}
              {...cartSummary}
              onUpdateQty={handleUpdateQty}
              onRemove={handleRemove}
              onClear={handleClear}
              onCheckout={handleOpenCheckout}
              onClose={() => setDrawerOpen(false)}
              isDrawer
            />
          </div>
        </div>
      )}

      <CheckoutModal
        isOpen={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
        items={cart}
        {...cartSummary}
        user={user}
        onOrderConfirmed={handleOrderConfirmed}
      />

      {toast && (
        <div className="fixed top-28 right-5 z-50 max-w-xs flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#1A0F05] text-white border border-[#F5B841]/30 shadow-[0_14px_30px_-8px_rgba(26,15,5,0.45)] animate-pop-in">
          <CheckCircle2 className="w-4 h-4 text-[#F5B841] shrink-0" />
          <p className="text-xs font-medium">{toast}</p>
          <button
            type="button"
            onClick={() => setToast(null)}
            aria-label="Dismiss"
            className="text-neutral-400 hover:text-white cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </div>
  )
}
