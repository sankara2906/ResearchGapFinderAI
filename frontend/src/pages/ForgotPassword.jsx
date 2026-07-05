import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Sparkles, AlertCircle, ArrowRight, CheckCircle2 } from 'lucide-react';
import Navbar from '../components/Navbar';

/* ─────────────────────────────────────────────
   FloatingInput  –  state-driven floating label
───────────────────────────────────────────── */
const FloatingInput = ({
  id,
  label,
  type = 'text',
  value,
  onChange,
  icon: Icon,
  rightSlot,
  required = false,
  autoComplete,
}) => {
  const [focused, setFocused] = useState(false);
  const isFloating = focused || value.length > 0;

  return (
    <div className="relative">
      <input
        id={id}
        type={type}
        value={value}
        onChange={onChange}
        required={required}
        autoComplete={autoComplete}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={{ paddingTop: '26px', paddingBottom: '10px' }}
        className={`
          block w-full rounded-2xl border bg-white/50 pl-11 text-sm text-slate-900
          transition-all duration-200 focus:outline-none
          dark:bg-slate-950/50 dark:text-white
          ${rightSlot ? 'pr-12' : 'pr-4'}
          ${focused
            ? 'border-blue-600 ring-1 ring-blue-600 dark:border-blue-500 dark:ring-blue-500'
            : 'border-black/10 dark:border-white/10 hover:border-blue-500/40 dark:hover:border-blue-500/30'
          }
        `}
      />

      {/* Floating label */}
      <label
        htmlFor={id}
        style={{
          position: 'absolute',
          left: '44px',
          top: isFloating ? '6px' : '18px',
          fontSize: isFloating ? '10px' : '14px',
          fontWeight: isFloating ? '600' : '400',
          color: isFloating
            ? (focused ? '#2563eb' : '#94a3b8')
            : '#94a3b8',
          transition: 'top 0.2s ease, font-size 0.2s ease, color 0.2s ease, font-weight 0.2s ease',
          pointerEvents: 'none',
          lineHeight: '1',
        }}
      >
        {label}
      </label>

      {/* Left icon */}
      <span
        className={`absolute left-3.5 transition-colors duration-200 ${
          focused ? 'text-blue-600 dark:text-blue-400' : 'text-slate-400'
        }`}
        style={{ top: '18px' }}
      >
        <Icon className="h-[18px] w-[18px]" />
      </span>

      {/* Right slot */}
      {rightSlot && (
        <span className="absolute inset-y-0 right-0 flex items-center pr-3.5">
          {rightSlot}
        </span>
      )}
    </div>
  );
};

/* ─────────────────────────────────────────── */

export const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!email) {
      setError('Please enter your email address');
      return;
    }
    if (!isEmailValid) {
      setError('Please enter a valid email address');
      return;
    }

    setLoading(true);
    // Simulate sending password reset email
    setTimeout(() => {
      setLoading(false);
      setSuccess('Reset instructions sent! Please check your inbox.');
      setEmail('');
    }, 1500);
  };

  return (
    <div className="relative min-h-screen bg-slate-50 text-slate-900 transition-colors duration-300 dark:bg-slate-900 dark:text-slate-100 flex flex-col justify-between">
      <div className="bg-mesh-glow" />
      <div className="dot-grid" />

      <Navbar />

      <main className="flex-grow flex items-center justify-center px-6 py-12 lg:px-8">
        <div className="w-full max-w-md glass-panel rounded-3xl p-8 border border-black/5 dark:border-white/5 relative overflow-hidden">
          <div className="absolute inset-0 bg-blue-600/5 blur-2xl pointer-events-none" />

          <div className="text-center mb-8 relative">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600/10 text-blue-600 dark:bg-blue-500/20 dark:text-blue-400">
              <Mail className="h-6 w-6" />
            </div>
            <h2 className="mt-4 text-2xl font-bold tracking-tight text-slate-900 dark:text-white">Recover Password</h2>
            <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
              Enter your email to receive recovery instructions
            </p>
          </div>

          {error && (
            <div className="mb-6 flex items-start gap-3 rounded-2xl bg-red-500/10 p-4 border border-red-500/20 text-xs text-red-600 dark:text-red-400 animate-shake">
              <AlertCircle className="h-4 w-4 shrink-0 mt-px" />
              <span>{error}</span>
            </div>
          )}

          {success && (
            <div className="mb-6 flex items-start gap-3 rounded-2xl bg-green-500/10 p-4 border border-green-500/20 text-xs text-green-600 dark:text-green-400">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-green-500 mt-px" />
              <span>{success}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <FloatingInput
              id="forgot-email"
              label="Email Address"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              icon={Mail}
              required
              autoComplete="email"
              rightSlot={
                email ? (
                  <Sparkles
                    className={`h-4 w-4 transition-colors duration-200 ${
                      isEmailValid ? 'text-blue-500' : 'text-slate-400'
                    }`}
                  />
                ) : null
              }
            />

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 rounded-2xl bg-blue-600 py-3.5 text-sm font-semibold text-white shadow-md shadow-blue-500/20 transition-all hover:bg-blue-500 hover:shadow-lg disabled:opacity-50 cursor-pointer"
            >
              {loading ? (
                <>
                  <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                  <span>Sending…</span>
                </>
              ) : (
                <>
                  Send Reset Instructions
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
          </form>

          <p className="mt-8 text-center text-xs text-slate-500">
            Remembered your password?{' '}
            <Link to="/login" className="font-semibold text-blue-600 hover:underline dark:text-blue-400">
              Sign in
            </Link>
          </p>
        </div>
      </main>

      <footer className="border-t border-black/5 py-6 text-center text-xs text-slate-500 dark:border-white/5 bg-white/20">
        <p>© 2026 Research Gap Finder AI. All rights reserved.</p>
      </footer>
    </div>
  );
};
