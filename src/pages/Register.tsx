import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useAuth } from "@/lib/auth-context";
import { useSEO } from "@/lib/use-seo";
import { Mail, Lock, Eye, EyeOff, User, ArrowRight } from "lucide-react";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [agreed, setAgreed] = useState(false);

  useSEO(
    "Create Account",
    "Sign up for GeoConvert free. 100 coordinate transformations per month, no credit card required. Support for 6,000+ EPSG systems.",
  );

  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirm) {
      toast.error("Passwords do not match.");
      return;
    }
    if (password.length < 8) {
      toast.error("Password must be at least 8 characters.");
      return;
    }
    if (!agreed) {
      toast.error("Please accept the Terms of Service.");
      return;
    }
    setLoading(true);
    try {
      await register(name, email, password);
      setSuccess(true);
    } catch (err: any) {
      toast.error(err.message || "Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center px-6 pt-20 pb-12 grid-bg noise">
      <div className="w-full max-w-md animate-fade-in">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-white mb-2">
            Create your account
          </h1>
          <p className="text-surface-400 text-sm">
            Start with 500 free transformations per month
          </p>
        </div>

        <div className="glass-card p-8">
          {success ? (
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-success/10 flex items-center justify-center">
                <Mail size={32} className="text-success" />
              </div>
              <h2 className="text-xl font-bold text-white mb-2">
                Check Your Email!
              </h2>
              <p className="text-surface-300 mb-4">
                We've sent a verification link to{" "}
                <strong className="text-white">{email}</strong>
              </p>
              <p className="text-surface-400 text-sm mb-6">
                Click the link in the email to verify your account and start
                using GeoConvert.
              </p>
              <div className="p-4 rounded-lg bg-surface-800/50 border border-surface-700 text-left mb-6">
                <p className="text-xs text-surface-400 mb-2">
                  Didn't receive the email?
                </p>
                <ul className="text-xs text-surface-500 space-y-1 list-disc list-inside">
                  <li>Check your spam folder</li>
                  <li>Wait a few minutes for delivery</li>
                  <li>Make sure {email} is correct</li>
                </ul>
              </div>
              <Link
                to="/login"
                className="btn-primary w-full inline-flex items-center justify-center gap-2"
              >
                Go to Login
              </Link>
            </div>
          ) : (
            <>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label
                    htmlFor="reg-name"
                    className="block text-sm font-medium text-surface-300 mb-1.5"
                  >
                    Full Name
                  </label>
                  <div className="relative">
                    <User
                      size={16}
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-surface-500"
                    />
                    <input
                      id="reg-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                      placeholder="Sarah Jones"
                      className="input-field pl-10"
                      autoComplete="name"
                      style={{ paddingLeft: "2.5rem" }}
                    />
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="reg-email"
                    className="block text-sm font-medium text-surface-300 mb-1.5"
                  >
                    Work Email
                  </label>
                  <div className="relative">
                    <Mail
                      size={16}
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-surface-500"
                    />
                    <input
                      id="reg-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      placeholder="you@company.com"
                      className="input-field"
                      autoComplete="email"
                      style={{ paddingLeft: "2.5rem" }}
                    />
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="reg-password"
                    className="block text-sm font-medium text-surface-300 mb-1.5"
                  >
                    Password
                  </label>
                  <div className="relative">
                    <Lock
                      size={16}
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-surface-500"
                    />
                    <input
                      id="reg-password"
                      type={showPw ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      placeholder="Min. 8 characters"
                      className="input-field pl-10 pr-10"
                      autoComplete="new-password"
                      style={{ paddingLeft: "2.5rem" }}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPw(!showPw)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-surface-500 hover:text-surface-300 bg-transparent border-none cursor-pointer p-0"
                    >
                      {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="reg-confirm"
                    className="block text-sm font-medium text-surface-300 mb-1.5"
                  >
                    Confirm Password
                  </label>
                  <div className="relative">
                    <Lock
                      size={16}
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-surface-500"
                    />
                    <input
                      id="reg-confirm"
                      type="password"
                      value={confirm}
                      onChange={(e) => setConfirm(e.target.value)}
                      required
                      placeholder="••••••••"
                      className="input-field pl-10"
                      autoComplete="new-password"
                      style={{ paddingLeft: "2.5rem" }}
                    />
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <input
                    id="terms"
                    type="checkbox"
                    checked={agreed}
                    onChange={(e) => setAgreed(e.target.checked)}
                    className="w-4 h-4 mt-0.5 rounded accent-primary-500"
                  />
                  <label htmlFor="terms" className="text-sm text-surface-400">
                    I agree to the{" "}
                    <Link to="/terms" className="text-primary-400 no-underline">
                      Terms of Service
                    </Link>{" "}
                    and{" "}
                    <Link
                      to="/privacy"
                      className="text-primary-400 no-underline"
                    >
                      Privacy Policy
                    </Link>
                  </label>
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="btn-primary w-full"
                  id="register-submit"
                >
                  {loading ? "Creating account…" : "Create Free Account"}{" "}
                  <ArrowRight size={16} />
                </button>
              </form>
            </>
          )}
        </div>

        <p className="text-center text-sm text-surface-500 mt-6">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-primary-400 hover:text-primary-300 no-underline font-medium"
          >
            Sign in
          </Link>
        </p>
      </div>
    </main>
  );
}
