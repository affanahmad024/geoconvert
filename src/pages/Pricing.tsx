import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useSEO } from '@/lib/use-seo';
import { TIERS, type TierInfo } from '@/lib/tiers';
import { api } from '@/lib/api';
import { useAuth } from '@/lib/auth-context';
import { Check, Sparkles, ArrowRight, HelpCircle, ChevronRight, Loader2, Info } from 'lucide-react';

interface RazorpayResponse {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
}

export default function Pricing() {
  const { user, refreshUser } = useAuth();
  const navigate = useNavigate();
  const [loadingTier, setLoadingTier] = useState<string | null>(null);

  useSEO(
    'Pricing — GeoConvert',
    'Simple, honest pricing. 500 free rows/month. Basic ₹299, Pro ₹999, Premium ₹2,999. All features included in every plan. No auto-charges.'
  );

  const handleUpgrade = async (tierId: 'basic' | 'pro' | 'premium') => {
    if (!user) {
      navigate('/register');
      return;
    }
    setLoadingTier(tierId);
    try {
      const order = await api.createOrder(tierId);
      const tierName = TIERS.find(t => t.id === tierId)?.name ?? tierId;

      const options = {
        key: order.razorpay_key_id,
        amount: order.amount,
        currency: order.currency,
        name: 'GeoConvert',
        description: `${tierName} Plan`,
        order_id: order.order_id,
        handler: async (response: RazorpayResponse) => {
          try {
            await api.verifyPayment(
              response.razorpay_order_id,
              response.razorpay_payment_id,
              response.razorpay_signature
            );
            await refreshUser();
            const tierName = TIERS.find(t => t.id === tierId)?.name ?? tierId;
            toast.success(`You're now on the ${tierName} plan!`, { duration: 5000 });
          } catch {
            toast.error('Payment verification failed. Contact support if your account was charged.');
          } finally {
            setLoadingTier(null);
          }
        },
        prefill: {
          email: user.email,
          name: user.full_name ?? '',
        },
        modal: {
          ondismiss: () => setLoadingTier(null),
        },
        theme: { color: '#6366f1' },
      };

      const rzp = new (window as any).Razorpay(options);
      rzp.on('payment.failed', () => {
        toast.error('Payment failed. Please try again.');
        setLoadingTier(null);
      });
      rzp.open();
    } catch (err: any) {
      toast.error(err?.message ?? 'Failed to initiate payment. Please try again.');
      setLoadingTier(null);
    }
  };

  const getCtaProps = (tier: TierInfo) => {
    const isCurrent = user?.tier === tier.id;
    const isLoading = loadingTier === tier.id;
    const anyLoading = loadingTier !== null;

    if (isCurrent) {
      return { label: 'Current Plan', onClick: undefined, disabled: true, current: true };
    }
    if (tier.id === 'free') {
      if (!user) return { label: 'Get Started Free', onClick: () => navigate('/register'), disabled: false, current: false };
      return { label: 'Free Plan', onClick: undefined, disabled: true, current: false };
    }
    if (isLoading) {
      return { label: 'Opening...', onClick: undefined, disabled: true, current: false };
    }
    return {
      label: tier.cta,
      onClick: () => handleUpgrade(tier.id as 'basic' | 'pro' | 'premium'),
      disabled: anyLoading,
      current: false,
    };
  };

  return (
    <main className="pt-24">

      {/* Hero */}
      <section className="section-padding text-center" aria-label="Pricing overview">
        <div className="container-max">
          <span className="badge badge-primary mb-4"><Sparkles size={14} /> Simple, Honest Pricing</span>
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-4">
            Pay Only for <span className="gradient-text">What You Use</span>
          </h1>
          <p className="text-surface-400 text-lg max-w-xl mx-auto mb-4">
            Every plan includes all features. The only difference is how many rows you can convert per month.
          </p>
          <div className="inline-flex items-center gap-2 text-sm text-surface-500 bg-surface-800/60 border border-surface-700/50 px-4 py-2 rounded-full">
            <span className="w-2 h-2 rounded-full bg-success shrink-0"></span>
            No subscriptions · No auto-charges · Pay manually when you need it
          </div>
        </div>
      </section>


      {/* Tier Cards */}
      <section className="px-6 pb-6" aria-label="Pricing tiers">
        <div className="container-max">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {TIERS.map((tier, i) => {
              const cta = getCtaProps(tier);
              const isCurrent = user?.tier === tier.id;
              return (
                <article
                  key={tier.id}
                  className={`relative glass-card p-7 flex flex-col animate-fade-in
                    ${tier.popular && !isCurrent ? 'ring-2 ring-primary-500 shadow-xl shadow-primary-500/10' : ''}
                    ${isCurrent ? 'ring-2 ring-success/40' : ''}
                  `}
                  style={{ animationDelay: `${i * 80}ms` }}
                  id={`pricing-card-${tier.id}`}
                >
                  {/* Badges */}
                  {tier.popular && !isCurrent && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <span className="text-xs px-4 py-1 rounded-full font-semibold" style={{ background: 'linear-gradient(135deg,#6366f1,#4f46e5)', color: 'white' }}>
                        Most Popular
                      </span>
                    </div>
                  )}
                  {isCurrent && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <span className="text-xs px-4 py-1 rounded-full font-semibold" style={{ background: 'rgba(34,197,94,0.15)', color: '#22c55e', border: '1px solid rgba(34,197,94,0.3)' }}>
                        Your Plan
                      </span>
                    </div>
                  )}

                  {/* Plan name + tagline */}
                  <div className="mb-4">
                    <h3 className="text-lg font-bold text-white">{tier.name}</h3>
                    <p className="text-xs text-surface-500 mt-0.5">{tier.tagline}</p>
                  </div>

                  {/* Price */}
                  <div className="mb-5">
                    <div className="flex items-baseline gap-1">
                      <span className="text-4xl font-extrabold text-white">
                        {tier.monthlyPrice === 0 ? 'Free' : `₹${tier.monthlyPrice.toLocaleString('en-IN')}`}
                      </span>
                      {tier.monthlyPrice > 0 && (
                        <span className="text-surface-500 text-sm">/month</span>
                      )}
                    </div>
                  </div>

                  {/* Row limit — the key differentiator */}
                  <div
                    className="mb-6 py-4 rounded-xl text-center"
                    style={{ background: 'rgba(99,102,241,0.07)', border: '1px solid rgba(99,102,241,0.18)' }}
                  >
                    <div className="text-2xl font-extrabold text-primary-400">
                      {tier.rowLimit === null ? 'Unlimited' : tier.rowLimit.toLocaleString('en-IN')}
                    </div>
                    <div className="text-xs text-surface-500 mt-0.5">rows / month</div>
                  </div>

                  {/* CTA */}
                  <button
                    onClick={cta.onClick}
                    disabled={cta.disabled}
                    className={`w-full py-2.5 rounded-lg text-sm font-semibold transition-all mb-6 border-none
                      ${cta.current
                        ? 'cursor-default'
                        : tier.popular
                        ? 'btn-primary'
                        : 'btn-secondary'}
                      ${cta.disabled && !cta.current ? 'opacity-50 cursor-not-allowed' : ''}
                    `}
                    style={cta.current ? { background: 'rgba(34,197,94,0.12)', color: '#22c55e', border: '1px solid rgba(34,197,94,0.25)' } : undefined}
                    id={`pricing-cta-${tier.id}`}
                  >
                    {loadingTier === tier.id ? (
                      <span className="flex items-center justify-center gap-2">
                        <Loader2 size={15} className="animate-spin" /> Opening…
                      </span>
                    ) : (
                      <span className="flex items-center justify-center gap-1.5">
                        {cta.label}
                        {!cta.current && tier.id !== 'free' && <ArrowRight size={14} />}
                      </span>
                    )}
                  </button>

                  {/* Features */}
                  <div className="flex-1 space-y-2.5">
                    <p className="text-xs font-medium text-surface-400 mb-3 flex items-center gap-1.5">
                      <Check size={13} className="text-success" /> All features included
                    </p>
                    {tier.features.map(f => (
                      <div key={f} className="flex items-start gap-2">
                        <Check size={12} className="text-surface-600 mt-0.5 shrink-0" />
                        <span className="text-xs text-surface-500">{f}</span>
                      </div>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>

          {/* Manual billing note */}
          <div className="flex items-center justify-center gap-2 mt-8 text-xs text-surface-600">
            <Info size={13} />
            <span>
              Payments via Razorpay — UPI, cards, net banking accepted.&nbsp;
              <strong className="text-surface-500">No automatic renewals.</strong> You pay manually when you need more rows.
            </span>
          </div>
        </div>
      </section>

      {/* What counts as a row */}
      <section className="section-padding" style={{ background: 'rgba(15,23,42,0.5)' }} aria-label="Row definition">
        <div className="container-max max-w-3xl text-center">
          <h2 className="text-2xl font-bold mb-2">What counts as a <span className="gradient-text">row</span>?</h2>
          <p className="text-surface-400 text-sm mb-10">
            Each coordinate point converted = 1 row. Upload 500 coordinates → uses 500 rows.
          </p>
          <div className="grid sm:grid-cols-3 gap-4 text-left">
            {[
              { title: 'File upload', desc: 'Each data row in your CSV, Excel, or GeoJSON file counts as one row.' },
              { title: 'REST API', desc: 'Each coordinate pair submitted through the API counts as one row.' },
              { title: 'Manual input', desc: 'Each coordinate pair converted manually in the tool counts as one row.' },
            ].map(item => (
              <div key={item.title} className="glass-card p-5">
                <h3 className="font-semibold text-white text-sm mb-2">{item.title}</h3>
                <p className="text-xs text-surface-400 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison table — minimal, honest */}
      <section className="section-padding" aria-label="Plan comparison">
        <div className="container-max max-w-3xl">
          <h2 className="text-2xl font-bold text-center mb-10">
            Plan <span className="gradient-text">Comparison</span>
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm" id="feature-comparison-table">
              <thead>
                <tr className="border-b border-surface-700">
                  <th className="text-left py-4 px-4 font-semibold text-surface-300">Feature</th>
                  {TIERS.map(t => (
                    <th key={t.id} className={`py-4 px-4 font-semibold text-center ${t.popular ? 'text-primary-400' : 'text-surface-200'}`}>
                      {t.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {([
                  ['Monthly rows', '500', '10,000', '1,00,000', 'Unlimited'],
                  ['CSV, Excel & GeoJSON', '✓', '✓', '✓', '✓'],
                  ['6,000+ EPSG systems', '✓', '✓', '✓', '✓'],
                  ['Custom CRS (WKT/PROJ)', '✓', '✓', '✓', '✓'],
                  ['Interactive map preview', '✓', '✓', '✓', '✓'],
                  ['Conversion history', '✓', '✓', '✓', '✓'],
                  ['REST API access', '✓', '✓', '✓', '✓'],
                  ['DMS & decimal parsing', '✓', '✓', '✓', '✓'],
                ] as [string, ...string[]][]).map(([feature, ...values]) => (
                  <tr key={feature} className="border-b border-surface-800/50 hover:bg-surface-800/20 transition-colors">
                    <td className="py-3 px-4 text-surface-300 font-medium">{feature}</td>
                    {values.map((v, i) => (
                      <td key={i} className="py-3 px-4 text-center">
                        {v === '✓'
                          ? <Check size={15} className="text-success mx-auto" />
                          : <span className="text-surface-300 font-semibold">{v}</span>}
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
      <section className="section-padding" style={{ background: 'rgba(15,23,42,0.5)' }} aria-label="FAQ">
        <div className="container-max max-w-3xl">
          <h2 className="text-2xl font-bold text-center mb-10">
            <span className="gradient-text">Frequently Asked</span> Questions
          </h2>
          <div className="space-y-3">
            {[
              {
                q: 'Does my plan renew automatically?',
                a: 'No. GeoConvert does not auto-charge you. There are no subscriptions. When your monthly rows run out, you pay manually to top up. Your row count resets at the start of each calendar month.',
              },
              {
                q: 'Can I try before paying?',
                a: 'Yes — the Free tier gives you 500 rows every month at no cost, forever. No credit card required. All features are fully available on the Free tier.',
              },
              {
                q: 'What happens when I hit my row limit?',
                a: 'Conversions are paused until the next monthly reset. You can upgrade your plan at any time to immediately get more rows for the current month.',
              },
              {
                q: 'Are all features really the same across plans?',
                a: 'Yes. CSV, Excel, GeoJSON, custom CRS, REST API, map preview — everything is available on every plan including Free. The only difference between plans is the number of rows you can convert per month.',
              },
              {
                q: 'What payment methods are accepted?',
                a: 'Payments are processed via Razorpay. You can pay using UPI, credit/debit cards, net banking, and most major Indian payment methods.',
              },
              {
                q: 'How accurate are the coordinate transformations?',
                a: 'GeoConvert uses the PROJ library — the same engine behind QGIS, PostGIS, and most government mapping agencies. Results are identical to professional desktop GIS software.',
              },
              {
                q: 'Is my data secure?',
                a: 'All data is transmitted over HTTPS and encrypted at rest. Uploaded files are automatically deleted after processing. GeoConvert is GDPR compliant.',
              },
            ].map(item => (
              <details
                key={item.q}
                className="glass-card group"
                id={`faq-${item.q.slice(0, 20).replace(/\s/g, '-').toLowerCase()}`}
              >
                <summary className="px-6 py-4 cursor-pointer flex items-center justify-between text-surface-200 font-medium hover:text-white transition-colors list-none">
                  <span className="flex items-center gap-3">
                    <HelpCircle size={17} className="text-primary-400 shrink-0" />
                    {item.q}
                  </span>
                  <ChevronRight size={15} className="text-surface-500 transition-transform group-open:rotate-90 shrink-0 ml-4" />
                </summary>
                <div className="px-6 pb-5 text-sm text-surface-400 leading-relaxed ml-8">{item.a}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="section-padding" aria-label="Get started">
        <div className="container-max text-center">
          <h2 className="text-3xl font-bold mb-3">Start Converting Coordinates Today</h2>
          <p className="text-surface-400 mb-8 max-w-md mx-auto text-sm">
            Free tier. No card needed. All features included from day one.
          </p>
          {!user ? (
            <Link to="/register" className="btn-primary text-base px-8 py-3.5" id="pricing-bottom-cta">
              Get Started Free <ArrowRight size={18} />
            </Link>
          ) : user.tier !== 'premium' ? (
            <button
              onClick={() => handleUpgrade('pro')}
              disabled={loadingTier !== null}
              className="btn-primary text-base px-8 py-3.5 border-none"
            >
              {loadingTier === 'pro' ? (
                <span className="flex items-center gap-2"><Loader2 size={16} className="animate-spin" /> Opening…</span>
              ) : (
                <span className="flex items-center gap-2">Upgrade to Pro <ArrowRight size={18} /></span>
              )}
            </button>
          ) : (
            <p className="text-success font-semibold">You're on the Premium plan — enjoy unlimited rows!</p>
          )}
        </div>
      </section>

    </main>
  );
}
