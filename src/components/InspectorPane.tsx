import { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Copy,
  HelpCircle,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { ClauseFinding, Severity } from '../types';

interface InspectorPaneProps {
  summary: string;
  keyTakeaways: string[];
  findings: ClauseFinding[];
  activeFindingId: string | null;
  filter: 'all' | Severity;
  onFilterChange: (f: 'all' | Severity) => void;
  onSelectFinding: (id: string) => void;
  onToggleResolved: (id: string) => void;
  onCopyRedline: (text: string) => void;
}

export function InspectorPane({
  summary,
  keyTakeaways,
  findings,
  activeFindingId,
  filter,
  onFilterChange,
  onSelectFinding,
  onToggleResolved,
  onCopyRedline,
}: InspectorPaneProps) {
  const cardRefs = useRef<Map<string, HTMLDivElement>>(new Map());
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [expandedQA, setExpandedQA] = useState<string | null>(null);

  const highCount = findings.filter((f) => f.severity === 'high' && !f.resolved).length;
  const medCount = findings.filter((f) => f.severity === 'medium' && !f.resolved).length;
  const fairCount = findings.filter((f) => f.severity === 'fair').length;

  const filtered = findings.filter((f) => (filter === 'all' ? true : f.severity === filter));

  useEffect(() => {
    if (!activeFindingId) return;
    const el = cardRefs.current.get(activeFindingId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [activeFindingId, filter]);

  const handleCopy = (id: string, text: string) => {
    onCopyRedline(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1600);
  };

  const severityMeta = (f: ClauseFinding) => {
    if (f.resolved) {
      return {
        label: 'Resolved',
        badge: 'bg-emerald-50 text-emerald-700 border-emerald-200',
        activeRing: 'border-emerald-400 ring-2 ring-emerald-100',
        icon: <CheckCircle2 className="h-4 w-4 text-emerald-600" />,
      };
    }
    if (f.severity === 'high') {
      return {
        label: 'High Risk',
        badge: 'bg-rose-50 text-rose-700 border-rose-200',
        activeRing: 'border-rose-400 ring-2 ring-rose-100',
        icon: <ShieldAlert className="h-4 w-4 text-rose-600" />,
      };
    }
    if (f.severity === 'medium') {
      return {
        label: 'Watch Out',
        badge: 'bg-amber-50 text-amber-800 border-amber-200',
        activeRing: 'border-amber-400 ring-2 ring-amber-100',
        icon: <AlertTriangle className="h-4 w-4 text-amber-600" />,
      };
    }
    return {
      label: 'Fair',
      badge: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      activeRing: 'border-emerald-400 ring-2 ring-emerald-100',
      icon: <ShieldCheck className="h-4 w-4 text-emerald-600" />,
    };
  };

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm">
      {/* Filter Header */}
      <div className="no-print border-b border-slate-200/80 bg-slate-50/70 px-4 py-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {[
            { key: 'all' as const, label: `All (${findings.length})` },
            { key: 'high' as const, label: `High Risk (${highCount})`, dot: 'bg-rose-500' },
            { key: 'medium' as const, label: `Watch Out (${medCount})`, dot: 'bg-amber-500' },
            { key: 'fair' as const, label: `Fair (${fairCount})`, dot: 'bg-emerald-500' },
          ].map((tab) => {
            const selected = filter === tab.key;
            return (
              <button
                key={tab.key}
                onClick={() => onFilterChange(tab.key)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold transition-all ${
                  selected
                    ? 'border-slate-900 bg-slate-900 text-white shadow-xs'
                    : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900'
                }`}
              >
                {tab.dot && !selected && <span className={`h-2 w-2 rounded-full ${tab.dot}`} />}
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Cards Feed */}
      <div className="pane-scroll print-full flex-1 space-y-3 overflow-y-auto p-4">
        {/* Executive Summary Card */}
        <div className="rounded-xl border border-slate-200 bg-gradient-to-br from-slate-900 to-slate-800 p-4 text-white">
          <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-emerald-300">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Executive Summary</span>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-slate-100">{summary}</p>
          {keyTakeaways.length > 0 && (
            <ul className="mt-2.5 space-y-1 border-t border-white/10 pt-2.5">
              {keyTakeaways.map((tip, i) => (
                <li key={i} className="flex items-start gap-2 text-[11px] text-slate-200">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-emerald-400" />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Finding Cards */}
        {filtered.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-300 py-12 text-center">
            <p className="text-sm font-semibold text-slate-700">No clauses in this filter</p>
            <p className="mt-1 text-xs text-slate-500">
              Try switching to &ldquo;All&rdquo; to see the full analysis.
            </p>
          </div>
        ) : (
          filtered.map((f) => {
            const meta = severityMeta(f);
            const isActive = f.id === activeFindingId;
            const qaOpen = expandedQA === f.id;

            return (
              <div
                key={f.id}
                ref={(el) => {
                  if (el) cardRefs.current.set(f.id, el);
                  else cardRefs.current.delete(f.id);
                }}
                onClick={() => onSelectFinding(f.id)}
                className={`cursor-pointer rounded-xl border bg-white p-4 transition-all ${
                  isActive
                    ? `${meta.activeRing} shadow-md`
                    : 'border-slate-200 hover:border-slate-300 hover:shadow-xs'
                } ${f.resolved ? 'opacity-80' : ''}`}
              >
                {/* Header */}
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-start gap-2">
                    <div className="mt-0.5 shrink-0">{meta.icon}</div>
                    <div>
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span
                          className={`rounded-full border px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${meta.badge}`}
                        >
                          {meta.label}
                        </span>
                        <span className="text-[11px] font-medium text-slate-400">
                          {f.category}
                        </span>
                        {f.exposureHint && !f.resolved && (
                          <span className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-slate-700">
                            {f.exposureHint}
                          </span>
                        )}
                      </div>
                      <h3 className="mt-1 text-sm font-bold text-slate-900">{f.title}</h3>
                    </div>
                  </div>

                  {f.severity !== 'fair' && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleResolved(f.id);
                      }}
                      className={`shrink-0 rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition-all ${
                        f.resolved
                          ? 'border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                          : 'border-slate-200 bg-white text-slate-600 hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-700'
                      }`}
                      title={
                        f.resolved
                          ? 'Unmark as fixed'
                          : `Mark fixed (+${f.scoreImpact} pts live score preview)`
                      }
                    >
                      {f.resolved ? '✓ Fixed' : 'Mark Fixed'}
                    </button>
                  )}
                </div>

                {/* Plain English */}
                <div className="mt-3 rounded-lg bg-slate-50 p-3">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    What it actually says
                  </div>
                  <p className="mt-1 text-[13px] leading-relaxed text-slate-800">
                    {f.plainEnglish}
                  </p>
                </div>

                {/* Expanded details (always visible when active, compact preview otherwise) */}
                {(isActive || filtered.length <= 4) && (
                  <div className="mt-3 space-y-2.5">
                    <div className="grid gap-2.5 sm:grid-cols-2">
                      <div className="rounded-lg border border-slate-100 bg-white p-2.5">
                        <div className="text-[10px] font-bold uppercase tracking-wider text-rose-600">
                          Why it matters
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-slate-600">
                          {f.whyItMatters}
                        </p>
                      </div>
                      <div className="rounded-lg border border-slate-100 bg-white p-2.5">
                        <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-700">
                          What&rsquo;s standard
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-slate-600">
                          {f.marketStandard}
                        </p>
                      </div>
                    </div>

                    {f.severity !== 'fair' && (
                      <div className="rounded-lg border border-emerald-200/80 bg-emerald-50/50 p-3">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-800">
                            Suggested Fair Redline
                          </span>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleCopy(f.id, f.suggestedRedline);
                            }}
                            className="inline-flex items-center gap-1 rounded-md bg-white px-2 py-0.5 text-[11px] font-semibold text-emerald-800 ring-1 ring-emerald-200 transition-colors hover:bg-emerald-100"
                          >
                            {copiedId === f.id ? (
                              <>
                                <Check className="h-3 w-3" /> Copied
                              </>
                            ) : (
                              <>
                                <Copy className="h-3 w-3" /> Copy
                              </>
                            )}
                          </button>
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-emerald-950">
                          &ldquo;{f.suggestedRedline}&rdquo;
                        </p>
                      </div>
                    )}

                    {/* Quick Clause Q&A */}
                    {f.quickAnswers && f.quickAnswers.length > 0 && (
                      <div className="pt-0.5">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setExpandedQA(qaOpen ? null : f.id);
                          }}
                          className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-500 transition-colors hover:text-slate-900"
                        >
                          <HelpCircle className="h-3.5 w-3.5" />
                          <span>Quick Q&amp;A ({f.quickAnswers.length})</span>
                          {qaOpen ? (
                            <ChevronUp className="h-3.5 w-3.5" />
                          ) : (
                            <ChevronDown className="h-3.5 w-3.5" />
                          )}
                        </button>
                        {qaOpen && (
                          <div className="mt-2 space-y-2 rounded-lg border border-slate-100 bg-slate-50/70 p-3">
                            {f.quickAnswers.map((qa, idx) => (
                              <div key={idx}>
                                <div className="text-[11px] font-bold text-slate-800">
                                  Q: {qa.q}
                                </div>
                                <p className="mt-0.5 text-[11px] leading-relaxed text-slate-600">
                                  {qa.a}
                                </p>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}

                {!isActive && filtered.length > 4 && (
                  <div className="mt-2 flex items-center justify-between text-[11px] font-medium text-emerald-700">
                    <span>Click to inspect risk &amp; suggested redline</span>
                    <ChevronDown className="h-3.5 w-3.5" />
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
