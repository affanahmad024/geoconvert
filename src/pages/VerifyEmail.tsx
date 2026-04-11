import { useEffect, useState } from 'react';
import { Link, useSearchParams, useNavigate } from 'react-router-dom';
import { api } from '@/lib/api';
import { useAuth } from '@/lib/auth-context';
import { CheckCircle2, XCircle, Loader2, Mail, Globe2 } from 'lucide-react';

export default function VerifyEmail() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { refreshUser } = useAuth();
  const [status, setStatus] = useState<'verifying' | 'success' | 'error'>('verifying');
  const [message, setMessage] = useState('');

  useEffect(() => {
    const token = searchParams.get('token');
    if (!token) {
      setStatus('error');
      setMessage('Invalid verification link. Please check your email and try again.');
      return;
    }

    // Verify the email
    api.verifyEmail(token)
      .then(() => {
        setStatus('success');
        setMessage('Your email has been verified successfully!');
        // Refresh user data if logged in
        refreshUser().catch(() => {});
        // Redirect to login after 3 seconds
        setTimeout(() => navigate('/login'), 3000);
      })
      .catch((error) => {
        setStatus('error');
        setMessage(error.message || 'Verification failed. The link may have expired.');
      });
  }, [searchParams, navigate, refreshUser]);

  return (
    <main className="min-h-screen flex items-center justify-center px-6 pt-20 pb-12 grid-bg noise">
      <div className="w-full max-w-md animate-fade-in">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 text-white no-underline mb-6">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #6366f1, #06b6d4)' }}>
              <Globe2 size={22} />
            </div>
          </Link>
          <h1 className="text-2xl font-bold text-white mb-2">Email Verification</h1>
        </div>

        <div className="glass-card p-8">
          <div className="text-center">
            {status === 'verifying' && (
              <>
                <Loader2 className="w-16 h-16 mx-auto mb-4 text-primary-400 animate-spin" />
                <h2 className="text-lg font-semibold text-white mb-2">Verifying your email...</h2>
                <p className="text-surface-400 text-sm">Please wait while we verify your email address.</p>
              </>
            )}

            {status === 'success' && (
              <>
                <CheckCircle2 className="w-16 h-16 mx-auto mb-4 text-success" />
                <h2 className="text-lg font-semibold text-white mb-2">Email Verified!</h2>
                <p className="text-surface-400 text-sm mb-6">{message}</p>
                <p className="text-surface-500 text-xs mb-4">Redirecting you to login...</p>
                <Link to="/login" className="btn-primary inline-flex items-center gap-2">
                  Go to Login
                </Link>
              </>
            )}

            {status === 'error' && (
              <>
                <XCircle className="w-16 h-16 mx-auto mb-4 text-danger" />
                <h2 className="text-lg font-semibold text-white mb-2">Verification Failed</h2>
                <p className="text-surface-400 text-sm mb-6">{message}</p>
                <div className="space-y-3">
                  <Link to="/login" className="btn-primary w-full inline-flex items-center justify-center gap-2">
                    Go to Login
                  </Link>
                  <Link to="/register" className="btn-secondary w-full inline-flex items-center justify-center gap-2">
                    <Mail size={16} />
                    Create New Account
                  </Link>
                </div>
              </>
            )}
          </div>
        </div>

        <p className="text-center text-sm text-surface-500 mt-6">
          Need help?{' '}
          <Link to="/contact" className="text-primary-400 hover:text-primary-300 no-underline font-medium">
            Contact Support
          </Link>
        </p>
      </div>
    </main>
  );
}
