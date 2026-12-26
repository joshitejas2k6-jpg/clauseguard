import { ContractAnalysis } from '../types';
import { getGradeFromScore } from './analyzer';

function triggerDownload(content: string, filename: string, mimeType: string) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function exportMarkdownReport(analysis: ContractAnalysis) {
  const grade = getGradeFromScore(analysis.currentScore);
  const high = analysis.findings.filter((f) => f.severity === 'high');
  const med = analysis.findings.filter((f) => f.severity === 'medium');
  const fair = analysis.findings.filter((f) => f.severity === 'fair');

  const section = (label: string, items: typeof analysis.findings) =>
    items.length === 0
      ? ''
      : `\n## ${label} (${items.length})\n\n` +
        items
          .map(
            (f) => `### ${f.resolved ? '[RESOLVED] ' : ''}${f.title}
- **Category:** ${f.category}
- **Excerpt:** "${f.quote}"
- **Plain English:** ${f.plainEnglish}
- **Why it matters:** ${f.whyItMatters}
- **Market Standard:** ${f.marketStandard}
- **Suggested Redline:** "${f.suggestedRedline}"
`
          )
          .join('\n');

  const md = `# ClauseGuard Review Report — ${analysis.title}

- **Counterparty:** ${analysis.counterpartyLabel}
- **Fairness Score:** ${analysis.currentScore}/100 (Grade ${grade.grade} — ${grade.label})
- **Estimated Exposure:** ${analysis.estimatedExposure}
- **Analyzed:** ${new Date(analysis.analyzedAt).toLocaleString()}

> *Disclaimer: Informational only — not legal advice.*

## Executive Summary
${analysis.summary}

${analysis.keyTakeaways.map((t) => `- ${t}`).join('\n')}
${section('High Risk Clauses', high)}
${section('Watch-Out Clauses', med)}
${section('Fair & Protective Clauses', fair)}
`;

  const slug = analysis.title.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  triggerDownload(md, `clauseguard-report-${slug}.md`, 'text/markdown;charset=utf-8');
}

export function exportJsonReport(analysis: ContractAnalysis) {
  const slug = analysis.title.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  triggerDownload(
    JSON.stringify(analysis, null, 2),
    `clauseguard-report-${slug}.json`,
    'application/json;charset=utf-8'
  );
}

export function downloadTextFile(text: string, filename: string) {
  triggerDownload(text, filename, 'text/plain;charset=utf-8');
}
