import { useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Briefcase,
  CheckCircle2,
  FileCode2,
  FileText,
  Home,
  Lock,
  Mail,
  Scale,
  ShieldAlert,
  Sparkles,
  Upload,
} from 'lucide-react';
import { SAMPLE_CONTRACTS } from '../data/samples';
import { SampleContract } from '../types';

interface LandingViewProps {
  onSelectSample: (sample: SampleContract) => void;
  onAnalyzeText: (text: string, title?: string) => void;
  onUploadFile: (file: File) => void;
  errorMessage?: string | null;
}

export function LandingView({
  onSelectSample,
  onAnalyzeText,
  onUploadFile,
  errorMessage,
}: LandingViewProps) {
  const [inputTab, setInputTab] = useState<'upload' | 'paste'>('upload');
  const [pasteText, setPasteText] = useState('');
  const [customTitle, setCustomTitle] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) onUploadFile(file);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) onUploadFile(file);
    e.target.value = '';
  };

  const handlePasteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pasteText.trim().length < 40) return;
    onAnalyzeText(pasteText, customTitle || undefined);
  };

  const sampleIcon = (type: SampleContract['contractType']) => {
    if (type === 'lease') return <Home className="h-4 w-4 text-rose-600" />;
    if (type === 'employment') return <Briefcase className="h-4 w-4 text-amber-600" />;
    return <FileCode2 className="h-4 w-4 text-indigo-600" />;
  };

  return (
    <div className="hero-grid relative overflow-hidden">
      {/* Subtle radial glow */}
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-emerald-200/25 blur-3xl" />

      <main className="relative mx-auto max-w-[1320px] px-4 pb-20 pt-10 sm:px-6 lg:px-8 lg:pt-14">
        {/* Top Hero Split */}
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Copy */}
          <div className="animate-fade-up lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white/90 px-3.5 py-1.5 text-xs font-medium text-emerald-900 shadow-xs">
              <Sparkles className="h-3.5 w-3.5 text-emerald-600" />
              <span>Instant Plain-English Contract Intelligence</span>
              <span className="h-1 w-1 rounded-full bg-emerald-400" />
              <span className="text-slate-500">Zero sign-up</span>
            </div>

            <h1 className="mt-6 text-balance text-5xl font-medium leading-[1.04] tracking-tight text-slate-950 sm:text-6xl lg:text-[66px]">
              Spot every{' '}
              <span className="font-serif italic font-normal text-rose-700">hidden trap</span>{' '}
              before you sign.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Drop in a lease, job offer, or freelance contract. ClauseGuard highlights risky
              clauses in <strong className="font-semibold text-slate-900">plain English</strong>,
              calculates a live <strong className="font-semibold text-slate-900">Fairness Score</strong>,
              and drafts a ready-to-send <strong className="font-semibold text-slate-900">negotiation email</strong> in seconds.
            </p>

            {/* Primary CTA Buttons */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                onClick={() => onSelectSample(SAMPLE_CONTRACTS[0])}
                className="group inline-flex items-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-slate-900/15 transition-all hover:bg-slate-800 active:scale-[0.98]"
              >
                <span>Try Sample Apartment Lease</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </button>
              <a
                href="#intake-panel"
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 shadow-xs transition-colors hover:border-slate-400 hover:bg-slate-50"
              >
                <Upload className="h-4 w-4 text-slate-500" />
                <span>Upload Your PDF</span>
              </a>
            </div>

            {/* Trust strip */}
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs font-medium text-slate-500">
              <div className="flex items-center gap-1.5">
                <Lock className="h-3.5 w-3.5 text-emerald-600" />
                <span>Private — runs in your browser</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Scale className="h-3.5 w-3.5 text-emerald-600" />
                <span>Leases, Offers, MSAs &amp; NDAs</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Mail className="h-3.5 w-3.5 text-emerald-600" />
                <span>1-click counter-offer emails</span>
              </div>
            </div>
          </div>

          {/* Right Live Interactive Preview Card */}
          <div className="animate-fade-up lg:col-span-5" style={{ animationDelay: '90ms' }}>
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Floating score badge */}
              <div className="absolute -right-2 -top-4 z-10 flex items-center gap-2.5 rounded-2xl border border-rose-200 bg-white px-3.5 py-2 shadow-lg shadow-rose-900/10 sm:-right-4">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-rose-50 font-mono text-sm font-bold text-rose-700 ring-1 ring-rose-200">
                  26
                </div>
                <div className="leading-tight">
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                    Fairness Score
                  </div>
                  <div className="text-xs font-bold text-rose-700">Grade F · Revise First</div>
                </div>
              </div>

              {/* Paper mock */}
              <div className="doc-paper overflow-hidden rounded-2xl border border-slate-200/90 p-5 sm:p-6">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <div>
                    <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                      Preview · Lease Agreement
                    </div>
                    <div className="mt-0.5 text-sm font-bold text-slate-900">
                      Oakwood Apartments — Apt 3B
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-rose-50 px-2.5 py-1 text-[11px] font-semibold text-rose-700">
                    <ShieldAlert className="h-3 w-3" />
                    7 traps
                  </span>
                </div>

                <div className="mt-4 space-y-3.5 font-serif text-[15px] leading-relaxed text-slate-700">
                  <p>
                    <span className="font-sans text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      §3 Security Deposit —{' '}
                    </span>
                    <span className="clause-mark clause-mark-high">
                      Landlord may retain any portion of the security deposit for normal wear and
                      tear without itemized receipts.
                    </span>
                  </p>
                  <p>
                    <span className="font-sans text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      §7 Guest Policy —{' '}
                    </span>
                    <span className="clause-mark clause-mark-medium">
                      Tenant may not host any overnight guest for more than three (3) consecutive
                      days without approval.
                    </span>
                  </p>
                  <p>
                    <span className="font-sans text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      §2 Rent Buffer —{' '}
                    </span>
                    <span className="clause-mark clause-mark-fair">
                      Landlord provides a five (5) day grace period before assessing a $50 late fee.
                    </span>
                  </p>
                </div>

                {/* Inline Mini Callout */}
                <div className="mt-5 rounded-xl border border-rose-100 bg-rose-50/70 p-3.5">
                  <div className="flex items-start gap-2.5">
                    <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
                    <div>
                      <div className="text-xs font-bold text-rose-900">
                        Plain English: You could lose your $4,300 deposit
                      </div>
                      <p className="mt-0.5 text-[11px] leading-relaxed text-rose-800/90">
                        Landlords normally cannot deduct normal wear and tear or skip receipts.
                        Click below to generate a polite amendment email.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Sample Contracts Strip */}
        <section className="mt-16">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-700">
                Instant 1-Click Demos
              </h2>
              <p className="mt-1 text-xl font-bold tracking-tight text-slate-900">
                Test ClauseGuard on realistic contracts
              </p>
            </div>
            <span className="text-xs text-slate-500">
              No upload required · Click any card to inspect
            </span>
          </div>

          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {SAMPLE_CONTRACTS.map((sample) => (
              <button
                key={sample.id}
                onClick={() => onSelectSample(sample)}
                className="group flex h-full flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 text-left shadow-xs transition-all hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 ring-1 ring-slate-200/80 transition-colors group-hover:bg-slate-900/5">
                      {sampleIcon(sample.contractType)}
                    </div>
                    <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-700">
                      {sample.badge}
                    </span>
                  </div>
                  <h3 className="mt-4 text-base font-bold text-slate-900 group-hover:text-emerald-800">
                    {sample.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {sample.subtitle}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3 text-xs font-semibold text-slate-500">
                  <span>{sample.counterpartyLabel}</span>
                  <span className="inline-flex items-center gap-1 text-emerald-700 transition-transform group-hover:translate-x-0.5">
                    Scan now <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Upload / Paste Contract Intake Box */}
        <section id="intake-panel" className="mt-14 scroll-mt-24">
          <div className="doc-paper overflow-hidden rounded-3xl border border-slate-200/90">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 px-6 py-4">
              <div>
                <h2 className="text-base font-bold text-slate-900">Analyze your own contract</h2>
                <p className="text-xs text-slate-500">
                  Supports PDF, TXT, MD, or direct pasted text — parsed privately inside your browser.
                </p>
              </div>
              <div className="inline-flex rounded-full border border-slate-200 bg-slate-100 p-1">
                <button
                  onClick={() => setInputTab('upload')}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                    inputTab === 'upload'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Upload File
                </button>
                <button
                  onClick={() => setInputTab('paste')}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                    inputTab === 'paste'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Paste Text
                </button>
              </div>
            </div>

            <div className="p-6">
              {errorMessage && (
                <div className="mb-4 flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-800">
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
                  <span>{errorMessage}</span>
                </div>
              )}

              {inputTab === 'upload' ? (
                <div
                  onDragOver={(e) => {
                    e.preventDefault();
                    setIsDragging(true);
                  }}
                  onDragLeave={() => setIsDragging(false)}
                  onDrop={handleDrop}
                  onClick={() => fileInputRef.current?.click()}
                  className={`flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-12 text-center transition-all ${
                    isDragging
                      ? 'border-emerald-500 bg-emerald-50/70'
                      : 'border-slate-300 bg-slate-50/60 hover:border-emerald-400 hover:bg-emerald-50/30'
                  }`}
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".pdf,.txt,.md,application/pdf,text/plain"
                    className="hidden"
                    onChange={handleFileChange}
                  />
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-emerald-700 shadow-sm ring-1 ring-slate-200">
                    <FileText className="h-6 w-6" />
                  </div>
                  <p className="mt-4 text-sm font-semibold text-slate-900">
                    Drag &amp; drop a contract PDF, or <span className="text-emerald-700 underline decoration-emerald-300 underline-offset-2">browse files</span>
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    Accepted: `.pdf`, `.txt`, `.md` · Files never leave your device in Instant Engine mode
                  </p>
                </div>
              ) : (
                <form onSubmit={handlePasteSubmit} className="space-y-4">
                  <input
                    type="text"
                    value={customTitle}
                    onChange={(e) => setCustomTitle(e.target.value)}
                    placeholder="Optional document title (e.g., Apartment Lease Draft)"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 outline-none transition-colors placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-100"
                  />
                  <textarea
                    value={pasteText}
                    onChange={(e) => setPasteText(e.target.value)}
                    rows={8}
                    placeholder="Paste your lease, offer letter, freelance MSA, or NDA text here..."
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 p-4 font-mono text-xs leading-relaxed text-slate-800 outline-none transition-colors placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-100"
                  />
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="text-xs text-slate-500">
                      {pasteText.trim().length} characters
                      {pasteText.trim().length < 40 && pasteText.trim().length > 0
                        ? ' (paste at least 40 characters)'
                        : ''}
                    </span>
                    <button
                      type="submit"
                      disabled={pasteText.trim().length < 40}
                      className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-6 py-2.5 text-sm font-semibold text-white transition-all hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <Sparkles className="h-4 w-4 text-emerald-400" />
                      <span>Scan Contract</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </section>

        {/* How It Works Row */}
        <section className="mt-14 grid gap-4 md:grid-cols-3">
          {[
            {
              step: '01',
              title: 'Drop Any Document',
              desc: 'Upload a PDF lease, paste an offer letter, or click a sample contract for an instant live walkthrough.',
            },
            {
              step: '02',
              title: 'Inspect Highlighted Traps',
              desc: 'Every risky clause lights up in red, amber, or green with plain-English explanations and market standards.',
            },
            {
              step: '03',
              title: 'Counter & Compare v2',
              desc: 'Draft a tailored negotiation email in 1 click, copy redlines, and re-scan revised drafts to track your score jump.',
            },
          ].map((item) => (
            <div
              key={item.step}
              className="rounded-2xl border border-slate-200/70 bg-white/75 p-5 backdrop-blur-xs"
            >
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-bold text-emerald-700">{item.step}</span>
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
              </div>
              <h3 className="mt-2 text-sm font-bold text-slate-900">{item.title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">{item.desc}</p>
            </div>
          ))}
        </section>

        {/* Footer Disclaimer */}
        <footer className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6 text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <ShieldAlert className="h-4 w-4 text-slate-400" />
            <span>
              <strong>Disclaimer:</strong> ClauseGuard is for informational and educational
              purposes only and does not constitute legal advice.
            </span>
          </div>
          <span className="font-mono text-[11px] text-slate-400">Built for fast, fair signing</span>
        </footer>
      </main>
    </div>
  );
}
