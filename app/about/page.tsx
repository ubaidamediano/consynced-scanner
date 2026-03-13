import { Shield, Users, Target, Globe } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <nav className="flex items-center justify-between px-6 py-4 max-w-6xl mx-auto">
        <a href="/" className="flex items-center gap-2">
          <Shield size={28} className="text-primary" />
          <span className="text-xl font-bold text-[#1A1A2E]">Consynced</span>
        </a>
        <div className="hidden sm:flex items-center gap-6 text-sm text-gray-500">
          <a href="/" className="hover:text-[#1A1A2E] transition-colors">Scanner</a>
          <a href="/contact" className="hover:text-[#1A1A2E] transition-colors">Contact</a>
        </div>
      </nav>

      <main className="max-w-3xl mx-auto px-6 py-16">
        <h1 className="text-4xl font-bold text-[#1A1A2E] mb-4">About Us</h1>
        <p className="text-lg text-gray-500 mb-12">We help businesses across Europe achieve and maintain GDPR compliance.</p>

        <div className="space-y-12">
          <section>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
                <Target size={20} className="text-primary" />
              </div>
              <h2 className="text-xl font-semibold text-[#1A1A2E]">Our Mission</h2>
            </div>
            <p className="text-gray-600 leading-relaxed">
              Consynced was founded with a simple goal: make GDPR compliance accessible and understandable for every business, regardless of size. We believe that data privacy should not be a burden — it should be a competitive advantage that builds trust with your customers.
            </p>
          </section>

          <section>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
                <Users size={20} className="text-primary" />
              </div>
              <h2 className="text-xl font-semibold text-[#1A1A2E]">Who We Are</h2>
            </div>
            <p className="text-gray-600 leading-relaxed">
              We are a team of privacy professionals, engineers, and designers based in Scandinavia. With deep expertise in European data protection law and modern web technologies, we build tools that bridge the gap between legal requirements and technical implementation.
            </p>
          </section>

          <section>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
                <Globe size={20} className="text-primary" />
              </div>
              <h2 className="text-xl font-semibold text-[#1A1A2E]">What We Do</h2>
            </div>
            <p className="text-gray-600 leading-relaxed mb-4">Our free GDPR scanner analyses your website for common compliance issues across six key areas:</p>
            <ul className="space-y-2 text-gray-600">
              <li className="flex items-start gap-2"><span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />Cookie consent mechanisms and banner compliance</li>
              <li className="flex items-start gap-2"><span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />Privacy policy completeness and accessibility</li>
              <li className="flex items-start gap-2"><span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />Third-party tracking scripts and pre-consent loading</li>
              <li className="flex items-start gap-2"><span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />SSL/TLS security and encryption</li>
              <li className="flex items-start gap-2"><span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />Data subject rights and contact information</li>
              <li className="flex items-start gap-2"><span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />Data collection forms and consent practices</li>
            </ul>
          </section>

          <section className="bg-white rounded-2xl border border-gray-100 p-6">
            <p className="text-sm text-gray-500">
              <strong className="text-[#1A1A2E]">Disclaimer:</strong> Our scanner provides guidance based on automated analysis. It does not constitute legal advice. For full compliance, we recommend consulting with a qualified data protection professional.
            </p>
          </section>
        </div>
      </main>

      <footer className="border-t border-gray-100 bg-white/50">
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
