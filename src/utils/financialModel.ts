import {
  BUDGET_PRESETS,
  BudgetPresetKey,
  SCENARIO_DATA,
  ScenarioKey,
  SharingBasis,
} from '../data/proposalData';

export interface SimulationParams {
  scenario: ScenarioKey;
  sharingBasis: SharingBasis;
  dealScalePct: number; // e.g., 100 = 100% of scenario revenue
  grossMarginPct: number; // e.g., 32 = 32%
  passThroughPct: number; // e.g., 22 = 22% (used for eligible_revenue basis)
  monthlySupportJt: number; // default 15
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
  grossProfitJt: number;
  eligibleRevenueJt: number;
  opexAndSupportJt: number;
  harryShareJt: number;
  ownerShareJt: number;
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
  breakEvenMonth: number | null; // 1-12 or null if never reached
  ownerNetAfterSupportAndShareJt: number;
}

const MONTH_LABELS = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];

export function computeFinancialSimulation(params: SimulationParams): SimulationSummary {
  const base = SCENARIO_DATA[params.scenario];
  const scale = Math.max(0.2, params.dealScalePct / 100);
  const gmRate = Math.min(0.75, Math.max(0.05, params.grossMarginPct / 100));
  const ptRate = Math.min(0.70, Math.max(0, params.passThroughPct / 100));

  // Support baseline in base opex is 15 Jt/mo; adjust if user tweaks monthlySupportJt
  const supportDeltaJt = params.monthlySupportJt - 15;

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
    const grossProfitJt = +(grossRevenueJt - cogsJt).toFixed(1);
    const eligibleRevenueJt = +(grossRevenueJt * (1 - ptRate)).toFixed(1);
    const opexAndSupportJt = +Math.max(15, base.opexJt[i] + supportDeltaJt).toFixed(1);

    // Calculate 60:40 split depending on chosen sharing basis
    const distributionPoolJt =
      params.sharingBasis === 'contribution_margin' ? grossProfitJt : eligibleRevenueJt;
    const harryShareJt = +(distributionPoolJt * 0.6).toFixed(1);
    const ownerShareJt = +(distributionPoolJt * 0.4).toFixed(1);

    // Net unit contribution from Company perspective:
    // If contribution_margin: Gross Profit - OpEx&Support
    // If eligible_revenue: Gross Profit - HarryShare (when pass-through excluded) or OwnerShare - OpEx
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
  const ownerNetAfterSupportAndShareJt = +(totalGrossProfitJt - totalHarryShareJt - totalOpexJt).toFixed(1);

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

export interface ClawbackEvaluationInput {
  monthsReceived: number; // 1-12
  monthlySupportRp: number; // 15_000_000
  activityAchievementPct: number; // 0-150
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
  const totalSupportReceivedRp = months * input.monthlySupportRp;
  const maxClawbackRp = Math.round(totalSupportReceivedRp * 0.4);
  const targetMinGpRp = 360_000_000; // 2x Rp180M support threshold

  let trafficLight: 'GREEN' | 'YELLOW' | 'RED' = 'GREEN';
  if (input.activityAchievementPct < 70 || input.cumulativeGrossProfitRp < targetMinGpRp * 0.7) {
    trafficLight = 'RED';
  } else if (input.activityAchievementPct < 90 || input.cumulativeGrossProfitRp < targetMinGpRp) {
    trafficLight = 'YELLOW';
  }

  if (input.ownerDelayExemption) {
    return {
      totalSupportReceivedRp,
      maxClawbackRp,
      triggered: false,
      reason: 'Dikecualikan: keterlambatan/kegagalan berasal dari kendala internal Prinsipal atau force majeure.',
      clawbackAmountRp: 0,
      monthlyInstallment12mRp: 0,
      monthlyInstallment6mRp: 0,
      trafficLight,
    };
  }

  const meetsActivity = input.activityAchievementPct >= 80;
  const meetsProfit = input.cumulativeGrossProfitRp >= targetMinGpRp;

  if (meetsActivity && meetsProfit) {
    return {
      totalSupportReceivedRp,
      maxClawbackRp,
      triggered: false,
      reason: 'Program Berhasil: Komitmen aktivitas ≥80% dan kontribusi laba kotor ≥Rp360 Juta terpenuhi.',
      clawbackAmountRp: 0,
      monthlyInstallment12mRp: 0,
      monthlyInstallment6mRp: 0,
      trafficLight,
    };
  }

  const missingParts: string[] = [];
  if (!meetsActivity) missingParts.push(`aktivitas ${input.activityAchievementPct}% (<80%)`);
  if (!meetsProfit) missingParts.push(`gross profit Rp${Math.round(input.cumulativeGrossProfitRp / 1_000_000)} Jt (<Rp360 Jt)`);

  return {
    totalSupportReceivedRp,
    maxClawbackRp,
    triggered: true,
    reason: `Trigger Terpenuhi (${missingParts.join(' & ')}): Kewajiban pengembalian 40% tanpa bunga berlaku setelah audit bersama.`,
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
  return 'Rp' + Math.round(amount).toLocaleString('id-ID');
}

export function formatJt(jt: number, compact = true): string {
  const abs = Math.abs(jt);
  const sign = jt < 0 ? '-' : '';
  if (compact && abs >= 1000) {
    return `${sign}Rp${(abs / 1000).toFixed(2).replace('.', ',')} M`;
  }
  return `${sign}Rp${Math.round(abs).toLocaleString('id-ID')} Jt`;
}
