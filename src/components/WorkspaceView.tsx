import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Download,
  GitCompareArrows,
  Mail,
  Printer,
  RotateCcw,
  SplitSquareHorizontal,
} from 'lucide-react';
import { ContractAnalysis, Severity } from '../types';
import { DocumentPane } from './DocumentPane';
import { InspectorPane } from './InspectorPane';
import { ScoreGauge } from './ScoreGauge';

interface WorkspaceViewProps {
  analysis: ContractAnalysis;
  onBackHome: () => void;
  onToggleResolved: (findingId: string) => void;
  onResetResolved: () => void;
  onOpenEmailModal: () => void;
  onOpenRedlineModal: () => void;
  onOpenCompareModal: () => void;
  onExportMarkdown: () => void;
  onCopyText: (text: string, label: string) => void;
}

export function WorkspaceView({
  analysis,
  onBackHome,
  onToggleResolved,
  onResetResolved,
  onOpenEmailModal,
  onOpenRedlineModal,
  onOpenCompareModal,
  onExportMarkdown,
  onCopyText,
}: WorkspaceViewProps) {
  const [activeFindingId, setActiveFindingId] = useState<string | null>(() => {
    const firstHigh = analysis.findings.find((f) => f.severity === 'high');
    return firstHigh?.id ?? analysis.findings[0]?.id ?? null;
  });
  const [filter, setFilter] = useState<'all' | Severity>('all');
  const [showHighlights, setShowHighlights] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  const resolvedCount = useMemo(
    () => analysis.findings.filter((f) => f.resolved).length,
    [analysis.findings]
  );

  const highRiskOpen = useMemo(
    () => analysis.findings.filter((f) => f.severity === 'high' && !f.resolved).length,
    [analysis.findings]
  );

  const medRiskOpen = useMemo(
    () => analysis.findings.filter((f) => f.severity === 'medium' && !f.resolved).length,
    [analysis.findings]
  );

  const fairCount = useMemo(
    () => analysis.findings.filter((f) => f.severity === 'fair').length,
    [analysis.findings]
  );

  const scoreDiff = analysis.currentScore - analysis.baseScore;

  const handleSelectFinding = (id: string) => {
    setActiveFindingId(id);
    const target = analysis.findings.find((f) => f.id === id);
    if (target && filter !== 'all' && filter !== target.severity) {
      setFilter('all');
    }
  };

  return (
    <div className="mx-auto flex h-[calc(100vh-4rem)] max-w-[1440px] flex-col gap-3 px-4 py-3 sm:px-6 lg:px-8">
      {/* Top Score & Action Bar */}
      <div className="doc-paper flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200/90 px-4 py-3 sm:px-5">
        {/* Left: Back + Score Gauge + Stats */}
        <div className="flex flex-wrap items-center gap-4">
          <button
            onClick={onBackHome}
            className="no-print inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900"
            title="Back to Home"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>

          <ScoreGauge score={analysis.currentScore} size={58} strokeWidth={5.5} showLabel />

          <div className="hidden h-9 w-px bg-slate-200 sm:block" />

          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-rose-200 bg-rose-50 px-2.5 py-1 font-semibold text-rose-700">
              <span className="h-2 w-2 rounded-full bg-rose-500" />
              {highRiskOpen} High Risk
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-2.5 py-1 font-semibold text-amber-800">
              <span className="h-2 w-2 rounded-full bg-amber-500" />
              {medRiskOpen} Watch Out
            </span>
            <span className="hidden items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 font-semibold text-emerald-700 md:inline-flex">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              {fairCount} Fair
            </span>

            {scoreDiff > 0 && (
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-600 px-2.5 py-1 font-mono text-[11px] font-bold text-white shadow-xs">
                +{scoreDiff} pts simulated
              </span>
            )}

            {resolvedCount > 0 && (
              <button
                onClick={onResetResolved}
                className="no-print inline-flex items-center gap-1 rounded-full px-2 py-1 text-[11px] font-medium text-slate-500 hover:bg-slate-100 hover:text-slate-800"
                title="Reset simulated fixes"
              >
                <RotateCcw className="h-3 w-3" />
                Reset
              </button>
            )}
          </div>
        </div>

        {/* Right: Power Actions */}
        <div className="no-print flex flex-wrap items-center gap-2">
          <button
            onClick={onOpenRedlineModal}
            className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50"
          >
            <SplitSquareHorizontal className="h-3.5 w-3.5 text-slate-500" />
            <span className="hidden sm:inline">Redline Diff</span>
          </button>

          <button
            onClick={onOpenCompareModal}
            className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50"
          >
            <GitCompareArrows className="h-3.5 w-3.5 text-indigo-600" />
            <span className="hidden sm:inline">Compare v2</span>
          </button>

          <button
            onClick={onExportMarkdown}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900"
            title="Download Markdown Report"
          >
            <Download className="h-3.5 w-3.5" />
          </button>

          <button
            onClick={() => window.print()}
            className="hidden h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900 sm:inline-flex"
            title="Print / Save as PDF"
          >
            <Printer className="h-3.5 w-3.5" />
          </button>

          <button
            onClick={onOpenEmailModal}
            className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-4 py-2 text-xs font-semibold text-white shadow-sm transition-all hover:bg-slate-800 active:scale-[0.98]"
          >
            <Mail className="h-3.5 w-3.5 text-emerald-400" />
            <span>Draft Negotiation Email</span>
          </button>
        </div>
      </div>

      {/* Main Split-Screen Workspace */}
      <div className="print-full grid min-h-0 flex-1 gap-3 lg:grid-cols-12">
        <div className="min-h-[420px] lg:col-span-7 lg:min-h-0">
          <DocumentPane
            title={analysis.title}
            counterpartyLabel={analysis.counterpartyLabel}
            rawText={analysis.rawText}
            findings={analysis.findings}
            activeFindingId={activeFindingId}
            showHighlights={showHighlights}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            onToggleHighlights={() => setShowHighlights((s) => !s)}
            onSelectFinding={handleSelectFinding}
          />
        </div>

        <div className="min-h-[420px] lg:col-span-5 lg:min-h-0">
          <InspectorPane
            summary={analysis.summary}
            keyTakeaways={analysis.keyTakeaways}
            findings={analysis.findings}
            activeFindingId={activeFindingId}
            filter={filter}
            onFilterChange={setFilter}
            onSelectFinding={handleSelectFinding}
            onToggleResolved={onToggleResolved}
            onCopyRedline={(text) => onCopyText(text, 'Suggested redline copied!')}
          />
        </div>
      </div>
    </div>
  );
}
