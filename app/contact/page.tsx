"use client";

import { useState } from "react";
import { Shield, Mail, MapPin, Send } from "lucide-react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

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
        </div>
      </nav>

      <main className="max-w-3xl mx-auto px-6 py-16">
        <h1 className="text-4xl font-bold text-[#1A1A2E] mb-4">Contact Us</h1>
        <p className="text-lg text-gray-500 mb-12">Have a question about GDPR compliance or our scanner? We&apos;d love to hear from you.</p>

        <div className="grid md:grid-cols-2 gap-12">
          <div className="space-y-8">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                <Mail size={20} className="text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-[#1A1A2E] mb-1">Email</h3>
                <p className="text-gray-600 text-sm">General enquiries</p>
                <a href="mailto:hello@consynced.no" className="text-primary text-sm hover:underline">hello@consynced.no</a>
                <p className="text-gray-600 text-sm mt-2">Privacy & data requests</p>
                <a href="mailto:privacy@consynced.no" className="text-primary text-sm hover:underline">privacy@consynced.no</a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                <MapPin size={20} className="text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-[#1A1A2E] mb-1">Location</h3>
                <p className="text-gray-600 text-sm">UbaidaMedia Group AS<br />Norway</p>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-gray-100 p-5">
              <h3 className="font-semibold text-[#1A1A2E] mb-2 text-sm">Data Subject Requests</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                To exercise your GDPR rights (access, rectification, erasure, etc.), please email{" "}
                <a href="mailto:privacy@consynced.no" className="text-primary hover:underline">privacy@consynced.no</a>{" "}
                with your request. We will respond within 30 days.
              </p>
            </div>
          </div>

          <div>
            {submitted ? (
              <div className="bg-white rounded-2xl border border-green/20 p-8 text-center">
                <div className="w-12 h-12 bg-green/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Send size={24} className="text-green" />
                </div>
                <h3 className="text-xl font-bold text-[#1A1A2E] mb-2">Message Sent!</h3>
                <p className="text-gray-500 text-sm">Thank you for reaching out. We&apos;ll get back to you as soon as possible.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-[#1A1A2E] mb-1">Name</label>
                  <input id="name" type="text" value={name} onChange={(e) => setName(e.target.value)} required placeholder="Your name" className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary text-sm" />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-[#1A1A2E] mb-1">Email</label>
                  <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required placeholder="you@company.com" className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary text-sm" />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-[#1A1A2E] mb-1">Message</label>
                  <textarea id="message" value={message} onChange={(e) => setMessage(e.target.value)} required rows={5} placeholder="How can we help?" className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary text-sm resize-none" />
                </div>
                <button type="submit" className="w-full px-6 py-3 bg-primary text-white rounded-xl font-semibold text-sm hover:bg-primary-hover transition-colors cursor-pointer flex items-center justify-center gap-2">
                  <Send size={16} />
                  Send Message
                </button>
              </form>
            )}
          </div>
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
