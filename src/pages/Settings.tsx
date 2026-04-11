import { useState, useEffect } from 'react';
import { useAuth } from '@/lib/auth-context';
import { useSEO } from '@/lib/use-seo';
import { getTierById } from '@/lib/tiers';
import { api } from '@/lib/api';
import { Link, useNavigate } from 'react-router-dom';
import {
  User, Mail, Building2, Globe, Lock, Bell, Shield,
  CreditCard, Crown, ArrowRight, Save, Trash2, Loader2, AlertCircle
} from 'lucide-react';

export default function Settings() {
  const { user, updateUser, refreshUser, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  useSEO('Account Settings', 'Manage your GeoConvert account. Update profile, change password, manage subscription and billing.');

  const [name, setName] = useState(user?.full_name || '');
  const [company, setCompany] = useState(user?.company || '');
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [activeSection, setActiveSection] = useState('profile');

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!authLoading && !user) {
      navigate('/login');
    }
  }, [user, authLoading, navigate]);

  if (!user) return null;
  const tier = getTierById(user.tier);

  const handleSave = async () => {
    setSaving(true);
    setError('');
    setSaved(false);

    try {
      await api.updateUserProfile(name, company);
      await refreshUser(); // Refresh the user data in context
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch (err: any) {
      setError(err.message || 'Failed to update profile');
    } finally {
      setSaving(false);
    }
  };

  const sections = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'security', label: 'Security', icon: Lock },
    { id: 'subscription', label: 'Subscription', icon: CreditCard },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'privacy', label: 'Privacy & Data', icon: Shield },
  ];

  return (
    <main className="pt-20 pb-12 min-h-screen">
      <div className="container-max px-6">
        <div className="pt-6 mb-8 animate-fade-in">
          <h1 className="text-2xl font-bold text-white mb-1">Account Settings</h1>
          <p className="text-surface-400 text-sm">Manage your profile, subscription, and preferences</p>
        </div>

        <div className="grid lg:grid-cols-[240px_1fr] gap-6">
          {/* Sidebar */}
          <nav className="space-y-1" aria-label="Settings navigation">
            {sections.map(s => (
              <button
                key={s.id}
                onClick={() => setActiveSection(s.id)}
                className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer bg-transparent border-none text-left
                  ${activeSection === s.id ? 'bg-primary-500/10 text-primary-400 border border-primary-500/20' : 'text-surface-400 hover:text-white hover:bg-surface-800'}`}
              >
                <s.icon size={18} />
                {s.label}
              </button>
            ))}
          </nav>

          {/* Content */}
          <div className="space-y-6 animate-fade-in">
            {activeSection === 'profile' && (
              <div className="glass-card p-6">
                <h2 className="text-lg font-semibold text-white mb-6">Profile Information</h2>
                {error && (
                  <div className="mb-4 p-3 rounded-lg text-sm text-danger border border-danger/30 bg-danger/10 flex items-center gap-2">
                    <AlertCircle size={16} /> {error}
                  </div>
                )}
                <div className="space-y-5 max-w-lg">
                  <div>
                    <label htmlFor="settings-name" className="block text-sm font-medium text-surface-300 mb-1.5">Full Name</label>
                    <div className="relative">
                      <User size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-surface-500" />
                      <input
                        id="settings-name"
                        type="text"
                        value={name}
                        onChange={e => setName(e.target.value)}
                        disabled={saving}
                        className="input-field pl-10"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="settings-email" className="block text-sm font-medium text-surface-300 mb-1.5">Email Address</label>
                    <div className="relative">
                      <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-surface-500" />
                      <input id="settings-email" type="email" value={user.email} disabled className="input-field pl-10 opacity-60 cursor-not-allowed" />
                    </div>
                    <p className="text-xs text-surface-500 mt-1">Contact support to change your email</p>
                  </div>
                  <div>
                    <label htmlFor="settings-company" className="block text-sm font-medium text-surface-300 mb-1.5">Company (optional)</label>
                    <div className="relative">
                      <Building2 size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-surface-500" />
                      <input
                        id="settings-company"
                        type="text"
                        value={company}
                        onChange={e => setCompany(e.target.value)}
                        disabled={saving}
                        placeholder="Your company name"
                        className="input-field pl-10"
                      />
                    </div>
                  </div>
                  <div className="flex items-center gap-3 pt-2">
                    <button onClick={handleSave} disabled={saving} className="btn-primary" id="settings-save-profile">
                      {saving ? <><Loader2 size={16} className="animate-spin" /> Saving...</> : <><Save size={16} /> Save Changes</>}
                    </button>
                    {saved && <span className="text-sm text-success">Profile updated!</span>}
                  </div>
                </div>
              </div>
            )}

            {activeSection === 'security' && (
              <div className="glass-card p-6">
                <h2 className="text-lg font-semibold text-white mb-6">Security</h2>
                <div className="space-y-5 max-w-lg">
                  <div>
                    <label htmlFor="settings-current-pw" className="block text-sm font-medium text-surface-300 mb-1.5">Current Password</label>
                    <input id="settings-current-pw" type="password" placeholder="••••••••" className="input-field" />
                  </div>
                  <div>
                    <label htmlFor="settings-new-pw" className="block text-sm font-medium text-surface-300 mb-1.5">New Password</label>
                    <input id="settings-new-pw" type="password" placeholder="Min. 8 characters" className="input-field" />
                  </div>
                  <div>
                    <label htmlFor="settings-confirm-pw" className="block text-sm font-medium text-surface-300 mb-1.5">Confirm New Password</label>
                    <input id="settings-confirm-pw" type="password" placeholder="••••••••" className="input-field" />
                  </div>
                  <button className="btn-primary" id="settings-change-pw"><Lock size={16} /> Update Password</button>
                </div>

                <hr className="border-surface-700 my-8" />

                <h3 className="text-sm font-semibold text-surface-300 mb-4">Active Sessions</h3>
                <div className="p-4 rounded-xl bg-surface-800/50 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Globe size={18} className="text-success" />
                    <div>
                      <p className="text-sm font-medium text-white">Current Session</p>
                      <p className="text-xs text-surface-500">Windows · Chrome · Last active now</p>
                    </div>
                  </div>
                  <span className="badge badge-success">Active</span>
                </div>
              </div>
            )}

            {activeSection === 'subscription' && (
              <div className="glass-card p-6">
                <h2 className="text-lg font-semibold text-white mb-6">Subscription</h2>
                <div className="p-5 rounded-xl border border-primary-500/20 bg-primary-500/5 flex items-center justify-between mb-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-primary-500/20">
                      <Crown size={24} className="text-primary-400" />
                    </div>
                    <div>
                      <p className="text-lg font-bold text-white">{tier?.name} Plan</p>
                      <p className="text-sm text-surface-400">
                        {tier?.monthlyPrice === 0 ? 'Free forever' : `₹${tier?.monthlyPrice}/month`}
                      </p>
                    </div>
                  </div>
                  {user.tier !== 'premium' && (
                    <Link to="/pricing" className="btn-primary shrink-0" id="settings-upgrade">
                      Upgrade <ArrowRight size={16} />
                    </Link>
                  )}
                </div>

                <h3 className="text-sm font-semibold text-surface-300 mb-4">Billing History</h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-surface-700">
                        <th className="text-left py-3 px-3 text-surface-400 font-medium">Date</th>
                        <th className="text-left py-3 px-3 text-surface-400 font-medium">Description</th>
                        <th className="text-right py-3 px-3 text-surface-400 font-medium">Amount</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        { date: '2026-02-01', desc: 'Basic Plan - Monthly', amount: '€20.00' },
                        { date: '2026-01-01', desc: 'Basic Plan - Monthly', amount: '€20.00' },
                        { date: '2025-12-01', desc: 'Basic Plan - Monthly', amount: '€20.00' },
                      ].map((b, i) => (
                        <tr key={i} className="border-b border-surface-800/50">
                          <td className="py-3 px-3 text-surface-400">{b.date}</td>
                          <td className="py-3 px-3 text-surface-200">{b.desc}</td>
                          <td className="py-3 px-3 text-right text-white font-medium">{b.amount}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeSection === 'notifications' && (
              <div className="glass-card p-6">
                <h2 className="text-lg font-semibold text-white mb-6">Notification Preferences</h2>
                <div className="space-y-4 max-w-lg">
                  {[
                    { id: 'notify-usage', label: 'Usage alerts', desc: 'Get notified when approaching monthly limits', checked: true },
                    { id: 'notify-complete', label: 'Conversion complete', desc: 'Email when file conversion finishes', checked: true },
                    { id: 'notify-product', label: 'Product updates', desc: 'New features and improvements', checked: false },
                    { id: 'notify-marketing', label: 'Marketing emails', desc: 'Tips, webinars, and special offers', checked: false },
                  ].map(n => (
                    <div key={n.id} className="flex items-start justify-between p-4 rounded-xl bg-surface-800/50">
                      <div>
                        <p className="text-sm font-medium text-white">{n.label}</p>
                        <p className="text-xs text-surface-500">{n.desc}</p>
                      </div>
                      <input type="checkbox" defaultChecked={n.checked} id={n.id} className="w-5 h-5 rounded accent-primary-500 mt-0.5" />
                    </div>
                  ))}
                  <button className="btn-primary mt-4" id="settings-save-notif"><Save size={16} /> Save Preferences</button>
                </div>
              </div>
            )}

            {activeSection === 'privacy' && (
              <div className="glass-card p-6">
                <h2 className="text-lg font-semibold text-white mb-6">Privacy & Data</h2>
                <div className="space-y-6 max-w-lg">
                  <div className="p-4 rounded-xl bg-surface-800/50">
                    <h3 className="text-sm font-semibold text-white mb-1">Export Your Data</h3>
                    <p className="text-xs text-surface-500 mb-3">Download all your account data including profile, conversion history, and settings (GDPR compliance)</p>
                    <button className="btn-secondary text-sm" id="settings-export-data"><Shield size={14} /> Export Account Data</button>
                  </div>
                  <div className="p-4 rounded-xl bg-danger/5 border border-danger/20">
                    <h3 className="text-sm font-semibold text-danger mb-1">Delete Account</h3>
                    <p className="text-xs text-surface-500 mb-3">Permanently delete your account and all associated data. This cannot be undone.</p>
                    <button className="btn-secondary text-sm border-danger/40 text-danger hover:bg-danger/10" id="settings-delete-account"><Trash2 size={14} /> Delete Account</button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
