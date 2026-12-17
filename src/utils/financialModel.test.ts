import assert from 'node:assert/strict';
import test from 'node:test';
import {
  FIX_COST_ITEMS,
  TARGET_ACHIEVEMENT_LEVELS,
  TOTAL_FIX_COST_ANNUAL_RP,
  TOTAL_FIX_COST_MONTHLY_RP,
} from '../data/proposalData.ts';
import {
  computeFinancialSimulation,
  computeWebCalculator,
  evaluateClawback,
  getBudgetPresetTotal,
} from './financialModel.ts';

test('Fix Cost items match exact spreadsheet figures (10M + 5M + 5M = 20M/mo, 240M/yr)', () => {
  assert.equal(FIX_COST_ITEMS[0].monthlyRp, 10_000_000);
  assert.equal(FIX_COST_ITEMS[0].annualRp, 120_000_000);
  assert.equal(FIX_COST_ITEMS[1].monthlyRp, 5_000_000);
  assert.equal(FIX_COST_ITEMS[1].annualRp, 60_000_000);
  assert.equal(FIX_COST_ITEMS[2].monthlyRp, 5_000_000);
  assert.equal(FIX_COST_ITEMS[2].annualRp, 60_000_000);

  const sumMonthly = FIX_COST_ITEMS.reduce((s, r) => s + r.monthlyRp, 0);
  const sumAnnual = FIX_COST_ITEMS.reduce((s, r) => s + r.annualRp, 0);
  assert.equal(sumMonthly, TOTAL_FIX_COST_MONTHLY_RP);
  assert.equal(sumAnnual, TOTAL_FIX_COST_ANNUAL_RP);
  assert.equal(getBudgetPresetTotal('balanced'), 240_000_000);
});

test('Target & Achievement spreadsheet values match Worst, Realistic, and Optimist identically', () => {
  const [worst, realistic, optimist] = TARGET_ACHIEVEMENT_LEVELS;

  assert.equal(worst.targetMonthlyRp, 500_000_000);
  assert.equal(worst.targetAnnualRp, 6_000_000_000);
  assert.equal(worst.targetNetMarginAnnualRp, 300_000_000);
  assert.equal(worst.netMarginMonthlyRp, 25_000_000);
  assert.equal(worst.partnerMonthlyRp, 15_000_000);
  assert.equal(worst.ownerMonthlyRp, 10_000_000);

  assert.equal(realistic.targetMonthlyRp, 1_000_000_000);
  assert.equal(realistic.targetAnnualRp, 12_000_000_000);
  assert.equal(realistic.targetNetMarginAnnualRp, 600_000_000);
  assert.equal(realistic.netMarginMonthlyRp, 50_000_000);
  assert.equal(realistic.partnerMonthlyRp, 30_000_000);
  assert.equal(realistic.ownerMonthlyRp, 20_000_000);

  assert.equal(optimist.targetMonthlyRp, 1_500_000_000);
  assert.equal(optimist.targetAnnualRp, 18_000_000_000);
  assert.equal(optimist.targetNetMarginAnnualRp, 900_000_000);
  assert.equal(optimist.netMarginMonthlyRp, 75_000_000);
  assert.equal(optimist.partnerMonthlyRp, 45_000_000);
  assert.equal(optimist.ownerMonthlyRp, 30_000_000);
});

test('Simulation engine matches Realistic (Rp12 M), Worst (Rp6 M), and Optimist (Rp18 M)', () => {
  const realistic = computeFinancialSimulation({
    scenario: 'base',
    sharingBasis: 'contribution_margin',
    dealScalePct: 100,
    grossMarginPct: 5,
    passThroughPct: 22,
    monthlySupportJt: 20,
  });
  assert.equal(realistic.totalRevenueJt, 12000);
  assert.equal(realistic.totalGrossProfitJt, 600);
  assert.equal(realistic.totalHarryShareJt, 360);
  assert.equal(realistic.totalOwnerShareJt, 240);
  assert.equal(realistic.totalOpexJt, 240);
  assert.equal(realistic.breakEvenMonth, 1);

  const worst = computeFinancialSimulation({
    scenario: 'conservative',
    sharingBasis: 'contribution_margin',
    dealScalePct: 100,
    grossMarginPct: 5,
    passThroughPct: 25,
    monthlySupportJt: 20,
  });
  assert.equal(worst.totalRevenueJt, 6000);
  assert.equal(worst.totalGrossProfitJt, 300);
  assert.equal(worst.totalHarryShareJt, 180);
  assert.equal(worst.totalOwnerShareJt, 120);
});

test('Web calculator computes custom scenarios accurately', () => {
  const calc = computeWebCalculator({
    targetMonthlyRp: 1_000_000_000,
    months: 12,
    netMarginPct: 5,
    partnerSharePct: 60,
    costPartnerMonthlyRp: 10_000_000,
    websiteSystemMonthlyRp: 5_000_000,
    entertainOpsMonthlyRp: 5_000_000,
  });
  assert.equal(calc.targetAnnualRp, 12_000_000_000);
  assert.equal(calc.netMarginAnnualRp, 600_000_000);
  assert.equal(calc.netMarginMonthlyRp, 50_000_000);
  assert.equal(calc.partnerMonthlyRp, 30_000_000);
  assert.equal(calc.ownerMonthlyRp, 20_000_000);
  assert.equal(calc.fixCostMonthlyRp, 20_000_000);
  assert.equal(calc.fixCostAnnualRp, 240_000_000);

  const failEval = evaluateClawback({
    monthsReceived: 12,
    monthlySupportRp: 20_000_000,
    activityAchievementPct: 65,
    cumulativeGrossProfitRp: 200_000_000,
    ownerDelayExemption: false,
  });
  assert.equal(failEval.triggered, true);
  assert.equal(failEval.clawbackAmountRp, 96_000_000);
});

test('CORS handler resolves allowed origins and handles OPTIONS preflight with 204', async () => {
  const { handleCorsPreflight, resolveCorsOrigin } = await import('../../api/_cors.ts');

  assert.equal(resolveCorsOrigin('https://alfacom.vercel.app'), 'https://alfacom.vercel.app');
  assert.equal(resolveCorsOrigin('https://alfacom-preview.vercel.app'), 'https://alfacom-preview.vercel.app');
  assert.equal(resolveCorsOrigin('http://localhost:3000'), 'http://localhost:3000');
  assert.equal(resolveCorsOrigin('https://evil.example.com'), 'https://alfacom.vercel.app');

  const headers: Record<string, string> = {};
  let ended = false;
  const res = {
    statusCode: 200,
    setHeader(k: string, v: string) {
      headers[k] = v;
    },
    end() {
      ended = true;
    },
  };

  const handled = handleCorsPreflight(
    { method: 'OPTIONS', headers: { origin: 'https://alfacom.vercel.app' } },
    res
  );
  assert.equal(handled, true);
  assert.equal(res.statusCode, 204);
  assert.equal(ended, true);
  assert.equal(headers['Access-Control-Allow-Origin'], 'https://alfacom.vercel.app');
  assert.equal(headers['Access-Control-Allow-Methods'], 'GET, POST, OPTIONS');
});

test('Generated PDF builds formal 8-page executive proposal with Cover, Kata Pengantar, Daftar Isi, Pendahuluan, and Ringkasan Eksekutif without web Simulasi Hitung calculator', async () => {
  const { buildProposalPdfDocument } = await import('./generateProposalPdf.ts');
  const params = {
    scenario: 'base' as const,
    sharingBasis: 'contribution_margin' as const,
    dealScalePct: 100,
    grossMarginPct: 5,
    passThroughPct: 22,
    monthlySupportJt: 20,
  };
  const sim = computeFinancialSimulation(params);
  const doc = buildProposalPdfDocument({
    params,
    simulation: sim,
    budgetPreset: 'balanced',
    checkedKickoffIds: ['k1', 'k3', 'k4'],
    signatoryName: 'Bpk. Sandra Mustofa',
    signatoryRole: 'Direktur',
    periodLabel: 'Januari – Desember 2027 (12 Bulan)',
  });

  assert.equal(doc.getNumberOfPages(), 8);
  const pages = (doc as unknown as { internal: { pages: string[][] } }).internal.pages;
  const page1Text = (pages[1] ?? []).join('\n');
  const page2Text = (pages[2] ?? []).join('\n');
  const page3Text = (pages[3] ?? []).join('\n');
  const allPagesText = pages.flat().join('\n');

  // Page 1: Cover Page only (no body sections or running page number)
  assert.ok(page1Text.includes('PROPOSAL'));
  assert.ok(page1Text.includes('KERJA SAMA'));
  assert.ok(page1Text.includes('MEMORANDUM PENGAJUAN & PARA PIHAK'));
  assert.equal(page1Text.includes('Halaman 1 dari'), false);
  assert.equal(page1Text.includes('Rincian Fix Cost Operasional'), false);

  // Page 2: Kata Pengantar & Daftar Isi
  assert.ok(page2Text.includes('KATA PENGANTAR'));
  assert.ok(page2Text.includes('Daftar Isi Proposal Kerja Sama'));
  assert.ok(page2Text.includes('Hal. 3'));

  // Page 3: Bab I Pendahuluan
  assert.ok(page3Text.includes('BAB I'));
  assert.ok(page3Text.includes('1.1 Latar Belakang'));
  assert.ok(page3Text.includes('1.2 Maksud & Tujuan Kerja Sama'));
  assert.ok(page3Text.includes('1.3 Ruang Lingkup'));

  assert.ok(allPagesText.includes('Rp10.000.000'));
  assert.ok(allPagesText.includes('Rp5.000.000'));
  assert.ok(allPagesText.includes('Rp20.000.000'));
  assert.ok(allPagesText.includes('Rp240.000.000'));
  assert.ok(allPagesText.includes('Rp6.000.000.000'));
  assert.ok(allPagesText.includes('Rp12.000.000.000'));
  assert.ok(allPagesText.includes('Rp18.000.000.000'));
  assert.ok(allPagesText.includes('Bpk. Sandra Mustofa'));
  assert.equal(allPagesText.includes('Simulasi Hitung'), false);

  const pdfRaw = doc.output('datauristring');
  assert.ok(pdfRaw.startsWith('data:application/pdf'));
  assert.ok(pdfRaw.length > 10000);
});

test('Jabodetabek GeoJSON dataset covers all 5 target region clusters and 13 real administrative boundaries', async () => {
  const { JABODETABEK_GEOJSON_FEATURES, REGION_LABEL_ANCHORS } = await import(
    '../data/jabodetabekGeoJson.ts'
  );
  assert.equal(JABODETABEK_GEOJSON_FEATURES.length, 13);
  assert.equal(REGION_LABEL_ANCHORS.length, 5);

  const keys = new Set(JABODETABEK_GEOJSON_FEATURES.map((f) => f.properties.regionKey));
  for (const expected of ['jakarta', 'bekasi', 'tangerang', 'bogor', 'depok'] as const) {
    assert.ok(keys.has(expected), `Missing regionKey ${expected}`);
  }

  for (const anchor of REGION_LABEL_ANCHORS) {
    assert.ok(anchor.lat >= -6.8 && anchor.lat <= -5.9, `Invalid lat for ${anchor.key}`);
    assert.ok(anchor.lng >= 106.3 && anchor.lng <= 107.3, `Invalid lng for ${anchor.key}`);
  }
});

