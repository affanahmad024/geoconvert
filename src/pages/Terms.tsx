import { useSEO } from "@/lib/use-seo";

export default function Terms() {
  useSEO(
    "Terms of Service",
    "GeoConvert Terms of Service covering account use, acceptable behavior, billing, and liability.",
  );

  return (
    <main className="pt-24 pb-16 min-h-screen">
      <div className="container-max px-6">
        <div className="mx-auto max-w-4xl space-y-8">
          <header className="text-center">
            <span className="badge badge-primary mb-4">Terms of Service</span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-4">
              Terms of Service
            </h1>
            <p className="text-sm sm:text-base text-surface-400 leading-relaxed">
              These terms govern your use of GeoConvert, including access to the
              service, account responsibilities, payment, and acceptable use.
            </p>
          </header>

          <section className="glass-card p-6 sm:p-8">
            <h2 className="text-2xl sm:text-3xl font-semibold mb-4">
              Acceptance of terms
            </h2>
            <p className="text-sm sm:text-base text-surface-400 leading-relaxed">
              By accessing or using GeoConvert, you agree to these Terms of
              Service and our Privacy Policy. If you do not agree with these
              terms, please do not use the service.
            </p>
          </section>

          <section className="glass-card p-6 sm:p-8">
            <h2 className="text-2xl sm:text-3xl font-semibold mb-4">
              Service description
            </h2>
            <p className="text-sm sm:text-base text-surface-400 leading-relaxed mb-3">
              GeoConvert provides coordinate conversion services through a
              web-based interface. Our platform converts coordinate data between
              supported reference systems and returns formatted output files.
            </p>
            <p className="text-sm sm:text-base text-surface-400 leading-relaxed">
              We do not currently provide a public developer API, and access is
              limited to the web application experience.
            </p>
          </section>

          <section className="glass-card p-6 sm:p-8">
            <h2 className="text-2xl sm:text-3xl font-semibold mb-4">
              Account registration
            </h2>
            <p className="text-sm sm:text-base text-surface-400 leading-relaxed mb-3">
              To use GeoConvert, you may need to register for an account. You
              are responsible for providing accurate account information and
              maintaining the confidentiality of your credentials.
            </p>
            <p className="text-sm sm:text-base text-surface-400 leading-relaxed">
              You are responsible for all activity that occurs under your
              account. Notify us immediately if you suspect any unauthorized
              access.
            </p>
          </section>

          <section className="glass-card p-6 sm:p-8">
            <h2 className="text-2xl sm:text-3xl font-semibold mb-4">
              Acceptable use
            </h2>
            <p className="text-sm sm:text-base text-surface-400 leading-relaxed mb-3">
              Do not use GeoConvert for any unlawful or abusive activity.
              Prohibited behavior includes:
            </p>
            <ul className="list-disc list-inside text-surface-400 space-y-2 text-sm sm:text-base">
              <li>Uploading harmful or malicious files.</li>
              <li>
                Using the service to violate privacy, intellectual property, or
                export controls.
              </li>
              <li>
                Attempting to reverse-engineer the platform or bypass security
                controls.
              </li>
              <li>
                Creating multiple accounts to evade usage limits or billing.
              </li>
            </ul>
          </section>

          <section className="glass-card p-6 sm:p-8">
            <h2 className="text-2xl sm:text-3xl font-semibold mb-4">
              Billing and payments
            </h2>
            <p className="text-sm sm:text-base text-surface-400 leading-relaxed mb-3">
              Paid plans are billed according to the prices displayed on the
              Pricing page. Unless otherwise stated, fees are non-refundable
              except where required by law.
            </p>
            <p className="text-sm sm:text-base text-surface-400 leading-relaxed">
              Your subscription continues until canceled, and you are
              responsible for all charges incurred through your account.
            </p>
          </section>

          <section className="glass-card p-6 sm:p-8">
            <h2 className="text-2xl sm:text-3xl font-semibold mb-4">
              Termination
            </h2>
            <p className="text-sm sm:text-base text-surface-400 leading-relaxed mb-3">
              We may suspend or terminate your account if you violate these
              terms or misuse the service. You may also cancel your account
              through the Settings page.
            </p>
            <p className="text-sm sm:text-base text-surface-400 leading-relaxed">
              Upon termination, we may delete or deactivate your account data in
              accordance with our Privacy Policy.
            </p>
          </section>

          <section className="glass-card p-6 sm:p-8">
            <h2 className="text-2xl sm:text-3xl font-semibold mb-4">
              Intellectual property
            </h2>
            <p className="text-sm sm:text-base text-surface-400 leading-relaxed mb-3">
              GeoConvert and its content are owned by GeoConvert or our
              licensors. You may not copy, distribute, or create derivative
              works from the service without permission.
            </p>
            <p className="text-sm sm:text-base text-surface-400 leading-relaxed">
              Your uploaded data remains your property, and we process it only
              to deliver the conversion service.
            </p>
          </section>

          <section className="glass-card p-6 sm:p-8">
            <h2 className="text-2xl sm:text-3xl font-semibold mb-4">
              Disclaimer and limitation of liability
            </h2>
            <p className="text-sm sm:text-base text-surface-400 leading-relaxed mb-3">
              The service is provided "as is" without warranties of any kind.
              GeoConvert does not guarantee that conversions will be error-free
              or suitable for every use case.
            </p>
            <p className="text-sm sm:text-base text-surface-400 leading-relaxed">
              To the fullest extent permitted by law, GeoConvert is not liable
              for indirect, incidental, special, or consequential damages
              arising from your use of the service.
            </p>
          </section>

          <section className="glass-card p-6 sm:p-8">
            <h2 className="text-2xl sm:text-3xl font-semibold mb-4">
              Changes to the terms
            </h2>
            <p className="text-sm sm:text-base text-surface-400 leading-relaxed">
              We may update these terms from time to time. When we make material
              changes, we will post the revised Terms here and update the
              effective date.
            </p>
          </section>

          <section className="glass-card p-6 sm:p-8">
            <h2 className="text-2xl sm:text-3xl font-semibold mb-4">Contact</h2>
            <p className="text-sm sm:text-base text-surface-400 leading-relaxed">
              If you have questions about these Terms of Service, contact us at{" "}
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
