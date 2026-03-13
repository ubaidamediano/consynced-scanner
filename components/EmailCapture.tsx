"use client";

import { useState } from "react";
import { Mail } from "lucide-react";

export default function EmailCapture() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
    }
  };

  if (submitted) {
    return (
      <div className="bg-white rounded-2xl border border-green/20 p-8 text-center">
        <div className="w-12 h-12 bg-green/10 rounded-full flex items-center justify-center mx-auto mb-4">
          <Mail size={24} className="text-green" />
        </div>
        <h3 className="text-xl font-bold text-[#1A1A2E] mb-2">Thank you for your interest!</h3>
        <p className="text-gray-500">We&apos;ll notify you when Consynced Pro launches.</p>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-br from-[#4361EE]/5 to-[#4361EE]/10 rounded-2xl border border-[#4361EE]/20 p-8">
      <div className="text-center mb-6">
        <h3 className="text-xl font-bold text-[#1A1A2E] mb-2">Want to fix these issues automatically?</h3>
        <p className="text-gray-600">Consynced Pro is launching soon. Get early access.</p>
      </div>
      <form onSubmit={handleSubmit} className="flex gap-3 max-w-md mx-auto">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@company.com"
          required
          className="flex-1 px-4 py-3 rounded-xl border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary text-sm"
        />
        <button type="submit" className="px-6 py-3 bg-primary text-white rounded-xl font-semibold text-sm hover:bg-primary-hover transition-colors whitespace-nowrap cursor-pointer">
          Sign Me Up
        </button>
      </form>
    </div>
  );
}
