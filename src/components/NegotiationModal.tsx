import { useEffect, useMemo, useState } from 'react';
import { Check, Copy, Download, ExternalLink, Mail, X } from 'lucide-react';
import { generateNegotiationEmail, suggestUserRole } from '../engine/emailGenerator';
import { downloadTextFile } from '../engine/exporter';
import { ContractAnalysis, NegotiationTone, UserRole } from '../types';

interface NegotiationModalProps {
  open: boolean;
  analysis: ContractAnalysis;
  onClose: () => void;
  onNotify: (msg: string) => void;
}

const TONES: { key: NegotiationTone; label: string; desc: string }[] = [
  { key: 'collaborative', label: 'Collaborative', desc: 'Warm & win-win' },
  { key: 'firm', label: 'Firm', desc: 'Direct & professional' },
  { key: 'urgent', label: 'Urgent', desc: 'Hard boundary' },
];

const ROLES: UserRole[] = ['Tenant', 'Candidate', 'Freelancer', 'Client', 'Signer'];

export function NegotiationModal({
  open,
  analysis,
  onClose,
  onNotify,
}: NegotiationModalProps) {
  const actionableFindings = useMemo(
    () => analysis.findings.filter((f) => f.severity !== 'fair' && !f.resolved),
    [analysis.findings]
  );

  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [tone, setTone] = useState<NegotiationTone>('collaborative');
  const [role, setRole] = useState<UserRole>(() => suggestUserRole(analysis));
  const [senderName, setSenderName] = useState('');
  const [customSubject, setCustomSubject] = useState('');
  const [customBody, setCustomBody] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    const defaultHigh = actionableFindings
      .filter((f) => f.severity === 'high')
      .map((f) => f.id);
    setSelectedIds(
      defaultHigh.length > 0 ? defaultHigh : actionableFindings.slice(0, 3).map((f) => f.id)
    );
    setRole(suggestUserRole(analysis));
  }, [open, analysis, actionableFindings]);

  const selectedFindings = useMemo(
    () => actionableFindings.filter((f) => selectedIds.includes(f.id)),
    [actionableFindings, selectedIds]
  );

  useEffect(() => {
    if (!open) return;
    const generated = generateNegotiationEmail({
      analysis,
      selectedFindings,
      tone,
      role,
      senderName,
    });
    setCustomSubject(generated.subject);
    setCustomBody(generated.body);
  }, [open, analysis, selectedFindings, tone, role, senderName]);

  if (!open) return null;

  const toggleId = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleCopyAll = async () => {
    await navigator.clipboard.writeText(`Subject: ${customSubject}\n\n${customBody}`);
    setCopied(true);
    onNotify('Negotiation email copied to clipboard!');
    setTimeout(() => setCopied(false), 1800);
  };

  const handleOpenMailto = () => {
    const mailto = `mailto:?subject=${encodeURIComponent(customSubject)}&body=${encodeURIComponent(
      customBody
    )}`;
    window.open(mailto, '_blank');
  };

  const handleDownload = () => {
    downloadTextFile(
      `Subject: ${customSubject}\n\n${customBody}`,
      'clauseguard-negotiation-email.txt'
    );
    onNotify('Downloaded email draft (.txt)');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-slate-950/45 backdrop-blur-[2px]"
        onClick={onClose}
      />
      <div className="animate-fade-up relative flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 text-emerald-400">
              <Mail className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Negotiation Email Generator
              </h2>
              <p className="text-xs text-slate-500">
                Select clauses to push back on and customize tone — ready to send immediately.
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

        {/* Body */}
        <div className="pane-scroll grid flex-1 overflow-y-auto lg:grid-cols-12">
          {/* Left Controls */}
          <div className="space-y-5 border-b border-slate-200 bg-slate-50/70 p-5 lg:col-span-4 lg:border-b-0 lg:border-r">
            {/* Tone */}
            <div>
              <label className="text-[11px] font-bold uppercase tracking-[0.12em] text-slate-500">
                Tone
              </label>
              <div className="mt-2 grid grid-cols-3 gap-1.5">
                {TONES.map((t) => (
                  <button
                    key={t.key}
                    onClick={() => setTone(t.key)}
                    className={`rounded-xl border px-2 py-2 text-center transition-all ${
                      tone === t.key
                        ? 'border-slate-900 bg-slate-900 text-white shadow-xs'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    <div className="text-xs font-semibold">{t.label}</div>
                    <div
                      className={`mt-0.5 text-[10px] ${
                        tone === t.key ? 'text-slate-300' : 'text-slate-400'
                      }`}
                    >
                      {t.desc}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Role + Name */}
            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label className="text-[11px] font-bold uppercase tracking-[0.12em] text-slate-500">
                  Your Role
                </label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value as UserRole)}
                  className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-xs font-medium text-slate-800 outline-none focus:border-emerald-500"
                >
                  {ROLES.map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-[11px] font-bold uppercase tracking-[0.12em] text-slate-500">
                  Your Name
                </label>
                <input
                  type="text"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="Alex Rivera"
                  className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-xs text-slate-800 outline-none placeholder:text-slate-400 focus:border-emerald-500"
                />
              </div>
            </div>

            {/* Clause checkboxes */}
            <div>
              <div className="flex items-center justify-between">
                <label className="text-[11px] font-bold uppercase tracking-[0.12em] text-slate-500">
                  Clauses Included ({selectedIds.length}/{actionableFindings.length})
                </label>
                <button
                  onClick={() =>
                    setSelectedIds(
                      selectedIds.length === actionableFindings.length
                        ? []
                        : actionableFindings.map((f) => f.id)
                    )
                  }
                  className="text-[11px] font-semibold text-emerald-700 hover:underline"
                >
                  {selectedIds.length === actionableFindings.length ? 'Clear all' : 'Select all'}
                </button>
              </div>
              <div className="mt-2 max-h-60 space-y-1.5 overflow-y-auto pr-1">
                {actionableFindings.map((f) => {
                  const checked = selectedIds.includes(f.id);
                  return (
                    <label
                      key={f.id}
                      className={`flex cursor-pointer items-start gap-2 rounded-lg border p-2.5 text-xs transition-colors ${
                        checked
                          ? 'border-emerald-300 bg-emerald-50/70'
                          : 'border-slate-200 bg-white hover:bg-slate-50'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleId(f.id)}
                        className="mt-0.5 accent-emerald-600"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="truncate font-semibold text-slate-900">{f.title}</div>
                        <div className="mt-0.5 flex items-center gap-1.5 text-[10px]">
                          <span
                            className={`font-bold uppercase ${
                              f.severity === 'high' ? 'text-rose-600' : 'text-amber-700'
                            }`}
                          >
                            {f.severity === 'high' ? 'High Risk' : 'Watch Out'}
                          </span>
                          <span className="text-slate-400">· {f.category}</span>
                        </div>
                      </div>
                    </label>
                  );
                })}
                {actionableFindings.length === 0 && (
                  <p className="rounded-lg border border-dashed border-slate-300 p-3 text-center text-xs text-slate-500">
                    All risky clauses are marked fixed!
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Right Editable Preview */}
          <div className="flex flex-col p-5 lg:col-span-8">
            <div>
              <label className="text-[11px] font-bold uppercase tracking-[0.12em] text-slate-400">
                Subject Line
              </label>
              <input
                type="text"
                value={customSubject}
                onChange={(e) => setCustomSubject(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm font-semibold text-slate-900 outline-none focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-100"
              />
            </div>

            <div className="mt-4 flex flex-1 flex-col">
              <label className="text-[11px] font-bold uppercase tracking-[0.12em] text-slate-400">
                Email Body (editable)
              </label>
              <textarea
                value={customBody}
                onChange={(e) => setCustomBody(e.target.value)}
                rows={14}
                className="pane-scroll mt-1 flex-1 rounded-xl border border-slate-200 bg-slate-50 p-4 font-sans text-[13px] leading-relaxed text-slate-800 outline-none focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-100"
              />
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 bg-slate-50 px-6 py-3.5">
          <span className="text-xs text-slate-500">
            Review wording before sending · Not formal legal advice
          </span>
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={handleDownload}
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
            >
              <Download className="h-3.5 w-3.5" />
              Download .txt
            </button>
            <button
              onClick={handleOpenMailto}
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Open Mail App
            </button>
            <button
              onClick={handleCopyAll}
              className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-5 py-2 text-xs font-semibold text-white shadow-sm hover:bg-slate-800"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? 'Copied!' : 'Copy Email'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
