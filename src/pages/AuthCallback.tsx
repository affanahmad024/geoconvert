import { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { useAuth } from '@/lib/auth-context';
import { Loader2, CheckCircle2, XCircle, Globe2 } from 'lucide-react';

export default function AuthCallback() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { refreshUser } = useAuth();
  const [status, setStatus] = useState<'processing' | 'success' | 'error'>('processing');
  const [message, setMessage] = useState('');

  useEffect(() => {
    const token = searchParams.get('token');

    if (!token) {
      setStatus('error');
      setMessage('No authentication token received. Please try again.');
      setTimeout(() => navigate('/login'), 3000);
      return;
    }

    // Store the token
    localStorage.setItem('access_token', token);

    // Fetch user data
    refreshUser()
      .then(() => {
        setStatus('success');
        setMessage('Successfully signed in with Google!');
        setTimeout(() => navigate('/dashboard'), 1500);
      })
      .catch((error) => {
        console.error('Failed to fetch user:', error);
        setStatus('error');
        setMessage('Authentication failed. Please try again.');
        localStorage.removeItem('access_token');
        setTimeout(() => navigate('/login'), 3000);
      });
  }, [searchParams, navigate, refreshUser]);

  return (
    <main className="min-h-screen flex items-center justify-center px-6 pt-20 pb-12 grid-bg noise">
      <div className="w-full max-w-md animate-fade-in">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 text-white no-underline mb-6">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #6366f1, #06b6d4)' }}>
              <Globe2 size={22} />
            </div>
          </div>
          <h1 className="text-2xl font-bold text-white mb-2">Completing Sign In</h1>
        </div>

        <div className="glass-card p-8">
          <div className="text-center">
            {status === 'processing' && (
              <>
                <Loader2 className="w-16 h-16 mx-auto mb-4 text-primary-400 animate-spin" />
                <h2 className="text-lg font-semibold text-white mb-2">Signing you in...</h2>
                <p className="text-surface-400 text-sm">Please wait while we complete your authentication.</p>
              </>
            )}

            {status === 'success' && (
              <>
                <CheckCircle2 className="w-16 h-16 mx-auto mb-4 text-success" />
                <h2 className="text-lg font-semibold text-white mb-2">Welcome!</h2>
                <p className="text-surface-400 text-sm mb-4">{message}</p>
                <p className="text-surface-500 text-xs">Redirecting to dashboard...</p>
              </>
            )}

            {status === 'error' && (
              <>
                <XCircle className="w-16 h-16 mx-auto mb-4 text-danger" />
                <h2 className="text-lg font-semibold text-white mb-2">Sign In Failed</h2>
                <p className="text-surface-400 text-sm mb-4">{message}</p>
                <p className="text-surface-500 text-xs">Redirecting to login...</p>
              </>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
