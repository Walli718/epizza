import { motion } from 'framer-motion'
import {
  UtensilsCrossed,
  Flame,
  Users,
  Pizza,
  Crown,
  Sparkles,
  Sandwich,
  Drumstick,
  CakeSlice,
} from 'lucide-react'
import { CATEGORIES } from '../data/epizzaMenu'

const ICON_MAP = {
  UtensilsCrossed,
  Flame,
  Users,
  Pizza,
  Crown,
  Sparkles,
  Sandwich,
  Drumstick,
  CakeSlice,
}

export default function CategoryBar({ activeCategory, onSelectCategory }) {
  return (
    <nav
      aria-label="Menu categories"
      className="sticky top-[144px] sm:top-[151px] lg:top-[98px] z-30 frosted-cream border-b border-[#E5B869]/40 py-3.5"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar p-1 rounded-full bg-white/80 border border-[#F0C987]/70 shadow-[0_6px_20px_-10px_rgba(140,78,8,0.14)]">
          {CATEGORIES.map((cat) => {
            const Icon = ICON_MAP[cat.icon] || Pizza
            const active = activeCategory === cat.id
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onSelectCategory(cat.id)}
                className={`relative inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-[13px] font-semibold whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer select-none ${
                  active ? 'text-white' : 'text-[#5B432A] hover:text-[#1A0F05]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="activeEpizzaCat"
                    transition={{ type: 'spring', stiffness: 420, damping: 32, mass: 0.8 }}
                    className="absolute inset-0 rounded-full bg-[#DC1E28] shadow-[0_8px_20px_-4px_rgba(220,30,40,0.38)]"
                  />
                )}
                <Icon
                  className={`relative z-10 w-3.5 h-3.5 ${
                    active ? 'text-[#F5B841]' : 'text-[#B57B27]'
                  }`}
                />
                <span className="relative z-10">{cat.label}</span>
              </button>
            )
          })}
        </div>
      </div>
    </nav>
  )
}
