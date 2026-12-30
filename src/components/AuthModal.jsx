import { useState, useEffect } from 'react'
import {
  X,
  Eye,
  EyeOff,
  LogOut,
  Loader2,
  AlertCircle,
  CheckCircle2,
  MailCheck,
  RefreshCw,
} from 'lucide-react'
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  updateProfile,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithPopup,
  signOut,
} from 'firebase/auth'
import { ref, set, update } from 'firebase/database'
import { auth, db, googleProvider } from '../firebase'

function GoogleIcon({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="#EA4335"
        d="M12 10.2v3.9h5.4c-.2 1.3-1.5 3.8-5.4 3.8-3.3 0-6-2.7-6-6s2.7-6 6-6c1.9 0 3.1.8 3.8 1.5l2.6-2.5C16.8 3.4 14.6 2.5 12 2.5 6.8 2.5 2.5 6.8 2.5 12s4.3 9.5 9.5 9.5c5.5 0 9.1-3.8 9.1-9.2 0-.6-.1-1.1-.2-1.6H12z"
      />
      <path
        fill="#FBBC05"
        d="M3.6 7.3l3.2 2.3C7.7 7.6 9.7 6 12 6c1.9 0 3.1.8 3.8 1.5l2.6-2.5C16.8 3.4 14.6 2.5 12 2.5c-3.6 0-6.8 2.1-8.4 4.8z"
      />
      <path
        fill="#34A853"
        d="M12 21.5c2.5 0 4.7-.8 6.2-2.3l-3-2.3c-.8.6-1.9 1-3.2 1-3.8 0-5.1-2.5-5.4-3.7l-3.2 2.4c1.6 3 4.8 4.9 8.6 4.9z"
      />
      <path
        fill="#4285F4"
        d="M21.1 12.3c0-.6-.1-1.1-.2-1.6H12v3.9h5.4c-.3 1.2-1 2.2-2.2 2.9l3 2.3c1.8-1.6 2.9-4.1 2.9-7.5z"
      />
    </svg>
  )
}

function getFriendlyFirebaseError(err) {
  const code = err?.code || ''
  switch (code) {
    case 'auth/invalid-email':
      return 'Please enter a valid email address.'
    case 'auth/user-not-found':
    case 'auth/wrong-password':
    case 'auth/invalid-credential':
      return 'Invalid email or password. Please check your credentials and try again.'
    case 'auth/email-already-in-use':
      return 'An account with this email already exists. Try logging in instead.'
    case 'auth/weak-password':
      return 'Password should be at least 6 characters long.'
    case 'auth/too-many-requests':
      return 'Too many requests. Please wait a moment before trying again.'
    case 'auth/popup-closed-by-user':
      return 'Google sign-in popup was closed before completing.'
    case 'auth/popup-blocked':
      return 'Popup was blocked by your browser. Please allow popups and retry.'
    case 'auth/operation-not-allowed':
      return 'Enable this sign-in method in Firebase Console → Authentication → Sign-in method.'
    case 'auth/unauthorized-domain':
      return 'Add this domain in Firebase Console → Authentication → Settings → Authorized domains.'
    case 'auth/network-request-failed':
      return 'Network error. Please check your internet connection.'
    default:
      return err?.message?.replace(/^Firebase:\s*/i, '') || 'Authentication failed. Please try again.'
  }
}

async function saveUserToDatabase(firebaseUser, overrides = {}) {
  try {
    const userRef = ref(db, `users/${firebaseUser.uid}`)
    const now = new Date().toISOString()
    const payload = {
      uid: firebaseUser.uid,
      name:
        overrides.name ||
        firebaseUser.displayName ||
        (firebaseUser.email ? firebaseUser.email.split('@')[0] : 'Customer'),
      email: firebaseUser.email || '',
      photoURL: firebaseUser.photoURL || '',
      emailVerified: Boolean(firebaseUser.emailVerified),
      provider: overrides.provider || firebaseUser.providerData?.[0]?.providerId || 'password',
      lastLoginAt: now,
    }
    if (overrides.isNewUser) {
      payload.createdAt = now
      await set(userRef, payload)
    } else {
      await update(userRef, payload)
    }
  } catch {
    // Do not block auth UX if database rules temporarily reject writes
  }
}

export default function AuthModal({ isOpen, onClose, user, onNotify, onUserUpdated }) {
  const [mode, setMode] = useState('login')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [googleLoading, setGoogleLoading] = useState(false)
  const [verifyLoading, setVerifyLoading] = useState(false)
  const [error, setError] = useState('')
  const [info, setInfo] = useState('')

  useEffect(() => {
    if (isOpen && !info.includes('activation')) {
      setError('')
    }
  }, [isOpen, mode])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    if (isOpen) {
      window.addEventListener('keydown', onKey)
      document.body.style.overflow = 'hidden'
    }
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  const clearFields = () => {
    setName('')
    setEmail('')
    setPassword('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setInfo('')

    const cleanEmail = email.trim()
    if (!cleanEmail || !password) {
      setError('Please enter both your email address and password.')
      return
    }
    if (mode === 'signup' && password.length < 6) {
      setError('Password must be at least 6 characters long.')
      return
    }
    if (mode === 'signup' && !name.trim()) {
      setError('Please enter your full name.')
      return
    }

    setLoading(true)
    try {
      if (mode === 'signup') {
        const credential = await createUserWithEmailAndPassword(auth, cleanEmail, password)
        await updateProfile(credential.user, { displayName: name.trim() })

        // Send account activation / verification email
        await sendEmailVerification(credential.user)

        // Save user profile to Firebase Realtime Database
        await saveUserToDatabase(credential.user, {
          name: name.trim(),
          provider: 'password',
          isNewUser: true,
        })

        onUserUpdated?.({
          uid: credential.user.uid,
          name: name.trim(),
          email: credential.user.email || cleanEmail,
          photoURL: credential.user.photoURL || '',
          emailVerified: false,
        })

        clearFields()
        setInfo(
          `Activation link sent to ${cleanEmail}! Please open your inbox (or Spam folder) and click the link to activate your account.`
        )
        onNotify?.(`Activation link sent to ${cleanEmail}`)
      } else {
        const credential = await signInWithEmailAndPassword(auth, cleanEmail, password)
        await saveUserToDatabase(credential.user, { provider: 'password' })

        const displayName = credential.user.displayName || cleanEmail.split('@')[0]
        onUserUpdated?.({
          uid: credential.user.uid,
          name: displayName,
          email: credential.user.email || cleanEmail,
          photoURL: credential.user.photoURL || '',
          emailVerified: Boolean(credential.user.emailVerified),
        })

        clearFields()
        if (!credential.user.emailVerified) {
          setInfo(
            'Your email is not verified yet. Use the button below to resend your activation link.'
          )
        } else {
          onNotify?.(`Welcome back, ${displayName.split(' ')[0]}!`)
          onClose()
        }
      }
    } catch (err) {
      setError(getFriendlyFirebaseError(err))
    } finally {
      setLoading(false)
    }
  }

  const handleGoogleSignIn = async () => {
    setError('')
    setInfo('')
    setGoogleLoading(true)
    try {
      const result = await signInWithPopup(auth, googleProvider)
      await saveUserToDatabase(result.user, { provider: 'google.com' })
      const firstName = (result.user.displayName || 'Friend').split(' ')[0]
      onNotify?.(`Signed in as ${firstName}`)
      clearFields()
      onClose()
    } catch (err) {
      setError(getFriendlyFirebaseError(err))
    } finally {
      setGoogleLoading(false)
    }
  }

  const handleResendVerification = async () => {
    if (!auth.currentUser) return
    setError('')
    setInfo('')
    setVerifyLoading(true)
    try {
      await sendEmailVerification(auth.currentUser)
      setInfo(
        `Activation link re-sent to ${auth.currentUser.email}. Check your inbox and Spam folder.`
      )
      onNotify?.('Activation link sent!')
    } catch (err) {
      setError(getFriendlyFirebaseError(err))
    } finally {
      setVerifyLoading(false)
    }
  }

  const handleRefreshVerification = async () => {
    if (!auth.currentUser) return
    setError('')
    setInfo('')
    setVerifyLoading(true)
    try {
      await auth.currentUser.reload()
      const refreshed = auth.currentUser
      await saveUserToDatabase(refreshed)
      onUserUpdated?.({
        uid: refreshed.uid,
        name:
          refreshed.displayName ||
          (refreshed.email ? refreshed.email.split('@')[0] : 'Customer'),
        email: refreshed.email || '',
        photoURL: refreshed.photoURL || '',
        emailVerified: Boolean(refreshed.emailVerified),
      })
      if (refreshed.emailVerified) {
        setInfo('Your email is now verified and your account is active!')
        onNotify?.('Email verified!')
      } else {
        setError('Still not verified. Please click the activation link in your email first.')
      }
    } catch (err) {
      setError(getFriendlyFirebaseError(err))
    } finally {
      setVerifyLoading(false)
    }
  }

  const handleForgotPassword = async () => {
    setError('')
    setInfo('')
    const cleanEmail = email.trim()
    if (!cleanEmail) {
      setError('Enter your email address above first to reset your password.')
      return
    }
    setLoading(true)
    try {
      await sendPasswordResetEmail(auth, cleanEmail)
      setInfo(`Password reset link sent to ${cleanEmail}. Check your inbox.`)
    } catch (err) {
      setError(getFriendlyFirebaseError(err))
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = async () => {
    setError('')
    setInfo('')
    setLoading(true)
    try {
      await signOut(auth)
      onNotify?.('Signed out successfully')
      onClose()
    } catch (err) {
      setError(getFriendlyFirebaseError(err))
    } finally {
      setLoading(false)
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1A0F05]/50 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
    >
      <div
        className="w-full max-w-md max-h-[92vh] overflow-y-auto rounded-3xl bg-white border border-[#F0C987]/80 shadow-[0_32px_70px_-20px_rgba(26,15,5,0.4)] animate-pop-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="h-1.5 bg-gradient-to-r from-[#DC1E28] via-[#F0A830] to-[#1A0F05]" />

        <div className="p-7 sm:p-8">
          <div className="flex items-start justify-between gap-3">
            <div>
              <span className="font-brand text-3xl text-[#DC1E28] leading-none inline-block -rotate-2">
                Épizza
              </span>
              <h2
                id="auth-modal-title"
                className="mt-3 font-editorial text-2xl font-semibold text-[#1A0F05]"
              >
                {user
                  ? `Welcome, ${(user.name || 'Guest').split(' ')[0]}`
                  : mode === 'login'
                    ? 'Sign in to Épizza'
                    : 'Create an account'}
              </h2>
              <p className="text-xs text-[#5B432A] mt-1">
                {user
                  ? user.email
                  : 'We’ll email you an activation link to verify your account.'}
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="p-2 rounded-full text-[#7C4304] hover:bg-[#FEF0C7] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {error && (
            <div className="mt-4 flex items-start gap-2 px-3.5 py-2.5 rounded-2xl bg-red-50 border border-red-200 text-xs font-medium text-[#DC1E28]">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {info && (
            <div className="mt-4 flex items-start gap-2 px-3.5 py-2.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs font-medium text-emerald-800">
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-600" />
              <span>{info}</span>
            </div>
          )}

          {user ? (
            <div className="mt-6 space-y-4">
              <div className="p-4 rounded-2xl bg-[#FFF7E6] border border-[#F0C987]/70 flex items-center gap-3.5">
                {user.photoURL ? (
                  <img
                    src={user.photoURL}
                    alt={user.name}
                    className="w-11 h-11 rounded-full object-cover border border-[#D98A1C]"
                  />
                ) : (
                  <div className="w-11 h-11 rounded-full bg-[#1A0F05] text-[#F5B841] font-bold text-sm flex items-center justify-center shrink-0">
                    {(user.name || user.email || 'U')[0].toUpperCase()}
                  </div>
                )}
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-bold text-[#1A0F05] truncate">{user.name}</p>
                  <p className="text-xs text-[#5B432A] truncate">{user.email}</p>
                  <span
                    className={`mt-1 inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      user.emailVerified
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-[#FEF0C7] text-[#7C4304] border border-[#D98A1C]/40'
                    }`}
                  >
                    {user.emailVerified ? (
                      <>
                        <CheckCircle2 className="w-3 h-3" /> Email Verified
                      </>
                    ) : (
                      <>
                        <MailCheck className="w-3 h-3" /> Pending Activation
                      </>
                    )}
                  </span>
                </div>
              </div>

              {!user.emailVerified && (
                <div className="p-4 rounded-2xl bg-[#1A0F05] text-[#FFF4DF] space-y-3 border border-[#F5B841]/30">
                  <p className="text-xs leading-relaxed">
                    Please verify <strong className="text-[#F5B841]">{user.email}</strong> by
                    clicking the activation link we sent to your inbox.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <button
                      type="button"
                      disabled={verifyLoading}
                      onClick={handleResendVerification}
                      className="py-2 px-3 rounded-full bg-[#F5B841] hover:bg-[#F0A830] text-[#1A0F05] text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-60"
                    >
                      {verifyLoading ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      ) : (
                        <MailCheck className="w-3.5 h-3.5" />
                      )}
                      <span>Resend Link</span>
                    </button>
                    <button
                      type="button"
                      disabled={verifyLoading}
                      onClick={handleRefreshVerification}
                      className="py-2 px-3 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-60"
                    >
                      <RefreshCw className={`w-3.5 h-3.5 ${verifyLoading ? 'animate-spin' : ''}`} />
                      <span>I&apos;ve Verified</span>
                    </button>
                  </div>
                </div>
              )}

              <button
                type="button"
                disabled={loading}
                onClick={handleLogout}
                className="w-full py-3 rounded-full bg-[#FFF7E6] hover:bg-red-50 border border-[#F0C987] hover:border-red-200 text-[#DC1E28] font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-60"
              >
                {loading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <LogOut className="w-4 h-4" />
                )}
                <span>Log Out</span>
              </button>
            </div>
          ) : (
            <>
              <div className="mt-5 grid grid-cols-2 p-1 rounded-full bg-[#FEF0C7]/75 border border-[#F0C987] gap-1">
                <button
                  type="button"
                  onClick={() => {
                    setError('')
                    setInfo('')
                    setMode('login')
                  }}
                  className={`py-2 rounded-full text-xs font-bold transition-all duration-300 cursor-pointer ${
                    mode === 'login'
                      ? 'bg-[#DC1E28] text-white shadow-sm'
                      : 'text-[#7C4304] hover:text-[#1A0F05]'
                  }`}
                >
                  Login
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setError('')
                    setInfo('')
                    setMode('signup')
                  }}
                  className={`py-2 rounded-full text-xs font-bold transition-all duration-300 cursor-pointer ${
                    mode === 'signup'
                      ? 'bg-[#DC1E28] text-white shadow-sm'
                      : 'text-[#7C4304] hover:text-[#1A0F05]'
                  }`}
                >
                  Sign Up
                </button>
              </div>

              <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                {mode === 'signup' && (
                  <div>
                    <label
                      htmlFor="epizza-auth-name"
                      className="block text-xs font-bold text-[#1A0F05] mb-1.5"
                    >
                      Full Name
                    </label>
                    <input
                      id="epizza-auth-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Ali Hassan"
                      autoComplete="name"
                      className="w-full h-11 px-4 rounded-2xl bg-[#FFF7E6] border border-[#F0C987]/80 text-sm text-[#1A0F05] placeholder:text-[#8C6A3E]/70 focus:outline-none focus:border-[#D98A1C] focus:ring-3 focus:ring-[#F0A830]/20"
                    />
                  </div>
                )}

                <div>
                  <label
                    htmlFor="epizza-auth-email"
                    className="block text-xs font-bold text-[#1A0F05] mb-1.5"
                  >
                    Email Address
                  </label>
                  <input
                    id="epizza-auth-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    autoComplete="email"
                    className="w-full h-11 px-4 rounded-2xl bg-[#FFF7E6] border border-[#F0C987]/80 text-sm text-[#1A0F05] placeholder:text-[#8C6A3E]/70 focus:outline-none focus:border-[#D98A1C] focus:ring-3 focus:ring-[#F0A830]/20"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label
                      htmlFor="epizza-auth-password"
                      className="block text-xs font-bold text-[#1A0F05]"
                    >
                      Password
                    </label>
                    {mode === 'login' && (
                      <button
                        type="button"
                        onClick={handleForgotPassword}
                        disabled={loading}
                        className="text-[11px] font-semibold text-[#D98A1C] hover:text-[#7C4304] cursor-pointer"
                      >
                        Forgot Password?
                      </button>
                    )}
                  </div>
                  <div className="relative">
                    <input
                      id="epizza-auth-password"
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder={
                        mode === 'signup' ? 'At least 6 characters' : 'Enter your password'
                      }
                      autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                      className="w-full h-11 pl-4 pr-11 rounded-2xl bg-[#FFF7E6] border border-[#F0C987]/80 text-sm text-[#1A0F05] placeholder:text-[#8C6A3E]/70 focus:outline-none focus:border-[#D98A1C] focus:ring-3 focus:ring-[#F0A830]/20"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 rounded-full text-[#7C4304] hover:text-[#DC1E28] cursor-pointer"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading || googleLoading}
                  className="w-full py-3.5 rounded-full bg-[#DC1E28] hover:bg-[#B8161F] disabled:opacity-65 text-white font-bold text-sm shadow-[0_10px_25px_rgba(220,30,40,0.3)] active:scale-[0.98] transition-all inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  {loading && <Loader2 className="w-4 h-4 animate-spin" />}
                  <span>{mode === 'login' ? 'Login' : 'Sign Up & Send Activation Link'}</span>
                </button>
              </form>

              <div className="my-4 flex items-center gap-3">
                <span className="flex-1 h-px bg-[#F0C987]/60" />
                <span className="text-[11px] uppercase tracking-wider text-[#8C6A3E] font-semibold">
                  or
                </span>
                <span className="flex-1 h-px bg-[#F0C987]/60" />
              </div>

              <button
                type="button"
                disabled={loading || googleLoading}
                onClick={handleGoogleSignIn}
                className="w-full py-3 rounded-full bg-white hover:bg-[#FFF7E6] border border-[#F0C987] text-[#1A0F05] font-semibold text-sm shadow-sm inline-flex items-center justify-center gap-2.5 transition-colors cursor-pointer disabled:opacity-65"
              >
                {googleLoading ? (
                  <Loader2 className="w-4 h-4 animate-spin text-[#D98A1C]" />
                ) : (
                  <GoogleIcon className="w-4 h-4" />
                )}
                <span>Continue with Google</span>
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
