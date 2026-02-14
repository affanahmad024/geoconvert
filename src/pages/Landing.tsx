import { Link } from 'react-router-dom';
import { useSEO } from '@/lib/use-seo';
import {
  Globe2, Upload, Settings2, Download, ArrowRight, MapPin, Layers, Zap,
  Shield, BarChart3, Users, ChevronRight, Star, Sparkles
} from 'lucide-react';

export default function Landing() {
  useSEO(
    'Universal Coordinate Transformation',
    'Transform coordinates between 6,000+ EPSG systems instantly. Upload CSV or Excel, convert CRS, download results. Free to start. Trusted by GIS professionals.'
  );

  return (
    <main>
      {/* Hero */}
      <section className="relative min-h-screen flex items-center section-padding grid-bg noise overflow-hidden" id="hero" aria-label="Hero">
        {/* Gradient orbs */}
        <div className="absolute top-20 left-[-200px] w-[500px] h-[500px] rounded-full opacity-20 blur-[120px]" style={{ background: 'radial-gradient(circle, #6366f1, transparent)' }} />
        <div className="absolute bottom-10 right-[-200px] w-[400px] h-[400px] rounded-full opacity-15 blur-[120px]" style={{ background: 'radial-gradient(circle, #06b6d4, transparent)' }} />

        <div className="container-max relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 badge badge-primary mb-6 animate-fade-in">
              <Sparkles size={14} />
              <span>Now supporting 6,000+ coordinate systems</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold leading-tight mb-6 animate-fade-in delay-100">
              Transform Your{' '}
              <span className="gradient-text">Coordinates</span>{' '}
              in Seconds
            </h1>

            <p className="text-lg sm:text-xl text-surface-400 leading-relaxed mb-10 max-w-2xl mx-auto animate-fade-in delay-200">
              The professional platform for converting between any coordinate reference system worldwide.
              Upload your file, select your systems, and download the results — no installation needed.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in delay-300">
              <Link to="/convert" className="btn-primary text-lg px-8 py-4" id="hero-cta-convert">
                Start Converting <ArrowRight size={20} />
              </Link>
              <Link to="/pricing" className="btn-secondary text-lg px-8 py-4" id="hero-cta-pricing">
                View Pricing
              </Link>
            </div>

            <div className="mt-12 flex flex-wrap items-center justify-center gap-8 text-sm text-surface-500 animate-fade-in delay-400">
              <span className="flex items-center gap-1.5"><Shield size={14} className="text-success" /> GDPR Compliant</span>
              <span className="flex items-center gap-1.5"><Zap size={14} className="text-warning" /> Sub-second Processing</span>
              <span className="flex items-center gap-1.5"><Star size={14} className="text-primary-400" /> Trusted by 10,000+ Pros</span>
            </div>
          </div>

          {/* Floating Preview Card */}
          <div className="mt-16 max-w-4xl mx-auto animate-slide-up delay-500">
            <div className="glass-card p-1 animate-pulse-glow">
              <div className="rounded-xl overflow-hidden" style={{ background: 'var(--color-surface-900)' }}>
                {/* Fake browser bar */}
                <div className="flex items-center gap-2 px-4 py-3 border-b border-surface-800">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-danger/60" />
                    <div className="w-3 h-3 rounded-full bg-warning/60" />
                    <div className="w-3 h-3 rounded-full bg-success/60" />
                  </div>
                  <div className="flex-1 mx-8">
                    <div className="bg-surface-800 rounded-md px-4 py-1.5 text-xs text-surface-500 text-center">app.geoconvert.io/convert</div>
                  </div>
                </div>
                {/* Preview content */}
                <div className="p-6">
                  <div className="flex items-center gap-6 mb-6">
                    {['1. Upload', '2. Configure', '3. Download'].map((step, i) => (
                      <div key={step} className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${i === 0 ? 'bg-primary-500 text-white' : 'bg-surface-800 text-surface-500'}`}>{i + 1}</div>
                        <span className={`text-sm font-medium ${i === 0 ? 'text-white' : 'text-surface-500'}`}>{step.split('. ')[1]}</span>
                        {i < 2 && <ChevronRight size={14} className="text-surface-700" />}
                      </div>
                    ))}
                  </div>
                  <div className="border-2 border-dashed border-surface-700 rounded-xl p-10 text-center">
                    <Upload size={36} className="text-surface-500 mx-auto mb-3" />
                    <p className="text-surface-400 text-sm">Drag your CSV or Excel file here to start</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="section-padding" id="features" aria-label="Features">
        <div className="container-max">
          <div className="text-center mb-16">
            <span className="badge badge-primary mb-4">Features</span>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Everything You Need for <span className="gradient-text">Coordinate Transformation</span></h2>
            <p className="text-surface-400 max-w-2xl mx-auto">Purpose-built for GIS professionals, surveyors, and data analysts who demand accuracy and efficiency.</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: Globe2, title: '6,000+ CRS Systems', desc: 'Full EPSG database support covering every coordinate reference system worldwide including UTM, national grids, and custom projections.', color: '#6366f1' },
              { icon: Layers, title: 'Data Preservation', desc: 'Your original data stays intact. We append new coordinate columns and never modify or remove existing fields.', color: '#06b6d4' },
              { icon: Zap, title: 'Batch Processing', desc: 'Process thousands of coordinates in seconds. Our engine handles files up to 100MB with enterprise-grade performance.', color: '#f59e0b' },
              { icon: MapPin, title: 'Map Validation', desc: 'Interactive map preview to visually verify your converted coordinates are accurate and in the right location.', color: '#10b981' },
              { icon: Shield, title: 'Professional Accuracy', desc: 'Built on the industry-standard PROJ library — the same engine used by QGIS, PostGIS, and government agencies.', color: '#ef4444' },
              { icon: BarChart3, title: 'REST API Access', desc: 'Integrate coordinate transformation directly into your workflows with our developer-friendly JSON API.', color: '#8b5cf6' },
            ].map((f, i) => (
              <article key={f.title} className="glass-card p-6 animate-fade-in" style={{ animationDelay: `${i * 100}ms` }}>
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4" style={{ background: `${f.color}15` }}>
                  <f.icon size={24} style={{ color: f.color }} />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{f.title}</h3>
                <p className="text-sm text-surface-400 leading-relaxed">{f.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="section-padding relative" id="how-it-works" aria-label="How it works" style={{ background: 'rgba(15,23,42,0.5)' }}>
        <div className="container-max">
          <div className="text-center mb-16">
            <span className="badge badge-primary mb-4">Simple Workflow</span>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Three Steps to <span className="gradient-text">Accurate Results</span></h2>
            <p className="text-surface-400 max-w-xl mx-auto">No complex software to install. No steep learning curve. Just upload, configure, and download.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: '01', icon: Upload, title: 'Upload Your File', desc: 'Drag and drop your CSV or Excel file. We auto-detect columns and coordinate types so you can get started faster.', color: '#6366f1' },
              { step: '02', icon: Settings2, title: 'Select CRS', desc: 'Choose your source and target coordinate systems from 6,000+ options with smart search and popular presets.', color: '#06b6d4' },
              { step: '03', icon: Download, title: 'Download Results', desc: 'Preview your transformed data on an interactive map, verify accuracy, and download in CSV, Excel, or GeoJSON format.', color: '#10b981' },
            ].map((s, i) => (
              <div key={s.step} className="relative text-center animate-fade-in" style={{ animationDelay: `${i * 150}ms` }}>
                <div className="text-7xl font-black mb-4" style={{ color: s.color, opacity: 0.1 }}>{s.step}</div>
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-5 -mt-12" style={{ background: `${s.color}15`, border: `1px solid ${s.color}30` }}>
                  <s.icon size={28} style={{ color: s.color }} />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{s.title}</h3>
                <p className="text-surface-400 text-sm leading-relaxed max-w-xs mx-auto">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding" id="testimonials" aria-label="Testimonials">
        <div className="container-max">
          <div className="text-center mb-16">
            <span className="badge badge-primary mb-4">Trusted by Professionals</span>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">What Our <span className="gradient-text">Users Say</span></h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: 'Sarah Johnson', role: 'Urban Planner, London', text: 'GeoConvert saved me hours of work. Converting British National Grid to WGS84 for hundreds of sites used to be a nightmare. Now it takes seconds.', avatar: 'SJ' },
              { name: 'Prof. Heinrich Müller', role: 'Environmental Scientist, Berlin', text: 'The accuracy is outstanding. We verified against PostGIS and the results are identical. The map preview feature gives us immediate confidence in our data.', avatar: 'HM' },
              { name: 'Maria Rodriguez', role: 'GIS Analyst, Madrid', text: 'The API integration with our Python pipeline was seamless. We process 50,000 coordinates daily and GeoConvert handles it without breaking a sweat.', avatar: 'MR' },
            ].map((t, i) => (
              <article key={t.name} className="glass-card p-6 animate-fade-in" style={{ animationDelay: `${i * 100}ms` }}>
                <div className="flex gap-0.5 mb-4">{Array(5).fill(0).map((_, j) => <Star key={j} size={16} className="text-warning fill-warning" />)}</div>
                <p className="text-surface-300 text-sm leading-relaxed mb-6 italic">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold text-white" style={{ background: 'linear-gradient(135deg, #6366f1, #06b6d4)' }}>{t.avatar}</div>
                  <div>
                    <p className="text-sm font-semibold text-white">{t.name}</p>
                    <p className="text-xs text-surface-500">{t.role}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="section-padding relative" style={{ background: 'rgba(15,23,42,0.5)' }} aria-label="Statistics">
        <div className="container-max">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: '6,000+', label: 'Coordinate Systems' },
              { value: '10M+', label: 'Rows Transformed' },
              { value: '10,000+', label: 'Active Users' },
              { value: '99.9%', label: 'Uptime SLA' },
            ].map((s, i) => (
              <div key={s.label} className="animate-count-up" style={{ animationDelay: `${i * 100}ms` }}>
                <div className="text-3xl sm:text-4xl font-extrabold gradient-text mb-2">{s.value}</div>
                <div className="text-sm text-surface-400">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding" id="cta" aria-label="Call to action">
        <div className="container-max">
          <div className="glass-card p-10 sm:p-16 text-center relative overflow-hidden">
            <div className="absolute inset-0 opacity-10" style={{ background: 'linear-gradient(135deg, #6366f1, #06b6d4)' }} />
            <div className="relative z-10">
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">Ready to Transform Your Workflow?</h2>
              <p className="text-surface-400 max-w-lg mx-auto mb-8">Start with 100 free coordinate transformations per month. No credit card required.</p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link to="/register" className="btn-primary text-lg px-8 py-4" id="cta-signup">
                  <Users size={20} /> Get Started Free
                </Link>
                <Link to="/pricing" className="btn-secondary text-lg px-8 py-4" id="cta-pricing">
                  Compare Plans
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
