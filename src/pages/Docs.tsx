import { useSEO } from "@/lib/use-seo";
import { Link } from "react-router-dom";
import {
  BookOpen,
  Globe2,
  Layers,
  Shield,
  Zap,
  Download,
  Sparkles,
} from "lucide-react";

const sections = [
  { id: "overview", label: "Overview" },
  { id: "workflow", label: "How it works" },
  { id: "supported-systems", label: "Supported systems" },
  { id: "file-formats", label: "File formats" },
  { id: "security", label: "Security" },
  { id: "gdpr", label: "GDPR Compliance" },
  { id: "pricing", label: "Pricing" },
  { id: "faq", label: "FAQ" },
];

export default function Docs() {
  useSEO(
    "Documentation",
    "GeoConvert documentation: how to import data, choose coordinate systems, convert files, and manage your account.",
  );

  return (
    <main className="pt-24 pb-16 min-h-screen">
      <div className="container-max px-6">
        <div className="mb-10 text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 badge badge-primary mb-4">
            <BookOpen size={16} />
            <span>Documentation</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-3">
            GeoConvert documentation
          </h1>
          <p className="text-sm sm:text-base text-surface-400 leading-relaxed">
            Clear, practical guidance for converting coordinates, choosing
            projections, and working with GeoConvert like a pro.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[280px_minmax(0,1fr)]">
          <aside className="lg:sticky lg:top-28 self-start">
            <div className="glass-card p-5 sm:p-6 mb-6">
              <p className="text-xs sm:text-sm uppercase tracking-[0.24em] text-surface-500 mb-4">
                On this page
              </p>
              <nav className="space-y-2">
                {sections.map((section) => (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    className="block rounded-2xl px-4 py-3 text-sm text-surface-300 hover:text-white hover:bg-surface-800 transition-colors"
                  >
                    {section.label}
                  </a>
                ))}
              </nav>
            </div>

            <div className="glass-card p-5 sm:p-6">
              <p className="text-xs sm:text-sm uppercase tracking-[0.24em] text-surface-500 mb-4">
                Need help?
              </p>
              <p className="text-sm text-surface-400 leading-relaxed mb-5">
                Email{" "}
                <a
                  href="mailto:hello@geoconvert.io"
                  className="text-primary-400 hover:text-white"
                >
                  hello@geoconvert.io
                </a>{" "}
                or use the footer contact link.
              </p>
              <Link to="/pricing" className="btn-secondary w-full text-center">
                View pricing
              </Link>
            </div>
          </aside>

          <div className="space-y-12">
            <section id="overview" className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="flex items-center gap-3">
                  <Globe2 size={24} className="text-primary-400" />
                  <h2 className="text-2xl sm:text-3xl font-bold">Overview</h2>
                </div>
              </div>
              <div className="glass-card p-6 sm:p-8">
                <p className="text-sm sm:text-base text-surface-400 leading-relaxed mb-4">
                  GeoConvert is a professional coordinate transformation service
                  for GIS, surveying, engineering, and location analytics
                  workflows. The platform converts between thousands of map
                  projections, national grids, and geographic coordinate systems
                  using the trusted PROJ engine.
                </p>
                <p className="text-sm sm:text-base text-surface-400 leading-relaxed">
                  The goal is simple: make coordinate conversion accurate,
                  repeatable, and fast without installing complex GIS software.
                  Upload your file, choose your source and target systems, and
                  download clean output ready for your next map, model, or
                  report.
                </p>
              </div>
            </section>

            <section id="workflow" className="space-y-4">
              <div className="flex items-center gap-3">
                <Zap size={24} className="text-primary-400" />
                <h2 className="text-2xl sm:text-3xl font-bold">How it works</h2>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {[
                  {
                    title: "Upload your data",
                    desc: "Upload CSV or Excel files with coordinate columns. GeoConvert detects your structure and prepares it for conversion so you can move fast.",
                  },
                  {
                    title: "Choose source and target CRS",
                    desc: "Search across 6,000+ coordinate systems, pick the exact source CRS from your data, and select the target projection required for your output.",
                  },
                  {
                    title: "Download converted output",
                    desc: "Export converted coordinates in CSV, Excel, or GeoJSON with your original fields preserved. Compare before and after values in one place.",
                  },
                ].map((card) => (
                  <article key={card.title} className="glass-card p-5 sm:p-6">
                    <h3 className="text-lg sm:text-xl font-semibold mb-2">
                      {card.title}
                    </h3>
                    <p className="text-sm sm:text-base text-surface-400 leading-relaxed">
                      {card.desc}
                    </p>
                  </article>
                ))}
              </div>
            </section>

            <section id="supported-systems" className="space-y-4">
              <div className="flex items-center gap-3">
                <Layers size={24} className="text-primary-400" />
                <h2 className="text-2xl sm:text-3xl font-bold">
                  Supported coordinate systems
                </h2>
              </div>
              <div className="glass-card p-6 sm:p-8">
                <p className="text-sm sm:text-base text-surface-400 leading-relaxed mb-4">
                  GeoConvert supports the complete EPSG database plus many
                  regional and legacy coordinate systems. That means you can
                  convert between modern global projections and specialized
                  local grids with confidence.
                </p>
                <ul className="grid gap-3 sm:grid-cols-2 text-surface-400">
                  <li className="rounded-2xl border border-surface-800 bg-surface-950 p-4 text-sm sm:text-base">
                    WGS84 geographic coordinates
                  </li>
                  <li className="rounded-2xl border border-surface-800 bg-surface-950 p-4 text-sm sm:text-base">
                    UTM zones and regional projections
                  </li>
                  <li className="rounded-2xl border border-surface-800 bg-surface-950 p-4 text-sm sm:text-base">
                    National grids like BNG, NAD83, ETRS89
                  </li>
                  <li className="rounded-2xl border border-surface-800 bg-surface-950 p-4 text-sm sm:text-base">
                    Projected and geographic CRS for GIS systems
                  </li>
                </ul>
              </div>
            </section>

            <section id="file-formats" className="space-y-4">
              <div className="flex items-center gap-3">
                <Download size={24} className="text-primary-400" />
                <h2 className="text-2xl sm:text-3xl font-bold">
                  File formats and output
                </h2>
              </div>
              <div className="glass-card p-6 sm:p-8">
                <p className="text-sm sm:text-base text-surface-400 leading-relaxed mb-4">
                  GeoConvert accepts the most common tabular file formats and
                  exports converted coordinates in formats that work with
                  spreadsheets and mapping tools.
                </p>
                <ul className="list-disc list-inside text-surface-400 space-y-2 mb-4 text-sm sm:text-base">
                  <li>CSV with comma, semicolon, or tab separators</li>
                  <li>Excel spreadsheets (.xlsx)</li>
                  <li>GeoJSON for spatial workflows and GIS import</li>
                </ul>
                <p className="text-sm sm:text-base text-surface-400 leading-relaxed">
                  The service preserves your original fields and adds converted
                  coordinate columns separately so you can easily compare source
                  and result without losing any source data.
                </p>
              </div>
            </section>

            <section id="security" className="space-y-4">
              <div className="flex items-center gap-3">
                <Shield size={24} className="text-primary-400" />
                <h2 className="text-2xl sm:text-3xl font-bold">
                  Security and data handling
                </h2>
              </div>
              <div className="glass-card p-6 sm:p-8">
                <p className="text-sm sm:text-base text-surface-400 leading-relaxed mb-4">
                  GeoConvert protects your uploads and your account with secure
                  HTTPS transport and temporary file retention policies.
                </p>
                <ul className="list-disc list-inside text-surface-400 space-y-2 text-sm sm:text-base">
                  <li>Encrypted uploads and downloads through HTTPS</li>
                  <li>Temporary storage only for active conversion requests</li>
                  <li>Automatic deletion of files within 24 hours</li>
                </ul>
                <p className="text-sm sm:text-base text-surface-400 leading-relaxed mt-4">
                  For more details about how your data is handled, see the{" "}
                  <Link
                    to="/privacy"
                    className="text-primary-400 hover:text-white"
                  >
                    Privacy Policy
                  </Link>
                  .
                </p>
              </div>
            </section>

            <section id="gdpr" className="space-y-4">
              <div className="flex items-center gap-3">
                <Shield size={24} className="text-primary-400" />
                <h2 className="text-2xl sm:text-3xl font-bold">
                  GDPR Compliance
                </h2>
              </div>
              <div className="glass-card p-6 sm:p-8">
                <p className="text-sm sm:text-base text-surface-400 leading-relaxed mb-4">
                  GeoConvert is designed with GDPR best practices in mind for
                  customers in the European Economic Area.
                </p>
                <ul className="list-disc list-inside text-surface-400 space-y-2 text-sm sm:text-base">
                  <li>
                    We only collect data necessary to deliver the service and
                    process conversions.
                  </li>
                  <li>
                    You can request access, correction, or deletion of your
                    personal data.
                  </li>
                  <li>
                    Uploaded files are deleted automatically within 24 hours
                    unless otherwise required.
                  </li>
                  <li>
                    We use HTTPS encryption and limit access to authorized
                    personnel only.
                  </li>
                </ul>
                <p className="text-sm sm:text-base text-surface-400 leading-relaxed mt-4">
                  For detailed information, see our{" "}
                  <Link
                    to="/privacy#cookies"
                    className="text-primary-400 hover:text-white"
                  >
                    Privacy Policy
                  </Link>{" "}
                  and contact{" "}
                  <a
                    href="mailto:hello@geoconvert.io"
                    className="text-primary-400 hover:text-white"
                  >
                    hello@geoconvert.io
                  </a>
                  .
                </p>
              </div>
            </section>

            <section id="pricing" className="space-y-4">
              <div className="flex items-center gap-3">
                <Sparkles size={24} className="text-primary-400" />
                <h2 className="text-2xl sm:text-3xl font-bold">
                  Pricing and account plans
                </h2>
              </div>
              <div className="glass-card p-6 sm:p-8">
                <p className="text-sm sm:text-base text-surface-400 leading-relaxed mb-4">
                  GeoConvert offers a free plan for getting started, with paid
                  upgrades available for higher file sizes, larger batch
                  conversions, and advanced usage.
                </p>
                <p className="text-sm sm:text-base text-surface-400 leading-relaxed mb-4">
                  Account plan details and limits are available on the{" "}
                  <Link
                    to="/pricing"
                    className="text-primary-400 hover:text-white"
                  >
                    Pricing
                  </Link>{" "}
                  page. You can update your plan from{" "}
                  <Link
                    to="/settings"
                    className="text-primary-400 hover:text-white"
                  >
                    Settings
                  </Link>{" "}
                  at any time.
                </p>
                <p className="text-sm sm:text-base text-surface-400 leading-relaxed">
                  Note: GeoConvert does not currently provide a public developer
                  API. The platform is focused on the web application experience
                  today.
                </p>
              </div>
            </section>

            <section id="faq" className="space-y-4">
              <div className="flex items-center gap-3">
                <BookOpen size={24} className="text-primary-400" />
                <h2 className="text-2xl sm:text-3xl font-bold">FAQ</h2>
              </div>
              <div className="space-y-4">
                {[
                  {
                    question: "Can I convert multiple files at once?",
                    answer:
                      "Yes. GeoConvert supports batch conversions through file upload. You can convert large datasets in a single request, and original columns are preserved while converted coordinates are appended.",
                  },
                  {
                    question: "What coordinate systems are supported?",
                    answer:
                      "We support over 6,000 coordinate reference systems, including EPSG-defined projections, UTM zones, national grids, and many local or custom projection definitions.",
                  },
                  {
                    question: "Does GeoConvert store my data?",
                    answer:
                      "Files are stored temporarily for processing and download. We delete uploaded data automatically after conversion or within 24 hours, whichever comes first. For full details, see the Privacy Policy.",
                  },
                  {
                    question: "Is there an API available?",
                    answer:
                      "Not yet. GeoConvert is currently focused on the web interface. We may offer APIs in the future as the platform evolves.",
                  },
                  {
                    question: "How do I get help?",
                    answer:
                      "If you need support, email hello@geoconvert.io or use the contact link in the footer. We also recommend checking this FAQ first.",
                  },
                ].map((item) => (
                  <div key={item.question} className="glass-card p-5 sm:p-6">
                    <h3 className="text-lg sm:text-xl font-semibold mb-2">
                      {item.question}
                    </h3>
                    <p className="text-sm sm:text-base text-surface-400 leading-relaxed">
                      {item.answer}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}
