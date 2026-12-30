import { motion } from 'framer-motion'
import {
  Search,
  MapPin,
  ShoppingBag,
  User,
  LogOut,
  X,
  Truck,
  UtensilsCrossed,
  Info,
} from 'lucide-react'
import { STORE_INFO } from '../data/epizzaMenu'

export default function EpizzaHeader({
  activeView,
  onChangeView,
  searchQuery,
  onSearchChange,
  cartCount,
  onOpenCart,
  user,
  onLogout,
  onResetHome,
}) {
  const firstName = user?.name ? user.name.trim().split(' ')[0] : 'Guest'

  const handleSearchInput = (value) => {
    onSearchChange(value)
    if (value.trim() && activeView !== 'menu') {
      onChangeView('menu')
    }
  }

  return (
    <header className="sticky top-0 z-40 w-full frosted-cream border-b border-[#E5B869]/45 shadow-[0_6px_22px_-14px_rgba(140,78,8,0.2)]">
      {/* Dark espresso delivery strip */}
      <div className="bg-[#1A0F05] border-b border-[#F5B841]/20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-8 flex items-center justify-between gap-3 text-[11px] font-medium text-[#FFF4DF]/85">
          <div className="flex items-center gap-2 truncate">
            <Truck className="w-3.5 h-3.5 text-[#F5B841] shrink-0" />
            <span className="font-bold text-[#F5B841]">{STORE_INFO.deliveryRadius}</span>
            <span className="hidden sm:inline text-[#F5B841]/40">•</span>
            <span className="hidden sm:inline-flex items-center gap-1 truncate">
              <MapPin className="w-3 h-3 shrink-0 text-[#DC1E28]" />
              {STORE_INFO.shortAddress}
            </span>
          </div>
          <a
            href={`tel:${STORE_INFO.phoneDisplay.replace(/\s+/g, '')}`}
            className="shrink-0 font-bold text-[#F5B841] hover:text-white transition-colors"
          >
            {STORE_INFO.phoneDisplay}
          </a>
        </div>
      </div>

      {/* Main sticky bar */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap lg:flex-nowrap items-center justify-between gap-3 lg:gap-5">
        {/* Logo + Nav Links */}
        <div className="flex items-center gap-4 sm:gap-6 shrink-0">
          <button
            type="button"
            onClick={onResetHome}
            className="flex flex-col items-start text-left cursor-pointer group shrink-0"
            aria-label="Épizza Home"
          >
            <span className="font-brand text-3xl sm:text-[34px] leading-none text-[#DC1E28] -rotate-2 group-hover:rotate-0 transition-transform duration-300">
              Épizza
            </span>
            <span className="mt-0.5 text-[9px] font-semibold uppercase tracking-[0.2em] text-[#5B432A] hidden sm:block">
              {STORE_INFO.tagline}
            </span>
          </button>

          {/* Menu / About Nav Pills */}
          <nav
            aria-label="Primary navigation"
            className="inline-flex items-center p-1 rounded-full bg-white/85 border border-[#F0C987]/80 shadow-sm"
          >
            {[
              { id: 'menu', label: 'Menu', Icon: UtensilsCrossed },
              { id: 'about', label: 'About', Icon: Info },
            ].map(({ id, label, Icon }) => {
              const active = activeView === id
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => onChangeView(id)}
                  className={`relative inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                    active ? 'text-white' : 'text-[#5B432A] hover:text-[#1A0F05]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="headerNavPill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#1A0F05]"
                    />
                  )}
                  <Icon
                    className={`relative z-10 w-3.5 h-3.5 hidden sm:inline ${
                      active ? 'text-[#F5B841]' : 'text-[#D98A1C]'
                    }`}
                  />
                  <span className="relative z-10">{label}</span>
                </button>
              )
            })}
          </nav>
        </div>

        {/* Live Search Bar */}
        <div className="order-3 lg:order-2 w-full lg:flex-1 lg:max-w-md relative">
          <Search className="w-4 h-4 text-[#8C6A3E] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => handleSearchInput(e.target.value)}
            placeholder="Search flavours, deals, sides..."
            aria-label="Search menu"
            className="w-full h-10 pl-10 pr-9 rounded-full bg-white border border-[#F0C987]/80 text-sm text-[#1A0F05] placeholder:text-[#8C6A3E]/80 shadow-[0_4px_14px_-6px_rgba(140,78,8,0.12)] focus:outline-none focus:border-[#D98A1C] focus:ring-3 focus:ring-[#F0A830]/20 transition-all"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-full text-[#7C4304] hover:bg-[#FEF0C7] cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Right Controls: Greeting + Logout + Cart */}
        <div className="order-2 lg:order-3 flex items-center gap-2 shrink-0">
          <div className="inline-flex items-center gap-2 pl-2.5 pr-1.5 py-1 rounded-full bg-white border border-[#F0C987]/80 shadow-[0_4px_12px_-6px_rgba(140,78,8,0.14)]">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1A0F05]">
              <User className="w-3.5 h-3.5 text-[#DC1E28] shrink-0" />
              <span className="hidden sm:inline max-w-[96px] truncate">
                Hi, {firstName}
              </span>
            </span>
            <button
              type="button"
              onClick={onLogout}
              title="Logout"
              aria-label="Logout"
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FEF0C7] hover:bg-[#1A0F05] text-[#7C4304] hover:text-[#F5B841] text-[11px] font-bold transition-colors cursor-pointer"
            >
              <LogOut className="w-3 h-3" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>

          <button
            type="button"
            onClick={onOpenCart}
            className="relative inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-full bg-[#DC1E28] hover:bg-[#B8161F] active:scale-[0.97] text-white text-xs sm:text-sm font-bold shadow-[0_10px_25px_rgba(220,30,40,0.3)] transition-all cursor-pointer"
            aria-label={`Open cart (${cartCount} items)`}
          >
            <ShoppingBag className="w-4 h-4" />
            <span className="hidden sm:inline">Cart</span>
            <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-[#1A0F05] text-[#F5B841] text-[11px] font-bold">
              {cartCount}
            </span>
          </button>
        </div>
      </div>
    </header>
  )
}
