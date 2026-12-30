import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Eye,
  EyeOff,
  Mail,
  Lock,
  User,
  Phone,
  MapPin,
  Truck,
  Sparkles,
  ArrowRight,
  AlertCircle,
  Zap,
  Flame,
  MessageCircle,
} from 'lucide-react'
import { STORE_INFO } from '../data/epizzaMenu'

export const USERS_STORAGE_KEY = 'epizza_users_v1'
export const SESSION_STORAGE_KEY = 'epizza_session_v1'

const DEMO_USER = {
  id: 'demo-ali',
  name: 'Ali Hassan',
  email: 'demo@epizza.pk',
  phone: '0300 1234567',
  password: 'epizza123',
}

function loadUsers() {
  try {
    const raw = localStorage.getItem(USERS_STORAGE_KEY)
    const parsed = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function saveUsers(users) {
  try {
    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users))
  } catch {
    // ignore storage errors
  }
}

export function saveSession(session) {
  try {
    localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(session))
  } catch {
    // ignore storage errors
  }
}

export function clearSession() {
  try {
    localStorage.removeItem(SESSION_STORAGE_KEY)
  } catch {
    // ignore storage errors
  }
}

export function loadSession() {
  try {
    const raw = localStorage.getItem(SESSION_STORAGE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export default function AuthGate({ onAuthenticated }) {
  const [mode, setMode] = useState('login')
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')

  const switchMode = (nextMode) => {
    setMode(nextMode)
    setError('')
  }

  const handleLogin = (e) => {
    e.preventDefault()
    setError('')

    const normalizedEmail = email.trim().toLowerCase()
    if (!normalizedEmail || !password) {
      setError('Please enter both your email address and password.')
      return
    }

    const users = loadUsers()
    const match =
      users.find(
        (u) => u.email.toLowerCase() === normalizedEmail && u.password === password
      ) ||
      (normalizedEmail === DEMO_USER.email && password === DEMO_USER.password
        ? DEMO_USER
        : null)

    if (!match) {
      setError(
        'Invalid email or password. Create an account in Sign Up or try the Quick Demo Login below.'
      )
      return
    }

    const session = {
      id: match.id,
      name: match.name,
      email: match.email,
      phone: match.phone || '',
      isGuest: false,
      loggedInAt: new Date().toISOString(),
    }
    saveSession(session)
    onAuthenticated(session)
  }

  const handleSignUp = (e) => {
    e.preventDefault()
    setError('')

    const trimmedName = fullName.trim()
    const normalizedEmail = email.trim().toLowerCase()
    const trimmedPhone = phone.trim()

    if (!trimmedName || !normalizedEmail || !trimmedPhone || !password) {
      setError('Please fill in all fields to create your Épizza account.')
      return
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
      setError('Please enter a valid email address.')
      return
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters long.')
      return
    }

    const users = loadUsers()
    if (
      users.some((u) => u.email.toLowerCase() === normalizedEmail) ||
      normalizedEmail === DEMO_USER.email
    ) {
      setError('An account with this email already exists. Please switch to Login.')
      return
    }

    const newUser = {
      id: `usr-${Date.now()}`,
      name: trimmedName,
      email: normalizedEmail,
      phone: trimmedPhone,
      password,
      createdAt: new Date().toISOString(),
    }

    saveUsers([...users, newUser])

    const session = {
      id: newUser.id,
      name: newUser.name,
      email: newUser.email,
      phone: newUser.phone,
      isGuest: false,
      loggedInAt: new Date().toISOString(),
    }
    saveSession(session)
    onAuthenticated(session)
  }

  const handleDemoLogin = () => {
    const session = {
      id: DEMO_USER.id,
      name: DEMO_USER.name,
      email: DEMO_USER.email,
      phone: DEMO_USER.phone,
      isGuest: false,
      isDemo: true,
      loggedInAt: new Date().toISOString(),
    }
    saveSession(session)
    onAuthenticated(session)
  }

  const handleGuestContinue = () => {
    const session = {
      id: 'guest',
      name: 'Guest',
      email: '',
      phone: '',
      isGuest: true,
      loggedInAt: new Date().toISOString(),
    }
    saveSession(session)
    onAuthenticated(session)
  }

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-12 bg-[#FFF4DF] text-[#1A0F05]">
      {/* Left Panel: Golden-Amber Branding Visual */}
      <section className="relative lg:col-span-5 xl:col-span-6 bg-gradient-to-br from-[#F0A830] via-[#D98A1C] to-[#8C4E08] px-6 py-10 sm:px-10 sm:py-12 lg:p-14 flex flex-col justify-between overflow-hidden">
        {/* Espresso vignette & decorative radial glow */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 80% 75% at 85% 90%, rgba(26,15,5,0.52) 0%, rgba(26,15,5,0.18) 45%, transparent 75%)',
          }}
        />
        <div className="pointer-events-none absolute -top-24 -left-24 w-72 h-72 rounded-full bg-[#FFF4DF]/20 blur-3xl" />

        {/* Subtle Artisan Pizza Illustration Accent (Right / Bottom) */}
        <svg
          viewBox="0 0 220 220"
          className="pointer-events-none hidden lg:block absolute -right-14 top-1/2 -translate-y-1/2 w-[340px] h-[340px] opacity-[0.16]"
          aria-hidden="true"
        >
          <circle cx="110" cy="110" r="98" fill="none" stroke="#1A0F05" strokeWidth="8" />
          <circle cx="110" cy="110" r="82" fill="none" stroke="#FFF4DF" strokeWidth="3" strokeDasharray="10 8" />
          <line x1="110" y1="12" x2="110" y2="208" stroke="#1A0F05" strokeWidth="3" />
          <line x1="12" y1="110" x2="208" y2="110" stroke="#1A0F05" strokeWidth="3" />
          <line x1="41" y1="41" x2="179" y2="179" stroke="#1A0F05" strokeWidth="3" />
          <line x1="179" y1="41" x2="41" y2="179" stroke="#1A0F05" strokeWidth="3" />
        </svg>

        {/* Top Logo & Brand Tagline */}
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1A0F05] text-[#F5B841] border border-[#F5B841]/35 text-[11px] font-bold uppercase tracking-wider shadow-lg">
            <Sparkles className="w-3.5 h-3.5 text-[#F5B841]" />
            <span>Rawalpindi&apos;s Artisan Kitchen</span>
          </div>

          <div className="mt-7 lg:mt-10">
            <div className="inline-block bg-[#FFF4DF] px-6 py-3 rounded-3xl shadow-[0_14px_32px_rgba(26,15,5,0.28)] -rotate-2 border border-[#F5B841]/60">
              <span className="font-brand text-5xl sm:text-6xl leading-none text-[#DC1E28] block">
                Épizza
              </span>
            </div>
            <p className="mt-4 text-xs sm:text-sm font-extrabold uppercase tracking-[0.22em] text-[#1A0F05]">
              {STORE_INFO.tagline}
            </p>
          </div>

          <h1 className="mt-6 lg:mt-8 font-editorial text-3xl sm:text-4xl xl:text-[46px] font-semibold leading-[1.1] tracking-[-0.02em] text-[#1A0F05] max-w-lg">
            Hand-stretched crusts,{' '}
            <em className="italic text-white drop-shadow-[0_3px_14px_rgba(26,15,5,0.38)]">
              bold local
            </em>{' '}
            flavours.
          </h1>

          <p className="mt-4 text-sm sm:text-base text-[#1A0F05]/85 font-medium leading-relaxed max-w-md">
            Sizzling Dhamaka Deals, crown-stuffed pizzas, and our signature Folded Beast
            burgers — baked fresh to order and delivered hot to your doorstep.
          </p>

          <div className="mt-6 flex flex-wrap gap-2.5 text-xs font-bold">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#1A0F05] text-[#F5B841] border border-[#F5B841]/30 shadow-sm">
              <Flame className="w-3.5 h-3.5" />
              Auto 15% OFF on 3+ items
            </span>
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/95 text-[#1A0F05] shadow-sm">
              <Truck className="w-3.5 h-3.5 text-[#DC1E28]" />
              {STORE_INFO.deliveryRadius}
            </span>
          </div>
        </div>

        {/* Bottom Delivery Info Card */}
        <div className="relative z-10 mt-8 lg:mt-12 p-4 sm:p-5 rounded-2xl bg-[#1A0F05]/90 backdrop-blur-md border border-[#F5B841]/30 text-[#FFF4DF] shadow-xl max-w-lg">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#F5B841] shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-bold text-[#F5B841] uppercase tracking-wider">
                  Location &amp; Delivery
                </p>
                <p className="text-xs sm:text-[13px] text-[#FFF4DF]/90 mt-0.5 leading-snug">
                  {STORE_INFO.address}
                </p>
                <p className="text-[11px] text-[#FFF4DF]/65 mt-0.5">
                  Free delivery within 5km ({STORE_INFO.deliveryAreas})
                </p>
              </div>
            </div>
            <a
              href={`https://wa.me/${STORE_INFO.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-full bg-[#DC1E28] hover:bg-[#B8161F] text-white text-xs font-bold shrink-0 transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>{STORE_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </section>

      {/* Right Panel: Clean White Auth Card */}
      <section className="lg:col-span-7 xl:col-span-6 flex items-center justify-center px-5 py-10 sm:px-10 lg:p-14">
        <div className="w-full max-w-md">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="bg-white rounded-3xl border border-[#F0C987]/80 shadow-[0_24px_60px_-20px_rgba(140,78,8,0.22)] p-6 sm:p-8"
          >
            {/* Smooth Animated Tab Toggle */}
            <div className="grid grid-cols-2 p-1 rounded-full bg-[#FFF4DF] border border-[#F0C987]/80 mb-7">
              {[
                { id: 'login', label: 'Login' },
                { id: 'signup', label: 'Sign Up' },
              ].map((tab) => {
                const active = mode === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => switchMode(tab.id)}
                    className={`relative py-2.5 rounded-full text-sm font-bold transition-colors cursor-pointer ${
                      active ? 'text-white' : 'text-[#7C4304] hover:text-[#1A0F05]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="authGateTab"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-[#DC1E28] shadow-[0_6px_16px_-4px_rgba(220,30,40,0.4)]"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                )
              })}
            </div>

            <div className="mb-5">
              <h2 className="font-editorial text-2xl sm:text-[26px] font-semibold text-[#1A0F05] leading-tight">
                {mode === 'login' ? 'Welcome back!' : 'Create your account'}
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-[#5B432A]">
                {mode === 'login'
                  ? 'Sign in to customize pizzas, claim 15% OFF bundles & order fast.'
                  : 'Join Épizza Rawalpindi for quicker checkout and deal perks.'}
              </p>
            </div>

            {error && (
              <div
                role="alert"
                className="mb-4 flex items-start gap-2.5 p-3.5 rounded-2xl bg-red-50 border border-red-200 text-xs font-medium text-[#B8161F]"
              >
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            <AnimatePresence mode="wait">
              {mode === 'login' ? (
                <motion.form
                  key="login-form"
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 8 }}
                  transition={{ duration: 0.2 }}
                  onSubmit={handleLogin}
                  className="space-y-4"
                >
                  <div>
                    <label
                      htmlFor="login-email"
                      className="block text-xs font-bold text-[#1A0F05] mb-1.5"
                    >
                      Email Address
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-[#8C6A3E] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="login-email"
                        type="email"
                        autoComplete="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full h-11 pl-10 pr-4 rounded-2xl bg-[#FFF9ED] border border-[#F0C987] text-sm text-[#1A0F05] placeholder:text-[#9C7B4F] focus:outline-none focus:border-[#D98A1C] focus:ring-3 focus:ring-[#F0A830]/20"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="login-password"
                      className="block text-xs font-bold text-[#1A0F05] mb-1.5"
                    >
                      Password
                    </label>
                    <div className="relative">
                      <Lock className="w-4 h-4 text-[#8C6A3E] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="login-password"
                        type={showPassword ? 'text' : 'password'}
                        autoComplete="current-password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Enter your password"
                        className="w-full h-11 pl-10 pr-11 rounded-2xl bg-[#FFF9ED] border border-[#F0C987] text-sm text-[#1A0F05] placeholder:text-[#9C7B4F] focus:outline-none focus:border-[#D98A1C] focus:ring-3 focus:ring-[#F0A830]/20"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((p) => !p)}
                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                        className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#8C6A3E] hover:text-[#1A0F05] cursor-pointer"
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-full bg-[#DC1E28] hover:bg-[#B8161F] text-white font-bold text-sm shadow-[0_10px_25px_rgba(220,30,40,0.3)] active:scale-[0.98] transition-all inline-flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Login &amp; View Menu</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <div className="relative flex items-center py-1">
                    <div className="flex-1 border-t border-[#F0C987]/70" />
                    <span className="px-3 text-[11px] font-semibold uppercase tracking-wider text-[#9C7B4F]">
                      or try instantly
                    </span>
                    <div className="flex-1 border-t border-[#F0C987]/70" />
                  </div>

                  <button
                    type="button"
                    onClick={handleDemoLogin}
                    className="w-full py-3 rounded-full bg-[#1A0F05] hover:bg-[#2E1C0C] text-[#F5B841] font-bold text-xs sm:text-sm border border-[#F5B841]/30 shadow-md active:scale-[0.98] transition-all inline-flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Zap className="w-4 h-4 text-[#F5B841]" />
                    <span>Quick Demo Login (Ali Hassan)</span>
                  </button>
                </motion.form>
              ) : (
                <motion.form
                  key="signup-form"
                  initial={{ opacity: 0, x: 8 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -8 }}
                  transition={{ duration: 0.2 }}
                  onSubmit={handleSignUp}
                  className="space-y-3.5"
                >
                  <div>
                    <label
                      htmlFor="signup-name"
                      className="block text-xs font-bold text-[#1A0F05] mb-1.5"
                    >
                      Full Name
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-[#8C6A3E] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="signup-name"
                        type="text"
                        autoComplete="name"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="e.g. Ali Hassan"
                        className="w-full h-11 pl-10 pr-4 rounded-2xl bg-[#FFF9ED] border border-[#F0C987] text-sm text-[#1A0F05] placeholder:text-[#9C7B4F] focus:outline-none focus:border-[#D98A1C] focus:ring-3 focus:ring-[#F0A830]/20"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="signup-email"
                      className="block text-xs font-bold text-[#1A0F05] mb-1.5"
                    >
                      Email Address
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-[#8C6A3E] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="signup-email"
                        type="email"
                        autoComplete="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full h-11 pl-10 pr-4 rounded-2xl bg-[#FFF9ED] border border-[#F0C987] text-sm text-[#1A0F05] placeholder:text-[#9C7B4F] focus:outline-none focus:border-[#D98A1C] focus:ring-3 focus:ring-[#F0A830]/20"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="signup-phone"
                      className="block text-xs font-bold text-[#1A0F05] mb-1.5"
                    >
                      Phone Number
                    </label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-[#8C6A3E] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="signup-phone"
                        type="tel"
                        autoComplete="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="e.g. 0300 1234567"
                        className="w-full h-11 pl-10 pr-4 rounded-2xl bg-[#FFF9ED] border border-[#F0C987] text-sm text-[#1A0F05] placeholder:text-[#9C7B4F] focus:outline-none focus:border-[#D98A1C] focus:ring-3 focus:ring-[#F0A830]/20"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="signup-password"
                      className="block text-xs font-bold text-[#1A0F05] mb-1.5"
                    >
                      Password
                    </label>
                    <div className="relative">
                      <Lock className="w-4 h-4 text-[#8C6A3E] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="signup-password"
                        type={showPassword ? 'text' : 'password'}
                        autoComplete="new-password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Min. 6 characters"
                        className="w-full h-11 pl-10 pr-11 rounded-2xl bg-[#FFF9ED] border border-[#F0C987] text-sm text-[#1A0F05] placeholder:text-[#9C7B4F] focus:outline-none focus:border-[#D98A1C] focus:ring-3 focus:ring-[#F0A830]/20"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((p) => !p)}
                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                        className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#8C6A3E] hover:text-[#1A0F05] cursor-pointer"
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full mt-1 py-3.5 rounded-full bg-[#DC1E28] hover:bg-[#B8161F] text-white font-bold text-sm shadow-[0_10px_25px_rgba(220,30,40,0.3)] active:scale-[0.98] transition-all inline-flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Create Account &amp; Order</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </motion.form>
              )}
            </AnimatePresence>

            {/* Continue as Guest Link */}
            <div className="mt-6 pt-5 border-t border-[#F0C987]/60 text-center">
              <button
                type="button"
                onClick={handleGuestContinue}
                className="text-xs font-semibold text-[#7C4304] hover:text-[#DC1E28] underline underline-offset-4 decoration-[#F0C987] hover:decoration-[#DC1E28] transition-colors cursor-pointer"
              >
                Continue as Guest to preview menu →
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
