"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Shield, AlertCircle } from "lucide-react";
import ScanProgress from "@/components/ScanProgress";

export default function ScanPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  const [status, setStatus] = useState("pending");
  const [error, setError] = useState<string | null>(null);
  const [url, setUrl] = useState("");

  useEffect(() => {
    if (!id) return;

    const poll = async () => {
      try {
        const res = await fetch(`/api/scan/${id}`);
        const data = await res.json();

        if (!res.ok) {
          setError(data.error || "Scan not found");
          return;
        }

        setStatus(data.status);
        setUrl(data.url || "");

        if (data.status === "complete") {
          router.push(`/report/${id}`);
          return;
        }

        if (data.status === "error") {
          setError(data.error || "An error occurred during scanning");
          return;
        }

        setTimeout(poll, 1500);
      } catch {
        setError("Lost connection. Please refresh the page.");
      }
    };

    poll();
  }, [id, router]);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <nav className="flex items-center justify-between px-6 py-4 max-w-6xl mx-auto w-full">
        <a href="/" className="flex items-center gap-2">
          <Shield size={28} className="text-primary" />
          <span className="text-xl font-bold text-[#1A1A2E]">Consynced</span>
        </a>
      </nav>

      <div className="flex-1 flex items-center justify-center px-6 pb-24">
        <div className="w-full max-w-lg text-center">
          {error ? (
            <div className="animate-fade-in-up">
              <div className="w-16 h-16 bg-red/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <AlertCircle size={32} className="text-red" />
              </div>
              <h1 className="text-2xl font-bold text-[#1A1A2E] mb-3">
                Something went wrong
              </h1>
              <p className="text-gray-500 mb-6">{error}</p>
              <a
                href="/"
                className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-xl font-semibold text-sm hover:bg-primary-hover transition-colors"
              >
                Try Again
              </a>
            </div>
          ) : (
            <div className="animate-fade-in-up">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Shield size={32} className="text-primary" />
              </div>
              <h1 className="text-2xl font-bold text-[#1A1A2E] mb-2">
                Scanning website...
              </h1>
              {url && (
                <p className="text-gray-400 text-sm mb-8 truncate max-w-xs mx-auto">
                  {url}
                </p>
              )}
              <ScanProgress status={status} />
              <p className="text-xs text-gray-400 mt-8">
                Estimated time: 30–60 seconds
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
