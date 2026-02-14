import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useSEO } from '@/lib/use-seo';
import { TIERS, type TierInfo } from '@/lib/tiers';
import { Check, X, Sparkles, ArrowRight, HelpCircle, ChevronRight } from 'lucide-react';

export default function Pricing() {
  const [annual, setAnnual] = useState(false);

  useSEO(
    'Pricing — Plans for Every Team',
    'Choose your GeoConvert plan. Free tier with 100 rows/month. Basic €20/mo, Pro €50/mo, Premium €100/mo. Annual billing saves 2 months. Start free today.'
  );

  const price = (t: TierInfo) => annual ? t.annualPrice : t.monthlyPrice;
  const period = annual ? '/year' : '/month';

  return (
    <main className="pt-24">
      {/* Hero */}
      <section className="section-padding text-center" aria-label="Pricing overview">
        <div className="container-max">
          <span className="badge badge-primary mb-4"><Sparkles size={14} /> Transparent Pricing</span>
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-4">
            Choose the Plan That Fits <span className="gradient-text">Your Needs</span>
          </h1>
          <p className="text-surface-400 text-lg max-w-2xl mx-auto mb-10">
            Start free with 100 rows per month. Upgrade anytime as your needs grow.
          </p>

          {/* Toggle */}
          <div className="inline-flex items-center gap-3 p-1.5 rounded-full" style={{ background: 'var(--color-surface-800)' }}>
            <button
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all cursor-pointer border-none ${!annual ? 'bg-primary-500 text-white shadow-lg' : 'text-surface-400 bg-transparent hover:text-white'}`}
              onClick={() => setAnnual(false)}
              id="pricing-toggle-monthly"
            >
              Monthly
            </button>
            <button
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all cursor-pointer border-none ${annual ? 'bg-primary-500 text-white shadow-lg' : 'text-surface-400 bg-transparent hover:text-white'}`}
              onClick={() => setAnnual(true)}
              id="pricing-toggle-annual"
            >
              Annual <span className="text-xs opacity-80 ml-1">Save 2 months</span>
            </button>
          </div>
        </div>
      </section>

      {/* Tier Cards */}
      <section className="px-6 pb-16" aria-label="Pricing tiers">
        <div className="container-max">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {TIERS.map((tier, i) => (
              <article
                key={tier.id}
                className={`relative glass-card p-7 flex flex-col animate-fade-in ${tier.popular ? 'ring-2 ring-primary-500 shadow-xl shadow-primary-500/10' : ''}`}
                style={{ animationDelay: `${i * 100}ms` }}
                id={`pricing-card-${tier.id}`}
              >
                {tier.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="badge badge-primary text-xs px-4 py-1" style={{ background: 'linear-gradient(135deg, #6366f1, #4f46e5)', color: 'white', border: 'none' }}>Most Popular</span>
                  </div>
                )}

                <div className="mb-5">
                  <h3 className="text-lg font-bold text-white mb-1">{tier.name}</h3>
                  <p className="text-xs text-surface-500">
                    {tier.rowLimit ? `${tier.rowLimit.toLocaleString()} rows/month` : 'Unlimited rows'}
                  </p>
                </div>

                <div className="mb-6">
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-extrabold text-white">
                      {price(tier) === 0 ? 'Free' : `€${price(tier)}`}
                    </span>
                    {price(tier) > 0 && <span className="text-surface-500 text-sm">{period}</span>}
                  </div>
                  {tier.monthlyPrice > 0 && tier.rowLimit && (
                    <p className="text-xs text-surface-500 mt-1">
                      €{(price(tier) / tier.rowLimit).toFixed(3)} per row
                    </p>
                  )}
                </div>

                <Link
                  to={tier.id === 'premium' ? '/contact' : '/register'}
                  className={`${tier.popular ? 'btn-primary' : 'btn-secondary'} w-full text-center mb-6`}
                  id={`pricing-cta-${tier.id}`}
                >
                  {tier.cta} {tier.id !== 'premium' && <ArrowRight size={16} />}
                </Link>

                <div className="flex-1 space-y-3">
                  {tier.features.map(f => (
                    <div key={f} className="flex items-start gap-2">
                      <Check size={16} className="text-success mt-0.5 shrink-0" />
                      <span className="text-sm text-surface-300">{f}</span>
                    </div>
                  ))}
                  {tier.notIncluded.map(f => (
                    <div key={f} className="flex items-start gap-2 opacity-50">
                      <X size={16} className="text-surface-600 mt-0.5 shrink-0" />
                      <span className="text-sm text-surface-500">{f}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Feature Comparison Table */}
      <section className="section-padding" style={{ background: 'rgba(15,23,42,0.5)' }} aria-label="Feature comparison">
        <div className="container-max">
          <h2 className="text-2xl font-bold text-center mb-10">Detailed <span className="gradient-text">Feature Comparison</span></h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm" id="feature-comparison-table">
              <thead>
                <tr className="border-b border-surface-700">
                  <th className="text-left py-4 px-4 font-semibold text-surface-300">Feature</th>
                  {TIERS.map(t => (
                    <th key={t.id} className={`py-4 px-4 font-semibold text-center ${t.popular ? 'text-primary-400' : 'text-surface-200'}`}>{t.name}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  ['Monthly rows', '100', '1,000', '2,500', 'Unlimited'],
                  ['CSV upload', '✓', '✓', '✓', '✓'],
                  ['Excel upload', '—', '✓', '✓', '✓'],
                  ['GeoJSON upload', '—', '—', '✓', '✓'],
                  ['Max file size', '5 MB', '25 MB', '50 MB', '100 MB'],
                  ['Map preview points', '5', '10', '25', '100'],
                  ['Data retention', '24h', '7 days', '30 days', '90 days'],
                  ['Conversion history', '5', '20', '50', 'Unlimited'],
                  ['API access', '—', '—', '100/day', 'Unlimited'],
                  ['Custom CRS', '—', '—', '✓', '✓'],
                  ['Team members', '1', '1', '3', '10'],
                  ['Support', 'Email 72h', 'Email 48h', 'Email 24h', 'Priority 4h + Phone'],
                  ['SLA guarantee', '—', '—', '—', '99.9%'],
                  ['White-label', '—', '—', '—', '✓'],
                ].map(([feature, ...values]) => (
                  <tr key={feature} className="border-b border-surface-800/50 hover:bg-surface-800/30 transition-colors">
                    <td className="py-3 px-4 text-surface-300 font-medium">{feature}</td>
                    {values.map((v, i) => (
                      <td key={i} className="py-3 px-4 text-center">
                        {v === '✓' ? <Check size={16} className="text-success mx-auto" /> :
                         v === '—' ? <span className="text-surface-600">—</span> :
                         <span className="text-surface-200">{v}</span>}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-padding" aria-label="FAQ">
        <div className="container-max max-w-3xl">
          <h2 className="text-2xl font-bold text-center mb-10"><span className="gradient-text">Frequently Asked</span> Questions</h2>
          <div className="space-y-4">
            {[
              { q: 'Can I try GeoConvert before subscribing?', a: 'Yes! Our Free tier gives you 100 rows per month at no cost, forever. No credit card required. Basic and Pro tiers also come with free trial periods.' },
              { q: 'What happens when I exceed my monthly limit?', a: 'For paid plans, you can opt-in to overage billing (€0.05/row Basic, €0.03/row Pro) up to a cap you set. Free tier users are blocked until the next reset.' },
              { q: 'How accurate are the transformations?', a: 'GeoConvert uses the industry-standard PROJ library — the same engine behind QGIS, PostGIS, and most government mapping agencies. Results are identical to desktop GIS software.' },
              { q: 'Can I cancel my subscription anytime?', a: 'Absolutely. Cancel anytime, no questions asked. Your plan remains active until the end of your billing cycle. We retain your data for 30 days after cancellation.' },
              { q: 'Is my data secure?', a: 'Yes. All data is transmitted over HTTPS, files are encrypted at rest, and automatically deleted per your tier\'s retention policy. We are fully GDPR compliant.' },
              { q: 'Do you offer discounts for academic or non-profit use?', a: 'Yes! Contact us for special pricing for educational institutions, research organizations, and registered non-profits.' },
            ].map(item => (
              <details key={item.q} className="glass-card group" id={`faq-${item.q.slice(0, 20).replace(/\s/g, '-').toLowerCase()}`}>
                <summary className="px-6 py-4 cursor-pointer flex items-center justify-between text-surface-200 font-medium hover:text-white transition-colors list-none">
                  <span className="flex items-center gap-3"><HelpCircle size={18} className="text-primary-400 shrink-0" /> {item.q}</span>
                  <ChevronRight size={16} className="text-surface-500 transition-transform group-open:rotate-90 shrink-0 ml-4" />
                </summary>
                <div className="px-6 pb-5 text-sm text-surface-400 leading-relaxed ml-8">{item.a}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding" aria-label="Get started">
        <div className="container-max text-center">
          <h2 className="text-3xl font-bold mb-4">Start Transforming Coordinates Today</h2>
          <p className="text-surface-400 mb-8 max-w-lg mx-auto">Join 10,000+ professionals who trust GeoConvert for accurate, fast coordinate conversions.</p>
          <Link to="/register" className="btn-primary text-lg px-8 py-4" id="pricing-bottom-cta">Get Started Free <ArrowRight size={20} /></Link>
        </div>
      </section>
    </main>
  );
}
