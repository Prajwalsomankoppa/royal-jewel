import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import {
  User, Shield, ArrowLeft, Lock, KeyRound,
  Phone, Loader2, Mail, UserPlus, LogIn, Eye, EyeOff, CheckCircle2
} from 'lucide-react';

type LoginView = 'selection' | 'customer' | 'admin';
type CustomerTab = 'signin' | 'signup';

const PasswordInput: React.FC<{
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  id?: string;
}> = ({ value, onChange, placeholder = 'Enter password', id }) => {
  const [show, setShow] = useState(false);
  return (
    <div className="relative">
      <Lock className="absolute left-3 top-3 text-gray-400" size={18} />
      <input
        id={id}
        type={show ? 'text' : 'password'}
        value={value}
        onChange={e => onChange(e.target.value)}
        className="w-full pl-10 pr-10 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent outline-none transition"
        placeholder={placeholder}
        required
      />
      <button
        type="button"
        tabIndex={-1}
        onClick={() => setShow(s => !s)}
        className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
      >
        {show ? <EyeOff size={18} /> : <Eye size={18} />}
      </button>
    </div>
  );
};

const Login: React.FC = () => {
  const { login, register } = useStore();
  const navigate = useNavigate();

  const [view, setView] = useState<LoginView>('selection');
  const [tab, setTab] = useState<CustomerTab>('signin');

  // Sign In state
  const [signIn, setSignIn] = useState({ email: '', password: '' });

  // Sign Up state
  const [signUp, setSignUp] = useState({ name: '', email: '', password: '', confirm: '' });

  // Admin state
  const [admin, setAdmin] = useState({ email: '', phone: '', password: '' });

  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const resetState = (newView: LoginView) => {
    setView(newView);
    setTab('signin');
    setSignIn({ email: '', password: '' });
    setSignUp({ name: '', email: '', password: '', confirm: '' });
    setAdmin({ email: '', phone: '', password: '' });
    setError('');
    setSuccess('');
  };

  const switchTab = (t: CustomerTab) => {
    setTab(t);
    setError('');
    setSuccess('');
  };

  // ── Handlers ──────────────────────────────────────────────────────────────

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    const ok = await login(signIn.email, signIn.password);
    if (ok) {
      navigate('/');
    } else {
      setError('Incorrect email or password. Please try again.');
    }
    setLoading(false);
  };

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!signUp.name.trim()) { setError('Please enter your full name.'); return; }
    if (!/\S+@\S+\.\S+/.test(signUp.email)) { setError('Please enter a valid email address.'); return; }
    if (signUp.password.length < 6) { setError('Password must be at least 6 characters.'); return; }
    if (signUp.password !== signUp.confirm) { setError('Passwords do not match.'); return; }
    setLoading(true);
    const result = await register(signUp.name.trim(), signUp.email, signUp.password);
    if (result.success) {
      navigate('/');
    } else {
      setError(result.error || 'Registration failed. Please try again.');
    }
    setLoading(false);
  };

  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    const ok = await login(admin.email, admin.password);
    if (ok) {
      navigate('/admin');
    } else {
      setError('Invalid admin credentials.');
    }
    setLoading(false);
  };

  // ── Render ─────────────────────────────────────────────────────────────────

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-gold-100/30 to-gray-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full border border-gray-100 overflow-hidden relative">

        {/* ── Selection ─────────────────────────────────────── */}
        {view === 'selection' && (
          <div className="p-8">
            <div className="text-center mb-10">
              <h1 className="text-3xl font-serif font-bold text-deep-900 mb-2">Welcome Back</h1>
              <p className="text-gray-500">Choose how you'd like to continue</p>
            </div>

            <div className="space-y-4">
              <button
                onClick={() => resetState('customer')}
                className="w-full flex items-center p-4 border-2 border-gray-200 rounded-xl hover:border-gold-500 hover:bg-gold-50/40 transition-all duration-300 group"
              >
                <div className="bg-gray-100 p-3 rounded-full mr-4 group-hover:bg-gold-100 transition-colors">
                  <User className="text-gray-600 group-hover:text-gold-700" size={24} />
                </div>
                <div className="text-left">
                  <h3 className="font-bold text-gray-900">Customer Portal</h3>
                  <p className="text-sm text-gray-500">Sign in or create a new account</p>
                </div>
              </button>

              <button
                onClick={() => resetState('admin')}
                className="w-full flex items-center p-4 border-2 border-gray-200 rounded-xl hover:border-deep-800 hover:bg-gray-50 transition-all duration-300 group"
              >
                <div className="bg-gray-100 p-3 rounded-full mr-4 group-hover:bg-deep-800 transition-colors">
                  <Shield className="text-gray-600 group-hover:text-white" size={24} />
                </div>
                <div className="text-left">
                  <h3 className="font-bold text-gray-900">Admin Login</h3>
                  <p className="text-sm text-gray-500">Access sales insights & management tools</p>
                </div>
              </button>
            </div>

            <p className="text-center text-xs text-gray-400 mt-8">
              By continuing, you agree to Royal Jewels' Terms of Service.
            </p>
          </div>
        )}

        {/* ── Customer: Sign In / Sign Up ────────────────────  */}
        {view === 'customer' && (
          <div>
            {/* Gold header band */}
            <div className="bg-gradient-to-r from-gold-700 to-gold-500 px-8 pt-8 pb-6 text-white">
              <button
                onClick={() => resetState('selection')}
                className="absolute top-4 left-4 text-white/70 hover:text-white transition-colors"
              >
                <ArrowLeft size={22} />
              </button>
              <div className="flex items-center gap-3 mb-1">
                <div className="bg-white/20 p-2.5 rounded-full">
                  <User size={22} />
                </div>
                <h1 className="text-2xl font-serif font-bold">Customer Portal</h1>
              </div>
              <p className="text-white/80 text-sm">Sign in to your account or create a new one</p>
            </div>

            {/* Tab switcher */}
            <div className="flex border-b border-gray-200">
              <button
                onClick={() => switchTab('signin')}
                className={`flex-1 py-3 text-sm font-semibold flex items-center justify-center gap-2 transition-colors ${
                  tab === 'signin'
                    ? 'text-gold-700 border-b-2 border-gold-500 bg-gold-50/30'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                <LogIn size={16} /> Sign In
              </button>
              <button
                onClick={() => switchTab('signup')}
                className={`flex-1 py-3 text-sm font-semibold flex items-center justify-center gap-2 transition-colors ${
                  tab === 'signup'
                    ? 'text-gold-700 border-b-2 border-gold-500 bg-gold-50/30'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                <UserPlus size={16} /> Create Account
              </button>
            </div>

            <div className="p-8 pt-6">
              {/* Error / Success banners */}
              {error && (
                <div className="bg-red-50 text-red-600 text-sm p-3 rounded-lg flex items-center gap-2 mb-4">
                  <Lock size={15} /> {error}
                </div>
              )}
              {success && (
                <div className="bg-green-50 text-green-700 text-sm p-3 rounded-lg flex items-center gap-2 mb-4">
                  <CheckCircle2 size={15} /> {success}
                </div>
              )}

              {/* ── Sign In Form ── */}
              {tab === 'signin' && (
                <form onSubmit={handleSignIn} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-3 text-gray-400" size={18} />
                      <input
                        id="signin-email"
                        type="email"
                        value={signIn.email}
                        onChange={e => setSignIn({ ...signIn, email: e.target.value })}
                        className="w-full pl-10 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent outline-none transition"
                        placeholder="you@example.com"
                        required
                        autoComplete="email"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                    <PasswordInput
                      id="signin-password"
                      value={signIn.password}
                      onChange={v => setSignIn({ ...signIn, password: v })}
                    />
                  </div>

                  <button
                    type="submit"
                    id="signin-submit"
                    disabled={loading}
                    className="w-full bg-gradient-to-r from-gold-700 to-gold-500 text-white font-bold py-3 rounded-lg hover:from-gold-500 hover:to-gold-700 transition-all shadow-md mt-2 flex justify-center items-center gap-2"
                  >
                    {loading ? <Loader2 className="animate-spin" size={20} /> : <><LogIn size={18} /> Sign In</>}
                  </button>

                  <p className="text-center text-xs text-gray-400 mt-2">
                    Demo: <span className="font-mono bg-gray-100 px-1 rounded">akash@example.com</span> / <span className="font-mono bg-gray-100 px-1 rounded">1234</span>
                  </p>
                </form>
              )}

              {/* ── Sign Up Form ── */}
              {tab === 'signup' && (
                <form onSubmit={handleSignUp} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                    <div className="relative">
                      <User className="absolute left-3 top-3 text-gray-400" size={18} />
                      <input
                        id="signup-name"
                        type="text"
                        value={signUp.name}
                        onChange={e => setSignUp({ ...signUp, name: e.target.value })}
                        className="w-full pl-10 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent outline-none transition"
                        placeholder="Your Full Name"
                        required
                        autoComplete="name"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-3 text-gray-400" size={18} />
                      <input
                        id="signup-email"
                        type="email"
                        value={signUp.email}
                        onChange={e => setSignUp({ ...signUp, email: e.target.value })}
                        className="w-full pl-10 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent outline-none transition"
                        placeholder="you@example.com"
                        required
                        autoComplete="email"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                    <PasswordInput
                      id="signup-password"
                      value={signUp.password}
                      onChange={v => setSignUp({ ...signUp, password: v })}
                      placeholder="Min. 6 characters"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Confirm Password</label>
                    <PasswordInput
                      id="signup-confirm"
                      value={signUp.confirm}
                      onChange={v => setSignUp({ ...signUp, confirm: v })}
                      placeholder="Re-enter your password"
                    />
                  </div>

                  <button
                    type="submit"
                    id="signup-submit"
                    disabled={loading}
                    className="w-full bg-gradient-to-r from-gold-700 to-gold-500 text-white font-bold py-3 rounded-lg hover:from-gold-500 hover:to-gold-700 transition-all shadow-md mt-2 flex justify-center items-center gap-2"
                  >
                    {loading ? <Loader2 className="animate-spin" size={20} /> : <><UserPlus size={18} /> Create Account</>}
                  </button>

                  <p className="text-center text-xs text-gray-400">
                    Already have an account?{' '}
                    <button type="button" onClick={() => switchTab('signin')} className="text-gold-700 hover:underline font-semibold">
                      Sign In
                    </button>
                  </p>
                </form>
              )}
            </div>
          </div>
        )}

        {/* ── Admin Login ────────────────────────────────────── */}
        {view === 'admin' && (
          <div>
            <div className="bg-gradient-to-r from-deep-900 to-gray-800 px-8 pt-8 pb-6 text-white">
              <button
                onClick={() => resetState('selection')}
                className="absolute top-4 left-4 text-white/60 hover:text-white transition-colors"
              >
                <ArrowLeft size={22} />
              </button>
              <div className="flex items-center gap-3 mb-1">
                <div className="bg-white/15 p-2.5 rounded-full">
                  <Shield size={22} />
                </div>
                <h1 className="text-2xl font-serif font-bold">Admin Access</h1>
              </div>
              <p className="text-white/70 text-sm">Secure credentials required</p>
            </div>

            <div className="p-8">
              {error && (
                <div className="bg-red-50 text-red-600 text-sm p-3 rounded-lg flex items-center gap-2 mb-4">
                  <Lock size={15} /> {error}
                </div>
              )}

              <form onSubmit={handleAdminLogin} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Admin Email</label>
                  <div className="relative">
                    <KeyRound className="absolute left-3 top-3 text-gray-400" size={18} />
                    <input
                      id="admin-email"
                      type="email"
                      value={admin.email}
                      onChange={e => setAdmin({ ...admin, email: e.target.value })}
                      className="w-full pl-10 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-transparent outline-none transition"
                      placeholder="admin@example.com"
                      required
                      autoComplete="email"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number (optional)</label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-3 text-gray-400" size={18} />
                    <input
                      id="admin-phone"
                      type="tel"
                      value={admin.phone}
                      onChange={e => setAdmin({ ...admin, phone: e.target.value })}
                      className="w-full pl-10 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-transparent outline-none transition"
                      placeholder="Registered mobile"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                  <PasswordInput
                    id="admin-password"
                    value={admin.password}
                    onChange={v => setAdmin({ ...admin, password: v })}
                    placeholder="Enter admin password"
                  />
                </div>

                <button
                  type="submit"
                  id="admin-login-submit"
                  disabled={loading}
                  className="w-full bg-deep-900 text-white font-bold py-3 rounded-lg hover:bg-gold-500 transition-colors shadow-md mt-2 flex justify-center items-center gap-2"
                >
                  {loading ? <Loader2 className="animate-spin" size={20} /> : <><Shield size={18} /> Secure Login</>}
                </button>

                <p className="text-center text-xs text-gray-400 mt-2">
                  Demo: <span className="font-mono bg-gray-100 px-1 rounded">admin@gmail.com</span> / <span className="font-mono bg-gray-100 px-1 rounded">admin123</span>
                </p>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Login;