import {
  Flame,
  ShieldCheck,
  Truck,
  Sparkles,
  MapPin,
  Phone,
  MessageCircle,
  ArrowRight,
  Clock,
  Award,
} from 'lucide-react'
import { STORE_INFO, ABOUT_HIGHLIGHTS } from '../data/epizzaMenu'

const ICON_MAP = {
  Flame,
  ShieldCheck,
  Truck,
  Sparkles,
}

export default function AboutView({ onOrderNow }) {
  return (
    <div className="flex-1">
      {/* Golden-Amber Flyer Hero */}
      <section className="relative py-12 sm:py-16 bg-gradient-to-br from-[#F0A830] via-[#D98A1C] to-[#8C4E08] overflow-hidden border-b border-[#1A0F05]/15">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 75% 80% at 88% 85%, rgba(26,15,5,0.48) 0%, rgba(26,15,5,0.16) 45%, transparent 75%)',
          }}
        />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1A0F05] text-[#F5B841] border border-[#F5B841]/35 text-[11.5px] font-bold uppercase tracking-wider shadow-lg mb-5">
              <Award className="w-3.5 h-3.5" />
              <span>Our Story • {STORE_INFO.tagline}</span>
            </div>

            <h1 className="font-editorial text-3xl sm:text-5xl font-semibold tracking-[-0.02em] text-[#1A0F05] leading-[1.08]">
              Crafted with{' '}
              <em className="italic text-white drop-shadow-[0_3px_14px_rgba(26,15,5,0.38)]">
                passion
              </em>
              , baked for Rawalpindi.
            </h1>

            <p className="mt-4 text-sm sm:text-base text-[#1A0F05]/90 font-medium leading-relaxed max-w-2xl">
              From hand-stretched artisan dough to bold local spices and our signature Folded
              Beast creations, every Épizza order celebrates quality ingredients and honest craft.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onOrderNow}
                className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#DC1E28] hover:bg-[#B8161F] text-white text-sm font-bold shadow-[0_10px_25px_rgba(220,30,40,0.38)] active:scale-[0.97] transition-all cursor-pointer"
              >
                <span>Order Now</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <a
                href={`https://wa.me/${STORE_INFO.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-[#1A0F05] hover:bg-[#2B1B0C] text-[#FFF4DF] border border-[#F5B841]/40 text-sm font-bold shadow-lg transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#F5B841]" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-14">
        {/* Brand Story Section */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 bg-white rounded-3xl border border-[#F0C987]/80 p-7 sm:p-10 shadow-[0_14px_34px_-12px_rgba(140,78,8,0.16)] space-y-4">
            <span className="inline-block px-3 py-1 rounded-full bg-[#FEF0C7] border border-[#E5B869] text-[11px] font-bold uppercase tracking-wider text-[#7C4304]">
              Brand Story
            </span>
            <h2 className="font-editorial text-2xl sm:text-4xl font-semibold text-[#1A0F05] leading-tight">
              {STORE_INFO.tagline}
            </h2>
            <p className="text-sm sm:text-[15px] text-[#5B432A] leading-relaxed">
              Épizza started with a simple promise right here on Main Peshawar Road, Mehrabadi:
              serve pizza that never cuts corners. Our dough is prepared fresh daily, hand-stretched
              for a light golden crunch, and topped with rich signature sauces and 100% halal
              ingredients.
            </p>
            <p className="text-sm sm:text-[15px] text-[#5B432A] leading-relaxed">
              Whether it&apos;s our fiery Chicken Hot N Spicy, indulgent Crown &amp; Kabab Crusts,
              or the crowd-favorite Folded Beast burgers wrapped in warm pizza dough, every bite
              is crafted to deliver bold local flavours straight from our oven to your table.
            </p>
          </div>

          <div className="lg:col-span-5 bg-[#1A0F05] text-[#FFF4DF] rounded-3xl p-7 sm:p-10 border border-[#F5B841]/30 shadow-xl space-y-5">
            <div className="inline-block bg-[#FFF4DF] px-5 py-2 rounded-2xl -rotate-2 shadow-lg">
              <span className="font-brand text-4xl text-[#DC1E28] block leading-none">
                Épizza
              </span>
            </div>
            <div className="space-y-3 pt-2">
              <div className="flex items-baseline justify-between border-b border-[#F5B841]/20 pb-3">
                <span className="text-xs uppercase tracking-wider text-[#F5B841] font-bold">
                  Bundle Deal
                </span>
                <span className="text-sm font-bold text-white">15% OFF on 3+ Items</span>
              </div>
              <div className="flex items-baseline justify-between border-b border-[#F5B841]/20 pb-3">
                <span className="text-xs uppercase tracking-wider text-[#F5B841] font-bold">
                  Free Delivery
                </span>
                <span className="text-sm font-bold text-white">5km Radius</span>
              </div>
              <div className="flex items-baseline justify-between border-b border-[#F5B841]/20 pb-3">
                <span className="text-xs uppercase tracking-wider text-[#F5B841] font-bold">
                  Quality Pledge
                </span>
                <span className="text-sm font-bold text-white">100% Halal &amp; Fresh</span>
              </div>
              <div className="flex items-baseline justify-between">
                <span className="text-xs uppercase tracking-wider text-[#F5B841] font-bold">
                  Ordering
                </span>
                <span className="text-sm font-bold text-white">COD &amp; WhatsApp</span>
              </div>
            </div>
          </div>
        </section>

        {/* 4 Highlight Cards */}
        <section className="space-y-6">
          <div className="flex items-baseline justify-between border-b border-[#E5B869]/55 pb-3.5">
            <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#1A0F05] flex items-center gap-3">
              <span className="w-1.5 h-7 rounded-full bg-[#DC1E28] inline-block" />
              Why Rawalpindi Loves Épizza
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {ABOUT_HIGHLIGHTS.map((item) => {
              const Icon = ICON_MAP[item.icon] || Sparkles
              return (
                <div
                  key={item.id}
                  className="boutique-card rounded-3xl p-6 flex flex-col gap-4"
                >
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#F0A830] to-[#D98A1C] text-[#1A0F05] flex items-center justify-center shadow-md">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-editorial text-lg font-semibold text-[#1A0F05] leading-snug">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-xs sm:text-[13px] text-[#5B432A] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        {/* Location & Contact Card */}
        <section className="rounded-3xl overflow-hidden border border-[#F0C987]/80 bg-white shadow-[0_20px_48px_-16px_rgba(140,78,8,0.2)] grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-7 p-7 sm:p-10 space-y-5">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#1A0F05] text-[#F5B841] text-[11px] font-bold uppercase tracking-wider">
              <MapPin className="w-3.5 h-3.5" />
              Location &amp; Contact
            </span>

            <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#1A0F05]">
              Visit us or order straight to your door
            </h2>

            <div className="space-y-4 pt-1">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#FEF0C7] text-[#D98A1C] flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#7C4304]">
                    Address
                  </p>
                  <p className="text-sm font-semibold text-[#1A0F05] mt-0.5">
                    {STORE_INFO.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#FEF0C7] text-[#D98A1C] flex items-center justify-center shrink-0">
                  <Truck className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#7C4304]">
                    Free Delivery Zone
                  </p>
                  <p className="text-sm font-semibold text-[#1A0F05] mt-0.5">
                    Free Delivery within 5km ({STORE_INFO.deliveryAreas})
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#FEF0C7] text-[#D98A1C] flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#7C4304]">
                    Phone / WhatsApp
                  </p>
                  <a
                    href={`tel:${STORE_INFO.phoneDisplay.replace(/\s+/g, '')}`}
                    className="text-sm font-bold text-[#DC1E28] hover:underline mt-0.5 inline-block"
                  >
                    {STORE_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#FEF0C7] text-[#D98A1C] flex items-center justify-center shrink-0">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#7C4304]">
                    Baked Fresh Daily
                  </p>
                  <p className="text-sm font-semibold text-[#1A0F05] mt-0.5">
                    Hot oven-to-door delivery • Cash on Delivery &amp; WhatsApp ordering
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 bg-gradient-to-br from-[#F0A830] via-[#D98A1C] to-[#8C4E08] p-7 sm:p-10 flex flex-col justify-between gap-6 text-[#1A0F05]">
            <div className="space-y-3">
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#1A0F05]/80">
                Ready to Feast?
              </p>
              <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#1A0F05] leading-tight">
                Build your own deal &amp; save{' '}
                <span className="text-white drop-shadow-[0_2px_10px_rgba(26,15,5,0.3)]">
                  15% OFF
                </span>{' '}
                automatically.
              </h3>
              <p className="text-xs sm:text-sm font-medium text-[#1A0F05]/85">
                Pick any 3+ pizzas, burgers, deals, or sides to unlock instant bundle savings at
                checkout.
              </p>
            </div>

            <div className="flex flex-col gap-2.5">
              <button
                type="button"
                onClick={onOrderNow}
                className="w-full py-3.5 px-6 rounded-full bg-[#DC1E28] hover:bg-[#B8161F] text-white text-sm font-bold shadow-[0_10px_25px_rgba(26,15,5,0.3)] active:scale-[0.98] transition-all inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Order Now</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href={`https://wa.me/${STORE_INFO.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 px-6 rounded-full bg-[#1A0F05] hover:bg-[#2E1C0C] text-[#F5B841] text-sm font-bold transition-colors inline-flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp {STORE_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
