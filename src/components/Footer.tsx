import { Link } from "react-router-dom";
import { Globe2, Mail, Github, Twitter, Linkedin } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();

  const footerSections = [
    {
      title: "Product",
      links: [
        { to: "/convert", label: "Convert" },
        { to: "/pricing", label: "Pricing" },
        { to: "/docs", label: "Documentation" },
      ],
    },
    {
      title: "Company",
      links: [
        { to: "/about", label: "About Us" },
        { to: "/blog", label: "Blog" },
        { to: "/contact", label: "Contact" },
        { to: "/careers", label: "Careers" },
      ],
    },
    {
      title: "Legal",
      links: [
        { to: "/privacy", label: "Privacy Policy" },
        { to: "/terms", label: "Terms of Service" },
        { to: "/privacy#cookies", label: "Cookie Policy" },
        { to: "/docs#gdpr", label: "GDPR Compliance" },
      ],
    },
    {
      title: "Resources",
      links: [
        { to: "/docs#overview", label: "Overview" },
        { to: "/docs#supported-systems", label: "Supported Systems" },
        { to: "/docs#faq", label: "FAQ" },
        { to: "/docs#security", label: "Security" },
      ],
    },
  ];

  return (
    <footer
      className="border-t border-surface-800"
      style={{ background: "rgba(2,6,23,0.9)" }}
      role="contentinfo"
    >
      <div className="container-max px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link
              to="/"
              className="flex items-center gap-2 text-white no-underline mb-4"
              aria-label="GeoConvert Home"
            >
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center"
                style={{
                  background: "linear-gradient(135deg, #6366f1, #06b6d4)",
                }}
              >
                <Globe2 size={18} />
              </div>
              <span className="text-lg font-bold">GeoConvert</span>
            </Link>
            <p className="text-sm text-surface-400 leading-relaxed mb-5">
              Universal coordinate transformation for professionals. 6,000+
              systems supported.
            </p>
            <div className="flex items-center gap-3">
              {[
                { icon: Twitter, href: "#", label: "Twitter" },
                { icon: Github, href: "#", label: "GitHub" },
                { icon: Linkedin, href: "#", label: "LinkedIn" },
                {
                  icon: Mail,
                  href: "mailto:hello@geoconvert.io",
                  label: "Email",
                },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  className="w-9 h-9 rounded-lg flex items-center justify-center text-surface-400 hover:text-white hover:bg-white/[0.06] transition-all"
                  aria-label={s.label}
                >
                  <s.icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {footerSections.map((section) => (
            <div key={section.title}>
              <h3 className="text-sm font-semibold text-surface-200 mb-4 uppercase tracking-wider">
                {section.title}
              </h3>
              <ul className="space-y-2.5 list-none p-0 m-0">
                {section.links.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="text-sm text-surface-400 hover:text-primary-400 transition-colors no-underline"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 pt-8 border-t border-surface-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-surface-500">
            © {year} GeoConvert. All rights reserved.
          </p>
          <p className="text-xs text-surface-600">
            Powered by PROJ library • Built with precision for professionals
          </p>
        </div>
      </div>
    </footer>
  );
}
