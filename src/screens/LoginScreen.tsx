import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  Mail,
  User,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { FabricWave } from '../components/FabricWave';

const GMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@gmail\.com$/i;
const SMOOTH_EASE = [0.22, 1, 0.36, 1] as const;

export const LoginScreen: React.FC = () => {
  const {
    route,
    signInWithGmail,
    signUpWithGmail,
    sendPasswordReset,
    showToast,
  } = useApp();
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [infoMessage, setInfoMessage] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const isEmailValid = GMAIL_REGEX.test(email.trim());
  const isPasswordValid = password.length >= 6;
  const isNameValid = mode === 'login' || name.trim().length > 0;
  const isFormValid = isEmailValid && isPasswordValid && isNameValid;

  const missingHint = !isNameValid
    ? 'Enter your full name to continue.'
    : !isEmailValid
    ? 'Enter a valid Gmail ID (@gmail.com) to continue.'
    : !isPasswordValid
    ? 'Enter a password of at least 6 characters.'
    : null;

  const handleEmailChange = (value: string) => {
    setEmail(value);
    if (error) setError(null);
    if (infoMessage) setInfoMessage(null);
  };

  const handlePasswordChange = (value: string) => {
    setPassword(value);
    if (error) setError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedEmail = email.trim().toLowerCase();

    if (mode === 'signup' && !name.trim()) {
      setError('Please enter your full name.');
      return;
    }

    if (!GMAIL_REGEX.test(trimmedEmail)) {
      setError('Please enter a valid Gmail ID ending with @gmail.com.');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }

    setError(null);
    setInfoMessage(null);
    setSubmitting(true);

    try {
      if (mode === 'login') {
        const res = await signInWithGmail(trimmedEmail, password);
        if (!res.ok) {
          setError(res.error || 'Could not sign in. Please check your Gmail ID and password.');
        }
      } else {
        const res = await signUpWithGmail(name.trim(), trimmedEmail, password);
        if (!res.ok) {
          setError(res.error || 'Could not create account. Please try again.');
        } else if (res.needsEmailConfirmation) {
          setInfoMessage(
            `Confirmation link sent to ${trimmedEmail}. Please verify your Gmail inbox, then log in.`
          );
          setMode('login');
          setPassword('');
        }
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleForgotPassword = async () => {
    const trimmedEmail = email.trim().toLowerCase();
    if (!GMAIL_REGEX.test(trimmedEmail)) {
      setError('Enter your Gmail ID first to receive a password reset link.');
      return;
    }
    setError(null);
    setSubmitting(true);
    try {
      const res = await sendPasswordReset(trimmedEmail);
      if (!res.ok) {
        setError(res.error || 'Could not send reset email.');
      } else {
        showToast('Password reset link sent to your Gmail ID.');
        setInfoMessage(`Check ${trimmedEmail} for your password reset link.`);
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-dark-background text-white flex flex-col relative overflow-x-hidden">
      <FabricWave position="top" className="h-56" />

      <div className="relative z-10 flex-1 w-full max-w-md lg:max-w-lg mx-auto flex flex-col lg:justify-center lg:py-12">
        {/* Brand Header & Optional Signed-Out Confirmation */}
        <header className="px-5 pt-8 pb-7 flex flex-col items-center text-center gap-4">
          {route.loggedOutBanner && (
            <motion.div
              role="status"
              initial={{ opacity: 0, y: -10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ type: 'spring', stiffness: 420, damping: 28 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-secondary-navy border border-border-navy text-white"
            >
              <span className="w-5 h-5 rounded-full bg-success-tint text-on-success-tint inline-flex items-center justify-center shrink-0">
                <Check className="w-3.5 h-3.5" strokeWidth={2.5} aria-hidden="true" />
              </span>
              <span className="text-xs text-secondary-text">You have been logged out safely</span>
            </motion.div>
          )}

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: SMOOTH_EASE }}
            className="flex flex-col items-center gap-1 pt-2"
          >
            <span className="font-headline text-3xl lg:text-4xl font-bold text-white tracking-wider">
              PRAWAAH
            </span>
            <p className="text-xs text-secondary-text">Miranda House × NCWEB</p>
          </motion.div>
        </header>

        {/* White Auth Sheet */}
        <motion.main
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.38, ease: SMOOTH_EASE }}
          className="flex-1 lg:flex-none bg-surface-white text-on-surface-white rounded-t-3xl lg:rounded-3xl px-5 sm:px-7 pt-7 pb-8 flex flex-col justify-between gap-6 shadow-2xl"
        >
          <div className="flex flex-col gap-5">
            <div className="flex flex-col gap-1">
              <h1 className="font-headline text-2xl font-bold text-on-surface-white">
                {mode === 'login' ? 'Log In' : 'Create Account'}
              </h1>
              <p className="text-sm text-muted-text-light">
                {mode === 'login'
                  ? 'Sign in with your Gmail ID and password to manage registrations and festival passes.'
                  : 'Create your Prawaah account using your Gmail ID and a password.'}
              </p>
            </div>

            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
              <AnimatePresence initial={false}>
                {mode === 'signup' && (
                  <motion.label
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.2, ease: SMOOTH_EASE }}
                    className="flex flex-col gap-1.5 overflow-hidden"
                  >
                    <span className="text-sm font-semibold text-on-surface-white">Full Name</span>
                    <div className="relative">
                      <User
                        className="w-5 h-5 text-muted-text-light absolute left-3.5 top-1/2 -translate-y-1/2"
                        aria-hidden="true"
                      />
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your full name"
                        className="w-full pl-11 pr-4 py-3 rounded-xl bg-light-background border border-border-light text-sm text-on-light-background placeholder:text-muted-text-light focus:outline-none focus:ring-2 focus:ring-primary-navy"
                      />
                    </div>
                  </motion.label>
                )}
              </AnimatePresence>

              <label className="flex flex-col gap-1.5">
                <span className="text-sm font-semibold text-on-surface-white">Gmail ID</span>
                <div className="relative">
                  <Mail
                    className="w-5 h-5 text-muted-text-light absolute left-3.5 top-1/2 -translate-y-1/2"
                    aria-hidden="true"
                  />
                  <input
                    type="email"
                    required
                    autoComplete="email"
                    value={email}
                    onChange={(e) => handleEmailChange(e.target.value)}
                    placeholder="yourname@gmail.com"
                    className="w-full pl-11 pr-4 py-3 rounded-xl bg-light-background border border-border-light text-sm text-on-light-background placeholder:text-muted-text-light focus:outline-none focus:ring-2 focus:ring-primary-navy"
                  />
                </div>
              </label>

              <div className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="login-password"
                    className="text-sm font-semibold text-on-surface-white"
                  >
                    Password
                  </label>
                  {mode === 'login' && (
                    <button
                      type="button"
                      disabled={submitting}
                      onClick={handleForgotPassword}
                      className="text-xs font-medium text-primary-navy hover:text-accent-red transition-colors cursor-pointer disabled:opacity-50"
                    >
                      Forgot password?
                    </button>
                  )}
                </div>
                <div className="relative">
                  <Lock
                    className="w-5 h-5 text-muted-text-light absolute left-3.5 top-1/2 -translate-y-1/2"
                    aria-hidden="true"
                  />
                  <input
                    id="login-password"
                    type={showPassword ? 'text' : 'password'}
                    required
                    autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                    value={password}
                    onChange={(e) => handlePasswordChange(e.target.value)}
                    placeholder={
                      mode === 'login' ? 'Enter your password' : 'Create a password (min 6 chars)'
                    }
                    className="w-full pl-11 pr-11 py-3 rounded-xl bg-light-background border border-border-light text-sm text-on-light-background placeholder:text-muted-text-light focus:outline-none focus:ring-2 focus:ring-primary-navy"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 w-9 h-9 flex items-center justify-center text-muted-text-light hover:text-primary-navy rounded-lg cursor-pointer"
                  >
                    {showPassword ? (
                      <EyeOff className="w-5 h-5" aria-hidden="true" />
                    ) : (
                      <Eye className="w-5 h-5" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>

              <AnimatePresence initial={false}>
                {infoMessage && (
                  <motion.div
                    role="status"
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    className="flex items-start gap-2 rounded-xl bg-success-tint border border-success/25 px-3.5 py-2.5 text-xs font-medium text-on-success-tint"
                  >
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{infoMessage}</span>
                  </motion.div>
                )}
              </AnimatePresence>

              <AnimatePresence initial={false}>
                {error && (
                  <motion.div
                    role="alert"
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.18 }}
                    className="flex items-start gap-2 rounded-xl bg-accent-red/10 border border-accent-red/25 px-3.5 py-2.5 text-xs font-medium text-accent-red"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{error}</span>
                  </motion.div>
                )}
              </AnimatePresence>

              <motion.button
                type="submit"
                disabled={!isFormValid || submitting}
                animate={{
                  scale: isFormValid ? 1 : 0.99,
                  opacity: isFormValid ? (submitting ? 0.8 : 1) : 0.5,
                }}
                whileHover={isFormValid && !submitting ? { scale: 1.015 } : undefined}
                whileTap={isFormValid && !submitting ? { scale: 0.97 } : undefined}
                transition={{ type: 'spring', stiffness: 420, damping: 26 }}
                className={`w-full mt-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-[15px] font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-navy ${
                  isFormValid
                    ? 'bg-accent-red text-white shadow-lg shadow-accent-red/20 hover:brightness-105 cursor-pointer'
                    : 'bg-border-light text-muted-text-light shadow-none cursor-not-allowed'
                }`}
              >
                {submitting && <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />}
                <span>{mode === 'login' ? 'Log In with Gmail' : 'Create Account'}</span>
              </motion.button>

              <AnimatePresence initial={false}>
                {missingHint && (
                  <motion.p
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.16 }}
                    className="text-xs text-muted-text-light text-center -mt-1"
                  >
                    {missingHint}
                  </motion.p>
                )}
              </AnimatePresence>
            </form>
          </div>

          <footer className="text-center pt-2">
            <p className="text-xs text-muted-text-light">
              {mode === 'login' ? 'New to Prawaah? ' : 'Already have an account? '}
              <button
                type="button"
                onClick={() => {
                  setError(null);
                  setInfoMessage(null);
                  setMode(mode === 'login' ? 'signup' : 'login');
                }}
                className="text-primary-navy font-semibold hover:text-accent-red transition-colors cursor-pointer"
              >
                {mode === 'login' ? 'Create Account' : 'Log In'}
              </button>
            </p>
          </footer>
        </motion.main>
      </div>
    </div>
  );
};
