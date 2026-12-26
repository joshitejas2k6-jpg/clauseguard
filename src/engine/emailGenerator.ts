import {
  ClauseFinding,
  ContractAnalysis,
  NegotiationTone,
  UserRole,
} from '../types';

export function suggestUserRole(analysis: ContractAnalysis): UserRole {
  switch (analysis.contractType) {
    case 'lease':
      return 'Tenant';
    case 'employment':
      return 'Candidate';
    case 'freelance':
      return 'Freelancer';
    default:
      return 'Signer';
  }
}

export function generateNegotiationEmail(params: {
  analysis: ContractAnalysis;
  selectedFindings: ClauseFinding[];
  tone: NegotiationTone;
  role: UserRole;
  senderName: string;
}): { subject: string; body: string } {
  const { analysis, selectedFindings, tone, role, senderName } = params;
  const cleanName = senderName.trim() || '[Your Name]';

  const subjectPrefix =
    tone === 'urgent'
      ? 'Final Revisions Needed Before Signing'
      : tone === 'firm'
      ? 'Requested Amendments'
      : 'Quick Clarification & Suggested Edits';

  const subject = `${subjectPrefix} — ${analysis.title}`;

  const opening =
    tone === 'collaborative'
      ? `Thank you for sending over the ${analysis.title}. I’m really excited to move forward and want to get this signed quickly. After reviewing the draft carefully, there are ${selectedFindings.length} standard adjustment${selectedFindings.length === 1 ? '' : 's'} I’d love to align on so the agreement works smoothly for both sides:`
      : tone === 'firm'
      ? `Thank you for providing the ${analysis.title}. Prior to execution, I need the following ${selectedFindings.length} clause${selectedFindings.length === 1 ? '' : 's'} updated to align with balanced market standards:`
      : `I’ve reviewed the ${analysis.title} and would like to finalize it promptly. However, I cannot sign the current draft until the following ${selectedFindings.length} critical item${selectedFindings.length === 1 ? '' : 's'} are revised:`;

  const items = selectedFindings
    .map((f, idx) => {
      const shortQuote =
        f.quote.length > 150 ? `${f.quote.slice(0, 147).trim()}...` : f.quote;
      return `${idx + 1}. ${f.title} (${f.category})
   Current wording: "${shortQuote}"
   Why it matters: ${f.plainEnglish}
   Proposed revision: "${f.suggestedRedline}"`;
    })
    .join('\n\n');

  const closing =
    tone === 'collaborative'
      ? `Once we incorporate these updates, I’m ready to sign right away. Happy to jump on a quick 10-minute call if that’s easier!\n\nBest regards,\n${cleanName}\n(${role})`
      : tone === 'firm'
      ? `Please send over an updated draft reflecting these revisions, and I will review and sign promptly.\n\nSincerely,\n${cleanName}\n(${role})`
      : `Please let me know by end of business tomorrow whether you can accept these revisions so we can finalize the agreement.\n\nRegards,\n${cleanName}\n(${role})`;

  const body = `Hi ${analysis.counterpartyLabel} team,\n\n${opening}\n\n${items}\n\n${closing}`;

  return { subject, body };
}
