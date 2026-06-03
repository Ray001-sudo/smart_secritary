'use client';

import { ShieldCheck } from "lucide-react";

export function RedactionViewer({ originalText, redactedText }: { originalText: string, redactedText: string }) {
  return (
    <div className="grid md:grid-cols-2 gap-4">
      <div className="p-4 bg-slate-50 rounded-lg border">
        <h4 className="text-xs font-bold uppercase text-slate-400 mb-2">Original Scan</h4>
        <p className="text-sm line-through decoration-red-300">{originalText}</p>
      </div>
      <div className="p-4 bg-white rounded-lg border border-green-200">
        <h4 className="text-xs font-bold uppercase text-green-600 mb-2 flex items-center gap-1">
          <ShieldCheck size={14} /> Sanitized Output
        </h4>
        <p className="text-sm font-medium">{redactedText}</p>
      </div>
    </div>
  );
}