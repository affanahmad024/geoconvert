import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/lib/auth-context';
import { useSEO } from '@/lib/use-seo';
import { Mail, Lock, Eye, EyeOff, User, Globe2, ArrowRight } from 'lucide-react';

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [agreed, setAgreed] = useState(false);

  useSEO('Create Account', 'Sign up for GeoConvert free. 100 coordinate transformations per month, no credit card required. Support for 6,000+ EPSG systems.');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirm) { setError('Passwords do not match.'); return; }
    if (password.length < 8) { setError('Password must be at least 8 characters.'); return; }
    if (!agreed) { setError('Please accept the Terms of Service.'); return; }
    setError('');
    setLoading(true);
    try {
      await register(name, email, password);
      navigate('/dashboard');
    } catch {
      setError('Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center px-6 pt-20 pb-12 grid-bg noise">
      <div className="w-full max-w-md animate-fade-in">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 text-white no-underline mb-6">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #6366f1, #06b6d4)' }}>
              <Globe2 size={22} />
            </div>
          </Link>
          <h1 className="text-2xl font-bold text-white mb-2">Create your account</h1>
          <p className="text-surface-400 text-sm">Start with 100 free transformations per month</p>
        </div>

        <div className="glass-card p-8">
          {/* OAuth */}
          <div className="space-y-3 mb-6">
            <button className="btn-secondary w-full justify-center cursor-pointer" id="register-google">
              <svg className="w-5 h-5" viewBox="0 0 24 24"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
              Continue with Google
            </button>
            <button className="btn-secondary w-full justify-center cursor-pointer" id="register-microsoft">
              <svg className="w-5 h-5" viewBox="0 0 24 24"><rect x="1" y="1" width="10" height="10" fill="#F25022"/><rect x="13" y="1" width="10" height="10" fill="#7FBA00"/><rect x="1" y="13" width="10" height="10" fill="#00A4EF"/><rect x="13" y="13" width="10" height="10" fill="#FFB900"/></svg>
              Continue with Microsoft
            </button>
          </div>

          <div className="flex items-center gap-4 mb-6">
            <div className="flex-1 h-px bg-surface-700" />
            <span className="text-xs text-surface-500 uppercase">or</span>
            <div className="flex-1 h-px bg-surface-700" />
          </div>

          {error && <div className="mb-4 p-3 rounded-lg text-sm text-danger border border-danger/30 bg-danger/10">{error}</div>}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="reg-name" className="block text-sm font-medium text-surface-300 mb-1.5">Full Name</label>
              <div className="relative">
                <User size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-surface-500" />
                <input id="reg-name" type="text" value={name} onChange={e => setName(e.target.value)} required placeholder="Sarah Jones" className="input-field pl-10" autoComplete="name" />
              </div>
            </div>
            <div>
              <label htmlFor="reg-email" className="block text-sm font-medium text-surface-300 mb-1.5">Work Email</label>
              <div className="relative">
                <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-surface-500" />
                <input id="reg-email" type="email" value={email} onChange={e => setEmail(e.target.value)} required placeholder="you@company.com" className="input-field pl-10" autoComplete="email" />
              </div>
            </div>
            <div>
              <label htmlFor="reg-password" className="block text-sm font-medium text-surface-300 mb-1.5">Password</label>
              <div className="relative">
                <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-surface-500" />
                <input id="reg-password" type={showPw ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)} required placeholder="Min. 8 characters" className="input-field pl-10 pr-10" autoComplete="new-password" />
                <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-3 top-1/2 -translate-y-1/2 text-surface-500 hover:text-surface-300 bg-transparent border-none cursor-pointer p-0">
                  {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>
            <div>
              <label htmlFor="reg-confirm" className="block text-sm font-medium text-surface-300 mb-1.5">Confirm Password</label>
              <div className="relative">
                <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-surface-500" />
                <input id="reg-confirm" type="password" value={confirm} onChange={e => setConfirm(e.target.value)} required placeholder="••••••••" className="input-field pl-10" autoComplete="new-password" />
              </div>
            </div>
            <div className="flex items-start gap-2">
              <input id="terms" type="checkbox" checked={agreed} onChange={e => setAgreed(e.target.checked)} className="w-4 h-4 mt-0.5 rounded accent-primary-500" />
              <label htmlFor="terms" className="text-sm text-surface-400">
                I agree to the <Link to="/terms" className="text-primary-400 no-underline">Terms of Service</Link> and <Link to="/privacy" className="text-primary-400 no-underline">Privacy Policy</Link>
              </label>
            </div>
            <button type="submit" disabled={loading} className="btn-primary w-full" id="register-submit">
              {loading ? 'Creating account…' : 'Create Free Account'} <ArrowRight size={16} />
            </button>
          </form>
        </div>

        <p className="text-center text-sm text-surface-500 mt-6">
          Already have an account?{' '}
          <Link to="/login" className="text-primary-400 hover:text-primary-300 no-underline font-medium">Sign in</Link>
        </p>
      </div>
    </main>
  );
}
