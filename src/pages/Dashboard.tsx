import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/lib/auth-context';
import { useSEO } from '@/lib/use-seo';
import { getTierById } from '@/lib/tiers';
import { api, type JobResult, type UsageStats } from '@/lib/api';
import {
  ArrowRight, Plus, FileSpreadsheet, Calendar, TrendingUp,
  Clock, Download, Eye, Zap, Crown, Mail, Loader2
} from 'lucide-react';

export default function Dashboard() {
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [usageStats, setUsageStats] = useState<UsageStats | null>(null);
  const [recentConversions, setRecentConversions] = useState<JobResult[]>([]);
  const [loading, setLoading] = useState(true);

  useSEO('Dashboard', 'Your GeoConvert dashboard. View usage statistics, recent conversions, and manage your account.');

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!authLoading && !user) {
      navigate('/login');
    }
  }, [user, authLoading, navigate]);

  useEffect(() => {
    if (!user) return;

    const fetchData = async () => {
      try {
        const [usage, history] = await Promise.all([
          api.getUsageStats(),
          api.getConversionHistory(0, 5)
        ]);
        setUsageStats(usage);
        setRecentConversions(history);
      } catch (error) {
        console.error('Failed to fetch dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [user]);

  if (!user) return null;

  const tier = getTierById(user.tier);

  // Calculate usage percentage
  const usagePercent = usageStats
    ? (usageStats.tier_limit === 'Unlimited' || usageStats.tier_limit === -1)
      ? 0
      : Math.min((usageStats.rows_used_this_month / (usageStats.tier_limit as number)) * 100, 100)
    : 0;

  // Calculate days until reset
  const daysUntilReset = usageStats?.reset_date
    ? Math.max(0, Math.ceil((new Date(usageStats.reset_date).getTime() - Date.now()) / (1000 * 60 * 60 * 24)))
    : 0;

  return (
    <main className="pt-20 pb-12 min-h-screen">
      <div className="container-max px-6">
        {/* Email Verification Banner */}
        {/* {user && !user.is_email_verified && (
          <div className="max-w-6xl mx-auto mb-6 pt-6 animate-fade-in">
            <div className="p-4 rounded-xl bg-warning/10 border border-warning/30 flex items-start gap-3">
              <Mail size={20} className="text-warning mt-0.5 shrink-0" />
              <div className="flex-1">
                <h3 className="text-sm font-semibold text-warning mb-1">Email Verification Required</h3>
                <p className="text-sm text-surface-300">
                  Please verify your email address to access all features. Check your inbox for the verification link or{' '}
                  <button
                    onClick={() => api.resendVerification(user.email)}
                    className="text-warning hover:text-warning/80 underline bg-transparent border-none cursor-pointer p-0 font-medium"
                  >
                    resend verification email
                  </button>
                  .
                </p>
              </div>
            </div>
          </div>
        )} */}

        {/* Welcome Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8 pt-6 animate-fade-in">
          <div>
            <h1 className="text-2xl font-bold text-white mb-1">
              Welcome, {user.full_name?.split(' ')[0] || user.email.split('@')[0]}
            </h1>
            <p className="text-surface-400 text-sm flex items-center gap-2">
              <span className="badge badge-primary"><Crown size={10} /> {tier?.name} Plan</span>
              {daysUntilReset > 0 && (
                <>
                  <span>·</span>
                  <span>{daysUntilReset} days until quota reset</span>
                </>
              )}
            </p>
          </div>
          <Link to="/convert" className="btn-primary" id="dashboard-new-conversion">
            <Plus size={18} /> New Conversion
          </Link>
        </div>

        {/* Usage Meter */}
        {usageStats && (
          <div className="glass-card p-6 mb-8 animate-fade-in delay-100">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-semibold text-surface-300">Monthly Usage</h2>
              <span className="text-sm text-surface-400">
                {usageStats.rows_used_this_month.toLocaleString()} / {usageStats.tier_limit === 'Unlimited' || usageStats.tier_limit === -1 ? '∞' : usageStats.tier_limit.toLocaleString()} rows
              </span>
            </div>
            <div className="h-3 rounded-full bg-surface-800 overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-1000"
                style={{
                  width: usageStats.tier_limit === 'Unlimited' || usageStats.tier_limit === -1 ? '5%' : `${usagePercent}%`,
                  background: usagePercent > 90 ? 'var(--color-danger)' : usagePercent > 70 ? 'var(--color-warning)' : 'linear-gradient(90deg, #6366f1, #06b6d4)',
                }}
              />
            </div>
            {usagePercent > 80 && user.tier !== 'premium' && (
              <div className="flex items-center justify-between mt-3 p-3 rounded-lg bg-warning/10 border border-warning/20">
                <p className="text-xs text-warning">You've used {usagePercent.toFixed(0)}% of your monthly quota.</p>
                <Link to="/pricing" className="text-xs text-warning font-semibold hover:text-white no-underline flex items-center gap-1">
                  Upgrade <ArrowRight size={12} />
                </Link>
              </div>
            )}
          </div>
        )}

        {/* Quick Stats */}
        {usageStats && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {[
              { icon: TrendingUp, label: 'Rows This Month', value: usageStats.rows_used_this_month.toLocaleString(), color: '#6366f1' },
              { icon: FileSpreadsheet, label: 'Conversions', value: recentConversions.length.toString(), color: '#06b6d4' },
              { icon: Calendar, label: 'Days Until Reset', value: String(daysUntilReset), color: '#10b981' },
              { icon: Clock, label: 'Member Since', value: new Date(user.created_at).toLocaleDateString('en', { month: 'short', year: 'numeric' }), color: '#f59e0b' },
            ].map((s, i) => (
              <div key={s.label} className="glass-card p-5 animate-fade-in" style={{ animationDelay: `${(i + 2) * 100}ms` }}>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-3" style={{ background: `${s.color}15` }}>
                  <s.icon size={20} style={{ color: s.color }} />
                </div>
                <p className="text-2xl font-bold text-white mb-0.5">{s.value}</p>
                <p className="text-xs text-surface-500">{s.label}</p>
              </div>
            ))}
          </div>
        )}

        {/* Recent Conversions */}
        <div className="glass-card p-6 animate-fade-in delay-400">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-white">Recent Conversions</h2>
          </div>

          {loading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="w-8 h-8 text-primary-400 animate-spin" />
            </div>
          ) : recentConversions.length === 0 ? (
            <div className="text-center py-12">
              <FileSpreadsheet size={48} className="text-surface-600 mx-auto mb-4" />
              <p className="text-surface-400 mb-4">No conversions yet</p>
              <Link to="/convert" className="btn-primary inline-flex">
                <Plus size={18} /> Start Your First Conversion
              </Link>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm" id="recent-conversions-table">
                <thead>
                  <tr className="border-b border-surface-700">
                    <th className="text-left py-3 px-3 text-surface-400 font-medium">File</th>
                    <th className="text-left py-3 px-3 text-surface-400 font-medium">Rows</th>
                    <th className="text-left py-3 px-3 text-surface-400 font-medium">From → To</th>
                    <th className="text-left py-3 px-3 text-surface-400 font-medium">Date</th>
                    <th className="text-left py-3 px-3 text-surface-400 font-medium">Status</th>
                    <th className="text-right py-3 px-3 text-surface-400 font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {recentConversions.map(c => (
                    <tr key={c.id} className="border-b border-surface-800/50 hover:bg-surface-800/30 transition-colors">
                      <td className="py-3 px-3">
                        <div className="flex items-center gap-2">
                          <FileSpreadsheet size={16} className="text-primary-400" />
                          <span className="text-surface-200 font-medium">{c.file_name}</span>
                        </div>
                      </td>
                      <td className="py-3 px-3 text-surface-300">{c.row_count.toLocaleString()}</td>
                      <td className="py-3 px-3">
                        <span className="text-xs font-mono text-surface-400">{c.source_crs}</span>
                        <span className="text-surface-600 mx-1">→</span>
                        <span className="text-xs font-mono text-primary-400">{c.target_crs}</span>
                      </td>
                      <td className="py-3 px-3 text-surface-400">
                        {new Date(c.created_at).toLocaleDateString()}
                      </td>
                      <td className="py-3 px-3">
                        <span className={`badge ${c.status === 'COMPLETED' ? 'badge-success' : c.status === 'FAILED' ? 'badge-danger' : 'badge-warning'}`}>
                          {c.status}
                        </span>
                      </td>
                      <td className="py-3 px-3 text-right">
                        <div className="flex items-center justify-end gap-1">
                          <button
                            onClick={() => api.downloadConversion(c.id).then(blob => {
                              const url = URL.createObjectURL(blob);
                              const a = document.createElement('a');
                              a.href = url;
                              a.download = c.file_name;
                              a.click();
                            })}
                            disabled={c.status !== 'COMPLETED'}
                            className="p-1.5 rounded-lg text-surface-500 hover:text-white hover:bg-surface-700 bg-transparent border-none cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                            aria-label="Download"
                          >
                            <Download size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Upgrade Prompt */}
        {user.tier !== 'premium' && (
          <div className="glass-card p-6 mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 animate-fade-in delay-500" style={{ background: 'linear-gradient(135deg, rgba(99,102,241,0.1), rgba(6,182,212,0.1))' }}>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-primary-500/20">
                <Zap size={24} className="text-primary-400" />
              </div>
              <div>
                <h3 className="font-semibold text-white text-sm">Need more rows?</h3>
                <p className="text-xs text-surface-400">Upgrade to {user.tier === 'free' ? 'Basic' : user.tier === 'basic' ? 'Pro' : 'Premium'} for more monthly capacity</p>
              </div>
            </div>
            <Link to="/pricing" className="btn-primary shrink-0" id="dashboard-upgrade-cta">
              Upgrade Plan <ArrowRight size={16} />
            </Link>
          </div>
        )}
      </div>
    </main>
  );
}
