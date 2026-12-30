import { Search, MapPin, ShoppingBag, User, LogIn, X, Truck } from 'lucide-react'
import { STORE_INFO } from '../data/epizzaMenu'

export default function EpizzaHeader({
  searchQuery,
  onSearchChange,
  cartCount,
  onOpenCart,
  onOpenLogin,
  user,
  onResetHome,
}) {
  return (
    <header className="sticky top-0 z-40 w-full frosted-cream border-b border-[#E5B869]/40 shadow-[0_6px_22px_-14px_rgba(140,78,8,0.2)]">
      {/* Bold dark espresso top delivery strip (matches flyer black & gold) */}
      <div className="bg-[#1C1208] border-b border-[#F5B841]/20">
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
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-3.5 flex flex-wrap md:flex-nowrap items-center justify-between gap-4">
        {/* Épizza Logo */}
        <button
          type="button"
          onClick={onResetHome}
          className="flex flex-col items-start text-left cursor-pointer group shrink-0"
          aria-label="Épizza Home"
        >
          <span className="font-brand text-3xl sm:text-[34px] leading-none text-[#DC1E28] -rotate-2 group-hover:rotate-0 transition-transform duration-300">
            Épizza
          </span>
          <span className="mt-1 text-[9.5px] font-semibold uppercase tracking-[0.2em] text-[#5B432A]">
            {STORE_INFO.tagline}
          </span>
        </button>

        {/* Search Bar */}
        <div className="order-3 md:order-2 w-full md:flex-1 md:max-w-md relative">
          <Search className="w-4 h-4 text-[#8C6A3E] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search flavours, deals, sides..."
            aria-label="Search menu"
            className="w-full h-10.5 pl-11 pr-9 rounded-full bg-white border border-[#F0C987]/80 text-sm text-[#1A0F05] placeholder:text-[#8C6A3E]/80 shadow-[0_4px_14px_-6px_rgba(140,78,8,0.12)] focus:outline-none focus:border-[#D98A1C] focus:ring-3 focus:ring-[#F0A830]/20 transition-all"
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

        {/* Right Controls */}
        <div className="order-2 md:order-3 flex items-center gap-2.5 shrink-0">
          <div className="hidden xl:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FEF0C7] border border-[#E5B869] text-[11px] font-bold text-[#7C4304]">
            <Truck className="w-3.5 h-3.5 text-[#D98A1C]" />
            <span>5km Free Delivery</span>
          </div>

          <button
            type="button"
            onClick={onOpenLogin}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white hover:bg-[#FEF0C7]/70 border border-[#F0C987]/80 text-xs sm:text-sm font-semibold text-[#1A0F05] shadow-[0_4px_12px_-6px_rgba(140,78,8,0.14)] transition-all cursor-pointer"
          >
            {user ? (
              <>
                <User className="w-4 h-4 text-[#DC1E28]" />
                <span className="max-w-[90px] truncate">{user.name.split(' ')[0]}</span>
              </>
            ) : (
              <>
                <LogIn className="w-4 h-4 text-[#7C4304]" />
                <span>Login</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            className="relative inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#DC1E28] hover:bg-[#B8161F] active:scale-[0.97] text-white text-xs sm:text-sm font-bold shadow-[0_10px_25px_rgba(220,30,40,0.3)] transition-all cursor-pointer"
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
