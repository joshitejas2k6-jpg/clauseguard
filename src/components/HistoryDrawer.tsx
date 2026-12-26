import { Clock, FileText, Trash2, X } from 'lucide-react';
import { getGradeFromScore } from '../engine/analyzer';
import { ContractAnalysis } from '../types';

interface HistoryDrawerProps {
  open: boolean;
  items: ContractAnalysis[];
  onClose: () => void;
  onSelect: (item: ContractAnalysis) => void;
  onDelete: (id: string) => void;
  onClearAll: () => void;
}

export function HistoryDrawer({
  open,
  items,
  onClose,
  onSelect,
  onDelete,
  onClearAll,
}: HistoryDrawerProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="absolute inset-0 bg-slate-950/35 backdrop-blur-[2px]"
        onClick={onClose}
      />
      <aside className="relative flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
          <div>
            <h2 className="text-base font-bold text-slate-900">Saved Scans</h2>
            <p className="text-xs text-slate-500">Stored locally in your browser</p>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="pane-scroll flex-1 overflow-y-auto p-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
                <FileText className="h-6 w-6" />
              </div>
              <p className="mt-3 text-sm font-semibold text-slate-700">No scans yet</p>
              <p className="mt-1 text-xs text-slate-500">
                Open a sample contract or upload a PDF to save it here automatically.
              </p>
            </div>
          ) : (
            <div className="space-y-2.5">
              {items.map((item) => {
                const grade = getGradeFromScore(item.currentScore);
                const highCount = item.findings.filter(
                  (f) => f.severity === 'high' && !f.resolved
                ).length;
                return (
                  <div
                    key={item.id}
                    className="group flex items-start gap-3 rounded-xl border border-slate-200 p-3.5 transition-all hover:border-slate-300 hover:bg-slate-50/70"
                  >
                    <button
                      onClick={() => {
                        onSelect(item);
                        onClose();
                      }}
                      className="flex flex-1 items-start gap-3 text-left"
                    >
                      <div
                        className={`flex h-11 w-11 shrink-0 flex-col items-center justify-center rounded-xl border font-mono leading-none ${grade.bgClass} ${grade.colorClass} ${grade.borderClass}`}
                      >
                        <span className="text-sm font-bold">{item.currentScore}</span>
                        <span className="mt-0.5 text-[9px] font-bold">{grade.grade}</span>
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="truncate text-sm font-bold text-slate-900">
                          {item.title}
                        </div>
                        <div className="mt-0.5 truncate text-xs text-slate-500">
                          {item.counterpartyLabel}
                        </div>
                        <div className="mt-1.5 flex items-center gap-2 text-[11px] text-slate-400">
                          <span className="inline-flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {new Date(item.analyzedAt).toLocaleDateString()}
                          </span>
                          {highCount > 0 && (
                            <span className="rounded bg-rose-50 px-1.5 py-0.5 font-semibold text-rose-700">
                              {highCount} high risk
                            </span>
                          )}
                        </div>
                      </div>
                    </button>
                    <button
                      onClick={() => onDelete(item.id)}
                      className="rounded-lg p-1.5 text-slate-400 opacity-0 transition-all hover:bg-rose-50 hover:text-rose-600 group-hover:opacity-100"
                      title="Remove from history"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-slate-200 p-4">
            <button
              onClick={onClearAll}
              className="w-full rounded-xl border border-slate-200 py-2 text-xs font-semibold text-slate-600 transition-colors hover:bg-rose-50 hover:text-rose-700 hover:border-rose-200"
            >
              Clear All Saved Scans
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
