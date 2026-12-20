import React, { useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AlertCircle, CheckCircle2, Eye, EyeOff, Info, LogOut, ShieldAlert } from 'lucide-react';
import { PageHero } from '../components/common/PageHero';
import { useAuth } from '../context/AuthContext';
import { useMarket } from '../context/MarketContext';
import { useToast } from '../context/ToastContext';

type AuthMode = 'login' | 'signup' | 'forgot';

export const AuthPage: React.FC<{ defaultMode?: AuthMode }> = ({ defaultMode = 'login' }) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { user, signInDemo, signUpDemo, signOutDemo, requestPasswordResetDemo } = useAuth();
  const { market, setMarket } = useMarket();
  const { pushToast } = useToast();

  const paramMode = searchParams.get('mode') as AuthMode | null;
  const [mode, setMode] = useState<AuthMode>(
    paramMode === 'signup' || paramMode === 'forgot' || paramMode === 'login'
      ? paramMode
      : defaultMode
  );

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const [errors, setErrors] = useState<{ fullName?: string; email?: string; password?: string }>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const fullNameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (paramMode === 'login' || paramMode === 'signup' || paramMode === 'forgot') {
      setMode(paramMode);
      setErrors({});
      setTouched({});
      setStatusMessage(null);
    }
  }, [paramMode]);

  const switchMode = (next: AuthMode) => {
    setMode(next);
    setSearchParams({ mode: next });
    setErrors({});
    setTouched({});
    setStatusMessage(null);
  };

  const validate = () => {
    const next: { fullName?: string; email?: string; password?: string } = {};
    if (mode === 'signup' && (!fullName.trim() || fullName.trim().length < 2)) {
      next.fullName = 'Please enter your full name.';
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Enter a valid email address (e.g. collector@domain.com).';
    }
    if (mode !== 'forgot') {
      if (mode === 'signup') {
        if (!/(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[\W_]).{8,}/.test(password)) {
          next.password =
            'Password must be at least 8 characters and include uppercase, lowercase, number, and symbol.';
        }
      } else if (password.length < 8) {
        next.password = 'Enter your password (minimum 8 characters).';
      }
    }
    return next;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMessage(null);
    const v = validate();
    setErrors(v);
    setTouched({ fullName: true, email: true, password: true });

    if (Object.keys(v).length > 0) {
      if (v.fullName) fullNameRef.current?.focus();
      else if (v.email) emailRef.current?.focus();
      else if (v.password) passwordRef.current?.focus();
      return;
    }

    setSubmitting(true);
    try {
      if (mode === 'login') {
        await signInDemo(email, market);
        pushToast({
          tone: 'success',
          title: 'Demo Session Active',
          description: 'Signed into FERRADO Private Client UI demonstration.',
        });
      } else if (mode === 'signup') {
        await signUpDemo(fullName, email, market);
        pushToast({
          tone: 'success',
          title: 'Demo Account Preview Created',
          description: 'Session preview active (passwords are never stored in browser storage).',
        });
      } else {
        const msg = await requestPasswordResetDemo(email);
        setStatusMessage(msg);
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-[#F5F3EE] text-[#101010] min-h-screen">
      <PageHero
        eyebrow="Private Client Portal"
        title={
          mode === 'signup'
            ? 'Create Client Profile'
            : mode === 'forgot'
              ? 'Account Recovery'
              : 'Private Client Sign In'
        }
        subtitle="Access your FERRADO regional preferences and inquiry continuity. Clearly marked frontend demonstration pending backend identity provider integration."
      />

      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-20">
        <div className="max-w-xl mx-auto">
          {/* Transparent Frontend Demonstration & Production Security Banner */}
          <div className="mb-8 p-5 bg-[#101010] text-[#F5F3EE] border border-[#D8C8AA]/30 space-y-2 text-xs leading-relaxed">
            <div className="flex items-center gap-2 text-[#D8C8AA] font-semibold uppercase tracking-[0.18em]">
              <ShieldAlert className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Frontend Authentication Demonstration</span>
            </div>
            <p className="text-[#F5F3EE]/85">
              No authentication backend is attached in this build. Passwords are validated in memory
              only and are <strong>never stored in localStorage or sessionStorage</strong>.
            </p>
            <p className="text-[#929292]">
              <strong>Production Requirements:</strong> Server-side Argon2id/bcrypt password hashing,
              HttpOnly Secure SameSite session cookies (or OAuth 2.1 / OIDC), CSRF protection, and
              signed email verification tokens.
            </p>
          </div>

          {user ? (
            <div className="bg-[#FFFFFF] border border-[#101010]/15 p-8 sm:p-10 space-y-6">
              <div className="flex items-center gap-2 text-[#A51F25] text-xs font-semibold uppercase tracking-[0.2em]">
                <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                <span>Demo Session Active</span>
              </div>

              <div>
                <h2 className="font-serif text-3xl text-[#101010]">{user.fullName}</h2>
                <p className="mt-1 text-sm text-[#5A5A5A]">{user.email}</p>
                <p className="mt-2 inline-block px-2.5 py-1 bg-[#FAF9F5] border border-[#101010]/15 text-[11px] uppercase tracking-[0.14em]">
                  {user.tier} · {market === 'PK' ? 'Pakistan (PKR)' : 'International (USD)'}
                </p>
              </div>

              <div className="pt-5 border-t border-[#101010]/12 flex flex-wrap gap-3">
                <Link
                  to="/models"
                  className="px-5 py-3 bg-[#101010] text-[#F5F3EE] hover:bg-[#A51F25] text-xs font-semibold uppercase tracking-[0.18em] transition-colors"
                >
                  Browse Collection
                </Link>
                <Link
                  to="/purchase"
                  className="px-5 py-3 border border-[#101010]/25 text-xs font-semibold uppercase tracking-[0.18em] text-[#101010]"
                >
                  Start Inquiry
                </Link>
                <button
                  type="button"
                  onClick={signOutDemo}
                  className="ml-auto inline-flex items-center gap-1.5 px-4 py-3 text-xs uppercase tracking-[0.16em] text-[#A51F25] hover:underline cursor-pointer"
                >
                  <LogOut className="w-4 h-4" aria-hidden="true" />
                  <span>Sign Out</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-[#FFFFFF] border border-[#101010]/15 p-6 sm:p-10">
              {/* Mode Switcher */}
              <div className="grid grid-cols-3 border border-[#101010]/15 bg-[#FAF9F5] mb-8">
                <button
                  type="button"
                  onClick={() => switchMode('login')}
                  className={`py-3 text-xs font-semibold uppercase tracking-[0.15em] cursor-pointer transition-colors ${
                    mode === 'login' ? 'bg-[#101010] text-[#D8C8AA]' : 'text-[#5A5A5A] hover:text-[#101010]'
                  }`}
                >
                  Sign In
                </button>
                <button
                  type="button"
                  onClick={() => switchMode('signup')}
                  className={`py-3 text-xs font-semibold uppercase tracking-[0.15em] cursor-pointer transition-colors ${
                    mode === 'signup' ? 'bg-[#101010] text-[#D8C8AA]' : 'text-[#5A5A5A] hover:text-[#101010]'
                  }`}
                >
                  Sign Up
                </button>
                <button
                  type="button"
                  onClick={() => switchMode('forgot')}
                  className={`py-3 text-xs font-semibold uppercase tracking-[0.15em] cursor-pointer transition-colors ${
                    mode === 'forgot' ? 'bg-[#101010] text-[#D8C8AA]' : 'text-[#5A5A5A] hover:text-[#101010]'
                  }`}
                >
                  Reset
                </button>
              </div>

              {statusMessage && (
                <div
                  role="status"
                  className="mb-6 p-4 bg-[#FAF9F5] border-l-2 border-[#101010] text-xs sm:text-sm text-[#101010] flex items-start gap-2.5"
                >
                  <Info className="w-4 h-4 shrink-0 mt-0.5 text-[#A51F25]" aria-hidden="true" />
                  <span>{statusMessage}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {mode === 'signup' && (
                  <>
                    <div>
                      <label htmlFor="auth-fullname" className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#101010] mb-1.5">
                        Full Name <span aria-hidden="true" className="text-[#A51F25]">*</span>
                      </label>
                      <input
                        ref={fullNameRef}
                        id="auth-fullname"
                        name="fullName"
                        type="text"
                        required
                        autoComplete="name"
                        value={fullName}
                        onChange={(e) => {
                          setFullName(e.target.value);
                          if (errors.fullName) setErrors((p) => ({ ...p, fullName: undefined }));
                        }}
                        aria-invalid={Boolean(errors.fullName && touched.fullName)}
                        aria-describedby={errors.fullName ? 'auth-fullname-err' : undefined}
                        className="w-full min-h-[48px] bg-[#FAF9F5] border border-[#101010]/20 px-4 py-2.5 text-base text-[#101010]"
                      />
                      {errors.fullName && touched.fullName && (
                        <p id="auth-fullname-err" className="mt-1.5 text-xs text-[#A51F25]">
                          Error: {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <span className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#101010] mb-1.5">
                        Preferred Showroom Market
                      </span>
                      <div className="grid grid-cols-2 gap-3">
                        <button
                          type="button"
                          onClick={() => setMarket('PK')}
                          className={`py-2.5 text-xs uppercase tracking-[0.14em] border cursor-pointer ${
                            market === 'PK'
                              ? 'bg-[#101010] text-[#D8C8AA] border-[#101010] font-semibold'
                              : 'border-[#101010]/20 text-[#101010]'
                          }`}
                        >
                          Pakistan (PKR)
                        </button>
                        <button
                          type="button"
                          onClick={() => setMarket('INTL')}
                          className={`py-2.5 text-xs uppercase tracking-[0.14em] border cursor-pointer ${
                            market === 'INTL'
                              ? 'bg-[#101010] text-[#D8C8AA] border-[#101010] font-semibold'
                              : 'border-[#101010]/20 text-[#101010]'
                          }`}
                        >
                          International (USD)
                        </button>
                      </div>
                    </div>
                  </>
                )}

                <div>
                  <label htmlFor="auth-email" className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#101010] mb-1.5">
                    Email Address <span aria-hidden="true" className="text-[#A51F25]">*</span>
                  </label>
                  <input
                    ref={emailRef}
                    id="auth-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="username"
                    spellCheck={false}
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
                    }}
                    aria-invalid={Boolean(errors.email && touched.email)}
                    aria-describedby={errors.email ? 'auth-email-err' : undefined}
                    className="w-full min-h-[48px] bg-[#FAF9F5] border border-[#101010]/20 px-4 py-2.5 text-base text-[#101010]"
                  />
                  {errors.email && touched.email && (
                    <p id="auth-email-err" className="mt-1.5 text-xs text-[#A51F25]">
                      Error: {errors.email}
                    </p>
                  )}
                </div>

                {mode !== 'forgot' && (
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label htmlFor="auth-password" className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#101010]">
                        Password <span aria-hidden="true" className="text-[#A51F25]">*</span>
                      </label>
                      {mode === 'login' && (
                        <button
                          type="button"
                          onClick={() => switchMode('forgot')}
                          className="text-xs text-[#A51F25] hover:underline cursor-pointer"
                        >
                          Forgot password?
                        </button>
                      )}
                    </div>

                    {/* Place rules/hints ABOVE input per Modern Web Guidance */}
                    {mode === 'signup' ? (
                      <p id="auth-pwd-rules" className="text-[11px] text-[#5A5A5A] mb-2">
                        Minimum 8 characters with uppercase, lowercase, digit, and special character.
                      </p>
                    ) : (
                      <p id="auth-pwd-rules" className="text-[11px] text-[#5A5A5A] mb-2">
                        At least 8 characters.
                      </p>
                    )}

                    <div className="relative">
                      <input
                        ref={passwordRef}
                        id="auth-password"
                        name="password"
                        type={showPassword ? 'text' : 'password'}
                        required
                        minLength={8}
                        autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
                        value={password}
                        onChange={(e) => {
                          setPassword(e.target.value);
                          if (errors.password) setErrors((p) => ({ ...p, password: undefined }));
                        }}
                        aria-invalid={Boolean(errors.password && touched.password)}
                        aria-describedby={`auth-pwd-rules${errors.password ? ' auth-pwd-err' : ''}`}
                        className="w-full min-h-[48px] bg-[#FAF9F5] border border-[#101010]/20 pl-4 pr-12 py-2.5 text-base text-[#101010]"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((s) => !s)}
                        aria-pressed={showPassword}
                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                        className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-[#5A5A5A] hover:text-[#101010] cursor-pointer"
                      >
                        {showPassword ? (
                          <EyeOff className="w-4 h-4" aria-hidden="true" />
                        ) : (
                          <Eye className="w-4 h-4" aria-hidden="true" />
                        )}
                      </button>
                    </div>

                    {errors.password && touched.password && (
                      <p id="auth-pwd-err" className="mt-1.5 text-xs text-[#A51F25] flex items-start gap-1.5">
                        <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                        <span>Error: {errors.password}</span>
                      </p>
                    )}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-4 bg-[#101010] hover:bg-[#A51F25] disabled:opacity-60 text-[#F5F3EE] text-xs font-semibold uppercase tracking-[0.2em] transition-colors cursor-pointer"
                >
                  {submitting
                    ? 'Processing...'
                    : mode === 'signup'
                      ? 'Create Account (Demo)'
                      : mode === 'forgot'
                        ? 'Request Password Reset'
                        : 'Sign In'}
                </button>
              </form>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
