function PizzaDisc({ cx = 60, cy = 50, r = 34, crust = '#E09F3E', sauce = '#D91E2A', cheese = '#FDE68A', crown = false, spicy = false, beef = false, veg = false, malai = false }) {
  return (
    <g>
      <circle cx={cx} cy={cy + 3} r={r + 1} fill="rgba(120,53,15,0.16)" />
      {crown &&
        Array.from({ length: 10 }).map((_, i) => {
          const angle = (i * 36 * Math.PI) / 180
          const bx = cx + Math.cos(angle) * (r - 1)
          const by = cy + Math.sin(angle) * (r - 1)
          return <circle key={i} cx={bx} cy={by} r={6.5} fill="#E5B05C" stroke="#C7882C" strokeWidth="1.2" />
        })}
      <circle cx={cx} cy={cy} r={r} fill={crust} stroke="#C7882C" strokeWidth="1.5" />
      <circle cx={cx} cy={cy} r={r - 5.5} fill={sauce} />
      <circle cx={cx} cy={cy} r={r - 7.5} fill={cheese} />
      {/* Slice lines */}
      <g stroke="rgba(180,83,9,0.22)" strokeWidth="1">
        <line x1={cx - r + 8} y1={cy} x2={cx + r - 8} y2={cy} />
        <line x1={cx} y1={cy - r + 8} x2={cx} y2={cy + r - 8} />
        <line x1={cx - 18} y1={cy - 18} x2={cx + 18} y2={cy + 18} />
        <line x1={cx + 18} y1={cy - 18} x2={cx - 18} y2={cy + 18} />
      </g>
      {/* Toppings */}
      <g>
        {!veg && !malai && (
          <>
            <rect x={cx - 14} y={cy - 14} width="8" height="6" rx="2" fill={beef ? '#5C2C16' : '#B45309'} transform={`rotate(-18 ${cx - 10} ${cy - 11})`} />
            <rect x={cx + 7} y={cy - 16} width="8" height="6" rx="2" fill={beef ? '#5C2C16' : '#C2410C'} transform={`rotate(22 ${cx + 11} ${cy - 13})`} />
            <rect x={cx - 18} y={cy + 5} width="8" height="6" rx="2" fill={beef ? '#5C2C16' : '#B45309'} transform={`rotate(14 ${cx - 14} ${cy + 8})`} />
            <rect x={cx + 6} y={cy + 7} width="8" height="6" rx="2" fill={beef ? '#5C2C16' : '#C2410C'} transform={`rotate(-15 ${cx + 10} ${cy + 10})`} />
            <rect x={cx - 3} y={cy - 3} width="7" height="6" rx="2" fill={beef ? '#5C2C16' : '#B45309'} />
          </>
        )}
        {malai && (
          <>
            <circle cx={cx - 11} cy={cy - 10} r="4.5" fill="#FEF3C7" stroke="#D97706" strokeWidth="1" />
            <circle cx={cx + 11} cy={cy - 10} r="4.5" fill="#FEF3C7" stroke="#D97706" strokeWidth="1" />
            <circle cx={cx - 10} cy={cy + 11} r="4.5" fill="#FEF3C7" stroke="#D97706" strokeWidth="1" />
            <circle cx={cx + 12} cy={cy + 9} r="4.5" fill="#FEF3C7" stroke="#D97706" strokeWidth="1" />
            <circle cx={cx} cy={cy} r="4" fill="#FEF3C7" stroke="#D97706" strokeWidth="1" />
          </>
        )}
        {/* Green peppers / jalapenos */}
        {(spicy || veg || !malai) && (
          <>
            <circle cx={cx + 2} cy={cy - 19} r="3" fill={spicy ? '#15803D' : '#16A34A'} />
            <circle cx={cx - 16} cy={cy - 2} r="2.8" fill="#16A34A" />
            <circle cx={cx + 16} cy={cy + 1} r="3" fill={spicy ? '#DC2626' : '#16A34A'} />
          </>
        )}
        {/* Olives */}
        <circle cx={cx - 5} cy={cy + 15} r="2.8" fill="none" stroke="#1C1917" strokeWidth="2" />
        <circle cx={cx + 14} cy={cy - 4} r="2.8" fill="none" stroke="#1C1917" strokeWidth="2" />
        <circle cx={cx - 14} cy={cy - 15} r="2.4" fill="none" stroke="#1C1917" strokeWidth="1.8" />
        {veg && (
          <>
            <circle cx={cx} cy={cy} r="3.2" fill="#EAB308" />
            <circle cx={cx + 8} cy={cy + 12} r="3" fill="#EAB308" />
            <circle cx={cx - 12} cy={cy + 10} r="3" fill="#EF4444" />
          </>
        )}
      </g>
    </g>
  )
}

function DrinkBottle({ x = 86, y = 18, scale = 1 }) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <rect x="6" y="0" width="10" height="5" rx="1.5" fill="#D91E2A" />
      <path d="M5 5H17L21 20V56C21 59 19 61 16 61H6C3 61 1 59 1 56V20L5 5Z" fill="#2A120D" />
      <rect x="1.5" y="25" width="19" height="16" fill="#D91E2A" />
      <rect x="4" y="29" width="14" height="3" rx="1.5" fill="#FEF3C7" opacity="0.9" />
      <rect x="4" y="10" width="3" height="44" rx="1.5" fill="#FFFFFF" opacity="0.22" />
    </g>
  )
}

function BurgerIcon({ x = 60, y = 52, scale = 1 }) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <ellipse cx="0" cy="24" rx="30" ry="6" fill="rgba(120,53,15,0.16)" />
      {/* Bottom bun */}
      <rect x="-28" y="12" width="56" height="11" rx="5.5" fill="#E09F3E" />
      {/* Patty */}
      <rect x="-30" y="3" width="60" height="10" rx="5" fill="#5C2C16" />
      {/* Melted cheese */}
      <polygon points="-27,3 27,3 14,13 0,6 -15,12" fill="#FBBF24" />
      {/* Lettuce */}
      <path d="M-28 2 Q-20 -4 -12 2 T4 2 T20 2 T29 2" stroke="#22C55E" strokeWidth="4" fill="none" strokeLinecap="round" />
      {/* Top sesame bun */}
      <path d="M-28 2 C-28 -24 28 -24 28 2 Z" fill="#F59E0B" stroke="#D97706" strokeWidth="1" />
      <g fill="#FEF3C7">
        <ellipse cx="-12" cy="-11" rx="2.2" ry="1.2" transform="rotate(-20 -12 -11)" />
        <ellipse cx="0" cy="-15" rx="2.2" ry="1.2" />
        <ellipse cx="12" cy="-10" rx="2.2" ry="1.2" transform="rotate(20 12 -10)" />
        <ellipse cx="-6" cy="-5" rx="2" ry="1.1" />
        <ellipse cx="7" cy="-4" rx="2" ry="1.1" />
      </g>
    </g>
  )
}

export default function FoodVisual({ visual = 'pizza-tikka', badge }) {
  const isDeal =
    visual === 'double-pizza' || visual === 'feast' || visual === 'mega-box' || visual === 'feast-wings'

  return (
    <div className="p-3 pb-0">
      <div
        className={`relative aspect-[4/3] w-full rounded-2xl overflow-hidden flex items-center justify-center ${
          isDeal
            ? 'bg-gradient-to-br from-[#F5C563] via-[#E59D2B] to-[#C27814]'
            : 'bg-gradient-to-br from-[#FFEEC7] via-[#F9DFAB] to-[#F3CA7E]'
        }`}
      >
        {/* Soft studio warmth */}
        <div className="pointer-events-none absolute -top-10 -right-10 w-32 h-32 rounded-full bg-white/55 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-10 -left-8 w-28 h-28 rounded-full bg-[#D97706]/10 blur-2xl" />

        <svg
          viewBox="0 0 120 100"
          className="w-full h-full max-w-[190px] max-h-[155px] drop-shadow-[0_10px_18px_rgba(68,46,24,0.12)] transition-transform duration-500 ease-out group-hover:scale-105"
          aria-hidden="true"
        >
        {visual === 'double-pizza' && (
          <>
            <PizzaDisc cx={42} cy={52} r={27} cheese="#FDE68A" />
            <PizzaDisc cx={79} cy={52} r={27} spicy />
          </>
        )}

        {visual === 'pizza-drink' && (
          <>
            <PizzaDisc cx={48} cy={52} r={30} />
            <DrinkBottle x={86} y={20} scale={0.95} />
          </>
        )}

        {visual === 'feast' && (
          <>
            <DrinkBottle x={10} y={18} scale={0.85} />
            <PizzaDisc cx={58} cy={50} r={28} crown />
            <BurgerIcon x={92} y={56} scale={0.62} />
          </>
        )}

        {visual === 'feast-wings' && (
          <>
            <DrinkBottle x={12} y={18} scale={0.85} />
            <BurgerIcon x={58} y={52} scale={0.78} />
            <g transform="translate(92, 54) rotate(-18)">
              <ellipse cx="0" cy="0" rx="14" ry="9" fill="#C2410C" />
              <ellipse cx="-2" cy="-2" rx="9" ry="4" fill="#EA580C" />
              <rect x="10" y="-3" width="12" height="5" rx="2.5" fill="#FEF3C7" />
            </g>
          </>
        )}

        {visual === 'mega-box' && (
          <>
            <DrinkBottle x={10} y={18} scale={0.8} />
            <PizzaDisc cx={58} cy={46} r={26} crown />
            <g transform="translate(92, 58)">
              <rect x="-14" y="-12" width="28" height="24" rx="4" fill="#D91E2A" />
              <rect x="-9" y="-22" width="5" height="14" rx="2" fill="#FBBF24" transform="rotate(-10 -9 -15)" />
              <rect x="-2" y="-25" width="5" height="17" rx="2" fill="#F59E0B" />
              <rect x="5" y="-21" width="5" height="13" rx="2" fill="#FCD34D" transform="rotate(10 5 -15)" />
            </g>
          </>
        )}

        {visual === 'pizza-tikka' && <PizzaDisc cx={60} cy={50} r={34} />}
        {visual === 'pizza-fajita' && <PizzaDisc cx={60} cy={50} r={34} spicy />}
        {visual === 'pizza-spicy' && <PizzaDisc cx={60} cy={50} r={34} sauce="#B91C1C" spicy />}
        {visual === 'pizza-bbq' && <PizzaDisc cx={60} cy={50} r={34} sauce="#7C2D12" />}
        {visual === 'pizza-supreme' && <PizzaDisc cx={60} cy={50} r={34} cheese="#FCD34D" />}
        {visual === 'pizza-veg' && <PizzaDisc cx={60} cy={50} r={34} veg />}
        {visual === 'pizza-cheese' && <PizzaDisc cx={60} cy={50} r={34} cheese="#FBBF24" sauce="#EA580C" />}
        {visual === 'pizza-malai' && <PizzaDisc cx={60} cy={50} r={34} malai cheese="#FEF9C3" />}
        {visual === 'pizza-crown' && <PizzaDisc cx={60} cy={50} r={31} crown />}
        {visual === 'pizza-beef' && <PizzaDisc cx={60} cy={50} r={34} beef spicy />}

        {visual === 'burger' && <BurgerIcon x={60} y={50} scale={1.15} />}

        {visual === 'wrap' && (
          <g transform="translate(60, 52) rotate(-18)">
            <rect x="-34" y="-13" width="68" height="26" rx="13" fill="#F5D08A" stroke="#D97706" strokeWidth="1.5" />
            <ellipse cx="32" cy="0" rx="8" ry="12" fill="#DC2626" />
            <circle cx="31" cy="-3" r="4" fill="#22C55E" />
            <circle cx="33" cy="3" r="4" fill="#FBBF24" />
            <line x1="-18" y1="-11" x2="-10" y2="11" stroke="#B45309" strokeWidth="2.5" opacity="0.35" />
            <line x1="0" y1="-11" x2="8" y2="11" stroke="#B45309" strokeWidth="2.5" opacity="0.35" />
          </g>
        )}

        {visual === 'fries' && (
          <g transform="translate(60, 56)">
            <ellipse cx="0" cy="24" rx="26" ry="5" fill="rgba(120,53,15,0.14)" />
            <g fill="#FBBF24" stroke="#D97706" strokeWidth="0.8">
              <rect x="-20" y="-34" width="7" height="36" rx="2.5" transform="rotate(-14 -16 -16)" />
              <rect x="-10" y="-38" width="7" height="40" rx="2.5" transform="rotate(-5 -6 -18)" />
              <rect x="-1" y="-40" width="7" height="42" rx="2.5" />
              <rect x="9" y="-36" width="7" height="38" rx="2.5" transform="rotate(8 12 -18)" />
              <rect x="17" y="-31" width="7" height="32" rx="2.5" transform="rotate(16 20 -15)" />
            </g>
            <path d="M-24 -6 H24 L18 22 H-18 Z" fill="#D91E2A" />
            <rect x="-10" y="3" width="20" height="8" rx="4" fill="#FEF3C7" opacity="0.9" />
          </g>
        )}

        {visual === 'wings' && (
          <g transform="translate(60, 52)">
            <g transform="translate(-14, -4) rotate(-22)">
              <rect x="10" y="-3" width="14" height="6" rx="3" fill="#FEF3C7" stroke="#D6D3D1" strokeWidth="0.8" />
              <ellipse cx="0" cy="0" rx="18" ry="12" fill="#B91C1C" />
              <ellipse cx="-3" cy="-3" rx="11" ry="5" fill="#EA580C" opacity="0.8" />
            </g>
            <g transform="translate(12, 10) rotate(14)">
              <rect x="10" y="-3" width="14" height="6" rx="3" fill="#FEF3C7" stroke="#D6D3D1" strokeWidth="0.8" />
              <ellipse cx="0" cy="0" rx="18" ry="12" fill="#C2410C" />
              <ellipse cx="-3" cy="-3" rx="11" ry="5" fill="#F59E0B" opacity="0.7" />
            </g>
          </g>
        )}

        {visual === 'pasta' && (
          <g transform="translate(60, 54)">
            <rect x="-32" y="-12" width="64" height="28" rx="6" fill="#F59E0B" stroke="#B45309" strokeWidth="1.5" />
            <rect x="-28" y="-10" width="56" height="10" rx="3" fill="#D91E2A" />
            <rect x="-28" y="-15" width="56" height="10" rx="4" fill="#FDE68A" />
            <circle cx="-12" cy="-11" r="2.5" fill="#B45309" />
            <circle cx="8" cy="-10" r="2.5" fill="#16A34A" />
            <circle cx="19" cy="-12" r="2" fill="#1C1917" />
          </g>
        )}

        {visual === 'cake' && (
          <g transform="translate(60, 54)">
            <ellipse cx="0" cy="22" rx="36" ry="8" fill="#FFFFFF" stroke="#E7E5E4" strokeWidth="1.5" />
            <rect x="-24" y="-8" width="48" height="28" rx="4" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="1.2" />
            <rect x="-24" y="-12" width="48" height="10" rx="4" fill="#FFFFFF" />
            <path d="M-24 -6 Q-14 2 -4 -6 T16 -6 T24 -6" stroke="#D97706" strokeWidth="2.5" fill="none" />
            <rect x="-6" y="-22" width="12" height="12" rx="2" fill="#B45309" transform="rotate(-10 0 -16)" />
          </g>
        )}

        {visual === 'drink' && <DrinkBottle x={47} y={14} scale={1.18} />}

        {visual === 'sauce' && (
          <g transform="translate(60, 54)">
            <ellipse cx="0" cy="18" rx="24" ry="5" fill="rgba(120,53,15,0.14)" />
            <path d="M-24 -6 H24 L18 16 H-18 Z" fill="#FFFFFF" stroke="#E7E5E4" strokeWidth="1.5" />
            <ellipse cx="0" cy="-6" rx="24" ry="8" fill="#FDE68A" stroke="#F59E0B" strokeWidth="1.2" />
            <ellipse cx="0" cy="-7" rx="18" ry="5" fill="#FEF3C7" />
            <circle cx="-4" cy="-7" r="1.2" fill="#D91E2A" />
            <circle cx="5" cy="-6" r="1.2" fill="#16A34A" />
          </g>
        )}
      </svg>

      {badge && (
        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10.5px] font-bold uppercase tracking-wider bg-[#1A0F05] text-[#F5B841] border border-[#F5B841]/30 shadow-md">
          {badge}
        </span>
      )}
      </div>
    </div>
  )
}
