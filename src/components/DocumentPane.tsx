import { Fragment, useEffect, useMemo, useRef } from 'react';
import { Eye, EyeOff, FileText, Search } from 'lucide-react';
import { ClauseFinding } from '../types';

interface DocumentPaneProps {
  title: string;
  counterpartyLabel: string;
  rawText: string;
  findings: ClauseFinding[];
  activeFindingId: string | null;
  showHighlights: boolean;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onToggleHighlights: () => void;
  onSelectFinding: (id: string) => void;
}

interface TextSegment {
  text: string;
  finding?: ClauseFinding;
  key: string;
}

function buildSegments(rawText: string, findings: ClauseFinding[]): TextSegment[] {
  const sorted = [...findings]
    .filter((f) => f.startIndex >= 0 && f.endIndex > f.startIndex && f.endIndex <= rawText.length)
    .sort((a, b) => a.startIndex - b.startIndex);

  const segments: TextSegment[] = [];
  let cursor = 0;

  for (const finding of sorted) {
    if (finding.startIndex < cursor) continue;
    if (finding.startIndex > cursor) {
      segments.push({
        text: rawText.slice(cursor, finding.startIndex),
        key: `t-${cursor}`,
      });
    }
    segments.push({
      text: rawText.slice(finding.startIndex, finding.endIndex),
      finding,
      key: `f-${finding.id}`,
    });
    cursor = finding.endIndex;
  }

  if (cursor < rawText.length) {
    segments.push({
      text: rawText.slice(cursor),
      key: `t-${cursor}-end`,
    });
  }

  return segments;
}

function renderFormattedText(text: string, searchQuery: string, keyPrefix: string) {
  const query = searchQuery.trim().toLowerCase();
  const lines = text.split('\n');

  return lines.map((line, i) => {
    const isHeading =
      line.trim().length > 0 &&
      line.trim().length < 72 &&
      (/^\d+\.\s+[A-Z][A-Z0-9\s&/()-]+$/.test(line.trim()) ||
        /^[A-Z][A-Z0-9\s&/(),-]{6,}$/.test(line.trim()));

    const renderContent = (str: string) => {
      if (!query) return str;
      const parts: React.ReactNode[] = [];
      let idx = 0;
      const lower = str.toLowerCase();
      while (idx < str.length) {
        const found = lower.indexOf(query, idx);
        if (found === -1) {
          parts.push(str.slice(idx));
          break;
        }
        if (found > idx) parts.push(str.slice(idx, found));
        parts.push(
          <mark
            key={`${keyPrefix}-s-${i}-${found}`}
            className="rounded bg-yellow-200 px-0.5 text-slate-950"
          >
            {str.slice(found, found + query.length)}
          </mark>
        );
        idx = found + query.length;
      }
      return parts;
    };

    return (
      <Fragment key={`${keyPrefix}-l-${i}`}>
        {isHeading ? (
          <span className="mt-4 inline-block font-sans text-[11px] font-bold uppercase tracking-[0.14em] text-slate-900">
            {renderContent(line)}
          </span>
        ) : (
          renderContent(line)
        )}
        {i < lines.length - 1 ? '\n' : null}
      </Fragment>
    );
  });
}

export function DocumentPane({
  title,
  counterpartyLabel,
  rawText,
  findings,
  activeFindingId,
  showHighlights,
  searchQuery,
  onSearchChange,
  onToggleHighlights,
  onSelectFinding,
}: DocumentPaneProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const markRefs = useRef<Map<string, HTMLSpanElement>>(new Map());

  const segments = useMemo(() => buildSegments(rawText, findings), [rawText, findings]);

  useEffect(() => {
    if (!activeFindingId) return;
    const el = markRefs.current.get(activeFindingId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [activeFindingId]);

  const wordCount = useMemo(() => rawText.trim().split(/\s+/).filter(Boolean).length, [rawText]);

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm">
      {/* Toolbar */}
      <div className="no-print flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/80 bg-slate-50/70 px-4 py-2.5">
        <div className="flex min-w-0 items-center gap-2">
          <FileText className="h-4 w-4 shrink-0 text-slate-500" />
          <div className="truncate text-xs font-bold text-slate-900">{title}</div>
          <span className="hidden rounded bg-slate-200/70 px-1.5 py-0.5 font-mono text-[10px] font-medium text-slate-600 sm:inline">
            {wordCount} words
          </span>
        </div>

        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Find text..."
              className="w-32 rounded-lg border border-slate-200 bg-white py-1 pl-7 pr-2 text-xs text-slate-800 outline-none transition-all placeholder:text-slate-400 focus:w-44 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
            />
          </div>

          <button
            onClick={onToggleHighlights}
            className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors ${
              showHighlights
                ? 'border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-100'
            }`}
          >
            {showHighlights ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
            <span className="hidden sm:inline">{showHighlights ? 'Highlights On' : 'Original'}</span>
          </button>
        </div>
      </div>

      {/* Paper Content */}
      <div
        ref={containerRef}
        className="pane-scroll print-full flex-1 overflow-y-auto bg-[#FAFAF8] px-5 py-6 sm:px-9 sm:py-8"
      >
        <article className="mx-auto max-w-[700px] rounded-xl border border-slate-200/70 bg-white px-6 py-8 shadow-xs sm:px-10 sm:py-10">
          {/* Document Header Strip */}
          <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
            <div>
              <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                Annotated Document View
              </div>
              <div className="mt-0.5 text-sm font-semibold text-slate-800">{counterpartyLabel}</div>
            </div>
            {showHighlights && (
              <div className="flex items-center gap-3 text-[11px] font-medium text-slate-500">
                <span className="inline-flex items-center gap-1">
                  <span className="h-2.5 w-2.5 rounded-sm bg-red-500/80" /> High
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="h-2.5 w-2.5 rounded-sm bg-amber-500/80" /> Watch
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="h-2.5 w-2.5 rounded-sm bg-emerald-500/80" /> Fair
                </span>
              </div>
            )}
          </div>

          <div className="whitespace-pre-wrap break-words font-sans text-[14.5px] leading-[1.85] text-slate-800">
            {showHighlights
              ? segments.map((seg) => {
                  if (!seg.finding) {
                    return (
                      <Fragment key={seg.key}>
                        {renderFormattedText(seg.text, searchQuery, seg.key)}
                      </Fragment>
                    );
                  }
                  const f = seg.finding;
                  const isActive = f.id === activeFindingId;
                  const markClass = f.resolved
                    ? 'clause-mark clause-mark-resolved'
                    : f.severity === 'high'
                    ? 'clause-mark clause-mark-high'
                    : f.severity === 'medium'
                    ? 'clause-mark clause-mark-medium'
                    : 'clause-mark clause-mark-fair';

                  return (
                    <span
                      key={seg.key}
                      ref={(el) => {
                        if (el) markRefs.current.set(f.id, el);
                        else markRefs.current.delete(f.id);
                      }}
                      role="button"
                      tabIndex={0}
                      onClick={() => onSelectFinding(f.id)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          onSelectFinding(f.id);
                        }
                      }}
                      title={`${f.title} — Click to inspect`}
                      className={`${markClass} ${isActive ? 'is-active' : ''}`}
                    >
                      {seg.text}
                    </span>
                  );
                })
              : renderFormattedText(rawText, searchQuery, 'plain')}
          </div>
        </article>
      </div>
    </div>
  );
}
