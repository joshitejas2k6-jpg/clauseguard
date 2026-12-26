import { ComparisonResult, ContractAnalysis } from '../types';
import { analyzeContractInstant } from './analyzer';

function normalizeKey(title: string): string {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
}

export function compareContracts(v1: ContractAnalysis, v2Text: string): ComparisonResult {
  const v2 = analyzeContractInstant(v2Text, {
    title: `${v1.title} (v2)`,
    contractType: v1.contractType,
    counterpartyLabel: v1.counterpartyLabel,
  });

  const v1Risks = v1.findings.filter((f) => f.severity !== 'fair');
  const v2Risks = v2.findings.filter((f) => f.severity !== 'fair');

  const v1RiskKeys = new Set(v1Risks.map((f) => normalizeKey(f.title)));
  const v2RiskKeys = new Set(v2Risks.map((f) => normalizeKey(f.title)));
  const v1FairKeys = new Set(
    v1.findings.filter((f) => f.severity === 'fair').map((f) => normalizeKey(f.title))
  );

  const fixedFindings = v1Risks.filter((f) => !v2RiskKeys.has(normalizeKey(f.title)));
  const stillOpenFindings = v1Risks.filter((f) => v2RiskKeys.has(normalizeKey(f.title)));
  const newRiskFindings = v2Risks.filter((f) => !v1RiskKeys.has(normalizeKey(f.title)));
  const newFairFindings = v2.findings.filter(
    (f) => f.severity === 'fair' && !v1FairKeys.has(normalizeKey(f.title))
  );

  return {
    v1Score: v1.baseScore,
    v2Score: v2.baseScore,
    scoreDelta: v2.baseScore - v1.baseScore,
    fixedFindings,
    stillOpenFindings,
    newRiskFindings,
    newFairFindings,
  };
}
