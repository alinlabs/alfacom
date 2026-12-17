import {
  BUDGET_PRESETS,
  BudgetPresetKey,
  SCENARIO_DATA,
  ScenarioKey,
  SharingBasis,
  TOTAL_FIX_COST_MONTHLY_RP,
} from '../data/proposalData';

export interface SimulationParams {
  scenario: ScenarioKey;
  sharingBasis: SharingBasis;
  dealScalePct: number; // 100 = exact spreadsheet monthly target (500 / 1000 / 1500 Jt)
  grossMarginPct: number; // default 5% Net Margin
  passThroughPct: number;
  monthlySupportJt: number; // default 20 Jt (10 Partner + 5 Web/System + 5 Entertain/Ops)
}

export interface MonthlyProjectionRow {
  monthIndex: number;
  monthLabel: string;
  leads: number;
  meetings: number;
  proposals: number;
  deals: number;
  grossRevenueJt: number;
  cogsJt: number;
  grossProfitJt: number; // Net Margin 5% pool
  eligibleRevenueJt: number;
  opexAndSupportJt: number; // Fix Cost 20 Jt/mo
  harryShareJt: number; // Partner 60%
  ownerShareJt: number; // Owner 40%
  netUnitContributionJt: number;
  cumRevenueJt: number;
  cumGrossProfitJt: number;
  cumOpexJt: number;
  cumNetCashJt: number;
}

export interface SimulationSummary {
  rows: MonthlyProjectionRow[];
  totalLeads: number;
  totalMeetings: number;
  totalProposals: number;
  totalDeals: number;
  totalRevenueJt: number;
  totalCogsJt: number;
  totalGrossProfitJt: number;
  totalEligibleRevenueJt: number;
  totalOpexJt: number;
  totalHarryShareJt: number;
  totalOwnerShareJt: number;
  totalNetUnitContributionJt: number;
  avgDealSizeJt: number;
  roiPct: number;
  breakEvenMonth: number | null;
  ownerNetAfterSupportAndShareJt: number;
}

const MONTH_LABELS = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];

export function computeFinancialSimulation(params: SimulationParams): SimulationSummary {
  const base = SCENARIO_DATA[params.scenario];
  const scale = Math.max(0.2, params.dealScalePct / 100);
  const gmRate = Math.min(0.5, Math.max(0.01, params.grossMarginPct / 100));
  const ptRate = Math.min(0.7, Math.max(0, params.passThroughPct / 100));

  const rows: MonthlyProjectionRow[] = [];
  let cumRevenueJt = 0;
  let cumGrossProfitJt = 0;
  let cumOpexJt = 0;
  let cumNetCashJt = 0;
  let breakEvenMonth: number | null = null;

  let totalLeads = 0;
  let totalMeetings = 0;
  let totalProposals = 0;
  let totalDeals = 0;
  let totalRevenueJt = 0;
  let totalCogsJt = 0;
  let totalGrossProfitJt = 0;
  let totalEligibleRevenueJt = 0;
  let totalOpexJt = 0;
  let totalHarryShareJt = 0;
  let totalOwnerShareJt = 0;

  for (let i = 0; i < 12; i++) {
    const leads = Math.round(base.leads[i] * Math.sqrt(scale));
    const meetings = Math.round(base.meetings[i] * Math.sqrt(scale));
    const proposals = Math.round(base.proposals[i] * Math.sqrt(scale));
    const deals = Math.max(base.deals[i] === 0 ? 0 : 1, Math.round(base.deals[i] * scale));

    const grossRevenueJt = +(base.revenueJt[i] * scale).toFixed(1);
    const cogsJt = +(grossRevenueJt * (1 - gmRate)).toFixed(1);
    const grossProfitJt = +(grossRevenueJt * gmRate).toFixed(1);
    const eligibleRevenueJt = +(grossRevenueJt * (1 - ptRate)).toFixed(1);
    const opexAndSupportJt = +Math.max(0, params.monthlySupportJt).toFixed(1);

    const distributionPoolJt =
      params.sharingBasis === 'contribution_margin' ? grossProfitJt : eligibleRevenueJt;
    const harryShareJt = +(distributionPoolJt * 0.6).toFixed(1);
    const ownerShareJt = +(distributionPoolJt * 0.4).toFixed(1);

    const netUnitContributionJt = +(grossProfitJt - opexAndSupportJt).toFixed(1);

    cumRevenueJt = +(cumRevenueJt + grossRevenueJt).toFixed(1);
    cumGrossProfitJt = +(cumGrossProfitJt + grossProfitJt).toFixed(1);
    cumOpexJt = +(cumOpexJt + opexAndSupportJt).toFixed(1);
    cumNetCashJt = +(cumGrossProfitJt - cumOpexJt).toFixed(1);

    if (breakEvenMonth === null && cumNetCashJt >= 0 && cumRevenueJt > 0) {
      breakEvenMonth = i + 1;
    }

    totalLeads += leads;
    totalMeetings += meetings;
    totalProposals += proposals;
    totalDeals += deals;
    totalRevenueJt = +(totalRevenueJt + grossRevenueJt).toFixed(1);
    totalCogsJt = +(totalCogsJt + cogsJt).toFixed(1);
    totalGrossProfitJt = +(totalGrossProfitJt + grossProfitJt).toFixed(1);
    totalEligibleRevenueJt = +(totalEligibleRevenueJt + eligibleRevenueJt).toFixed(1);
    totalOpexJt = +(totalOpexJt + opexAndSupportJt).toFixed(1);
    totalHarryShareJt = +(totalHarryShareJt + harryShareJt).toFixed(1);
    totalOwnerShareJt = +(totalOwnerShareJt + ownerShareJt).toFixed(1);

    rows.push({
      monthIndex: i + 1,
      monthLabel: `M${i + 1} (${MONTH_LABELS[i]})`,
      leads,
      meetings,
      proposals,
      deals,
      grossRevenueJt,
      cogsJt,
      grossProfitJt,
      eligibleRevenueJt,
      opexAndSupportJt,
      harryShareJt,
      ownerShareJt,
      netUnitContributionJt,
      cumRevenueJt,
      cumGrossProfitJt,
      cumOpexJt,
      cumNetCashJt,
    });
  }

  const totalNetUnitContributionJt = +(totalGrossProfitJt - totalOpexJt).toFixed(1);
  const avgDealSizeJt = totalDeals > 0 ? +(totalRevenueJt / totalDeals).toFixed(1) : 0;
  const roiPct = totalOpexJt > 0 ? +((totalNetUnitContributionJt / totalOpexJt) * 100).toFixed(1) : 0;
  const ownerNetAfterSupportAndShareJt = +(totalOwnerShareJt - totalOpexJt).toFixed(1);

  return {
    rows,
    totalLeads,
    totalMeetings,
    totalProposals,
    totalDeals,
    totalRevenueJt,
    totalCogsJt,
    totalGrossProfitJt,
    totalEligibleRevenueJt,
    totalOpexJt,
    totalHarryShareJt,
    totalOwnerShareJt,
    totalNetUnitContributionJt,
    avgDealSizeJt,
    roiPct,
    breakEvenMonth,
    ownerNetAfterSupportAndShareJt,
  };
}

export interface WebCalculatorInput {
  targetMonthlyRp: number;
  months: number;
  netMarginPct: number;
  partnerSharePct: number;
  costPartnerMonthlyRp: number;
  websiteSystemMonthlyRp: number;
  entertainOpsMonthlyRp: number;
}

export interface WebCalculatorOutput {
  targetMonthlyRp: number;
  months: number;
  targetAnnualRp: number;
  netMarginAnnualRp: number;
  netMarginMonthlyRp: number;
  partnerSharePct: number;
  ownerSharePct: number;
  partnerMonthlyRp: number;
  ownerMonthlyRp: number;
  partnerAnnualRp: number;
  ownerAnnualRp: number;
  fixCostMonthlyRp: number;
  fixCostAnnualRp: number;
  netMarginAfterFixCostAnnualRp: number;
  ownerNetAfterFixCostAnnualRp: number;
  roiOverFixCostPct: number;
}

export function computeWebCalculator(input: WebCalculatorInput): WebCalculatorOutput {
  const months = Math.max(1, Math.min(36, Math.round(input.months)));
  const targetMonthlyRp = Math.max(0, input.targetMonthlyRp);
  const netMarginRate = Math.max(0, Math.min(100, input.netMarginPct)) / 100;
  const partnerSharePct = Math.max(0, Math.min(100, input.partnerSharePct));
  const ownerSharePct = +(100 - partnerSharePct).toFixed(1);

  const targetAnnualRp = targetMonthlyRp * months;
  const netMarginMonthlyRp = Math.round(targetMonthlyRp * netMarginRate);
  const netMarginAnnualRp = Math.round(targetAnnualRp * netMarginRate);

  const partnerMonthlyRp = Math.round(netMarginMonthlyRp * (partnerSharePct / 100));
  const ownerMonthlyRp = Math.round(netMarginMonthlyRp * (ownerSharePct / 100));
  const partnerAnnualRp = partnerMonthlyRp * months;
  const ownerAnnualRp = ownerMonthlyRp * months;

  const fixCostMonthlyRp = Math.max(
    0,
    input.costPartnerMonthlyRp + input.websiteSystemMonthlyRp + input.entertainOpsMonthlyRp
  );
  const fixCostAnnualRp = fixCostMonthlyRp * months;

  const netMarginAfterFixCostAnnualRp = netMarginAnnualRp - fixCostAnnualRp;
  const ownerNetAfterFixCostAnnualRp = ownerAnnualRp - fixCostAnnualRp;
  const roiOverFixCostPct =
    fixCostAnnualRp > 0 ? +((netMarginAfterFixCostAnnualRp / fixCostAnnualRp) * 100).toFixed(1) : 0;

  return {
    targetMonthlyRp,
    months,
    targetAnnualRp,
    netMarginAnnualRp,
    netMarginMonthlyRp,
    partnerSharePct,
    ownerSharePct,
    partnerMonthlyRp,
    ownerMonthlyRp,
    partnerAnnualRp,
    ownerAnnualRp,
    fixCostMonthlyRp,
    fixCostAnnualRp,
    netMarginAfterFixCostAnnualRp,
    ownerNetAfterFixCostAnnualRp,
    roiOverFixCostPct,
  };
}

export interface ClawbackEvaluationInput {
  monthsReceived: number;
  monthlySupportRp: number;
  activityAchievementPct: number;
  cumulativeGrossProfitRp: number;
  ownerDelayExemption: boolean;
}

export interface ClawbackEvaluationResult {
  totalSupportReceivedRp: number;
  maxClawbackRp: number;
  triggered: boolean;
  reason: string;
  clawbackAmountRp: number;
  monthlyInstallment12mRp: number;
  monthlyInstallment6mRp: number;
  trafficLight: 'GREEN' | 'YELLOW' | 'RED';
}

export function evaluateClawback(input: ClawbackEvaluationInput): ClawbackEvaluationResult {
  const months = Math.max(0, Math.min(12, input.monthsReceived));
  const monthlySupport = input.monthlySupportRp || TOTAL_FIX_COST_MONTHLY_RP;
  const totalSupportReceivedRp = months * monthlySupport;
  const maxClawbackRp = Math.round(totalSupportReceivedRp * 0.4);
  const targetMinMarginRp = 300_000_000; // Worst target annual net margin 5% = Rp300 Jt

  let trafficLight: 'GREEN' | 'YELLOW' | 'RED' = 'GREEN';
  if (input.activityAchievementPct < 70 || input.cumulativeGrossProfitRp < targetMinMarginRp * 0.7) {
    trafficLight = 'RED';
  } else if (input.activityAchievementPct < 90 || input.cumulativeGrossProfitRp < targetMinMarginRp) {
    trafficLight = 'YELLOW';
  }

  if (input.ownerDelayExemption) {
    return {
      totalSupportReceivedRp,
      maxClawbackRp,
      triggered: false,
      reason: 'Dikecualikan: keterlambatan berasal dari kendala internal Prinsipal atau force majeure.',
      clawbackAmountRp: 0,
      monthlyInstallment12mRp: 0,
      monthlyInstallment6mRp: 0,
      trafficLight,
    };
  }

  const meetsActivity = input.activityAchievementPct >= 80;
  const meetsMargin = input.cumulativeGrossProfitRp >= targetMinMarginRp;

  if (meetsActivity && meetsMargin) {
    return {
      totalSupportReceivedRp,
      maxClawbackRp,
      triggered: false,
      reason: 'Target Terpenuhi: Aktivitas ≥80% dan Net Margin 5% mencapai batas minimum Worst (Rp300 Jt/tahun).',
      clawbackAmountRp: 0,
      monthlyInstallment12mRp: 0,
      monthlyInstallment6mRp: 0,
      trafficLight,
    };
  }

  const missingParts: string[] = [];
  if (!meetsActivity) missingParts.push(`aktivitas ${input.activityAchievementPct}% (<80%)`);
  if (!meetsMargin) {
    missingParts.push(`net margin Rp${Math.round(input.cumulativeGrossProfitRp / 1_000_000)} Jt (<Rp300 Jt)`);
  }

  return {
    totalSupportReceivedRp,
    maxClawbackRp,
    triggered: true,
    reason: `Evaluasi Penyesuaian (${missingParts.join(' & ')}): Skema penyesuaian 40% dari Fix Cost tanpa bunga berlaku setelah audit bersama.`,
    clawbackAmountRp: maxClawbackRp,
    monthlyInstallment12mRp: Math.round(maxClawbackRp / 12),
    monthlyInstallment6mRp: Math.round(maxClawbackRp / 6),
    trafficLight,
  };
}

export function getBudgetPresetTotal(key: BudgetPresetKey): number {
  return BUDGET_PRESETS[key].items.reduce((sum, item) => sum + item.amount, 0);
}

export function formatRp(amount: number): string {
  const sign = amount < 0 ? '-' : '';
  return sign + 'Rp' + Math.round(Math.abs(amount)).toLocaleString('id-ID');
}

export function formatJt(jt: number, compact = true): string {
  const abs = Math.abs(jt);
  const sign = jt < 0 ? '-' : '';
  if (compact && abs >= 1000) {
    return `${sign}Rp${(abs / 1000).toFixed(2).replace('.', ',')} M`;
  }
  return `${sign}Rp${Math.round(abs).toLocaleString('id-ID')} Jt`;
}
