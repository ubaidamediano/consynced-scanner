"use client";

import { useEffect, useState, useCallback } from "react";
import { useParams } from "next/navigation";
import { Shield, AlertCircle, Download, ArrowRight, ExternalLink } from "lucide-react";
import ScoreCircle from "@/components/ScoreCircle";
import CategoryCard from "@/components/CategoryCard";
import EmailCapture from "@/components/EmailCapture";
import EmailGateModal from "@/components/EmailGateModal";
import type { ScanResult } from "@/lib/store";

interface ScanData {
  id: string;
  url: string;
  status: string;
  result: ScanResult | null;
  error: string | null;
  screenshotBase64: string | null;
}

const categoryOrder = [
  "cookie_consent",
  "privacy_policy",
  "third_party_services",
  "ssl_security",
  "contact_rights",
  "data_collection",
] as const;

export default function ReportPage() {
  const params = useParams();
  const id = params.id as string;

  const [data, setData] = useState<ScanData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [downloading, setDownloading] = useState(false);
  const [showEmailGate, setShowEmailGate] = useState(true);

  useEffect(() => {
    if (!id) return;

    const fetchData = async () => {
      try {
        const res = await fetch(`/api/scan/${id}`);
        const json = await res.json();

        if (!res.ok) {
          setError(json.error || "Report not found");
          setLoading(false);
          return;
        }

        if (json.status !== "complete") {
          window.location.href = `/scan/${id}`;
          return;
        }

        setData(json);
        setLoading(false);
      } catch {
        setError("Could not load report. Please try again.");
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  const handleDownloadPdf = useCallback(async () => {
    if (downloading) return;
    setDownloading(true);
    try {
      const res = await fetch(`/api/report/${id}/pdf`);
      if (!res.ok) throw new Error("PDF generation failed");
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `consynced-report-${id}.pdf`;
      a.click();
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error("PDF download error:", err);
      alert("Failed to generate PDF. Please try again.");
    } finally {
      setDownloading(false);
    }
  }, [id, downloading]);

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-pulse text-center">
          <Shield size={48} className="text-primary mx-auto mb-4" />
          <p className="text-gray-400">Loading report...</p>
        </div>
      </div>
    );
  }

  if (error || !data?.result) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center px-6">
        <div className="w-16 h-16 bg-red/10 rounded-full flex items-center justify-center mb-6">
          <AlertCircle size={32} className="text-red" />
        </div>
        <h1 className="text-2xl font-bold text-[#1A1A2E] mb-3">Report Not Found</h1>
        <p className="text-gray-500 mb-6">{error || "The report may have expired."}</p>
        <a href="/" className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-xl font-semibold text-sm hover:bg-primary-hover transition-colors">
          Scan Another Website
          <ArrowRight size={16} />
        </a>
      </div>
    );
  }

  const result = data.result;

  return (
    <div className="min-h-screen bg-background">
      {/* Email gate modal */}
      {showEmailGate && data.result && (
        <EmailGateModal
          scanId={id}
          url={data.url}
          onComplete={() => setShowEmailGate(false)}
        />
      )}

      <nav className="flex items-center justify-between px-6 py-4 max-w-6xl mx-auto">
        <a href="/" className="flex items-center gap-2">
          <Shield size={28} className="text-primary" />
          <span className="text-xl font-bold text-[#1A1A2E]">Consynced</span>
        </a>
        <div className="flex items-center gap-3">
          <button
            onClick={handleDownloadPdf}
            disabled={downloading}
            className="inline-flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-xl text-sm font-medium text-gray-600 hover:bg-white hover:border-gray-300 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Download size={16} />
            {downloading ? "Generating..." : "Download PDF"}
          </button>
          <a href="/" className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary-hover transition-colors">
            New Scan
          </a>
        </div>
      </nav>

      <main className="max-w-5xl mx-auto px-6 py-8">
        {/* Hero section: Screenshot + Score */}
        <div className="flex flex-col md:flex-row items-center gap-8 mb-10 animate-fade-in-up">
          {/* Left: Website Screenshot */}
          <div className="flex-1 w-full max-w-lg">
            <div className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
              {/* Browser chrome bar */}
              <div className="flex items-center gap-2 px-4 py-3 bg-gray-50 border-b border-gray-200">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red/60" />
                  <div className="w-3 h-3 rounded-full bg-orange/60" />
                  <div className="w-3 h-3 rounded-full bg-green/60" />
                </div>
                <div className="flex-1 mx-3">
                  <div className="bg-white rounded-lg border border-gray-200 px-3 py-1 text-xs text-gray-400 truncate">
                    {data.url}
                  </div>
                </div>
              </div>
              {/* Screenshot */}
              {data.screenshotBase64 ? (
                <img
                  src={`data:image/jpeg;base64,${data.screenshotBase64}`}
                  alt={`Screenshot of ${data.url}`}
                  className="w-full h-auto"
                />
              ) : (
                <div className="w-full aspect-video bg-gray-100 flex items-center justify-center">
                  <p className="text-sm text-gray-400">No preview available</p>
                </div>
              )}
            </div>
          </div>

          {/* Right: Score + Meta */}
          <div className="flex-1 text-center md:text-left">
            <p className="text-sm text-gray-400 mb-1 flex items-center justify-center md:justify-start gap-2">
              <ExternalLink size={14} />
              {data.url}
            </p>
            <h1 className="text-3xl font-bold text-[#1A1A2E] mb-1">GDPR Compliance Report</h1>
            <p className="text-sm text-gray-400 mb-6">Scanned on {new Date().toLocaleDateString("en-GB")}</p>

            <div className="flex justify-center md:justify-start">
              <ScoreCircle score={result.overall_score} size={200} />
            </div>
          </div>
        </div>

        {/* Summary */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6 mb-6 animate-fade-in-up-delay-1">
          <h2 className="font-semibold text-[#1A1A2E] mb-2">Summary</h2>
          <p className="text-sm text-gray-600 leading-relaxed">{result.summary}</p>
        </div>

        {/* Critical Issues */}
        {result.critical_issues.length > 0 && (
          <div className="bg-red/5 border border-red/20 rounded-2xl p-6 mb-8 animate-fade-in-up-delay-2">
            <h2 className="font-semibold text-red mb-3 flex items-center gap-2">
              <AlertCircle size={18} />
              Critical Issues
            </h2>
            <ul className="space-y-2">
              {result.critical_issues.map((issue, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-red flex-shrink-0" />
                  {issue}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Category Cards */}
        <div className="grid md:grid-cols-2 gap-4 mb-12">
          {categoryOrder.map((key) => {
            const catData = result.categories[key];
            if (!catData) return null;
            return <CategoryCard key={key} categoryKey={key} data={catData} />;
          })}
        </div>

        {/* Email Capture */}
        <div className="mb-12">
          <EmailCapture />
        </div>

        {/* Scan Another */}
        <div className="text-center mb-12">
          <a href="/" className="inline-flex items-center gap-2 px-6 py-3 border border-gray-200 rounded-xl text-sm font-medium text-gray-600 hover:bg-white hover:border-gray-300 transition-colors">
            Scan Another Website
            <ArrowRight size={16} />
          </a>
        </div>

        <div className="text-center text-xs text-gray-300 pb-8">
          <p>This report provides guidance and does not constitute legal advice.</p>
        </div>
      </main>
    </div>
  );
}
