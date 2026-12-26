import { useState } from 'react';
import { Lock, Sparkles, X } from 'lucide-react';
import { AISettings } from '../types';

interface AISettingsModalProps {
  open: boolean;
  settings: AISettings;
  onSave: (settings: AISettings) => void;
  onClose: () => void;
}

export function AISettingsModal({ open, settings, onSave, onClose }: AISettingsModalProps) {
  const [provider, setProvider] = useState<AISettings['provider']>(settings.provider);
  const [apiKey, setApiKey] = useState(settings.apiKey);
  const [model, setModel] = useState(settings.model);

  if (!open) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      provider,
      apiKey: apiKey.trim(),
      model:
        model.trim() ||
        (provider === 'gemini' ? 'gemini-2.0-flash' : provider === 'openai' ? 'gpt-4o-mini' : ''),
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-slate-950/45 backdrop-blur-[2px]"
        onClick={onClose}
      />
      <form
        onSubmit={handleSave}
        className="animate-fade-up relative w-full max-w-md overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-50 text-amber-600 ring-1 ring-amber-200">
              <Sparkles className="h-4 w-4" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-slate-900">Analysis Engine Settings</h2>
              <p className="text-[11px] text-slate-500">Zero server setup required</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-900"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-4 p-5">
          <div className="space-y-2">
            {[
              {
                key: 'none' as const,
                title: 'Instant Built-In Engine (Default)',
                desc: '100% offline, deterministic, sub-second clause detection. Zero API key needed.',
              },
              {
                key: 'gemini' as const,
                title: 'Live AI — Google Gemini (BYOK)',
                desc: 'Uses your Gemini API key directly from the browser for arbitrary custom contracts.',
              },
              {
                key: 'openai' as const,
                title: 'Live AI — OpenAI GPT (BYOK)',
                desc: 'Uses your OpenAI API key directly from the browser for deep JSON clause extraction.',
              },
            ].map((opt) => (
              <label
                key={opt.key}
                className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3 transition-colors ${
                  provider === opt.key
                    ? 'border-emerald-400 bg-emerald-50/50'
                    : 'border-slate-200 hover:bg-slate-50'
                }`}
              >
                <input
                  type="radio"
                  name="provider"
                  checked={provider === opt.key}
                  onChange={() => {
                    setProvider(opt.key);
                    if (opt.key === 'gemini') setModel('gemini-2.0-flash');
                    if (opt.key === 'openai') setModel('gpt-4o-mini');
                  }}
                  className="mt-1 accent-emerald-600"
                />
                <div>
                  <div className="text-xs font-bold text-slate-900">{opt.title}</div>
                  <div className="mt-0.5 text-[11px] leading-relaxed text-slate-500">
                    {opt.desc}
                  </div>
                </div>
              </label>
            ))}
          </div>

          {provider !== 'none' && (
            <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-3.5">
              <div>
                <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  API Key
                </label>
                <input
                  type="password"
                  value={apiKey}
                  onChange={(e) => setApiKey(e.target.value)}
                  placeholder={provider === 'gemini' ? 'AIza...' : 'sk-...'}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 font-mono text-xs outline-none focus:border-emerald-500"
                />
              </div>
              <div>
                <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  Model
                </label>
                <input
                  type="text"
                  value={model}
                  onChange={(e) => setModel(e.target.value)}
                  placeholder={provider === 'gemini' ? 'gemini-2.0-flash' : 'gpt-4o-mini'}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 font-mono text-xs outline-none focus:border-emerald-500"
                />
              </div>
              <div className="flex items-start gap-1.5 text-[11px] text-slate-500">
                <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                <span>Your key is stored only in this browser&rsquo;s localStorage.</span>
              </div>
            </div>
          )}
        </div>

        <div className="flex items-center justify-end gap-2 border-t border-slate-200 bg-slate-50 px-5 py-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-slate-200 bg-white px-4 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="rounded-full bg-slate-900 px-5 py-1.5 text-xs font-semibold text-white hover:bg-slate-800"
          >
            Save Engine
          </button>
        </div>
      </form>
    </div>
  );
}
