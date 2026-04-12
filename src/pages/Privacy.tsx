import { useSEO } from "@/lib/use-seo";

export default function Privacy() {
  useSEO(
    "Privacy Policy",
    "GeoConvert Privacy Policy describing how we collect, store, and protect your information.",
  );

  return (
    <main className="pt-24 pb-16 min-h-screen">
      <div className="container-max px-6">
        <div className="mx-auto max-w-4xl space-y-8">
          <header className="text-center">
            <span className="badge badge-primary mb-4">Privacy Policy</span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-4">
              Privacy Policy
            </h1>
            <p className="text-sm sm:text-base text-surface-400 leading-relaxed">
              This policy explains what data GeoConvert collects, how we use it,
              and how we protect your privacy while delivering coordinate
              transformation services.
            </p>
          </header>

          <section className="glass-card p-6 sm:p-8">
            <h2 className="text-2xl sm:text-3xl font-semibold mb-4">
              What information we collect
            </h2>
            <p className="text-sm sm:text-base text-surface-400 leading-relaxed mb-4">
              We collect only the information needed to operate the service and
              support your account.
            </p>
            <ul className="list-disc list-inside text-surface-400 space-y-2 text-sm sm:text-base">
              <li>
                Account details such as name, email address, and plan tier.
              </li>
              <li>
                Usage information, including conversion counts, file size, and
                feature usage.
              </li>
              <li>
                Uploaded file content for the purpose of conversion and
                temporary processing.
              </li>
              <li>
                Technical data such as browser type, device type, and IP address
                for security and performance.
              </li>
            </ul>
          </section>

          <section className="glass-card p-6 sm:p-8">
            <h2 className="text-2xl sm:text-3xl font-semibold mb-4">
              How we use your data
            </h2>
            <p className="text-sm sm:text-base text-surface-400 leading-relaxed mb-4">
              GeoConvert uses collected data to provide the service, secure
              accounts, and improve the product.
            </p>
            <ul className="list-disc list-inside text-surface-400 space-y-2 text-sm sm:text-base">
              <li>Provide coordinate conversion and deliver output files.</li>
              <li>Authenticate users and manage account settings.</li>
              <li>Measure system usage, performance, and reliability.</li>
              <li>Respond to support requests and detect abuse.</li>
            </ul>
          </section>

          <section className="glass-card p-6 sm:p-8">
            <h2 className="text-2xl sm:text-3xl font-semibold mb-4">
              File storage and retention
            </h2>
            <p className="text-sm sm:text-base text-surface-400 leading-relaxed mb-3">
              Uploaded files are stored only as long as necessary to complete
              the conversion and download process.
            </p>
            <p className="text-sm sm:text-base text-surface-400 leading-relaxed">
              Files are deleted automatically within 24 hours of upload unless
              required for longer storage by your account settings or open
              support requests.
            </p>
          </section>

          <section id="cookies" className="glass-card p-6 sm:p-8">
            <h2 className="text-2xl sm:text-3xl font-semibold mb-4">
              Cookies and analytics
            </h2>
            <p className="text-sm sm:text-base text-surface-400 leading-relaxed mb-3">
              We use cookies and similar technologies to keep you signed in,
              preserve preferences, and improve the product experience.
            </p>
            <p className="text-sm sm:text-base text-surface-400 leading-relaxed mb-3">
              Cookies are used for session management, UI personalization, and
              performance monitoring. We do not use cookies for advertising or
              profiling.
            </p>
            <p className="text-sm sm:text-base text-surface-400 leading-relaxed">
              Anonymous usage analytics may be collected to understand feature
              performance and identify issues. These analytics do not include
              file contents.
            </p>
          </section>

          <section className="glass-card p-6 sm:p-8">
            <h2 className="text-2xl sm:text-3xl font-semibold mb-4">
              Data security
            </h2>
            <p className="text-sm sm:text-base text-surface-400 leading-relaxed mb-3">
              We protect your data using secure HTTPS transport and
              industry-standard server controls.
            </p>
            <p className="text-sm sm:text-base text-surface-400 leading-relaxed">
              Access to account information is restricted to authorized
              personnel only, and we perform regular reviews to maintain the
              security of the platform.
            </p>
          </section>

          <section className="glass-card p-6 sm:p-8">
            <h2 className="text-2xl sm:text-3xl font-semibold mb-4">
              Your rights
            </h2>
            <p className="text-sm sm:text-base text-surface-400 leading-relaxed mb-3">
              You have the right to access, update, or delete your account
              information. You may also request deletion of stored personal data
              by contacting us.
            </p>
            <p className="text-sm sm:text-base text-surface-400 leading-relaxed">
              If you are in the European Economic Area, you may have additional
              rights under GDPR, including the right to request a copy of your
              personal data and erasure.
            </p>
          </section>

          <section className="glass-card p-6 sm:p-8">
            <h2 className="text-2xl sm:text-3xl font-semibold mb-4">
              Changes to this policy
            </h2>
            <p className="text-sm sm:text-base text-surface-400 leading-relaxed">
              We may update this policy from time to time. Material changes will
              be posted on this page with a revised effective date.
            </p>
          </section>

          <section className="glass-card p-6 sm:p-8">
            <h2 className="text-2xl sm:text-3xl font-semibold mb-4">Contact</h2>
            <p className="text-sm sm:text-base text-surface-400 leading-relaxed">
              If you have questions about this Privacy Policy, contact us at{" "}
              <a
                href="mailto:hello@geoconvert.io"
                className="text-primary-400 hover:text-white"
              >
                hello@geoconvert.io
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
