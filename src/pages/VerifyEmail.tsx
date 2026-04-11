import { useEffect, useState } from 'react';
import { Link, useSearchParams, useNavigate } from 'react-router-dom';
import { api } from '@/lib/api';
import { useAuth } from '@/lib/auth-context';
import toast from 'react-hot-toast';
import { CheckCircle2, Loader2 } from 'lucide-react';

export default function VerifyEmail() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { refreshUser } = useAuth();
  const [status, setStatus] = useState<'verifying' | 'success'>('verifying');

  useEffect(() => {
    const token = searchParams.get('token');
    if (!token) {
      toast.error('Invalid verification link. Please check your email and try again.');
      navigate('/login');
      return;
    }

    api.verifyEmail(token)
      .then(() => {
        setStatus('success');
        refreshUser().catch(() => {});
        setTimeout(() => navigate('/login'), 3000);
      })
      .catch((error) => {
        toast.error(error.message || 'Verification failed. The link may have expired.');
        navigate('/login');
      });
  }, [searchParams, navigate, refreshUser]);

  return (
    <main className="min-h-screen flex items-center justify-center px-6 pt-20 pb-12 grid-bg noise">
      <div className="w-full max-w-md animate-fade-in">
        <div className="text-center mb-8">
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
                <p className="text-surface-400 text-sm mb-6">Your email has been verified successfully!</p>
                <p className="text-surface-500 text-xs mb-4">Redirecting you to login...</p>
                <Link to="/login" className="btn-primary inline-flex items-center gap-2">
                  Go to Login
                </Link>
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
