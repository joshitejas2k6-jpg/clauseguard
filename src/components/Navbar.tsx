import { History, ShieldCheck, Sparkles, Upload } from 'lucide-react';
import { AISettings } from '../types';

interface NavbarProps {
  hasActiveAnalysis: boolean;
  historyCount: number;
  aiSettings: AISettings;
  onGoHome: () => void;
  onOpenHistory: () => void;
  onOpenAISettings: () => void;
  onNewScan: () => void;
}

export function Navbar({
  hasActiveAnalysis,
  historyCount,
  aiSettings,
  onGoHome,
  onOpenHistory,
  onOpenAISettings,
  onNewScan,
}: NavbarProps) {
  const aiActive = aiSettings.provider !== 'none' && aiSettings.apiKey.trim().length > 0;

  return (
    <header className="no-print sticky top-0 z-40 border-b border-slate-900/8 bg-[#F6F5F1]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <button
          onClick={onGoHome}
          className="group flex items-center gap-2.5 text-left transition-opacity hover:opacity-90"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900 text-emerald-400 shadow-sm ring-1 ring-slate-900/10 transition-transform group-hover:scale-105">
            <ShieldCheck className="h-5 w-5" strokeWidth={2.2} />
          </div>
          <div className="flex flex-col">
            <span className="text-[15px] font-bold leading-none tracking-tight text-slate-900">
              ClauseGuard
            </span>
            <span className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.14em] text-slate-500">
              Contract Scanner
            </span>
          </div>
        </button>

        {/* Right Actions */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          <button
            onClick={onOpenAISettings}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-all ${
              aiActive
                ? 'border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
            }`}
            title="Configure analysis engine (Instant offline or Live Gemini/OpenAI)"
          >
            <Sparkles className={`h-3.5 w-3.5 ${aiActive ? 'text-emerald-600' : 'text-amber-500'}`} />
            <span className="hidden sm:inline">
              {aiActive
                ? aiSettings.provider === 'gemini'
                  ? 'Live AI: Gemini'
                  : 'Live AI: OpenAI'
                : 'Instant Engine'}
            </span>
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                aiActive ? 'bg-emerald-500 animate-pulse-ring' : 'bg-emerald-500'
              }`}
            />
          </button>

          <button
            onClick={onOpenHistory}
            className="relative inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50"
          >
            <History className="h-3.5 w-3.5 text-slate-500" />
            <span className="hidden sm:inline">History</span>
            {historyCount > 0 && (
              <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-slate-900 px-1 text-[10px] font-semibold text-white">
                {historyCount}
              </span>
            )}
          </button>

          {hasActiveAnalysis && (
            <button
              onClick={onNewScan}
              className="inline-flex items-center gap-1.5 rounded-full bg-slate-900 px-3.5 py-1.5 text-xs font-semibold text-white shadow-sm transition-all hover:bg-slate-800 active:scale-[0.98]"
            >
              <Upload className="h-3.5 w-3.5" />
              <span>New Scan</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
