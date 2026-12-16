import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeFinancialSimulation,
  evaluateClawback,
  getBudgetPresetTotal,
} from './financialModel';
import { BudgetPresetKey } from '../data/proposalData';

test('All budget presets sum to exactly Rp1.000.000.000', () => {
  const keys: BudgetPresetKey[] = ['balanced', 'delivery', 'conservative', 'aggressive'];
  for (const key of keys) {
    assert.equal(
      getBudgetPresetTotal(key),
      1_000_000_000,
      `Budget preset "${key}" must total Rp1.000.000.000`
    );
  }
});

test('Base Case simulation produces Rp8,60 M revenue, 46 deals, 32% GM, and BEP at Month 7', () => {
  const res = computeFinancialSimulation({
    scenario: 'base',
    sharingBasis: 'contribution_margin',
    dealScalePct: 100,
    grossMarginPct: 32,
    passThroughPct: 22,
    monthlySupportJt: 15,
  });

  assert.equal(res.totalRevenueJt, 8600);
  assert.equal(res.totalDeals, 46);
  assert.equal(res.totalGrossProfitJt, 2752);
  assert.equal(res.totalOpexJt, 1180);
  assert.equal(res.totalNetUnitContributionJt, 1572);
  assert.equal(res.breakEvenMonth, 5);
  // 60:40 on Net Contribution Margin
  assert.equal(Math.round(res.totalHarryShareJt), 1651);
  assert.equal(Math.round(res.totalOwnerShareJt), 1101);
});

test('Conservative (Target Dasar PE) simulation produces Rp4,80 M revenue and 28 deals', () => {
  const res = computeFinancialSimulation({
    scenario: 'conservative',
    sharingBasis: 'eligible_revenue',
    dealScalePct: 100,
    grossMarginPct: 30,
    passThroughPct: 25,
    monthlySupportJt: 15,
  });

  assert.equal(res.totalRevenueJt, 4800);
  assert.equal(res.totalDeals, 28);
  assert.equal(res.totalEligibleRevenueJt, 3600); // 75% of 4800 after 25% pass-through
  assert.equal(res.totalHarryShareJt, 2160); // 60% of 3600
  assert.equal(res.totalOwnerShareJt, 1440); // 40% of 3600
});

test('Clawback evaluator caps at Rp72 Jt and respects exemption and success thresholds', () => {
  const success = evaluateClawback({
    monthsReceived: 12,
    monthlySupportRp: 15_000_000,
    activityAchievementPct: 85,
    cumulativeGrossProfitRp: 400_000_000,
    ownerDelayExemption: false,
  });
  assert.equal(success.triggered, false);
  assert.equal(success.clawbackAmountRp, 0);
  assert.equal(success.trafficLight, 'YELLOW'); // GP 400M >= 360M, activity 85% < 90%

  const failed = evaluateClawback({
    monthsReceived: 12,
    monthlySupportRp: 15_000_000,
    activityAchievementPct: 60,
    cumulativeGrossProfitRp: 200_000_000,
    ownerDelayExemption: false,
  });
  assert.equal(failed.triggered, true);
  assert.equal(failed.clawbackAmountRp, 72_000_000);
  assert.equal(failed.monthlyInstallment12mRp, 6_000_000);
  assert.equal(failed.trafficLight, 'RED');

  const exempted = evaluateClawback({
    monthsReceived: 12,
    monthlySupportRp: 15_000_000,
    activityAchievementPct: 50,
    cumulativeGrossProfitRp: 100_000_000,
    ownerDelayExemption: true,
  });
  assert.equal(exempted.triggered, false);
  assert.equal(exempted.clawbackAmountRp, 0);
});
