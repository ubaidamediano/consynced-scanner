import { Shield } from "lucide-react";

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-background">
      <nav className="flex items-center justify-between px-6 py-4 max-w-6xl mx-auto">
        <a href="/" className="flex items-center gap-2">
          <Shield size={28} className="text-primary" />
          <span className="text-xl font-bold text-[#1A1A2E]">Consynced</span>
        </a>
        <div className="hidden sm:flex items-center gap-6 text-sm text-gray-500">
          <a href="/" className="hover:text-[#1A1A2E] transition-colors">Scanner</a>
          <a href="/about" className="hover:text-[#1A1A2E] transition-colors">About</a>
          <a href="/contact" className="hover:text-[#1A1A2E] transition-colors">Contact</a>
        </div>
      </nav>

      <main className="max-w-3xl mx-auto px-6 py-16">
        <h1 className="text-4xl font-bold text-[#1A1A2E] mb-4">Privacy Policy</h1>
        <p className="text-sm text-gray-400 mb-12">Last updated: March 2026</p>

        <div className="space-y-8">
          <section>
            <h2 className="text-xl font-semibold text-[#1A1A2E] mb-3">1. Data Controller</h2>
            <p className="text-gray-600 leading-relaxed">
              Consynced (operated by UbaidaMedia Group AS) is the data controller for the personal data processed through this website. If you have questions about how we handle your data, please contact us at{" "}
              <a href="mailto:privacy@consynced.no" className="text-primary hover:underline">privacy@consynced.no</a>.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-[#1A1A2E] mb-3">2. What Data We Collect</h2>
            <p className="text-gray-600 leading-relaxed mb-3">When you use our free GDPR scanner, we process the following data:</p>
            <ul className="space-y-2 text-gray-600">
              <li className="flex items-start gap-2"><span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" /><span><strong>Website URL:</strong> The URL you submit for scanning. Used solely to perform the compliance analysis.</span></li>
              <li className="flex items-start gap-2"><span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" /><span><strong>IP Address:</strong> Used for rate limiting to prevent abuse. Not stored permanently.</span></li>
              <li className="flex items-start gap-2"><span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" /><span><strong>Email Address:</strong> Only if you voluntarily sign up for early access to Consynced Pro.</span></li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-[#1A1A2E] mb-3">3. Legal Basis</h2>
            <p className="text-gray-600 leading-relaxed mb-3">We process your data based on the following legal grounds under GDPR Article 6(1):</p>
            <ul className="space-y-2 text-gray-600">
              <li className="flex items-start gap-2"><span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" /><span><strong>Legitimate interest (Art. 6(1)(f)):</strong> Processing website URLs and IP addresses to provide the scanning service and prevent abuse.</span></li>
              <li className="flex items-start gap-2"><span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" /><span><strong>Consent (Art. 6(1)(a)):</strong> Processing your email address when you sign up for early access notifications.</span></li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-[#1A1A2E] mb-3">4. Data Retention</h2>
            <p className="text-gray-600 leading-relaxed">
              Scan results are stored temporarily in memory and automatically deleted after 24 hours. We do not maintain a permanent database of scan results. Email addresses collected for early access are retained until the product launches or you request deletion, whichever comes first.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-[#1A1A2E] mb-3">5. Third-Party Services</h2>
            <p className="text-gray-600 leading-relaxed">
              We use the Anthropic Claude API to analyse scan results and generate compliance reports. The data sent to Anthropic consists of technical website scan findings (not personal data). No cookies or tracking scripts are used on this website.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-[#1A1A2E] mb-3">6. Your Rights</h2>
            <p className="text-gray-600 leading-relaxed mb-3">Under GDPR, you have the following rights regarding your personal data:</p>
            <ul className="space-y-2 text-gray-600">
              <li className="flex items-start gap-2"><span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" /><span><strong>Right of access:</strong> You can request a copy of the personal data we hold about you.</span></li>
              <li className="flex items-start gap-2"><span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" /><span><strong>Right to rectification:</strong> You can request correction of inaccurate data.</span></li>
              <li className="flex items-start gap-2"><span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" /><span><strong>Right to erasure:</strong> You can request deletion of your data.</span></li>
              <li className="flex items-start gap-2"><span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" /><span><strong>Right to withdraw consent:</strong> You can withdraw consent for email communications at any time.</span></li>
              <li className="flex items-start gap-2"><span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" /><span><strong>Right to lodge a complaint:</strong> You have the right to complain to a supervisory authority (e.g., Datatilsynet in Norway).</span></li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-[#1A1A2E] mb-3">7. Contact</h2>
            <p className="text-gray-600 leading-relaxed">
              To exercise any of your rights or for questions about this privacy policy, contact us at{" "}
              <a href="mailto:privacy@consynced.no" className="text-primary hover:underline">privacy@consynced.no</a>.
            </p>
          </section>
        </div>
      </main>

      <footer className="border-t border-gray-100 bg-white/50 mt-16">
        <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Shield size={18} className="text-primary" />
            <span className="font-semibold text-[#1A1A2E]">Consynced</span>
          </div>
          <div className="flex items-center gap-6 text-sm text-gray-400">
            <a href="/about" className="hover:text-[#1A1A2E] transition-colors">About Us</a>
            <a href="/privacy" className="hover:text-[#1A1A2E] transition-colors">Privacy Policy</a>
            <a href="/contact" className="hover:text-[#1A1A2E] transition-colors">Contact</a>
            <a href="https://consynced.no" className="hover:text-[#1A1A2E] transition-colors" target="_blank" rel="noopener noreferrer">consynced.no</a>
          </div>
          <p className="text-xs text-gray-300">© {new Date().getFullYear()} Consynced</p>
        </div>
      </footer>
    </div>
  );
}
