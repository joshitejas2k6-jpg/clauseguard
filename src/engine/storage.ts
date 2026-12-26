import { AISettings, ContractAnalysis } from '../types';

const HISTORY_KEY = 'clauseguard_scan_history_v1';
const AI_SETTINGS_KEY = 'clauseguard_ai_settings_v1';
const MAX_HISTORY = 12;

export function loadHistory(): ContractAnalysis[] {
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveToHistory(analysis: ContractAnalysis): ContractAnalysis[] {
  const existing = loadHistory().filter((item) => item.id !== analysis.id);
  const next = [analysis, ...existing].slice(0, MAX_HISTORY);
  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota issues cleanly
  }
  return next;
}

export function removeFromHistory(id: string): ContractAnalysis[] {
  const next = loadHistory().filter((item) => item.id !== id);
  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(next));
  } catch {
    // Ignore
  }
  return next;
}

export function clearHistory() {
  try {
    localStorage.removeItem(HISTORY_KEY);
  } catch {
    // Ignore
  }
}

export function loadAISettings(): AISettings {
  try {
    const raw = localStorage.getItem(AI_SETTINGS_KEY);
    if (!raw) return { provider: 'none', apiKey: '', model: '' };
    const parsed = JSON.parse(raw);
    return {
      provider: parsed.provider === 'gemini' || parsed.provider === 'openai' ? parsed.provider : 'none',
      apiKey: typeof parsed.apiKey === 'string' ? parsed.apiKey : '',
      model: typeof parsed.model === 'string' ? parsed.model : '',
    };
  } catch {
    return { provider: 'none', apiKey: '', model: '' };
  }
}

export function saveAISettings(settings: AISettings) {
  try {
    localStorage.setItem(AI_SETTINGS_KEY, JSON.stringify(settings));
  } catch {
    // Ignore
  }
}
