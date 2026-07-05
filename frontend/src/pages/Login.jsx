import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { KeyRound, Mail, Sparkles, AlertCircle, ArrowRight, Eye, EyeOff } from 'lucide-react';
import Navbar from '../components/Navbar';

/* ─────────────────────────────────────────────
   FloatingInput  –  reusable floating-label input
   Works purely with React state, no Tailwind peer tricks,
   so it works reliably across all browsers.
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

      {/* Right slot (eye toggle, check icon, etc.) */}
      {rightSlot && (
        <span className="absolute inset-y-0 right-0 flex items-center pr-3.5">
          {rightSlot}
        </span>
      )}
    </div>
  );
};

/* ─────────────────────────────────────────── */

export const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }

    setLoading(true);
    try {
      await login(email, password);
      navigate('/dashboard');
    } catch (err) {
      setError(err.message || 'Invalid email or password');
    } finally {
      setLoading(false);
    }
  };

  const handleDemoBypass = async () => {
    setLoading(true);
    try {
      setEmail('demo@researchgap.ai');
      setPassword('demopassword');
      await login('demo@researchgap.ai', 'demopassword');
      navigate('/dashboard');
    } catch (err) {
      setError('Demo access failed, please register a new account.');
    } finally {
      setLoading(false);
    }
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
              <KeyRound className="h-6 w-6" />
            </div>
            <h2 className="mt-4 text-2xl font-bold tracking-tight text-slate-900 dark:text-white">Welcome Back</h2>
            <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">Sign in to search literature gaps</p>
          </div>

          {error && (
            <div className="mb-6 flex items-start gap-3 rounded-2xl bg-red-500/10 p-4 border border-red-500/20 text-xs text-red-600 dark:text-red-400 animate-shake">
              <AlertCircle className="h-4 w-4 shrink-0 mt-px" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email */}
            <FloatingInput
              id="login-email"
              label="Email Address"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              icon={Mail}
              required
              autoComplete="email"
            />

            {/* Password */}
            <FloatingInput
              id="login-password"
              label="Password"
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              icon={KeyRound}
              required
              autoComplete="current-password"
              rightSlot={
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-slate-400 hover:text-slate-700 dark:hover:text-white transition-colors cursor-pointer"
                  tabIndex={-1}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              }
            />

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 text-xs font-medium text-slate-600 dark:text-slate-400 select-none cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="rounded border-black/10 text-blue-600 focus:ring-blue-500 dark:border-white/10 dark:bg-slate-950"
                />
                Remember me
              </label>
              <Link to="/forgot-password" className="text-xs font-medium text-blue-600 hover:underline dark:text-blue-400">
                Forgot password?
              </Link>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 rounded-2xl bg-blue-600 py-3.5 text-sm font-semibold text-white shadow-md shadow-blue-500/20 transition-all hover:bg-blue-500 hover:shadow-lg disabled:opacity-50 cursor-pointer"
            >
              {loading ? 'Signing In…' : 'Sign In'}
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          {/* Divider */}
          <div className="relative my-6 text-center">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-black/5 dark:border-white/5" />
            </div>
            <span className="relative bg-white/60 dark:bg-slate-900/60 px-3 text-[10px] uppercase font-bold text-slate-400">
              Or continue with
            </span>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <button
              onClick={handleDemoBypass}
              type="button"
              className="flex items-center justify-center gap-2 rounded-2xl border border-blue-500/20 bg-blue-500/5 px-4 py-3 text-xs font-bold text-blue-600 hover:bg-blue-500/10 dark:text-blue-400 cursor-pointer transition-all"
            >
              <Sparkles className="h-4 w-4" />
              Demo Access
            </button>
            <button
              type="button"
              className="flex items-center justify-center gap-2 rounded-2xl border border-black/10 bg-white/50 px-4 py-3 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-white/10 dark:bg-slate-950/50 dark:text-slate-300 transition-all"
            >
              Google Account
            </button>
          </div>

          <p className="mt-8 text-center text-xs text-slate-500">
            Don't have an account?{' '}
            <Link to="/register" className="font-semibold text-blue-600 hover:underline dark:text-blue-400">
              Create account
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
