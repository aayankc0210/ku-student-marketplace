import { useState } from 'react'
import {
  Bike,
  BookOpen,
  ChevronRight,
  Eye,
  EyeOff,
  Lamp,
  Laptop,
  Mail,
  ShoppingBag,
  Store,
} from 'lucide-react'
import kuCampusImg from '../../assets/ku-campus.jpg';
import kuLogoImg from '../../assets/ku-logo.jpg';

const CAMPUS_IMAGE_URL = kuCampusImg;

const HERO_CATEGORIES = [
  { label: 'Textbooks', Icon: BookOpen },
  { label: 'Hostel Gear', Icon: Lamp },
  { label: 'Electronics', Icon: Laptop },
  { label: 'Bicycles', Icon: Bike },
]

const inputClassName =
  'w-full h-11 rounded-md border border-[#262630] bg-[#16161D] px-3 text-sm text-[#F3F4F6] placeholder:text-[#9CA3AF]/75 transition-colors focus:border-[#3B82F6] focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/20'

function BrandHeader({ compact = false }) {
  return (
    <div className="flex items-center gap-3">
      <img
        src={kuLogoImg}
        alt="Kathmandu University"
        className={`shrink-0 rounded-full object-cover ${
          compact ? 'h-8 w-8' : 'h-10 w-10'
        }`}
      />
      <div className="flex flex-col leading-tight">
        <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#F3F4F6]">
          KATHMANDU UNIVERSITY
        </span>
        <span className="text-xs text-[#9CA3AF]">Marketplace</span>
      </div>
    </div>
  )
}

function GoogleIcon() {
  return (
    <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      />
    </svg>
  )
}

export default function AuthPage({ initialMode = 'login' }) {
  const [mode, setMode] = useState(initialMode)
  const [role, setRole] = useState('buyer')
  const [showPassword, setShowPassword] = useState(false)
  const [heroImgFailed, setHeroImgFailed] = useState(false)

  const [loginForm, setLoginForm] = useState({
    email: '',
    password: '',
    keepSignedIn: true,
  })

  const [registerForm, setRegisterForm] = useState({
    fullName: '',
    email: '',
    departmentBatch: '',
    password: '',
  })

  const isLogin = mode === 'login'

  const handleModeChange = (nextMode) => {
    setMode(nextMode)
    setShowPassword(false)
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const payload = isLogin
      ? {
          action: 'login',
          role,
          ...loginForm,
        }
      : {
          action: 'register',
          role,
          ...registerForm,
        }

    console.log('[AuthPage] Submitted form payload:', payload)
  }

  const handleGoogleSso = () => {
    console.log('[AuthPage] Google SSO clicked:', { action: mode, role })
  }

  const handleForgotPassword = () => {
    console.log('[AuthPage] Forgot password clicked:', { email: loginForm.email })
  }

  return (
    <div className="min-h-screen w-full bg-[#080813] text-[#F3F4F6] lg:grid lg:grid-cols-2">
      {/* Desktop Left Column: Editorial Campus Hero */}
      <aside className="relative hidden min-h-screen flex-col justify-end overflow-hidden bg-[#080813] lg:flex">
        {!heroImgFailed && (
          <img
            src={CAMPUS_IMAGE_URL}
            alt="Kathmandu University campus"
            onError={() => setHeroImgFailed(true)}
            className="absolute inset-0 h-full w-full object-cover"
          />
        )}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to bottom, transparent 35%, rgba(8, 8, 19, 0.92) 100%)',
          }}
        />

        <div className="relative z-10 p-12">
          <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-[#F3F4F6]/85">
            KATHMANDU UNIVERSITY · STUDENT MARKETPLACE
          </p>
          <h2 className="mt-3 font-serif text-4xl font-semibold tracking-tight text-[#F3F4F6] lg:text-5xl">
            KU Student Marketplace
          </h2>
          <p className="mt-3 max-w-md text-base leading-relaxed text-[#F3F4F6]/85">
            Buy, sell, swap, and borrow campus essentials within the Kathmandu
            University student community.
          </p>

          <ul className="mt-6 flex flex-wrap items-center gap-y-2 text-xs font-medium text-[#F3F4F6]/85">
            {HERO_CATEGORIES.map(({ label, Icon }, index) => (
              <li key={label} className="flex items-center">
                {index > 0 && (
                  <span className="mx-2.5 text-[#F3F4F6]/85/60" aria-hidden="true">
                    ·
                  </span>
                )}
                <Icon className="mr-1.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{label}</span>
              </li>
            ))}
          </ul>
        </div>
      </aside>

      {/* Right Column: Auth Panel */}
      <div className="flex min-h-screen flex-col bg-[#0E0E13]">
        {/* Mobile Compact Header Bar */}
        <header className="flex items-center justify-between border-b border-[#262630] bg-[#0E0E13] px-6 py-3.5 lg:hidden">
          <BrandHeader compact />
          <span className="text-[11px] font-medium uppercase tracking-[0.08em] text-[#9CA3AF]">
            Dhulikhel
          </span>
        </header>

        <main className="flex flex-1 items-center justify-center">
          <div className="w-full max-w-[440px] px-8 py-10 lg:px-12">
            {/* Desktop Brand Header */}
            <div className="hidden lg:block">
              <BrandHeader />
            </div>

            {/* Greeting Block */}
            <div className="lg:mt-7">
              <h1 className="font-serif text-[28px] font-semibold leading-tight tracking-tight text-[#F3F4F6] lg:text-[32px]">
                {isLogin ? 'Welcome back!' : 'Create your account'}
              </h1>
              <p className="mt-1.5 text-sm text-[#9CA3AF]">
                Log in with your account
              </p>
            </div>

            {/* Mode Switcher Tabs */}
            <div
              className="mt-6 grid grid-cols-2 border-b border-[#262630]"
              role="tablist"
              aria-label="Authentication mode"
            >
              <button
                type="button"
                role="tab"
                aria-selected={isLogin}
                onClick={() => handleModeChange('login')}
                className={`-mb-px cursor-pointer pb-3 text-center text-sm font-medium transition-colors ${
                  isLogin
                    ? 'border-b-2 border-[#3B82F6] text-[#F3F4F6]'
                    : 'text-[#9CA3AF] hover:text-[#F3F4F6]'
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={!isLogin}
                onClick={() => handleModeChange('register')}
                className={`-mb-px cursor-pointer pb-3 text-center text-sm font-medium transition-colors ${
                  !isLogin
                    ? 'border-b-2 border-[#3B82F6] text-[#F3F4F6]'
                    : 'text-[#9CA3AF] hover:text-[#F3F4F6]'
                }`}
              >
                Register
              </button>
            </div>

            {/* Role Selector */}
            <div className="mt-5">
              <span className="mb-2 block text-xs font-medium text-[#9CA3AF]">
                Continue as
              </span>
              <div
                className="grid grid-cols-2 gap-2 rounded-md border border-[#262630] bg-[#080813] p-1"
                role="radiogroup"
                aria-label="Account role"
              >
                {[
                  { id: 'buyer', label: 'Buyer', Icon: ShoppingBag },
                  { id: 'seller', label: 'Seller', Icon: Store },
                ].map(({ id, label, Icon }) => {
                  const active = role === id
                  return (
                    <button
                      key={id}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => setRole(id)}
                      className={`flex cursor-pointer items-center justify-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                        active
                          ? 'border border-[#262630] bg-[#16161D] text-[#F3F4F6]'
                          : 'border border-transparent text-[#9CA3AF] hover:text-[#F3F4F6]'
                      }`}
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                      <span>{label}</span>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              {!isLogin && (
                <div>
                  <label
                    htmlFor="fullName"
                    className="mb-1.5 block text-sm font-medium text-[#F3F4F6]"
                  >
                    Full Name
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Aayan KC"
                    value={registerForm.fullName}
                    onChange={(e) =>
                      setRegisterForm((prev) => ({
                        ...prev,
                        fullName: e.target.value,
                      }))
                    }
                    className={inputClassName}
                  />
                </div>
              )}

              <div>
                <label
                  htmlFor="email"
                  className="mb-1.5 block text-sm font-medium text-[#F3F4F6]"
                >
                  {isLogin ? 'Email' : 'Email'}
                </label>
                <div className="relative">
                  <Mail
                    className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#9CA3AF]"
                    aria-hidden="true"
                  />
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="yourname@gmail.com"
                    autoComplete="email"
                    value={isLogin ? loginForm.email : registerForm.email}
                    onChange={(e) => {
                      const value = e.target.value
                      if (isLogin) {
                        setLoginForm((prev) => ({ ...prev, email: value }))
                      } else {
                        setRegisterForm((prev) => ({ ...prev, email: value }))
                      }
                    }}
                    className={`${inputClassName} pl-9`}
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="password"
                  className="mb-1.5 block text-sm font-medium text-[#F3F4F6]"
                >
                  Password
                </label>
                <div className="relative">
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    required
                    autoComplete={isLogin ? 'current-password' : 'new-password'}
                    placeholder="Enter your password"
                    value={isLogin ? loginForm.password : registerForm.password}
                    onChange={(e) => {
                      const value = e.target.value
                      if (isLogin) {
                        setLoginForm((prev) => ({ ...prev, password: value }))
                      } else {
                        setRegisterForm((prev) => ({ ...prev, password: value }))
                      }
                    }}
                    className={`${inputClassName} pr-20`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute top-1/2 right-3 flex -translate-y-1/2 cursor-pointer items-center gap-1 text-xs font-medium text-[#9CA3AF] hover:text-[#F3F4F6]"
                  >
                    {showPassword ? (
                      <>
                        <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Hide</span>
                      </>
                    ) : (
                      <>
                        <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Show</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {isLogin && (
                <div className="flex items-center justify-between pt-0.5 text-sm">
                  <label className="flex cursor-pointer items-center gap-2 text-[#9CA3AF]">
                    <input
                      type="checkbox"
                      checked={loginForm.keepSignedIn}
                      onChange={(e) =>
                        setLoginForm((prev) => ({
                          ...prev,
                          keepSignedIn: e.target.checked,
                        }))
                      }
                      className="h-4 w-4 rounded border-[#262630] bg-[#16161D] accent-[#3B82F6]"
                    />
                    <span>Keep me signed in</span>
                  </label>
                  <button
                    type="button"
                    onClick={handleForgotPassword}
                    className="cursor-pointer font-medium text-[#60A5FA] hover:underline"
                  >
                    Forgot password?
                  </button>
                </div>
              )}

              <button
                type="submit"
                className="relative flex h-11 w-full cursor-pointer items-center justify-center rounded-md bg-[#3B82F6] px-4 text-sm font-medium text-white transition-colors hover:bg-[#60A5FA] focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/30"
              >
                <span>
                  {isLogin ? 'Sign In' : 'Create Account'}
                </span>
                <ChevronRight
                  className="absolute right-3.5 h-4 w-4 opacity-85"
                  aria-hidden="true"
                />
              </button>
            </form>

            {/* Divider */}
            <div className="my-5 flex items-center">
              <div className="h-px flex-1 bg-[#262630]" />
              <div className="h-px flex-1 bg-[#262630]" />
            </div>

            {/* Footer */}
            <footer className="mt-6 space-y-3 text-center">
              <p className="text-sm text-[#9CA3AF]">
                {isLogin ? (
                  <>
                    Don&apos;t have an account?{' '}
                    <button
                      type="button"
                      onClick={() => handleModeChange('register')}
                      className="cursor-pointer font-medium text-[#60A5FA] hover:underline"
                    >
                      Create an account
                    </button>
                  </>
                ) : (
                  <>
                    Already have an account?{' '}
                    <button
                      type="button"
                      onClick={() => handleModeChange('login')}
                      className="cursor-pointer font-medium text-[#60A5FA] hover:underline"
                    >
                      Sign in
                    </button>
                  </>
                )}
              </p>
              <p className="text-xs text-[#9CA3AF]">
                Kathmandu University · Sem Project Proof of Concept · Dhulikhel,
                Nepal
              </p>
            </footer>
          </div>
        </main>
      </div>
    </div>
  )
}
