"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Shield, Cookie, FileText, Globe, ArrowRight, Loader2 } from "lucide-react";

export default function Home() {
  const router = useRouter();
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleScan = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url.trim()) return;

    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/scan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: url.trim() }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Something went wrong");
        setLoading(false);
        return;
      }

      router.push(`/scan/${data.id}`);
    } catch {
      setError("Could not connect. Please try again.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="flex items-center justify-between px-6 py-4 max-w-6xl mx-auto">
        <div className="flex items-center gap-2">
          <Shield size={28} className="text-primary" />
          <span className="text-xl font-bold text-[#1A1A2E]">Consynced</span>
        </div>
        <div className="hidden sm:flex items-center gap-6 text-sm text-gray-500">
          <a href="#features" className="hover:text-[#1A1A2E] transition-colors">
            Features
          </a>
          <a href="/about" className="hover:text-[#1A1A2E] transition-colors">
            About
          </a>
          <a href="/contact" className="hover:text-[#1A1A2E] transition-colors">
            Contact
          </a>
        </div>
      </nav>

      {/* Hero */}
      <main className="max-w-4xl mx-auto px-6 pt-16 pb-24">
        <div className="text-center mb-12 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-1.5 rounded-full text-sm font-medium mb-6">
            <Shield size={14} />
            Free GDPR Scanner
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#1A1A2E] mb-4 leading-tight">
            Is your website
            <br />
            <span className="text-primary">GDPR compliant?</span>
          </h1>
          <p className="text-lg sm:text-xl text-gray-500 max-w-2xl mx-auto">
            Find out in 60 seconds — completely free.
            <br />
            <span className="text-base text-gray-400">
              Get a detailed report with scores and recommendations.
            </span>
          </p>
        </div>

        {/* URL Input */}
        <form
          onSubmit={handleScan}
          className="max-w-2xl mx-auto mb-6 animate-fade-in-up-delay-1"
        >
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="flex-1 relative">
              <Globe
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300"
              />
              <input
                type="text"
                value={url}
                onChange={(e) => {
                  setUrl(e.target.value);
                  setError("");
                }}
                placeholder="example.com"
                className="w-full pl-11 pr-4 py-4 text-lg rounded-2xl border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary shadow-sm"
                disabled={loading}
              />
            </div>
            <button
              type="submit"
              disabled={loading || !url.trim()}
              className="px-8 py-4 bg-primary text-white rounded-2xl font-semibold text-lg hover:bg-primary-hover transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-sm hover:shadow-md flex items-center justify-center gap-2 cursor-pointer"
            >
              {loading ? (
                <>
                  <Loader2 size={20} className="animate-spin" />
                  Scanning...
                </>
              ) : (
                <>
                  Scan Now
                  <ArrowRight size={20} />
                </>
              )}
            </button>
          </div>
          {error && (
            <p className="text-red text-sm mt-3 text-center">{error}</p>
          )}
        </form>

        <p className="text-center text-xs text-gray-400 mb-20 animate-fade-in-up-delay-2">
          No registration required · Results ready in under a minute
        </p>

        {/* Feature Cards */}
        <div id="features" className="grid md:grid-cols-3 gap-6 mb-24">
          <FeatureCard
            icon={<Cookie size={24} />}
            title="Cookies & Consent"
            description="We check if your cookie banner meets GDPR requirements, including a reject button and granular consent options."
          />
          <FeatureCard
            icon={<FileText size={24} />}
            title="Privacy Policy"
            description="We analyse your privacy policy for required elements such as data controller, legal basis, and data subject rights."
          />
          <FeatureCard
            icon={<Globe size={24} />}
            title="Third-Party Trackers"
            description="We detect tracking scripts that load before consent is given — a common GDPR violation."
          />
        </div>

        {/* Social Proof */}
        <div className="text-center mb-16">
          <p className="text-sm text-gray-400 mb-6 uppercase tracking-wider font-medium">
            Trusted by businesses across Europe
          </p>
          <div className="flex items-center justify-center gap-12 opacity-30">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="w-24 h-8 bg-gray-300 rounded"
                title="Company logo placeholder"
              />
            ))}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-100 bg-white/50">
        <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Shield size={18} className="text-primary" />
            <span className="font-semibold text-[#1A1A2E]">Consynced</span>
          </div>
          <div className="flex items-center gap-6 text-sm text-gray-400">
            <a href="/about" className="hover:text-[#1A1A2E] transition-colors">
              About Us
            </a>
            <a href="/privacy" className="hover:text-[#1A1A2E] transition-colors">
              Privacy Policy
            </a>
            <a href="/contact" className="hover:text-[#1A1A2E] transition-colors">
              Contact
            </a>
            <a
              href="https://consynced.no"
              className="hover:text-[#1A1A2E] transition-colors"
              target="_blank"
              rel="noopener noreferrer"
            >
              consynced.no
            </a>
          </div>
          <p className="text-xs text-gray-300">
            © {new Date().getFullYear()} Consynced
          </p>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm hover:shadow-md transition-all hover:-translate-y-1">
      <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-4">
        {icon}
      </div>
      <h3 className="font-semibold text-[#1A1A2E] mb-3">{title}</h3>
      <p className="text-sm text-gray-600 leading-relaxed">{description}</p>
    </div>
  );
}
