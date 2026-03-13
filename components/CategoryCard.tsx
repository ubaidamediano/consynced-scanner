"use client";

import { getStatusColor } from "@/lib/utils";
import type { CategoryResult } from "@/lib/store";
import { Shield, Cookie, FileText, Globe, Lock, Mail, ClipboardList } from "lucide-react";

const categoryConfig: Record<string, { label: string; icon: typeof Shield }> = {
  cookie_consent: { label: "Cookie Consent", icon: Cookie },
  privacy_policy: { label: "Privacy Policy", icon: FileText },
  third_party_services: { label: "Third-Party Services", icon: Globe },
  ssl_security: { label: "SSL / Security", icon: Lock },
  contact_rights: { label: "Contact & Rights", icon: Mail },
  data_collection: { label: "Data Collection", icon: ClipboardList },
};

const statusLabels: Record<string, string> = {
  pass: "Pass",
  warning: "Warning",
  fail: "Fail",
};

interface CategoryCardProps {
  categoryKey: string;
  data: CategoryResult;
}

export default function CategoryCard({ categoryKey, data }: CategoryCardProps) {
  const config = categoryConfig[categoryKey] || { label: categoryKey, icon: Shield };
  const Icon = config.icon;
  const statusColor = getStatusColor(data.status);
  const statusLabel = statusLabels[data.status] || data.status;

  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${statusColor}15` }}>
            <Icon size={20} style={{ color: statusColor }} />
          </div>
          <h3 className="font-semibold text-[#1A1A2E]">{config.label}</h3>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold" style={{ color: statusColor }}>{data.score}</div>
          <span className="inline-block text-xs font-medium px-2 py-0.5 rounded-full" style={{ color: statusColor, backgroundColor: `${statusColor}15` }}>
            {statusLabel}
          </span>
        </div>
      </div>

      <div className="space-y-2 mb-4">
        <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wide">Findings</h4>
        <ul className="space-y-1">
          {data.findings.map((finding, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
              <span className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: statusColor }} />
              {finding}
            </li>
          ))}
        </ul>
      </div>

      {data.recommendations.length > 0 && (
        <div className="space-y-2 pt-3 border-t border-gray-50">
          <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wide">Recommendations</h4>
          <ul className="space-y-1">
            {data.recommendations.map((rec, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                <span className="mt-1 text-[#4361EE]">→</span>
                {rec}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
