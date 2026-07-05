import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  User,
  Mail,
  KeyRound,
  AlertCircle,
  ArrowRight,
  ShieldCheck,
  Check,
  Sparkles,
  Eye,
  EyeOff
} from 'lucide-react';

/* ─────────────────────────────────────────────
   FloatingInput  –  reusable floating-label input
   State-driven so it works correctly in all browsers.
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
          block w-full rounded-2xl border bg-white/8 pl-11 text-sm text-white
          transition-all duration-200 focus:outline-none
          ${rightSlot ? 'pr-12' : 'pr-4'}
          ${focused
            ? 'border-blue-500 ring-1 ring-blue-500'
            : 'border-white/10 hover:border-blue-500/30'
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
            ? (focused ? '#60a5fa' : '#94a3b8')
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
          focused ? 'text-blue-400' : 'text-slate-500'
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

export const Register = () => {
  const { register, login } = useAuth();
  const navigate = useNavigate();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  // Validation helpers
  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const doPasswordsMatch = password && confirmPassword && password === confirmPassword;

  // Password strength (0–4)
  const getPasswordStrength = (pass) => {
    let score = 0;
    if (pass.length >= 8) score++;
    if (/[0-9]/.test(pass)) score++;
    if (/[A-Z]/.test(pass) && /[a-z]/.test(pass)) score++;
    if (/[^A-Za-z0-9]/.test(pass)) score++;
    return score;
  };

  const strengthScore = getPasswordStrength(password);

  const getStrengthLabel = (score) => {
    if (!password) return '';
    if (score <= 1) return 'Weak';
    if (score === 2) return 'Fair';
    if (score === 3) return 'Good';
    return 'Strong';
  };

  const getStrengthBarColor = (score) => {
    if (score <= 1) return 'bg-red-500';
    if (score === 2) return 'bg-orange-400';
    if (score === 3) return 'bg-yellow-400';
    return 'bg-green-500';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!fullName || !email || !password || !confirmPassword) {
      setError('Please fill in all fields');
      return;
    }
    if (!isEmailValid) {
      setError('Please enter a valid email address');
      return;
    }
    if (password.length < 8) {
      setError('Password must be at least 8 characters long');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    setLoading(true);
    try {
      await register(fullName, email, password);
      setSuccess(true);
      setTimeout(async () => {
        try {
          await login(email, password);
          navigate('/dashboard');
        } catch {
          navigate('/login');
        }
      }, 1500);
    } catch (err) {
      setError(err.message || 'Registration failed. Email might already be in use.');
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen flex bg-slate-950 text-white overflow-hidden font-sans">

      {/* Dynamic Mesh background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_0%_0%,rgba(37,99,235,0.18)_0,transparent_50%),radial-gradient(circle_at_50%_0%,rgba(124,58,237,0.06)_0,transparent_55%),radial-gradient(circle_at_100%_100%,rgba(20,184,166,0.1)_0,transparent_50%)] pointer-events-none z-0" />
      <div className="dot-grid opacity-10 absolute inset-0 z-0" />

      {/* LEFT PANEL */}
      <div className="hidden lg:flex lg:w-1/2 p-16 flex-col justify-between relative z-10 shrink-0">

        <div className="flex items-center gap-3.5">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600/20 text-blue-400 border border-blue-500/20 shadow-[0_0_20px_rgba(59,130,246,0.25)]">
            <Sparkles className="h-5 w-5 animate-pulse" />
          </div>
          <span className="font-heading text-lg font-black tracking-wide leading-none">
            Research Gap Finder <span className="gradient-text-blue">AI</span>
          </span>
        </div>

        <div className="my-auto flex flex-col justify-center items-center text-center">
          <h1 className="text-4xl xl:text-5xl 2xl:text-[52px] font-black leading-[1.1] text-white tracking-tight max-w-lg">
            Join the Future of <span className="gradient-text-blue block mt-1.5">AI-Powered Research</span>
          </h1>
          <p className="mt-4 text-sm text-slate-400 max-w-md mx-auto leading-relaxed">
            Analyze research papers, detect hidden research gaps, generate AI summaries, discover future work, and export professional reports.
          </p>

          <div className="relative mt-8 flex items-center justify-center">
            <div className="absolute w-72 h-72 bg-blue-600/10 blur-[80px] rounded-full pointer-events-none" />
            <svg className="w-80 h-80 animate-float relative z-10" viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="orb-grad-r" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#3B82F6" />
                  <stop offset="100%" stopColor="#14B8A6" />
                </linearGradient>
              </defs>
              <circle cx="200" cy="200" r="100" stroke="rgba(255,255,255,0.06)" strokeWidth="1.5" />
              <circle cx="200" cy="200" r="60" stroke="rgba(255,255,255,0.08)" strokeWidth="1.5" strokeDasharray="6,4" />
              <line x1="200" y1="200" x2="120" y2="120" stroke="#3B82F6" strokeWidth="2" strokeDasharray="5,5" className="animate-dash" />
              <line x1="200" y1="200" x2="280" y2="120" stroke="#14B8A6" strokeWidth="2" strokeDasharray="5,5" className="animate-dash" />
              <line x1="200" y1="200" x2="200" y2="300" stroke="#3B82F6" strokeWidth="2" />
              <g transform="translate(165, 175)" className="animate-pulse">
                <rect x="0" y="0" width="70" height="50" rx="10" fill="rgba(15,23,42,0.9)" stroke="url(#orb-grad-r)" strokeWidth="2" />
                <line x1="12" y1="18" x2="58" y2="18" stroke="rgba(255,255,255,0.4)" strokeWidth="2" />
                <line x1="12" y1="32" x2="40" y2="32" stroke="#3B82F6" strokeWidth="2" />
              </g>
              <circle cx="120" cy="120" r="8" fill="#3B82F6" className="animate-ping" />
              <circle cx="120" cy="120" r="6" fill="#3B82F6" />
              <circle cx="280" cy="120" r="8" fill="#14B8A6" className="animate-ping" />
              <circle cx="280" cy="120" r="6" fill="#14B8A6" />
              <circle cx="200" cy="300" r="8" fill="#3B82F6" className="animate-ping" />
              <circle cx="200" cy="300" r="6" fill="#3B82F6" />
            </svg>
          </div>

          <div className="flex flex-wrap gap-3.5 justify-center max-w-lg mt-10 px-4">
            {['✨ AI Research Summarizer', '🔍 Research Gap Detection', '🧠 Methodology Extraction', '🚀 Future Work Generator', '📄 Professional PDF Reports'].map((pill) => (
              <span key={pill} className="backdrop-blur-md bg-white/5 border border-white/10 px-4 py-2 rounded-full text-xs font-semibold hover:border-blue-500/40 hover:bg-white/10 transition-all duration-300 cursor-default shadow-sm hover:scale-105 transform">
                {pill}
              </span>
            ))}
          </div>
        </div>

        <div className="text-[10px] text-slate-500 uppercase tracking-widest pl-2">
          © 2026 Research Gap Finder AI
        </div>
      </div>

      {/* RIGHT PANEL: Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12 relative z-10 overflow-y-auto min-h-screen">

        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[380px] h-[380px] bg-blue-600/10 blur-[110px] rounded-full pointer-events-none" />

        <div className="w-full max-w-[460px] backdrop-blur-[25px] bg-slate-900/60 dark:bg-slate-950/65 border border-white/15 rounded-[32px] p-8 sm:p-10 shadow-2xl relative z-10 transition-all duration-300 hover:shadow-blue-500/5 hover:border-white/20">

          <div className="text-center mb-8">
            <h2 className="text-2xl font-black tracking-tight text-white">Create Your Account</h2>
            <p className="mt-2 text-xs text-slate-400">Start your AI-powered research journey today.</p>
          </div>

          {error && (
            <div className="mb-6 flex items-start gap-3 rounded-2xl bg-red-500/10 p-4 border border-red-500/20 text-xs text-red-400 animate-shake">
              <AlertCircle className="h-4 w-4 shrink-0 mt-px" />
              <span>{error}</span>
            </div>
          )}

          {success && (
            <div className="mb-6 flex items-start gap-3 rounded-2xl bg-green-500/10 p-4 border border-green-500/20 text-xs text-green-400">
              <ShieldCheck className="h-4 w-4 shrink-0 animate-pulse" />
              <span>Account created successfully! Logging you in…</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">

            {/* Full Name */}
            <FloatingInput
              id="reg-fullName"
              label="Full Name"
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              icon={User}
              required
              autoComplete="name"
            />

            {/* Email */}
            <FloatingInput
              id="reg-email"
              label="Email Address"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              icon={Mail}
              required
              autoComplete="email"
              rightSlot={
                email ? (
                  <Check
                    className={`h-4 w-4 transition-colors duration-200 ${
                      isEmailValid ? 'text-green-400' : 'text-slate-600'
                    }`}
                  />
                ) : null
              }
            />

            {/* Password */}
            <FloatingInput
              id="reg-password"
              label="Password"
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              icon={KeyRound}
              required
              autoComplete="new-password"
              rightSlot={
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-slate-500 hover:text-white transition-colors cursor-pointer"
                  tabIndex={-1}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              }
            />

            {/* Password strength meter */}
            {password && (
              <div className="px-1.5 -mt-1">
                <div className="flex justify-between items-center text-[10px] text-slate-400 font-semibold mb-1.5">
                  <span>Password Strength</span>
                  <span className={`font-bold ${
                    strengthScore <= 1 ? 'text-red-400' :
                    strengthScore === 2 ? 'text-orange-400' :
                    strengthScore === 3 ? 'text-yellow-400' : 'text-green-400'
                  }`}>
                    {getStrengthLabel(strengthScore)}
                  </span>
                </div>
                <div className="grid grid-cols-4 gap-1.5 h-1">
                  {[1, 2, 3, 4].map((bar) => (
                    <div
                      key={bar}
                      className={`h-full rounded-full transition-all duration-300 ${
                        strengthScore >= bar ? getStrengthBarColor(strengthScore) : 'bg-slate-800'
                      }`}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Confirm Password */}
            <FloatingInput
              id="reg-confirmPassword"
              label="Confirm Password"
              type={showConfirmPassword ? 'text' : 'password'}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              icon={KeyRound}
              required
              autoComplete="new-password"
              rightSlot={
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="text-slate-500 hover:text-white transition-colors cursor-pointer"
                  tabIndex={-1}
                  aria-label={showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'}
                >
                  {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              }
            />

            {/* Passwords match indicator */}
            {confirmPassword && (
              <div className="flex justify-end px-1.5 -mt-1">
                <span className={`text-[10px] font-bold ${doPasswordsMatch ? 'text-green-400' : 'text-red-400'}`}>
                  {doPasswordsMatch ? '✓ Passwords Match' : '✗ Passwords Do Not Match'}
                </span>
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="group relative w-full overflow-hidden flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 py-4 text-sm font-semibold text-white shadow-md shadow-blue-500/20 hover:from-blue-500 hover:to-indigo-500 hover:shadow-lg disabled:opacity-50 cursor-pointer transition-all"
            >
              <div className="absolute inset-0 w-[50%] h-full bg-white/20 skew-x-[-25deg] -translate-x-[150%] group-hover:translate-x-[250%] transition-transform duration-1000 ease-out" />
              {loading ? (
                <>
                  <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                  <span>Creating Account…</span>
                </>
              ) : (
                <>
                  <span>Create Account</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </>
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="relative my-6 text-center">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/10" />
            </div>
            <span className="relative bg-slate-900/60 px-3 text-[10px] uppercase font-bold text-slate-400">
              Or continue with
            </span>
          </div>

          {/* Google */}
          <button
            type="button"
            className="w-full flex items-center justify-center gap-2.5 rounded-2xl border border-white/10 bg-white/10 hover:bg-white/15 px-4 py-3.5 text-xs font-semibold text-white transition-all cursor-pointer shadow-sm"
          >
            <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335"/>
            </svg>
            Continue with Google
          </button>

          <p className="mt-8 text-center text-xs text-slate-400">
            Already have an account?{' '}
            <Link to="/login" className="font-bold text-blue-400 hover:text-blue-300 hover:underline transition-colors">
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};
