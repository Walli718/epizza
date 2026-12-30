export const STORE_INFO = {
  name: 'Épizza',
  tagline: 'Premium Pizza, Proven Roots',
  phoneDisplay: '+92 313 3488884',
  whatsappNumber: '923133488884',
  address: 'Main Peshawar Rd, Near Royal Honda, Mehrabadi, Rawalpindi',
  shortAddress: 'Main Peshawar Rd, Mehrabadi, Rawalpindi',
  deliveryRadius: '5km Free Delivery',
  deliveryAreas: 'Siham / Dhok Mustaqim',
  bundleMinQty: 3,
  bundleDiscountRate: 0.15,
}

export const ABOUT_HIGHLIGHTS = [
  {
    id: 'dough',
    icon: 'Flame',
    title: 'Hand-Stretched Fresh Dough',
    description:
      'Every base is prepared fresh daily and hand-stretched to order for an airy golden crust with a crisp artisan bite.',
  },
  {
    id: 'halal',
    icon: 'ShieldCheck',
    title: '100% Halal Ingredients',
    description:
      'Locally sourced halal meats, farm-fresh peppers and olives, and generous layers of real bubbling mozzarella.',
  },
  {
    id: 'delivery',
    icon: 'Truck',
    title: 'Hot & Fast 5km Delivery',
    description:
      'Free oven-to-door delivery within 5km around Mehrabadi, Siham & Dhok Mustaqim so every slice arrives piping hot.',
  },
  {
    id: 'beast',
    icon: 'Sparkles',
    title: 'Signature Folded Beast & Sauces',
    description:
      'Home to Rawalpindi’s famous dough-folded Beast Burgers, crown-stuffed crusts, and house-made Special & Beast sauces.',
  },
]

export const CRUST_OPTIONS = [
  {
    id: 'regular',
    name: 'Regular Crust',
    short: 'Regular',
    description: 'Classic golden hand-stretched base',
    prices: { Solo: 0, Regular: 0, Large: 0, Family: 0 },
  },
  {
    id: 'stuffed',
    name: 'Stuffed Crust',
    short: 'Stuffed',
    description: 'Rich melted cheese or kabab-stuffed edge',
    prices: { Solo: 120, Regular: 180, Large: 250, Family: 300 },
  },
  {
    id: 'crown',
    name: 'Crown Crust',
    short: 'Crown',
    description: 'Signature chicken-filled crown pockets',
    prices: { Solo: 150, Regular: 220, Large: 290, Family: 350 },
  },
]

export const DRINK_OPTIONS = ['Cola', 'Sprite', 'Fanta', '7Up', 'Pepsi', 'Dew']

export const CATEGORIES = [
  { id: 'all', label: 'All Menu', icon: 'UtensilsCrossed' },
  { id: 'dhamaka', label: 'Dhamaka Deals', icon: 'Flame' },
  { id: 'family', label: 'Family & Friends', icon: 'Users' },
  { id: 'classic', label: 'Classic Flavours', icon: 'Pizza' },
  { id: 'elegance', label: 'Elegance Flavours', icon: 'Crown' },
  { id: 'stuffed', label: 'Stuffed Crust', icon: 'Sparkles' },
  { id: 'burgers', label: 'Folded Beast & Burgers', icon: 'Sandwich' },
  { id: 'sides', label: 'Sides & Wings', icon: 'Drumstick' },
  { id: 'desserts', label: 'Desserts & Drinks', icon: 'CakeSlice' },
]

export const EXTRA_TOPPINGS = [
  {
    id: 'extra-chicken',
    name: 'Extra Chicken',
    prices: { Solo: 60, Regular: 110, Large: 180, Family: 220 },
  },
  {
    id: 'extra-cheese',
    name: 'Extra Cheese',
    prices: { Solo: 80, Regular: 130, Large: 200, Family: 250 },
  },
]

export const SPECIAL_SAUCES = [
  { id: 'sauce-special', name: 'Épizza Special Sauce', price: 75 },
  { id: 'sauce-beast', name: 'Épizza Beast Sauce', price: 75 },
]

export const PIZZA_SIZES = ['Solo', 'Regular', 'Large', 'Family']

export const CLASSIC_FLAVOURS = [
  'Chicken Tikka',
  'Chicken Fajita',
  'Chicken Hot N Spicy',
  'Chicken BBQ',
  'Chicken Supreme',
  'Veg Pizza',
  'Cheese Lovers',
]

export const ELEGANCE_FLAVOURS = [
  'Malai Boti',
  'Crown Crust',
  'Spiso',
  'Perri Perri',
  'Beef Bihari',
  'Épizza Special',
]

export const MENU_ITEMS = [
  // ========================
  // DHAMAKA DEALS (Classic / Elegance Flv toggle)
  // ========================
  {
    id: 'dhamaka-2-small',
    category: 'dhamaka',
    type: 'deal',
    pizzaCount: 2,
    name: 'Dhamaka Double — 2 Small',
    description: 'Two sizzling small pizzas baked fresh to order. Perfect for duo cravings.',
    badge: 'Hot Deal',
    visual: 'double-pizza',
    prices: { classic: 850, elegance: 999 },
  },
  {
    id: 'dhamaka-2-medium',
    category: 'dhamaka',
    type: 'deal',
    pizzaCount: 2,
    name: 'Dhamaka Double — 2 Medium',
    description: 'Two loaded medium pizzas crafted with signature sauce & melted mozzarella.',
    badge: 'Best Value',
    visual: 'double-pizza',
    prices: { classic: 1699, elegance: 1899 },
  },
  {
    id: 'dhamaka-2-large',
    category: 'dhamaka',
    type: 'deal',
    pizzaCount: 2,
    name: 'Dhamaka Double — 2 Large',
    description: 'Two huge large pizzas made for big appetites and weekend pizza nights.',
    badge: 'Crowd Favorite',
    visual: 'double-pizza',
    prices: { classic: 2450, elegance: 2799 },
  },
  {
    id: 'hotter-solo',
    category: 'dhamaka',
    type: 'deal',
    pizzaCount: 1,
    name: 'Hotter Bites — Solo',
    description: '1 Solo Pizza + 1 Regular Chilled Drink (345 ml).',
    badge: 'Combo',
    visual: 'pizza-drink',
    prices: { classic: 550, elegance: 650 },
  },
  {
    id: 'hotter-regular',
    category: 'dhamaka',
    type: 'deal',
    pizzaCount: 1,
    name: 'Hotter Bites — Regular',
    description: '1 Regular Pizza + 2 Regular Chilled Drinks (345 ml).',
    badge: 'Combo',
    visual: 'pizza-drink',
    prices: { classic: 1090, elegance: 1190 },
  },
  {
    id: 'hotter-large',
    category: 'dhamaka',
    type: 'deal',
    pizzaCount: 1,
    name: 'Hotter Bites — Large',
    description: '1 Large Pizza + 1.0 Ltr Chilled Drink.',
    badge: 'Super Saver',
    visual: 'pizza-drink',
    prices: { classic: 1490, elegance: 1650 },
  },

  // ========================
  // FAMILY & FRIENDS (Classic / Elegance +10% toggle)
  // ========================
  {
    id: 'duo-feast',
    category: 'family',
    type: 'deal',
    pizzaCount: 1,
    name: 'The Duo Feast',
    description: '1 Ltr Drink, 1 Regular Pizza & 2 Folded Beast Burgers.',
    badge: 'Save Rs. 376',
    visual: 'feast',
    originalPrices: { classic: 2175, elegance: 2393 },
    prices: { classic: 1799, elegance: 1979 },
  },
  {
    id: 'trio-feast',
    category: 'family',
    type: 'deal',
    pizzaCount: 1,
    name: 'The Trio Feast',
    description: '1.5 Ltr Drink, 1 Large Pizza & 3 Folded Beast Burgers.',
    badge: 'Popular',
    visual: 'feast',
    originalPrices: { classic: 2990, elegance: 3289 },
    prices: { classic: 2650, elegance: 2915 },
  },
  {
    id: 'beast-feast',
    category: 'family',
    type: 'deal',
    name: 'The Beast Feast',
    description: '1.5 Ltr Drink, 4 Folded Beast Burgers & 6pc Oven-Baked Wings.',
    badge: 'Save Rs. 250',
    visual: 'feast-wings',
    originalPrices: { classic: 2600, elegance: 2860 },
    prices: { classic: 2350, elegance: 2585 },
  },
  {
    id: 'big-munch',
    category: 'family',
    type: 'deal',
    name: 'The Big Munch',
    description:
      '4x Tortilla Rolls, 2x Wrapza, 6pc Wings, Fries, 1 Ltr Drink, Milky Way Cake & 2x Dips.',
    badge: 'Mega Box',
    visual: 'mega-box',
    originalPrices: { classic: 3585, elegance: 3944 },
    prices: { classic: 2950, elegance: 3245 },
  },
  {
    id: 'munching-time',
    category: 'family',
    type: 'deal',
    name: 'Munching Time',
    description: 'Reg Drink, 6pc Wings & 4pc Garlic Butter Tortilla Roll.',
    badge: 'Party Pack',
    visual: 'wings',
    originalPrices: { classic: 1550, elegance: 1705 },
    prices: { classic: 1350, elegance: 1485 },
  },
  {
    id: 'wrapza-mania',
    category: 'family',
    type: 'deal',
    name: 'Wrapza Mania',
    description: '2x Reg Drinks, 2x Wrapza, 6pc Hot Wings & 2x Signature Dips.',
    badge: 'Save Rs. 350',
    visual: 'wrap',
    originalPrices: { classic: 2000, elegance: 2200 },
    prices: { classic: 1650, elegance: 1815 },
  },
  {
    id: 'beast-combo',
    category: 'family',
    type: 'deal',
    name: 'Beast Combo',
    description: '1 Folded Beast Burger, 1 Regular Drink & Small Oven-Baked Fries.',
    badge: 'Value Meal',
    visual: 'burger',
    originalPrices: { classic: 699, elegance: 769 },
    prices: { classic: 599, elegance: 659 },
  },
  {
    id: 'student-combo',
    category: 'family',
    type: 'deal',
    pizzaCount: 1,
    name: 'Student Combo',
    description: '1 Regular Drink, 1 Solo Pizza & Small Oven-Baked Fries.',
    badge: 'Student Special',
    visual: 'pizza-drink',
    prices: { classic: 650, elegance: 715 },
  },

  // ========================
  // CLASSIC FLAVOURS (Solo 490 / Regular 990 / Large 1390 / Family 1990)
  // ========================
  {
    id: 'chicken-tikka',
    category: 'classic',
    type: 'pizza',
    name: 'Chicken Tikka',
    description: 'Marinated tikka chicken chunks, crisp onion, rich tomato base & mozzarella.',
    badge: 'Classic',
    visual: 'pizza-tikka',
    sizes: { Solo: 490, Regular: 990, Large: 1390, Family: 1990 },
  },
  {
    id: 'chicken-fajita',
    category: 'classic',
    type: 'pizza',
    name: 'Chicken Fajita',
    description: 'Marinated fajita chicken, fresh onion, crunchy capsicum & golden cheese.',
    badge: 'Bestseller',
    visual: 'pizza-fajita',
    sizes: { Solo: 490, Regular: 990, Large: 1390, Family: 1990 },
  },
  {
    id: 'chicken-hot-spicy',
    category: 'classic',
    type: 'pizza',
    name: 'Chicken Hot N Spicy',
    description: 'Fiery marinated chicken, sliced jalapenos, onion, tomato & spicy blend.',
    badge: 'Spicy',
    visual: 'pizza-spicy',
    sizes: { Solo: 490, Regular: 990, Large: 1390, Family: 1990 },
  },
  {
    id: 'chicken-bbq',
    category: 'classic',
    type: 'pizza',
    name: 'Chicken BBQ',
    description: 'Smoky BBQ chicken, onion, jalapenos, black olives & fresh tomato.',
    visual: 'pizza-bbq',
    sizes: { Solo: 490, Regular: 990, Large: 1390, Family: 1990 },
  },
  {
    id: 'chicken-supreme',
    category: 'classic',
    type: 'pizza',
    name: 'Chicken Supreme',
    description: 'Extra chicken, earthy mushrooms, onion, sweet corn & signature spices.',
    badge: 'Loaded',
    visual: 'pizza-supreme',
    sizes: { Solo: 490, Regular: 990, Large: 1390, Family: 1990 },
  },
  {
    id: 'veg-pizza',
    category: 'classic',
    type: 'pizza',
    name: 'Veg Pizza',
    description:
      'Extra pizza sauce, cheese, capsicum, tomato, jalapenos, sweet corn, black olives, mushroom & onion.',
    badge: 'Vegetarian',
    visual: 'pizza-veg',
    sizes: { Solo: 490, Regular: 990, Large: 1390, Family: 1990 },
  },
  {
    id: 'cheese-lovers',
    category: 'classic',
    type: 'pizza',
    name: 'Cheese Lovers',
    description: 'Loaded with bubbling mozzarella, rich pizza sauce & cheddar cheese slices.',
    badge: 'Extra Cheesy',
    visual: 'pizza-cheese',
    sizes: { Solo: 490, Regular: 990, Large: 1390, Family: 1990 },
  },

  // ========================
  // ELEGANCE FLAVOURS (Solo 590 / Regular 1090 / Large 1590 / Family 2190)
  // ========================
  {
    id: 'malai-boti',
    category: 'elegance',
    type: 'pizza',
    name: 'Malai Boti',
    description: 'Creamy malai boti chicken, black olives, onion & Épizza special sauce drizzle.',
    badge: 'Elegance',
    visual: 'pizza-malai',
    sizes: { Solo: 590, Regular: 1090, Large: 1590, Family: 2190 },
  },
  {
    id: 'crown-crust',
    category: 'elegance',
    type: 'pizza',
    name: 'Crown Crust',
    description:
      'Crown stuffed with chicken, marinated chicken, olives, capsicum, onion & special sauce.',
    badge: 'Signature',
    visual: 'pizza-crown',
    sizes: { Solo: 590, Regular: 1090, Large: 1590, Family: 2190 },
  },
  {
    id: 'spiso',
    category: 'elegance',
    type: 'pizza',
    name: 'Spiso',
    description:
      "Épizza's original creation — uniquely saucy pizza packed with bold flavors & a spicy kick.",
    badge: 'Chef Special',
    visual: 'pizza-spicy',
    sizes: { Solo: 590, Regular: 1090, Large: 1590, Family: 2190 },
  },
  {
    id: 'perri-perri',
    category: 'elegance',
    type: 'pizza',
    name: 'Perri Perri',
    description:
      'Spicy marinated chicken, cheese, capsicum, onion, black olives & peri peri sauce.',
    badge: 'Spicy',
    visual: 'pizza-fajita',
    sizes: { Solo: 590, Regular: 1090, Large: 1590, Family: 2190 },
  },
  {
    id: 'beef-bihari',
    category: 'elegance',
    type: 'pizza',
    name: 'Beef Bihari',
    description: 'Tender spicy bihari beef chunks, crisp onion, black olives & rich masala notes.',
    badge: 'Beef Special',
    visual: 'pizza-beef',
    sizes: { Solo: 590, Regular: 1090, Large: 1590, Family: 2190 },
  },
  {
    id: 'epizza-special',
    category: 'elegance',
    type: 'pizza',
    name: 'Épizza Special',
    description:
      'Saucy chicken stuffed in the corners, special sauce, black olives, jalapenos & sweet corn.',
    badge: 'House Favorite',
    visual: 'pizza-crown',
    sizes: { Solo: 590, Regular: 1090, Large: 1590, Family: 2190 },
  },

  // ========================
  // STUFFED CRUST (Solo 690 / Regular 1190 / Large 1690 / Family 2290)
  // ========================
  {
    id: 'kabab-crust',
    category: 'stuffed',
    type: 'pizza',
    name: 'Kabab Crust',
    description:
      'Stuffed with kabab at corners, kabab qeema, olives, capsicum, onion & special sauce.',
    badge: 'Stuffed Crust',
    visual: 'pizza-crown',
    sizes: { Solo: 690, Regular: 1190, Large: 1690, Family: 2290 },
  },
  {
    id: 'cheese-crust',
    category: 'stuffed',
    type: 'pizza',
    name: 'Cheese Crust',
    description:
      'Extra cheesy crust stuffed corners, marinated chicken, olives, capsicum, onion & special sauce.',
    badge: 'Extra Cheesy',
    visual: 'pizza-cheese',
    sizes: { Solo: 690, Regular: 1190, Large: 1690, Family: 2290 },
  },

  // ========================
  // FOLDED BEAST & BURGERS
  // ========================
  {
    id: 'folded-beast-chicken',
    category: 'burgers',
    type: 'variant',
    name: 'Folded Beast (Chicken)',
    description:
      'Juicy chicken patty, melted cheese, fresh veggies & special sauce folded inside warm pizza dough.',
    badge: 'Signature',
    visual: 'burger',
    variants: { Single: 490, Double: 750 },
    variantLabel: 'Patty Size',
  },
  {
    id: 'folded-beast-beef',
    category: 'burgers',
    type: 'variant',
    name: 'Folded Beast (Beef)',
    description:
      'Char-grilled beef patty, melted cheese, crisp veggies & special sauce folded inside pizza dough.',
    badge: 'Premium',
    visual: 'burger',
    variants: { Single: 650, Double: 950 },
    variantLabel: 'Patty Size',
  },
  {
    id: 'zingx',
    category: 'burgers',
    type: 'simple',
    name: 'ZingX Burger',
    description: 'Crispy, juicy chicken fillet with fresh lettuce & signature sauce in a toasted bun.',
    visual: 'burger',
    price: 450,
  },
  {
    id: 'zingxx',
    category: 'burgers',
    type: 'simple',
    name: 'ZingXX Double Burger',
    description: 'Double crispy chicken fillet stacked with melted cheese, lettuce & signature sauce.',
    badge: 'Double Crunch',
    visual: 'burger',
    price: 650,
  },
  {
    id: 'tortilla-roll',
    category: 'burgers',
    type: 'simple',
    name: 'Tortilla Roll (4 pcs)',
    description: 'Fresh garlic, pure butter & cheese wrapped in soft oven-baked dough.',
    badge: 'Warm Starter',
    visual: 'wrap',
    price: 800,
  },
  {
    id: 'wrapza',
    category: 'burgers',
    type: 'simple',
    name: 'Wrapza',
    description: 'Tender chicken shots, jalapenos & our special sauce wrapped in a soft tortilla.',
    badge: 'Spicy Bite',
    visual: 'wrap',
    price: 550,
  },

  // ========================
  // SIDES & WINGS
  // ========================
  {
    id: 'bare-fries',
    category: 'sides',
    type: 'simple',
    name: 'Bare Crisp Fries',
    description: 'Oven-baked golden crisp fries served hot with signature dipping sauces.',
    visual: 'fries',
    price: 350,
  },
  {
    id: 'beast-loaded-fries',
    category: 'sides',
    type: 'simple',
    name: 'Beast Loaded Fries',
    description:
      'Crispy fries topped with juicy chicken, special sauce, BBQ drizzle, olives & jalapenos.',
    badge: 'Loaded',
    visual: 'fries',
    price: 750,
  },
  {
    id: 'oven-wings',
    category: 'sides',
    type: 'variant',
    name: 'Oven Baked Wings (6 pcs)',
    description: 'Tender oven-baked wings glazed in your choice of bold signature sauce.',
    badge: '6 Pieces',
    visual: 'wings',
    variantLabel: 'Select Flavour / Spice Level',
    variants: { Buffalo: 550, Spicy: 550, BBQ: 550, 'Peri Peri': 550 },
  },
  {
    id: 'lasagna',
    category: 'sides',
    type: 'variant',
    name: 'Oven Baked Lasagna',
    description:
      'Layered pasta sheets with rich chicken mince, creamy sauce & melted bubbling cheese.',
    badge: 'Comfort Pick',
    visual: 'pasta',
    variants: { Regular: 599, Large: 999 },
  },
  {
    id: 'pastizo',
    category: 'sides',
    type: 'variant',
    name: 'Pastizo',
    description:
      'Macaroni, spicy chicken, beast sauce, jalapenos & loads of melted cheese, baked to perfection.',
    badge: 'Cheesy',
    visual: 'pasta',
    variants: { Regular: 450, Large: 800 },
  },
  {
    id: 'tender-shots',
    category: 'sides',
    type: 'simple',
    name: 'Tender Shots (6 pcs)',
    description: 'Oven-baked spicy bites — crispy outside, juicy and tender on the inside.',
    visual: 'wings',
    price: 450,
  },
  {
    id: 'chicken-nuggets',
    category: 'sides',
    type: 'simple',
    name: 'Chicken Nuggets (6 pcs)',
    description: 'Crispy oven-baked chicken nuggets served with our signature dipping sauces.',
    visual: 'wings',
    price: 390,
  },
  {
    id: 'butter-garlic-bites',
    category: 'sides',
    type: 'simple',
    name: 'Butter Garlic Bites (5 pcs)',
    description: 'Golden oven-baked bites brushed with warm garlic butter and dipping sauce.',
    visual: 'wings',
    price: 450,
  },

  // ========================
  // DESSERTS & DRINKS
  // ========================
  {
    id: 'milkey-lotus',
    category: 'desserts',
    type: 'simple',
    name: 'Milkey Way — Lotus Melt',
    description: 'Soft, creamy, milk-soaked cake finished with caramelized Lotus biscuit topping.',
    badge: 'Dessert',
    visual: 'cake',
    price: 450,
  },
  {
    id: 'milkey-choco',
    category: 'desserts',
    type: 'simple',
    name: 'Milkey Way — Choco Drip',
    description: 'Soft, creamy, milk-soaked cake layered with glossy rich chocolate ganache.',
    badge: 'Dessert',
    visual: 'cake',
    price: 450,
  },
  {
    id: 'milkey-bliss',
    category: 'desserts',
    type: 'simple',
    name: 'Milkey Way — Milky Bliss',
    description: 'Classic airy sponge soaked in chilled sweet milk & crowned with whipped cream.',
    badge: 'Dessert',
    visual: 'cake',
    price: 450,
  },
  {
    id: 'soft-drink',
    category: 'desserts',
    type: 'variant',
    name: 'Chilled Soft Drink',
    description: 'Ice-cold refreshing soda to pair perfectly with your hot Épizza order.',
    visual: 'drink',
    variants: { '345 ml': 99, '1.0 Ltr': 185, '1.5 Ltr': 250 },
  },
  {
    id: 'dip-special',
    category: 'desserts',
    type: 'simple',
    name: 'Épizza Special Sauce',
    description: 'Creamy, tangy house dip made daily for crusts, fries & wings.',
    visual: 'sauce',
    price: 75,
  },
  {
    id: 'dip-beast',
    category: 'desserts',
    type: 'simple',
    name: 'Épizza Beast Sauce',
    description: 'Bold, smoky-spicy dipping sauce with a punchy signature kick.',
    visual: 'sauce',
    price: 75,
  },
]
