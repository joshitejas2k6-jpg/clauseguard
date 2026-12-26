import {
  AISettings,
  ClauseFinding,
  ContractAnalysis,
  ContractType,
  Severity,
} from '../types';

interface ClauseRule {
  id: string;
  title: string;
  category: string;
  severity: Severity;
  scoreImpact: number;
  /** Only trigger if none of these safe-context phrases appear in the matched paragraph */
  safeGuard?: RegExp;
  pattern: RegExp;
  plainEnglish: string;
  whyItMatters: string;
  marketStandard: string;
  suggestedRedline: string;
  exposureHint?: string;
  quickAnswers?: { q: string; a: string }[];
  types?: ContractType[];
}

const CLAUSE_RULES: ClauseRule[] = [
  // ======================== HIGH RISK ========================
  {
    id: 'auto-renewal-hike',
    title: 'Sneaky Auto-Renewal & Rent Hike',
    category: 'Renewal & Pricing',
    severity: 'high',
    scoreImpact: 14,
    pattern:
      /automatically renew[^.\n]*(?:twelve|12|additional|rate increased|up to\s+\d+%|sole discretion)[^.\n]*\./i,
    safeGuard: /month-to-month at the current rate|will send a written renewal reminder/i,
    plainEnglish:
      'If you forget to mail certified notice 90 days early, your lease automatically locks you in for another full year—with up to a 12% rent increase.',
    whyItMatters:
      'Certified mail deadlines are easy to miss. On a $2,150 lease, a 12% jump costs an extra ~$3,096/year with zero consent.',
    marketStandard:
      '30–60 days standard written/email notice, or automatic conversion to month-to-month with advance landlord reminders.',
    suggestedRedline:
      'Sixty (60) days before expiration, Landlord will send a written renewal reminder. If neither party signs a new lease, the tenancy converts to month-to-month at the current rate with thirty (30) days’ written notice to vacate.',
    exposureHint: '+$3,096 / yr potential hike',
    quickAnswers: [
      {
        q: 'Is a 90-day certified mail trap legal?',
        a: 'In many states auto-renewal clauses are enforceable only if the landlord sends a statutory reminder first. Still, asking to remove certified mail and switch to month-to-month is the safest move.',
      },
      {
        q: 'What should I ask to change?',
        a: 'Shorten notice to 30 days by email, remove automatic rent hikes without written signature, and default to month-to-month.',
      },
    ],
  },
  {
    id: 'deposit-normal-wear',
    title: 'Unfair Security Deposit Withholding',
    category: 'Security Deposit',
    severity: 'high',
    scoreImpact: 14,
    pattern:
      /(?:retain any portion|security deposit)[^.\n]*(?:normal wear and tear|without itemized receipts|solely by landlord)[^.\n]*\./i,
    safeGuard: /minus itemized deductions for damages beyond normal wear and tear/i,
    plainEnglish:
      'The landlord claims the right to keep your entire $4,300 deposit for everyday aging (paint, carpet, cleaning) without showing a single receipt.',
    whyItMatters:
      'In almost every jurisdiction, landlords legally cannot charge tenants for normal wear and tear—and 90 days is far too long to wait for your money.',
    marketStandard:
      '1× monthly rent deposit returned within 14–30 days with an itemized list and receipts; normal wear and tear excluded.',
    suggestedRedline:
      'Security deposit equals one (1) month’s rent. Within thirty (30) days of move-out, Landlord shall return the full deposit minus itemized deductions for damages beyond normal wear and tear, accompanied by receipts.',
    exposureHint: 'Up to $4,300 at risk',
    quickAnswers: [
      {
        q: 'Can they actually deduct normal wear and tear?',
        a: 'Usually no—standard tenant protection laws override clauses charging for ordinary aging. Still, get it removed in writing to avoid fighting in small claims court.',
      },
      {
        q: 'How do I protect myself at move-in?',
        a: 'Take timestamped photos and video of every room, wall, and appliance before moving furniture in and email them to the landlord.',
      },
    ],
  },
  {
    id: 'entry-no-notice',
    title: 'Unannounced Entry Without Notice',
    category: 'Privacy & Access',
    severity: 'high',
    scoreImpact: 12,
    pattern:
      /(?:enter the premises|landlord[^.\n]*enter)[^.\n]*(?:at any time|without prior notice|without tenant's consent)[^.\n]*\./i,
    safeGuard: /at least twenty-four|24\)? hours['’]?\s*prior/i,
    plainEnglish:
      'The landlord, contractors, or strangers touring the unit can walk into your home anytime—day or night—with zero warning.',
    whyItMatters:
      'Eliminates basic privacy and safety, and may violate state landlord-tenant quiet enjoyment statutes.',
    marketStandard:
      'Minimum 24–48 hours’ written notice during reasonable daytime hours, except genuine emergencies (fire, burst pipe).',
    suggestedRedline:
      'Except in genuine emergencies, Landlord shall provide at least twenty-four (24) hours’ prior written notice before entering the premises, and non-emergency entry shall occur during reasonable daytime hours.',
    exposureHint: 'Severe privacy loss',
  },
  {
    id: 'repair-shifting',
    title: 'Major Structural Repairs Shifted to Tenant',
    category: 'Maintenance',
    severity: 'high',
    scoreImpact: 13,
    pattern:
      /(?:solely responsible for all interior and exterior repairs|plumbing, electrical, hvac replacement|appliance failures exceeding)[^.\n]*\./i,
    safeGuard: /landlord shall promptly maintain all structural/i,
    plainEnglish:
      'If the heater dies, a pipe bursts, or the roof leaks—even from old age—this clause makes you pay for it.',
    whyItMatters:
      'Replacing an HVAC unit or fixing plumbing easily costs $3,000–$10,000 for property you do not own.',
    marketStandard:
      'Landlord maintains structure, plumbing, electrical, HVAC, and supplied appliances; tenant covers only damage they cause.',
    suggestedRedline:
      'Landlord shall promptly maintain all structural components, plumbing, electrical systems, HVAC, and supplied appliances at Landlord’s expense. Tenant is responsible only for damage caused by Tenant’s negligence or misuse.',
    exposureHint: '$3,000–$10,000+ risk',
  },
  {
    id: 'early-termination-penalty',
    title: 'Excessive Early Termination Penalty',
    category: 'Termination',
    severity: 'high',
    scoreImpact: 11,
    pattern:
      /(?:early termination penalty equal to four|remain liable for full remaining rent until landlord re-lets)[^.\n]*\./i,
    safeGuard: /flat early termination fee of two|obligation ends immediately once a replacement/i,
    plainEnglish:
      'Leaving early costs you an immediate $8,600 fee PLUS ongoing rent until the landlord gets around to finding someone else.',
    whyItMatters:
      'Double-dipping: charging both a huge flat penalty AND continuing rent is wildly one-sided.',
    marketStandard:
      'Either a capped 1–2 month buyout fee OR duty to mitigate (landlord must actively re-let; your obligation stops on re-rental).',
    suggestedRedline:
      'If Tenant terminates early, Tenant may pay a flat early termination fee of two (2) months’ rent OR allow Landlord to re-let the unit, and Tenant’s obligation ends immediately once a replacement tenant begins paying rent.',
    exposureHint: '$8,600+ penalty',
  },
  {
    id: 'unilateral-modification',
    title: 'Unilateral Mid-Term Rule & Fee Changes',
    category: 'Modifications',
    severity: 'high',
    scoreImpact: 10,
    pattern:
      /(?:reserves the right to modify|add mandatory amenity fees|modify bonus structures)[^.\n]*(?:at any time|without prior employee consent|seven \(7\) days)[^.\n]*\./i,
    safeGuard: /mutual written agreement/i,
    plainEnglish:
      'The other party can rewrite the rules, add new fees, or cut policies at any time—and if you stay, you are stuck agreeing.',
    whyItMatters:
      'Turns a fixed contract into a moving target where all leverage stays on one side.',
    marketStandard:
      'Material contract terms require mutual written consent from both parties before taking effect.',
    suggestedRedline:
      'Material terms, fees, and core policies may not be changed mid-term without mutual written agreement signed by both parties.',
    exposureHint: 'Unbounded fee risk',
  },
  {
    id: 'unlimited-indemnity',
    title: 'One-Sided Unlimited Liability & Indemnity',
    category: 'Liability',
    severity: 'high',
    scoreImpact: 14,
    pattern:
      /(?:unlimited liability|indemnify, defend, and hold harmless[^.\n]*(?:own negligence|no liability cap|indirect damages))[^.\n]*\./i,
    safeGuard: /responsible for its own negligence|liability is limited to/i,
    plainEnglish:
      'You agree to pay for lawsuits, losses, and unlimited damages—even if the other side caused the problem or made a mistake.',
    whyItMatters:
      'Uncapped liability can wipe out personal savings or exceed the entire value of the contract by 100×.',
    marketStandard:
      'Each party covers its own negligence, indirect damages are excluded, and total liability is capped at fees paid (or 12 months of fees).',
    suggestedRedline:
      'Each party is responsible for its own negligence. Neither party is liable for indirect or consequential damages, and total liability shall not exceed the total fees paid under this Agreement in the preceding twelve (12) months.',
    exposureHint: 'Uncapped financial risk',
  },
  {
    id: 'mandatory-arbitration',
    title: 'Forced Arbitration & Class Action Waiver',
    category: 'Dispute Resolution',
    severity: 'medium',
    scoreImpact: 7,
    pattern:
      /(?:mandatory binding arbitration|binding private arbitration)[^.\n]*(?:waiv(?:e|es|ing)[^.\n]*(?:jury trial|trial by jury|class action))[^.\n]*\./i,
    plainEnglish:
      'If something goes seriously wrong, you give up your right to go to court, have a jury, or join forces with other wronged people.',
    whyItMatters:
      'Private arbitration chosen by the stronger party is often private, expensive, and statistically less favorable to individuals.',
    marketStandard:
      'Mutual arbitration through a neutral body (AAA/JAMS) with small-claims court preserved, or standard local court jurisdiction.',
    suggestedRedline:
      'Either party may bring eligible claims in small-claims court. Other disputes shall be resolved in a mutually agreed neutral forum with equal selection rights for any mediator or arbitrator.',
    exposureHint: 'Loss of court rights',
  },
  {
    id: 'ip-side-projects',
    title: 'Overbroad IP Capture (Includes Side Projects)',
    category: 'Intellectual Property',
    severity: 'high',
    scoreImpact: 16,
    pattern:
      /(?:assigns exclusively to the company all right[^.\n]*(?:side projects|personal time|open-source|without exception))[^.\n]*\./i,
    plainEnglish:
      'The company claims ownership over EVERY app, code repo, open-source project, or idea you build on weekends—even on your own laptop.',
    whyItMatters:
      'Kills your ability to maintain side projects, contribute to open source, or protect work created before joining.',
    marketStandard:
      'Explicit carve-out for prior inventions and unrelated off-hours work created with your own equipment (required by law in CA, WA, IL, etc.).',
    suggestedRedline:
      'IP assignment excludes (a) prior inventions listed on Schedule A and (b) any work developed entirely on Employee’s own time using personal equipment that does not relate to Company’s active business.',
    exposureHint: 'Personal IP forfeiture',
  },
  {
    id: 'non-compete-global',
    title: 'Broad Post-Term Non-Compete / Restriction',
    category: 'Non-Compete',
    severity: 'high',
    scoreImpact: 15,
    pattern:
      /(?:twenty-four \(24\) months|18\)? months|two \(2\) years)[^.\n]*(?:shall not directly or indirectly work|not accept projects from any competitor)[^.\n]*\./i,
    plainEnglish:
      'After leaving, you are barred from working for or freelancing with almost any company in the same broad industry for 1.5–2 years.',
    whyItMatters:
      'Can effectively sideline your entire career or block future clients for years—even if they fire you.',
    marketStandard:
      'No post-employment non-compete (or narrowly limited to specific active clients for 6–12 months with no broad industry ban).',
    suggestedRedline:
      'Remove the broad non-compete clause. Replace with a targeted confidentiality obligation and, if required, a 6-month non-solicitation limited strictly to active accounts worked on directly.',
    exposureHint: 'Career / income block',
  },
  {
    id: 'unlimited-revisions',
    title: 'Unlimited Revisions & Scope Creep Trap',
    category: 'Scope of Work',
    severity: 'high',
    scoreImpact: 12,
    pattern:
      /(?:unlimited revisions|no cap on revision rounds|complete subjective satisfaction)[^.\n]*\./i,
    plainEnglish:
      'The client can ask you to redesign the entire project over and over forever without paying a single extra dollar.',
    whyItMatters:
      'A fixed $18,000 project quickly becomes half the hourly rate if "done" depends on subjective feelings.',
    marketStandard:
      '2–3 structured revision rounds included per milestone; extra changes billed via written change order at an agreed hourly rate.',
    suggestedRedline:
      'Fee includes up to two (2) consolidated rounds of revisions per milestone. Additional revisions or scope changes require a written Change Order billed at Contractor’s standard hourly rate.',
    exposureHint: '2×–3× unpaid hours',
  },
  {
    id: 'net-90-payment',
    title: 'Net-90 Delayed & Withholdable Payment',
    category: 'Payment Terms',
    severity: 'high',
    scoreImpact: 13,
    pattern:
      /(?:payable net-90|net-60|withhold or delay payment indefinitely)[^.\n]*\./i,
    plainEnglish:
      'You wait 3+ months to get paid—and the client can freeze your invoice indefinitely over tiny subjective preferences.',
    whyItMatters:
      'Creates severe cash-flow stress and eliminates leverage once your work is already delivered.',
    marketStandard:
      'Net-15 or Net-30 payment on invoice date, 1.5%/month late fee, and no withholding of undisputed amounts.',
    suggestedRedline:
      'Undisputed invoices are payable Net-15 (fifteen days) from invoice date. Late balances accrue 1.5% monthly interest. Client may not withhold payment for subjective preference changes outside agreed acceptance criteria.',
    exposureHint: '90+ day cash-flow gap',
  },
  {
    id: 'ip-before-payment',
    title: 'IP Transfers Before Full Payment',
    category: 'Intellectual Property',
    severity: 'high',
    scoreImpact: 14,
    pattern:
      /(?:become the sole and exclusive property of client immediately upon creation|even prior to receipt of payment)[^.\n]*\./i,
    plainEnglish:
      'The client owns all your source code, reusable libraries, and drafts the instant you type them—even if they never pay you.',
    whyItMatters:
      'Strips away your #1 leverage for getting paid and prevents reusing your own general code templates on future client work.',
    marketStandard:
      'Ownership of final deliverables transfers strictly upon payment in full; contractor retains rights to pre-existing/reusable tools.',
    suggestedRedline:
      'Intellectual property rights in final deliverables transfer to Client strictly upon receipt of full payment for the applicable milestone. Contractor retains ownership of pre-existing tools, boilerplate, and reusable libraries.',
    exposureHint: 'Loss of payment leverage',
  },
  {
    id: 'no-kill-fee',
    title: 'No Kill Fee on Sudden Cancellation',
    category: 'Termination',
    severity: 'high',
    scoreImpact: 11,
    pattern:
      /(?:terminate this agreement at any time for convenience[^.\n]*(?:without any kill fee|no obligation to pay))[^.\n]*\./i,
    plainEnglish:
      'The client can cancel with 24 hours’ notice and pay $0 for all the work you completed since your last milestone.',
    whyItMatters:
      'If you are 90% through a $6,000 sprint, you walk away with nothing and an empty calendar.',
    marketStandard:
      '14–30 days’ written notice, payment for all work completed to date, plus a 15%–25% kill fee on remaining booked value.',
    suggestedRedline:
      'Either party may terminate for convenience with fourteen (14) days’ written notice. Client shall pay for all work performed through the termination date plus a kill fee equal to 20% of the remaining unbilled milestone value.',
    exposureHint: 'Up to 1 milestone lost',
  },

  // ======================== MEDIUM / WATCH OUT ========================
  {
    id: 'sublet-guest-restriction',
    title: 'Strict 3-Day Guest & Sublet Ban',
    category: 'Occupancy Rules',
    severity: 'medium',
    scoreImpact: 6,
    pattern:
      /(?:overnight guest for more than three \(3\) consecutive days|which may be withheld for any reason)[^.\n]*\./i,
    safeGuard: /fourteen \(14\) consecutive days|shall not be unreasonably withheld/i,
    plainEnglish:
      'Having family or a partner visit for 4 nights technically violates your lease, and the landlord can reject sublets arbitrarily.',
    whyItMatters:
      'Could trigger lease-violation warnings or prevent you from subletting if you travel or relocate.',
    marketStandard:
      '14 consecutive overnight guests allowed per month; subletting permitted with consent not unreasonably withheld.',
    suggestedRedline:
      'Tenant may host overnight guests for up to fourteen (14) consecutive days. Subletting is permitted with Landlord’s written consent, which shall not be unreasonably withheld.',
  },
  {
    id: 'resignation-pto-forfeit',
    title: '60-Day Notice or Forfeit Accrued PTO',
    category: 'Termination',
    severity: 'medium',
    scoreImpact: 8,
    pattern:
      /(?:sixty \(60\) days['’]?\s*written advance notice|forfeit accrued unused paid time off)[^.\n]*\./i,
    plainEnglish:
      'Employment is "at-will" for the company (they can fire you instantly), yet you must give 60 days’ notice or lose earned vacation payout.',
    whyItMatters:
      'Most future employers expect you to start within 2–3 weeks; losing accrued PTO can cost thousands.',
    marketStandard:
      'Symmetric 2 weeks’ courtesy notice; accrued PTO paid out per state law without punitive forfeiture.',
    suggestedRedline:
      'Either party may give two (2) weeks’ customary notice upon termination. All accrued, unused paid time off shall be paid out in accordance with applicable law.',
    exposureHint: 'Earned PTO at risk',
  },
  {
    id: 'unpaid-overtime-exempt',
    title: 'Open-Ended Nights & Weekends Expectation',
    category: 'Work Hours',
    severity: 'medium',
    scoreImpact: 5,
    pattern:
      /(?:all hours necessary to meet company deadlines|including evenings and weekends, without additional overtime)[^.\n]*\./i,
    plainEnglish:
      'Flags an expectation of unbounded after-hours and weekend work with no extra pay or comp time.',
    whyItMatters:
      'While standard legally for exempt salaried roles, explicit "evenings and weekends" language signals potential crunch culture.',
    marketStandard:
      'Standard 40-hour core schedule with occasional deadline flexibility and comp days after heavy pushes.',
    suggestedRedline:
      'Clarify typical core working hours, on-call expectations (if any), and recovery/comp-time policy after major launches.',
  },
  {
    id: 'equity-missing-docs',
    title: 'Equity Terms Reference Unseen Documents',
    category: 'Compensation & Equity',
    severity: 'medium',
    scoreImpact: 7,
    pattern:
      /(?:options for \d+(?:\.\d+)?%[^.\n]*not yet provided|subject to board approval and standard company plan documents not yet provided)[^.\n]*\./i,
    plainEnglish:
      'The offer promises 0.15% stock options but does not show the strike price, total share count, or acceleration rules.',
    whyItMatters:
      'Without the option plan, 409A valuation, and preferred share count, you cannot tell what your equity is actually worth.',
    marketStandard:
      'Specify exact share count, current 409A strike price, post-termination exercise window (ideally longer than 90 days), and change-of-control terms.',
    suggestedRedline:
      'Provide the Equity Incentive Plan, total fully diluted share count, current 409A strike price, and post-termination exercise window before signing.',
  },
  {
    id: 'portfolio-gag',
    title: 'Portfolio Ban + Name/Likeness Publicity Grant',
    category: 'Portfolio & Rights',
    severity: 'medium',
    scoreImpact: 6,
    pattern:
      /(?:perpetual rights to use contractor['’]s name|may not display screenshots of the completed project in any personal portfolio)[^.\n]*\./i,
    plainEnglish:
      'The client gets to use your name forever in marketing, while banning you from showing the work you made in your own portfolio.',
    whyItMatters:
      'Hurts your ability to win future clients using your best case studies.',
    marketStandard:
      'Mutual promotional rights after public launch, allowing contractors to showcase non-confidential finished work.',
    suggestedRedline:
      'Following public launch, Contractor may display finished, non-confidential screenshots and project credits in personal portfolios and case studies.',
  },
  {
    id: 'confidentiality-perpetual',
    title: 'Perpetual Confidentiality Duration',
    category: 'Confidentiality',
    severity: 'medium',
    scoreImpact: 5,
    pattern:
      /(?:strict confidentiality regarding all business information in perpetuity)[^.\n]*\./i,
    plainEnglish:
      'You are bound to keep general business info secret forever—long after it stops being sensitive.',
    whyItMatters:
      'Trade secrets legitimately last forever, but ordinary business info should expire after 2–5 years.',
    marketStandard:
      '3–5 years for general confidential information; trade secrets protected for as long as they remain trade secrets.',
    suggestedRedline:
      'Confidentiality obligations apply for three (3) years following termination, except for genuine trade secrets which remain protected while legally qualified as such.',
  },
  {
    id: 'governing-law-generic',
    title: 'Out-of-State Governing Law (Delaware)',
    category: 'Dispute Resolution',
    severity: 'medium',
    scoreImpact: 3,
    pattern: /(?:governed by the laws of the state of delaware)[^.\n]*\./i,
    plainEnglish:
      'Disputes are governed under Delaware law, which is standard for corporations but may require hiring Delaware counsel if litigated.',
    whyItMatters:
      'Normally fine when paired with informal negotiation first, though local venue is easier for small contractors.',
    marketStandard:
      'Acceptable for B2B contracts if informal negotiation or remote arbitration is included.',
    suggestedRedline:
      'Keep Delaware law if required, and add that informal resolution and mediation may be conducted remotely by video conference.',
  },
  // Fallback generic trap detectors for user-pasted contracts
  {
    id: 'generic-auto-renew',
    title: 'Automatic Renewal Clause Detected',
    category: 'Renewal & Pricing',
    severity: 'medium',
    scoreImpact: 7,
    pattern: /(?:shall automatically renew|auto-renew|evergreen renewal)[^.\n]*\./i,
    plainEnglish:
      'This agreement renews automatically unless you actively send cancellation notice before the deadline.',
    whyItMatters:
      'Missing the opt-out window can lock you into an unwanted extra term or higher fee.',
    marketStandard:
      'Require advance written reminder prior to renewal, or switch to month-to-month after initial term.',
    suggestedRedline:
      'Provide a written reminder at least thirty (30) days before renewal; absent explicit written renewal, the Agreement ends or converts to month-to-month.',
  },
  {
    id: 'generic-sole-discretion',
    title: 'Sole-Discretion Unilateral Power',
    category: 'Control & Balance',
    severity: 'medium',
    scoreImpact: 5,
    pattern: /(?:at (?:its|landlord['’]?s|client['’]?s|company['’]?s) sole discretion)[^.\n]*\./i,
    plainEnglish:
      'Gives the other party unilateral decision-making power without needing to be reasonable.',
    whyItMatters:
      'Leaves little recourse if decisions feel unfair or arbitrary.',
    marketStandard:
      'Replace "sole discretion" with "reasonable discretion" or mutual consent.',
    suggestedRedline:
      'Replace "sole discretion" with "reasonable discretion, not to be unreasonably withheld, conditioned, or delayed."',
  },

  // ======================== FAIR / PROTECTIVE ========================
  {
    id: 'fair-grace-period',
    title: '5-Day Rent Grace Period',
    category: 'Fair Protection',
    severity: 'fair',
    scoreImpact: 0,
    pattern: /(?:five \(5\) day grace period before assessing a late fee of \$50)[^.\n]*\./i,
    plainEnglish:
      'You get a 5-day buffer after the 1st of the month before a modest, flat $50 late fee applies.',
    whyItMatters:
      'Protects against accidental bank-transfer delays without imposing harsh daily compounding penalties.',
    marketStandard: '3–5 day grace period and capped flat late fee (typically 3–5% of rent).',
    suggestedRedline: 'No change needed — this clause is balanced and tenant-friendly.',
  },
  {
    id: 'fair-quiet-enjoyment',
    title: 'Peaceful Enjoyment Protected',
    category: 'Fair Protection',
    severity: 'fair',
    scoreImpact: 0,
    pattern: /(?:peaceful enjoyment of the premises)[^.\n]*\./i,
    plainEnglish:
      'Confirms your basic right to live quietly in your home without unreasonable interference.',
    whyItMatters:
      'Pairs well with strict 24-hour entry notice requirements.',
    marketStandard: 'Standard protective covenant in balanced residential leases.',
    suggestedRedline: 'No change needed — keep this clause.',
  },
  {
    id: 'fair-deposit-cap',
    title: '1-Month Deposit & Itemized 30-Day Return',
    category: 'Fair Protection',
    severity: 'fair',
    scoreImpact: 0,
    pattern:
      /(?:security deposit equal to one month['’]s rent|minus itemized deductions for damages beyond normal wear and tear)[^.\n]*\./i,
    plainEnglish:
      'Caps the deposit at 1 month’s rent and guarantees itemized receipts with normal wear and tear protected.',
    whyItMatters:
      'Major upgrade over open-ended withholding language.',
    marketStandard: '1× monthly rent returned in 14–30 days with receipts.',
    suggestedRedline: 'No change needed — strong tenant protection.',
  },
  {
    id: 'fair-24h-notice',
    title: '24-Hour Advance Entry Notice',
    category: 'Fair Protection',
    severity: 'fair',
    scoreImpact: 0,
    pattern:
      /(?:at least twenty-four \(24\) hours['’]?\s*prior written notice before entering)[^.\n]*\./i,
    plainEnglish:
      'Requires written notice 24 hours ahead during daytime hours before non-emergency entry.',
    whyItMatters:
      'Safeguards your privacy and aligns with tenant protection statutes.',
    marketStandard: '24–48 hours written notice for non-emergencies.',
    suggestedRedline: 'No change needed — balanced privacy protection.',
  },
  {
    id: 'fair-month-to-month',
    title: 'Safe Month-to-Month Conversion',
    category: 'Fair Protection',
    severity: 'fair',
    scoreImpact: 0,
    pattern:
      /(?:converts to month-to-month at the current rate with thirty \(30\) days['’]?\s*written notice)[^.\n]*\./i,
    plainEnglish:
      'After the initial year, you automatically move to a flexible month-to-month lease with no surprise hike.',
    whyItMatters:
      'Prevents being accidentally trapped for another 12 months.',
    marketStandard: 'Advance renewal reminder + month-to-month fallback.',
    suggestedRedline: 'No change needed — excellent tenant protection.',
  },
  {
    id: 'fair-landlord-repairs',
    title: 'Landlord Covers Major Repairs',
    category: 'Fair Protection',
    severity: 'fair',
    scoreImpact: 0,
    pattern:
      /(?:landlord shall promptly maintain all structural components, plumbing, electrical systems, hvac)[^.\n]*\./i,
    plainEnglish:
      'The landlord pays for structural, plumbing, electrical, HVAC, and supplied appliance upkeep.',
    whyItMatters:
      'Protects you from thousands of dollars in property maintenance bills you should never own.',
    marketStandard: 'Landlord handles capital & system repairs; tenant handles misuse.',
    suggestedRedline: 'No change needed — fair allocation.',
  },
  {
    id: 'fair-mutual-modification',
    title: 'Mutual Consent Required for Changes',
    category: 'Fair Protection',
    severity: 'fair',
    scoreImpact: 0,
    pattern:
      /(?:material lease terms may not be changed mid-term without mutual written agreement)[^.\n]*\./i,
    plainEnglish:
      'Neither side can sneak in new fees or rule changes mid-lease without both signatures.',
    whyItMatters:
      'Locks in predictability for the entire lease term.',
    marketStandard: 'Gold standard for bilateral fairness.',
    suggestedRedline: 'No change needed — keep this clause.',
  },
  {
    id: 'fair-mutual-liability',
    title: 'Balanced Fault-Based Liability',
    category: 'Fair Protection',
    severity: 'fair',
    scoreImpact: 0,
    pattern: /(?:each party is responsible for its own negligence)[^.\n]*\./i,
    plainEnglish:
      'You are only responsible for damage you actually cause—never the landlord’s own mistakes.',
    whyItMatters:
      'Eliminates catastrophic uncapped liability.',
    marketStandard: 'Fair reciprocal liability baseline.',
    suggestedRedline: 'No change needed — fair baseline.',
  },
  {
    id: 'fair-benefits',
    title: 'Strong Day-One Health & PTO Benefits',
    category: 'Fair Protection',
    severity: 'fair',
    scoreImpact: 0,
    pattern:
      /(?:covering 90% of individual premiums, along with twenty \(20\) days of paid vacation)[^.\n]*\./i,
    plainEnglish:
      'Comprehensive healthcare starting Day 1 with 90% employer coverage and 20 days of paid vacation.',
    whyItMatters:
      'Above-average compensation perks worth factoring into total offer value.',
    marketStandard: '75–85% premium coverage and 15–20 days PTO.',
    suggestedRedline: 'No change needed — competitive perk.',
  },
  {
    id: 'fair-expenses',
    title: '30-Day Expense Reimbursement',
    category: 'Fair Protection',
    severity: 'fair',
    scoreImpact: 0,
    pattern: /(?:expenses will be reimbursed within thirty \(30\) days)[^.\n]*\./i,
    plainEnglish:
      'Clear 30-day repayment window for approved travel and software expenses.',
    whyItMatters:
      'Protects you from floating company expenses on your personal card indefinitely.',
    marketStandard: 'Reimbursement within 15–30 days of submission.',
    suggestedRedline: 'No change needed — clear and fair.',
  },
  {
    id: 'fair-whistleblower',
    title: 'Protected Whistleblower & Wage Rights',
    category: 'Fair Protection',
    severity: 'fair',
    scoreImpact: 0,
    pattern:
      /(?:legally protected rights to report unlawful conduct or discuss wages)[^.\n]*\./i,
    plainEnglish:
      'Explicitly preserves your legal right to discuss pay and report illegal conduct despite confidentiality rules.',
    whyItMatters:
      'Shows legal awareness of employee statutory protections.',
    marketStandard: 'Required under modern labor guidance (NLRA/SEC).',
    suggestedRedline: 'No change needed — strong carve-out.',
  },
  {
    id: 'fair-informal-resolution',
    title: 'Good-Faith Informal Resolution Step',
    category: 'Fair Protection',
    severity: 'fair',
    scoreImpact: 0,
    pattern: /(?:attempt informal resolution for fourteen \(14\) days)[^.\n]*\./i,
    plainEnglish:
      'Both parties try talking out disagreements for 14 days before paying lawyers.',
    whyItMatters:
      'Saves time and money on minor misunderstandings.',
    marketStandard: '14–30 day good-faith negotiation window.',
    suggestedRedline: 'No change needed — good practice.',
  },
  {
    id: 'fair-comms',
    title: 'Reasonable 2-Day Response SLA',
    category: 'Fair Protection',
    severity: 'fair',
    scoreImpact: 0,
    pattern: /(?:respond to client slack messages and emails within two \(2\) business days)[^.\n]*\./i,
    plainEnglish:
      'Clear boundary: 2 business days to respond instead of expecting 24/7 availability.',
    whyItMatters:
      'Prevents burnout and respects deep-work focus blocks.',
    marketStandard: '1–2 business days for async freelance comms.',
    suggestedRedline: 'No change needed — healthy boundary.',
  },
  {
    id: 'fair-sublet-revised',
    title: '14-Day Guest & Fair Sublet Clause',
    category: 'Fair Protection',
    severity: 'fair',
    scoreImpact: 0,
    pattern:
      /(?:overnight guests for up to fourteen \(14\) consecutive days|consent, which shall not be unreasonably withheld)[^.\n]*\./i,
    plainEnglish:
      'Allows two-week guests and prevents arbitrary rejection of qualified subtenants.',
    whyItMatters:
      'Gives normal lifestyle flexibility during the lease.',
    marketStandard: '14 days guest allowance; reasonable sublet consent.',
    suggestedRedline: 'No change needed — fair policy.',
  },
];

export function detectContractType(text: string): ContractType {
  const lower = text.toLowerCase();
  if (/(lease|landlord|tenant|premises|security deposit|rent)/i.test(lower)) {
    return 'lease';
  }
  if (/(employment offer|base salary|vesting|exempt employee|resignation)/i.test(lower)) {
    return 'employment';
  }
  if (/(independent contractor|deliverables|milestone|kill fee|invoice|revisions)/i.test(lower)) {
    return 'freelance';
  }
  if (/(non-disclosure|mutual nda|confidential information)/i.test(lower)) {
    return 'nda';
  }
  return 'general';
}

export function detectCounterparty(text: string, type: ContractType): string {
  const match = text.match(
    /between\s+([A-Z][A-Za-z0-9\s&.,'-]{2,40}?(?:LLC|Inc\.?|Corp\.?|Group|Ltd\.?|Technologies|Properties))/
  );
  if (match) return match[1].trim();
  const offerMatch = text.match(
    /Dear\s+Candidate,\s+([A-Z][A-Za-z0-9\s&.,'-]{2,40}?(?:Inc\.?|LLC|Corp\.?|Technologies))/
  );
  if (offerMatch) return offerMatch[1].trim();
  switch (type) {
    case 'lease':
      return 'Landlord / Property Manager';
    case 'employment':
      return 'Hiring Company';
    case 'freelance':
      return 'Client Organization';
    default:
      return 'Counterparty';
  }
}

export function computeFairnessScore(findings: ClauseFinding[]): number {
  const rawDeductions = findings.reduce((sum, f) => {
    if (f.severity === 'fair' || f.resolved) return sum;
    return sum + f.scoreImpact;
  }, 0);

  const fairBonus = Math.min(
    10,
    findings.filter((f) => f.severity === 'fair').length * 2
  );

  // Diminishing curve keeps severe contracts realistically in the 25-48 range rather than negative 0
  const effectivePenalty =
    rawDeductions <= 45
      ? rawDeductions
      : 45 + (rawDeductions - 45) * 0.42;

  return Math.max(12, Math.min(98, Math.round(92 + fairBonus * 0.6 - effectivePenalty)));
}

export function getGradeFromScore(score: number): {
  grade: string;
  label: string;
  colorClass: string;
  bgClass: string;
  borderClass: string;
  stroke: string;
} {
  if (score >= 82) {
    return {
      grade: 'A',
      label: 'Balanced & Fair',
      colorClass: 'text-emerald-700',
      bgClass: 'bg-emerald-50',
      borderClass: 'border-emerald-200',
      stroke: '#059669',
    };
  }
  if (score >= 68) {
    return {
      grade: 'B',
      label: 'Mostly Fair',
      colorClass: 'text-teal-700',
      bgClass: 'bg-teal-50',
      borderClass: 'border-teal-200',
      stroke: '#0d9488',
    };
  }
  if (score >= 54) {
    return {
      grade: 'C',
      label: 'Negotiate First',
      colorClass: 'text-amber-700',
      bgClass: 'bg-amber-50',
      borderClass: 'border-amber-200',
      stroke: '#d97706',
    };
  }
  if (score >= 40) {
    return {
      grade: 'D',
      label: 'Risky — Revise',
      colorClass: 'text-orange-700',
      bgClass: 'bg-orange-50',
      borderClass: 'border-orange-200',
      stroke: '#ea580c',
    };
  }
  return {
    grade: 'F',
    label: 'High Risk Traps',
    colorClass: 'text-red-700',
    bgClass: 'bg-red-50',
    borderClass: 'border-red-200',
    stroke: '#dc2626',
  };
}

function estimateExposureSummary(findings: ClauseFinding[], type: ContractType): string {
  const highCount = findings.filter((f) => f.severity === 'high' && !f.resolved).length;
  if (highCount === 0) return 'Low financial exposure';
  if (type === 'lease') {
    const amount = highCount >= 5 ? '$12,000–$18,000+' : highCount >= 3 ? '$5,000–$10,000' : '$2,000–$4,500';
    return `${amount} potential risk`;
  }
  if (type === 'employment') {
    return highCount >= 3 ? 'High IP & career exposure' : 'Moderate offer risk';
  }
  if (type === 'freelance') {
    return highCount >= 3 ? 'Up to 100% fee + IP risk' : 'Moderate scope risk';
  }
  return `${highCount} high-severity clause${highCount > 1 ? 's' : ''}`;
}

function buildNonOverlappingFindings(text: string): ClauseFinding[] {
  const candidates: ClauseFinding[] = [];
  const usedIds = new Set<string>();

  for (const rule of CLAUSE_RULES) {
    const match = rule.pattern.exec(text);
    if (!match || match.index === undefined) continue;

    // Inspect surrounding paragraph so safeGuard accurately suppresses mitigated clauses
    const paraStart = Math.max(0, text.lastIndexOf('\n', match.index));
    const paraEndRaw = text.indexOf('\n', match.index + match[0].length);
    const paraEnd = paraEndRaw === -1 ? text.length : paraEndRaw;
    const paragraph = text.slice(paraStart, paraEnd);

    if (rule.safeGuard && rule.safeGuard.test(paragraph)) {
      continue;
    }

    if (usedIds.has(rule.id)) continue;
    usedIds.add(rule.id);

    candidates.push({
      id: `${rule.id}-${match.index}`,
      title: rule.title,
      category: rule.category,
      severity: rule.severity,
      quote: match[0].trim(),
      startIndex: match.index,
      endIndex: match.index + match[0].length,
      plainEnglish: rule.plainEnglish,
      whyItMatters: rule.whyItMatters,
      marketStandard: rule.marketStandard,
      suggestedRedline: rule.suggestedRedline,
      scoreImpact: rule.scoreImpact,
      exposureHint: rule.exposureHint,
      resolved: false,
      quickAnswers: rule.quickAnswers ?? [
        {
          q: 'Should I negotiate this before signing?',
          a:
            rule.severity === 'high'
              ? 'Yes — prioritize this clause before signing. Copy the suggested redline directly into your counter-offer email.'
              : rule.severity === 'medium'
              ? 'Worth asking calmly. Most reasonable counterparties accept balanced edits here.'
              : 'No action needed — this clause already favors balance and protection.',
        },
      ],
    });
  }

  // Sort by severity priority when deduplicating overlaps, then sort by document position
  const severityWeight = { high: 3, medium: 2, fair: 1 };
  const prioritized = [...candidates].sort(
    (a, b) =>
      severityWeight[b.severity] - severityWeight[a.severity] ||
      b.scoreImpact - a.scoreImpact ||
      b.quote.length - a.quote.length
  );

  const accepted: ClauseFinding[] = [];
  for (const item of prioritized) {
    const overlaps = accepted.some(
      (existing) =>
        item.startIndex < existing.endIndex && item.endIndex > existing.startIndex
    );
    if (!overlaps) accepted.push(item);
  }

  return accepted.sort((a, b) => a.startIndex - b.startIndex);
}

function buildSummaryAndTakeaways(
  findings: ClauseFinding[],
  score: number,
  type: ContractType
): { summary: string; keyTakeaways: string[] } {
  const high = findings.filter((f) => f.severity === 'high');
  const med = findings.filter((f) => f.severity === 'medium');
  const fair = findings.filter((f) => f.severity === 'fair');

  const docWord =
    type === 'lease'
      ? 'lease agreement'
      : type === 'employment'
      ? 'employment offer'
      : type === 'freelance'
      ? 'freelance contract'
      : 'document';

  const summary =
    high.length >= 4
      ? `This ${docWord} heavily favors the other party (${score}/100). We flagged ${high.length} high-risk traps and ${med.length} watch-outs that you should revise before signing.`
      : high.length >= 1
      ? `This ${docWord} contains ${high.length} high-risk clause${high.length > 1 ? 's' : ''} and ${med.length} item${med.length !== 1 ? 's' : ''} worth clarifying before you sign.`
      : `This ${docWord} looks unusually balanced (${score}/100) with ${fair.length} protective clauses identified and ${med.length} minor watch-out${med.length !== 1 ? 's' : ''}.`;

  const takeaways: string[] = [];
  if (high.length > 0) {
    takeaways.push(`Prioritize revising: ${high.slice(0, 3).map((f) => f.title).join(', ')}.`);
  }
  if (med.length > 0) {
    takeaways.push(`${med.length} medium-risk clause${med.length > 1 ? 's' : ''} need clarification or caps.`);
  }
  if (fair.length > 0) {
    takeaways.push(`${fair.length} clause${fair.length > 1 ? 's' : ''} already protect you and can stay untouched.`);
  }
  if (takeaways.length === 0) {
    takeaways.push('No major red-flag patterns matched; consider enabling Live AI Mode for deep custom review.');
  }

  return { summary, keyTakeaways: takeaways };
}

export function analyzeContractInstant(
  rawText: string,
  meta?: { title?: string; contractType?: ContractType; counterpartyLabel?: string; fileName?: string }
): ContractAnalysis {
  const cleaned = rawText.replace(/\r\n/g, '\n').trim();
  const contractType = meta?.contractType ?? detectContractType(cleaned);
  const counterpartyLabel = meta?.counterpartyLabel ?? detectCounterparty(cleaned, contractType);
  const findings = buildNonOverlappingFindings(cleaned);
  const score = computeFairnessScore(findings);
  const { summary, keyTakeaways } = buildSummaryAndTakeaways(findings, score, contractType);

  return {
    id: `scan-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    title: meta?.title?.trim() || defaultTitleForType(contractType),
    contractType,
    counterpartyLabel,
    fileName: meta?.fileName,
    rawText: cleaned,
    analyzedAt: new Date().toISOString(),
    mode: 'instant',
    summary,
    keyTakeaways,
    findings,
    baseScore: score,
    currentScore: score,
    estimatedExposure: estimateExposureSummary(findings, contractType),
  };
}

function defaultTitleForType(type: ContractType): string {
  switch (type) {
    case 'lease':
      return 'Residential Lease Agreement';
    case 'employment':
      return 'Employment Offer & Agreement';
    case 'freelance':
      return 'Freelance Services Agreement';
    case 'nda':
      return 'Non-Disclosure Agreement';
    default:
      return 'Uploaded Contract';
  }
}

/**
 * Optional Live AI Analysis (BYOK — Gemini or OpenAI directly from browser)
 * Falls back gracefully to Instant Engine with a clear error message if API fails.
 */
export async function analyzeContractWithAI(
  rawText: string,
  settings: AISettings,
  meta?: { title?: string; contractType?: ContractType; counterpartyLabel?: string; fileName?: string }
): Promise<ContractAnalysis> {
  if (settings.provider === 'none' || !settings.apiKey.trim()) {
    return analyzeContractInstant(rawText, meta);
  }

  const cleaned = rawText.replace(/\r\n/g, '\n').trim();
  const prompt = `You are ClauseGuard, an expert contract reviewer translating dense legal contracts into clear plain English.
Analyze the contract below and return ONLY valid JSON matching this exact schema (no markdown fences):
{
  "title": "short document title",
  "contractType": "lease" | "employment" | "freelance" | "nda" | "general",
  "counterpartyLabel": "other party name",
  "summary": "2 concise sentences summarizing overall risk",
  "keyTakeaways": ["bullet 1", "bullet 2", "bullet 3"],
  "findings": [
    {
      "title": "Short Risk Title",
      "category": "Category name",
      "severity": "high" | "medium" | "fair",
      "quote": "EXACT verbatim substring copied from the contract (1 sentence max)",
      "plainEnglish": "Clear explanation a 16-year-old can understand",
      "whyItMatters": "Specific downside or dollar/rights risk",
      "marketStandard": "What a fair, balanced contract normally says",
      "suggestedRedline": "Drop-in replacement sentence that fixes it",
      "scoreImpact": 0 to 16,
      "exposureHint": "short hint like Up to $4,300"
    }
  ]
}
Include 4-10 findings covering high risks, medium watch-outs, and 1-3 fair clauses.
CONTRACT:
${cleaned.slice(0, 18000)}`;

  let jsonText = '';
  if (settings.provider === 'gemini') {
    const model = settings.model || 'gemini-2.0-flash';
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(settings.apiKey.trim())}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { responseMimeType: 'application/json', temperature: 0.2 },
        }),
      }
    );
    if (!res.ok) {
      throw new Error(`Gemini API returned ${res.status}. Check your API key or switch to Instant Engine.`);
    }
    const data = await res.json();
    jsonText = data?.candidates?.[0]?.content?.parts?.[0]?.text ?? '';
  } else {
    const model = settings.model || 'gpt-4o-mini';
    const res = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${settings.apiKey.trim()}`,
      },
      body: JSON.stringify({
        model,
        temperature: 0.2,
        response_format: { type: 'json_object' },
        messages: [
          { role: 'system', content: 'Return valid JSON only matching the requested schema.' },
          { role: 'user', content: prompt },
        ],
      }),
    });
    if (!res.ok) {
      throw new Error(`OpenAI API returned ${res.status}. Check your API key or switch to Instant Engine.`);
    }
    const data = await res.json();
    jsonText = data?.choices?.[0]?.message?.content ?? '';
  }

  const parsed = JSON.parse(jsonText.replace(/^```json\s*|```$/g, '').trim());
  const rawFindings: ClauseFinding[] = (Array.isArray(parsed.findings) ? parsed.findings : [])
    .map((f: Record<string, unknown>, idx: number) => {
      const quote = String(f.quote ?? '').trim();
      const start = quote ? cleaned.indexOf(quote) : -1;
      return {
        id: `ai-${idx}-${Date.now()}`,
        title: String(f.title ?? 'Flagged Clause'),
        category: String(f.category ?? 'General'),
        severity: (['high', 'medium', 'fair'].includes(String(f.severity))
          ? String(f.severity)
          : 'medium') as Severity,
        quote,
        startIndex: start,
        endIndex: start >= 0 ? start + quote.length : -1,
        plainEnglish: String(f.plainEnglish ?? ''),
        whyItMatters: String(f.whyItMatters ?? ''),
        marketStandard: String(f.marketStandard ?? ''),
        suggestedRedline: String(f.suggestedRedline ?? ''),
        scoreImpact: Number(f.scoreImpact ?? (f.severity === 'high' ? 12 : f.severity === 'medium' ? 6 : 0)),
        exposureHint: f.exposureHint ? String(f.exposureHint) : undefined,
        resolved: false,
      };
    })
    .filter((f: ClauseFinding) => f.startIndex >= 0);

  // Deduplicate overlapping AI spans
  const sorted = rawFindings.sort((a, b) => a.startIndex - b.startIndex);
  const nonOverlapping: ClauseFinding[] = [];
  for (const item of sorted) {
    if (!nonOverlapping.some((ex) => item.startIndex < ex.endIndex && item.endIndex > ex.startIndex)) {
      nonOverlapping.push(item);
    }
  }

  const contractType = (['lease', 'employment', 'freelance', 'nda', 'general'].includes(parsed.contractType)
    ? parsed.contractType
    : meta?.contractType ?? detectContractType(cleaned)) as ContractType;

  const score = computeFairnessScore(nonOverlapping);
  return {
    id: `scan-ai-${Date.now()}`,
    title: meta?.title?.trim() || String(parsed.title || defaultTitleForType(contractType)),
    contractType,
    counterpartyLabel: meta?.counterpartyLabel || String(parsed.counterpartyLabel || 'Counterparty'),
    fileName: meta?.fileName,
    rawText: cleaned,
    analyzedAt: new Date().toISOString(),
    mode: settings.provider,
    summary: String(parsed.summary || ''),
    keyTakeaways: Array.isArray(parsed.keyTakeaways)
      ? parsed.keyTakeaways.map((x: unknown) => String(x)).slice(0, 4)
      : [],
    findings: nonOverlapping,
    baseScore: score,
    currentScore: score,
    estimatedExposure: estimateExposureSummary(nonOverlapping, contractType),
  };
}
