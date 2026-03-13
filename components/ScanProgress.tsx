"use client";

import { Check, Loader2 } from "lucide-react";

const steps = [
  { key: "crawling", label: "Crawling website..." },
  { key: "checking_cookies", label: "Checking cookie consent..." },
  { key: "analyzing_privacy", label: "Analysing privacy policy..." },
  { key: "detecting_trackers", label: "Detecting third-party trackers..." },
  { key: "generating_report", label: "Generating report..." },
];

const stepOrder = steps.map((s) => s.key);

interface ScanProgressProps {
  status: string;
}

export default function ScanProgress({ status }: ScanProgressProps) {
  const currentIndex = stepOrder.indexOf(status);

  return (
    <div className="space-y-4 w-full max-w-md mx-auto">
      {steps.map((step, i) => {
        const isComplete = currentIndex > i;
        const isCurrent = currentIndex === i;
        const isPending = currentIndex < i;

        return (
          <div
            key={step.key}
            className={`flex items-center gap-4 p-4 rounded-xl transition-all duration-300 ${
              isCurrent
                ? "bg-white shadow-md border border-primary/20"
                : isComplete
                  ? "bg-white/50"
                  : "opacity-40"
            }`}
          >
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                isComplete
                  ? "bg-green text-white"
                  : isCurrent
                    ? "bg-primary text-white"
                    : "bg-gray-200 text-gray-400"
              }`}
            >
              {isComplete ? (
                <Check size={16} />
              ) : isCurrent ? (
                <Loader2 size={16} className="animate-spin" />
              ) : (
                <span className="text-xs font-semibold">{i + 1}</span>
              )}
            </div>
            <p
              className={`text-sm font-medium ${
                isPending ? "text-gray-400" : "text-[#1A1A2E]"
              }`}
            >
              {step.label}
            </p>
          </div>
        );
      })}
    </div>
  );
}
