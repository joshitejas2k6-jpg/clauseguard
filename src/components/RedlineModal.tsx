import { ArrowRight, Check, Copy, SplitSquareHorizontal, X } from 'lucide-react';
import { useState } from 'react';
import { ContractAnalysis } from '../types';

interface RedlineModalProps {
  open: boolean;
  analysis: ContractAnalysis;
  onClose: () => void;
  onCopy: (text: string, label: string) => void;
}

export function RedlineModal({ open, analysis, onClose, onCopy }: RedlineModalProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  if (!open) return null;

  const risks = analysis.findings.filter((f) => f.severity !== 'fair');

  const handleCopyOne = (id: string, text: string) => {
    onCopy(text, 'Suggested redline copied!');
    setCopiedId(id);
    setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1500);
  };

  const handleCopyAll = () => {
    const bundle = risks
      .map(
        (f, idx) =>
          `${idx + 1}. ${f.title}\n- REPLACE: "${f.quote}"\n+ WITH:    "${f.suggestedRedline}"`
      )
      .join('\n\n');
    onCopy(bundle, 'All redlines copied!');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-slate-950/45 backdrop-blur-[2px]"
        onClick={onClose}
      />
      <div className="animate-fade-up relative flex max-h-[88vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200">
              <SplitSquareHorizontal className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Side-by-Side Redline Counter-Proposal
              </h2>
              <p className="text-xs text-slate-500">
                Drop-in balanced replacements for all {risks.length} flagged clause
                {risks.length === 1 ? '' : 's'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-900"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="pane-scroll flex-1 space-y-4 overflow-y-auto bg-slate-50/70 p-5">
          {risks.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-300 bg-white py-16 text-center text-sm text-slate-500">
              No risky clauses flagged to redline.
            </div>
          ) : (
            risks.map((f, idx) => (
              <div
                key={f.id}
                className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 px-4 py-2.5">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-slate-400">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="text-sm font-bold text-slate-900">{f.title}</span>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                        f.severity === 'high'
                          ? 'bg-rose-50 text-rose-700'
                          : 'bg-amber-50 text-amber-800'
                      }`}
                    >
                      {f.severity === 'high' ? 'High Risk' : 'Watch Out'}
                    </span>
                  </div>
                  <button
                    onClick={() => handleCopyOne(f.id, f.suggestedRedline)}
                    className="inline-flex items-center gap-1 rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-800 hover:bg-emerald-100"
                  >
                    {copiedId === f.id ? (
                      <>
                        <Check className="h-3 w-3" /> Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" /> Copy Replacement
                      </>
                    )}
                  </button>
                </div>

                <div className="grid divide-y divide-slate-100 md:grid-cols-2 md:divide-x md:divide-y-0">
                  <div className="bg-rose-50/40 p-4">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-rose-700">
                      − Original Risky Clause
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-rose-950 line-through decoration-rose-400/70">
                      {f.quote}
                    </p>
                  </div>
                  <div className="bg-emerald-50/40 p-4">
                    <div className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-emerald-700">
                      <ArrowRight className="h-3 w-3" />+ Suggested Fair Wording
                    </div>
                    <p className="mt-1.5 text-xs font-medium leading-relaxed text-emerald-950">
                      {f.suggestedRedline}
                    </p>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="flex items-center justify-between border-t border-slate-200 bg-white px-6 py-3.5">
          <span className="text-xs text-slate-500">
            Tip: Send these in Word Track Changes or Google Docs Suggesting mode.
          </span>
          {risks.length > 0 && (
            <button
              onClick={handleCopyAll}
              className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-5 py-2 text-xs font-semibold text-white hover:bg-slate-800"
            >
              <Copy className="h-3.5 w-3.5" />
              Copy All Redlines
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
