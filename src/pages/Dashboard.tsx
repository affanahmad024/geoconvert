import { Link } from 'react-router-dom';
import { useAuth } from '@/lib/auth-context';
import { useSEO } from '@/lib/use-seo';
import { getTierById } from '@/lib/tiers';
import {
  ArrowRight, Plus, FileSpreadsheet, Calendar, TrendingUp,
  Clock, Download, Eye, Zap, Crown
} from 'lucide-react';

export default function Dashboard() {
  const { user } = useAuth();
  useSEO('Dashboard', 'Your GeoConvert dashboard. View usage statistics, recent conversions, and manage your account.');

  if (!user) return null;

  const tier = getTierById(user.tier);
  const usagePercent = user.rowLimit ? Math.min((user.rowsUsed / user.rowLimit) * 100, 100) : 5;
  const daysUntilReset = Math.max(0, Math.ceil((new Date(user.resetDate).getTime() - Date.now()) / (1000 * 60 * 60 * 24)));

  const recentConversions = [
    { id: 1, name: 'london_sites.csv', rows: 1247, from: 'EPSG:27700', to: 'EPSG:4326', date: '2026-02-14', status: 'success' },
    { id: 2, name: 'paris_survey.csv', rows: 856, from: 'EPSG:2154', to: 'EPSG:4326', date: '2026-02-12', status: 'success' },
    { id: 3, name: 'berlin_grid.csv', rows: 342, from: 'EPSG:25833', to: 'EPSG:3857', date: '2026-02-10', status: 'success' },
    { id: 4, name: 'ny_points.xlsx', rows: 2100, from: 'EPSG:32618', to: 'EPSG:4326', date: '2026-02-08', status: 'warning' },
    { id: 5, name: 'amsterdam_data.csv', rows: 550, from: 'EPSG:28992', to: 'EPSG:4326', date: '2026-02-05', status: 'success' },
  ];

  return (
    <main className="pt-20 pb-12 min-h-screen">
      <div className="container-max px-6">
        {/* Welcome Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8 pt-6 animate-fade-in">
          <div>
            <h1 className="text-2xl font-bold text-white mb-1">Welcome back, {user.name.split(' ')[0]}</h1>
            <p className="text-surface-400 text-sm flex items-center gap-2">
              <span className="badge badge-primary"><Crown size={10} /> {tier?.name} Plan</span>
              <span>·</span>
              <span>{daysUntilReset} days until quota reset</span>
            </p>
          </div>
          <Link to="/convert" className="btn-primary" id="dashboard-new-conversion">
            <Plus size={18} /> New Conversion
          </Link>
        </div>

        {/* Usage Meter */}
        <div className="glass-card p-6 mb-8 animate-fade-in delay-100">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-semibold text-surface-300">Monthly Usage</h2>
            <span className="text-sm text-surface-400">
              {user.rowsUsed.toLocaleString()} / {user.rowLimit ? user.rowLimit.toLocaleString() : '∞'} rows
            </span>
          </div>
          <div className="h-3 rounded-full bg-surface-800 overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-1000"
              style={{
                width: `${usagePercent}%`,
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

        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { icon: TrendingUp, label: 'Rows Used', value: user.rowsUsed.toLocaleString(), color: '#6366f1' },
            { icon: FileSpreadsheet, label: 'Conversions', value: String(user.conversions), color: '#06b6d4' },
            { icon: Calendar, label: 'Days Until Reset', value: String(daysUntilReset), color: '#10b981' },
            { icon: Clock, label: 'Member Since', value: new Date(user.createdAt).toLocaleDateString('en', { month: 'short', year: 'numeric' }), color: '#f59e0b' },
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

        {/* Recent Conversions */}
        <div className="glass-card p-6 animate-fade-in delay-400">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-white">Recent Conversions</h2>
            <Link to="/dashboard/history" className="text-sm text-primary-400 hover:text-primary-300 no-underline flex items-center gap-1">
              View All <ArrowRight size={14} />
            </Link>
          </div>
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
                        <span className="text-surface-200 font-medium">{c.name}</span>
                      </div>
                    </td>
                    <td className="py-3 px-3 text-surface-300">{c.rows.toLocaleString()}</td>
                    <td className="py-3 px-3">
                      <span className="text-xs font-mono text-surface-400">{c.from}</span>
                      <span className="text-surface-600 mx-1">→</span>
                      <span className="text-xs font-mono text-primary-400">{c.to}</span>
                    </td>
                    <td className="py-3 px-3 text-surface-400">{c.date}</td>
                    <td className="py-3 px-3">
                      <span className={`badge ${c.status === 'success' ? 'badge-success' : 'badge-warning'}`}>
                        {c.status}
                      </span>
                    </td>
                    <td className="py-3 px-3 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <button className="p-1.5 rounded-lg text-surface-500 hover:text-white hover:bg-surface-700 bg-transparent border-none cursor-pointer" aria-label="View conversion"><Eye size={14} /></button>
                        <button className="p-1.5 rounded-lg text-surface-500 hover:text-white hover:bg-surface-700 bg-transparent border-none cursor-pointer" aria-label="Download again"><Download size={14} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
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
