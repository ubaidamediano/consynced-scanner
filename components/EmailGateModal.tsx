"use client";

import { useState } from "react";
import { Shield, Mail, Send, Loader2 } from "lucide-react";

interface EmailGateModalProps {
  scanId: string;
  url: string;
  onComplete: () => void;
}

export default function EmailGateModal({ scanId, url, onComplete }: EmailGateModalProps) {
  const [email, setEmail] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || sending) return;

    setSending(true);
    setError(null);

    try {
      const res = await fetch("/api/send-report", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, scanId }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Failed to send report");
      }

      onComplete();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
      setSending(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
      {/* Blurred backdrop */}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-md" />

      {/* Modal */}
      <div className="relative bg-white rounded-3xl shadow-2xl max-w-md w-full p-8 animate-fade-in-up">
        {/* Logo */}
        <div className="flex items-center justify-center gap-2 mb-6">
          <Shield size={32} className="text-primary" />
          <span className="text-2xl font-bold text-[#1A1A2E]">Consynced</span>
        </div>

        {/* Scanned URL */}
        <div className="bg-background rounded-2xl p-5 mb-6 text-center">
          <p className="text-sm text-gray-400 mb-1">Your GDPR report for</p>
          <p className="text-sm font-medium text-[#1A1A2E] truncate">{url}</p>
        </div>

        {/* CTA text */}
        <h2 className="text-lg font-bold text-[#1A1A2E] text-center mb-1">
          Get your full report
        </h2>
        <p className="text-sm text-gray-500 text-center mb-6">
          Enter your email to view the detailed report and receive a PDF copy.
        </p>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-3">
          <div className="relative">
            <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="you@company.com"
              className="w-full pl-11 pr-4 py-3.5 rounded-xl border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary text-sm"
              autoFocus
            />
          </div>

          {error && (
            <p className="text-sm text-red text-center">{error}</p>
          )}

          <button
            type="submit"
            disabled={sending}
            className="w-full px-6 py-3.5 bg-primary text-white rounded-xl font-semibold text-sm hover:bg-primary-hover transition-colors cursor-pointer flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {sending ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                Sending report...
              </>
            ) : (
              <>
                <Send size={16} />
                Send me the report
              </>
            )}
          </button>
        </form>

        <p className="text-xs text-gray-400 text-center mt-4">
          We&apos;ll send your detailed GDPR report to this email. No spam, ever.
        </p>
      </div>
    </div>
  );
}
