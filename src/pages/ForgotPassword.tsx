import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useSEO } from '@/lib/use-seo';
import { Mail, Globe2, ArrowRight, CheckCircle } from 'lucide-react';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  useSEO('Reset Password', 'Reset your GeoConvert account password. Enter your email and we\'ll send you a reset link.');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise(r => setTimeout(r, 1000));
    setSent(true);
    setLoading(false);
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
          <h1 className="text-2xl font-bold text-white mb-2">Reset Password</h1>
          <p className="text-surface-400 text-sm">Enter your email and we'll send you a reset link</p>
        </div>

        <div className="glass-card p-8">
          {sent ? (
            <div className="text-center py-4">
              <CheckCircle size={48} className="text-success mx-auto mb-4" />
              <h2 className="text-lg font-semibold text-white mb-2">Check your email</h2>
              <p className="text-sm text-surface-400 mb-6">We sent a password reset link to <strong className="text-surface-200">{email}</strong></p>
              <Link to="/login" className="btn-primary w-full" id="reset-back-login">Back to Login</Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="reset-email" className="block text-sm font-medium text-surface-300 mb-1.5">Email address</label>
                <div className="relative">
                  <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-surface-500" />
                  <input id="reset-email" type="email" value={email} onChange={e => setEmail(e.target.value)} required placeholder="you@company.com" className="input-field pl-10" autoComplete="email" />
                </div>
              </div>
              <button type="submit" disabled={loading} className="btn-primary w-full" id="reset-submit">
                {loading ? 'Sending…' : 'Send Reset Link'} <ArrowRight size={16} />
              </button>
            </form>
          )}
        </div>

        <p className="text-center text-sm text-surface-500 mt-6">
          Remember your password?{' '}
          <Link to="/login" className="text-primary-400 hover:text-primary-300 no-underline font-medium">Sign in</Link>
        </p>
      </div>
    </main>
  );
}
