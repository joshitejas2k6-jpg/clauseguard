import { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  GitCompareArrows,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  X,
} from 'lucide-react';
import { REVISED_SAMPLE_LEASE_V2 } from '../data/samples';
import { compareContracts } from '../engine/comparator';
import { ComparisonResult, ContractAnalysis } from '../types';

interface CompareModalProps {
  open: boolean;
  analysis: ContractAnalysis;
  onClose: () => void;
}

export function CompareModal({ open, analysis, onClose }: CompareModalProps) {
  const [v2Text, setV2Text] = useState('');
  const [result, setResult] = useState<ComparisonResult | null>(null);

  if (!open) return null;

  const runCompare = (textToCheck: string) => {
    if (textToCheck.trim().length < 40) return;
    setResult(compareContracts(analysis, textToCheck));
  };

  const handleLoadSampleV2 = () => {
    setV2Text(REVISED_SAMPLE_LEASE_V2);
    setResult(compareContracts(analysis, REVISED_SAMPLE_LEASE_V2));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-slate-950/45 backdrop-blur-[2px]"
        onClick={onClose}
      />
      <div className="animate-fade-up relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-700 ring-1 ring-indigo-200">
              <GitCompareArrows className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Compare Contract Versions (v1 vs. v2)
              </h2>
              <p className="text-xs text-slate-500">
                Verify which red flags were actually fixed after negotiation—and catch new traps.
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

        <div className="pane-scroll flex-1 overflow-y-auto p-6">
          {!result ? (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-indigo-200 bg-indigo-50/70 px-4 py-3">
                <div className="flex items-center gap-2 text-xs font-medium text-indigo-900">
                  <Sparkles className="h-4 w-4 text-indigo-600" />
                  <span>Want to test this instantly? Load a negotiated Lease v2 draft.</span>
                </div>
                <button
                  onClick={handleLoadSampleV2}
                  className="rounded-full bg-indigo-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-indigo-700"
                >
                  Load Revised Sample v2
                </button>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700">
                  Paste Revised Contract (v2)
                </label>
                <textarea
                  value={v2Text}
                  onChange={(e) => setV2Text(e.target.value)}
                  rows={11}
                  placeholder="Paste the updated contract returned by the landlord, employer, or client..."
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 p-4 font-mono text-xs leading-relaxed text-slate-800 outline-none focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-100"
                />
              </div>

              <div className="flex justify-end">
                <button
                  onClick={() => runCompare(v2Text)}
                  disabled={v2Text.trim().length < 40}
                  className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-5 py-2.5 text-xs font-semibold text-white hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <GitCompareArrows className="h-4 w-4" />
                  Compare Against v1
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-5">
              {/* Score Delta Hero Banner */}
              <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-slate-900 px-6 py-5 text-white">
                <div className="flex items-center gap-5">
                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      Original v1
                    </div>
                    <div className="font-mono text-3xl font-bold text-rose-300">
                      {result.v1Score}
                    </div>
                  </div>
                  <ArrowRight className="h-6 w-6 text-slate-500" />
                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      Revised v2
                    </div>
                    <div className="font-mono text-3xl font-bold text-emerald-300">
                      {result.v2Score}
                    </div>
                  </div>
                </div>

                <div
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2 font-mono text-sm font-bold ${
                    result.scoreDelta >= 0
                      ? 'bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-400/40'
                      : 'bg-rose-500/20 text-rose-300 ring-1 ring-rose-400/40'
                  }`}
                >
                  <TrendingUp className="h-4 w-4" />
                  {result.scoreDelta >= 0 ? `+${result.scoreDelta}` : result.scoreDelta} points
                </div>
              </div>

              {/* 3 Breakdown Columns */}
              <div className="grid gap-4 md:grid-cols-3">
                <div className="rounded-xl border border-emerald-200 bg-emerald-50/40 p-4">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-800">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    Fixed ({result.fixedFindings.length})
                  </div>
                  <ul className="mt-3 space-y-2">
                    {result.fixedFindings.length === 0 ? (
                      <li className="text-xs text-slate-500">No clauses removed yet.</li>
                    ) : (
                      result.fixedFindings.map((f) => (
                        <li
                          key={f.id}
                          className="rounded-lg bg-white px-3 py-2 text-xs font-medium text-emerald-950 shadow-2xs ring-1 ring-emerald-100"
                        >
                          {f.title}
                        </li>
                      ))
                    )}
                  </ul>
                </div>

                <div className="rounded-xl border border-amber-200 bg-amber-50/40 p-4">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-amber-900">
                    <AlertTriangle className="h-4 w-4 text-amber-600" />
                    Still Open ({result.stillOpenFindings.length})
                  </div>
                  <ul className="mt-3 space-y-2">
                    {result.stillOpenFindings.length === 0 ? (
                      <li className="text-xs text-slate-500">All prior risks addressed!</li>
                    ) : (
                      result.stillOpenFindings.map((f) => (
                        <li
                          key={f.id}
                          className="rounded-lg bg-white px-3 py-2 text-xs font-medium text-amber-950 shadow-2xs ring-1 ring-amber-100"
                        >
                          {f.title}
                        </li>
                      ))
                    )}
                  </ul>
                </div>

                <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800">
                    <ShieldCheck className="h-4 w-4 text-indigo-600" />
                    New Protections ({result.newFairFindings.length})
                  </div>
                  <ul className="mt-3 space-y-2">
                    {result.newRiskFindings.map((f) => (
                      <li
                        key={f.id}
                        className="rounded-lg bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-800 ring-1 ring-rose-200"
                      >
                        New risk: {f.title}
                      </li>
                    ))}
                    {result.newFairFindings.map((f) => (
                      <li
                        key={f.id}
                        className="rounded-lg bg-white px-3 py-2 text-xs font-medium text-slate-800 shadow-2xs ring-1 ring-slate-200"
                      >
                        + {f.title}
                      </li>
                    ))}
                    {result.newFairFindings.length === 0 &&
                      result.newRiskFindings.length === 0 && (
                        <li className="text-xs text-slate-500">No newly introduced clauses.</li>
                      )}
                  </ul>
                </div>
              </div>

              <div className="flex justify-between pt-1">
                <button
                  onClick={() => setResult(null)}
                  className="rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Compare Another Draft
                </button>
                <button
                  onClick={onClose}
                  className="rounded-full bg-slate-900 px-5 py-2 text-xs font-semibold text-white hover:bg-slate-800"
                >
                  Done
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
