import React, { useMemo, useState } from 'react';
import {
  FIX_COST_ITEMS,
  ScenarioKey,
  TARGET_ACHIEVEMENT_LEVELS,
  TOTAL_FIX_COST_ANNUAL_RP,
  TOTAL_FIX_COST_MONTHLY_RP,
} from '../data/proposalData';
import {
  computeFinancialSimulation,
  computeWebCalculator,
  formatJt,
  formatRp,
  SimulationParams,
  SimulationSummary,
} from '../utils/financialModel';

interface FinancialSimulatorSectionProps {
  params: SimulationParams;
  onUpdateParams: (next: Partial<SimulationParams>) => void;
  onResetParams: () => void;
  simulation: SimulationSummary;
}

export const FinancialSimulatorSection: React.FC<FinancialSimulatorSectionProps> = ({
  params,
  onUpdateParams,
  onResetParams,
  simulation,
}) => {
  const [hoveredMonthIdx, setHoveredMonthIdx] = useState<number>(11);

  // Web-only "Simulasi Hitung" interactive calculator state (excluded from PDF Proposal)
  const [calcTargetMonthlyJt, setCalcTargetMonthlyJt] = useState<number>(1000);
  const [calcMonths, setCalcMonths] = useState<number>(12);
  const [calcNetMarginPct, setCalcNetMarginPct] = useState<number>(5);
  const [calcPartnerPct, setCalcPartnerPct] = useState<number>(60);
  const [calcCostPartnerJt, setCalcCostPartnerJt] = useState<number>(10);
  const [calcWebSystemJt, setCalcWebSystemJt] = useState<number>(5);
  const [calcEntertainOpsJt, setCalcEntertainOpsJt] = useState<number>(5);

  const calcResult = useMemo(
    () =>
      computeWebCalculator({
        targetMonthlyRp: calcTargetMonthlyJt * 1_000_000,
        months: calcMonths,
        netMarginPct: calcNetMarginPct,
        partnerSharePct: calcPartnerPct,
        costPartnerMonthlyRp: calcCostPartnerJt * 1_000_000,
        websiteSystemMonthlyRp: calcWebSystemJt * 1_000_000,
        entertainOpsMonthlyRp: calcEntertainOpsJt * 1_000_000,
      }),
    [
      calcTargetMonthlyJt,
      calcMonths,
      calcNetMarginPct,
      calcPartnerPct,
      calcCostPartnerJt,
      calcWebSystemJt,
      calcEntertainOpsJt,
    ]
  );

  const applyCalcPreset = (targetMonthlyJt: number) => {
    setCalcTargetMonthlyJt(targetMonthlyJt);
    setCalcMonths(12);
    setCalcNetMarginPct(5);
    setCalcPartnerPct(60);
    setCalcCostPartnerJt(10);
    setCalcWebSystemJt(5);
    setCalcEntertainOpsJt(5);
  };

  const inspectedRow = simulation.rows[hoveredMonthIdx] || simulation.rows[11];

  const scenKeys: ScenarioKey[] = ['conservative', 'base', 'optimistic'];
  const comparisonSummaries = scenKeys.map((key) =>
    computeFinancialSimulation({
      scenario: key,
      sharingBasis: 'contribution_margin',
      dealScalePct: 100,
      grossMarginPct: 5,
      passThroughPct: key === 'conservative' ? 25 : key === 'base' ? 22 : 20,
      monthlySupportJt: 20,
    })
  );

  const maxMonthlyRev = Math.max(500, ...simulation.rows.map((r) => r.grossRevenueJt));
  const maxCumRev = Math.max(6000, ...simulation.rows.map((r) => r.cumRevenueJt));
  const maxShare = Math.max(25, ...simulation.rows.map((r) => r.harryShareJt + r.ownerShareJt));
  const maxBepY = Math.max(
    300,
    ...simulation.rows.map((r) => Math.max(r.cumGrossProfitJt, r.cumOpexJt))
  );

  return (
    <section
      id="simulasi-keuangan"
      className="py-12 sm:py-16 bg-white border-b border-slate-200 overflow-x-clip print-break-before"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 min-w-0">
        {/* Header */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-3xl space-y-1">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-600">
              07 · Fix Cost, Target &amp; Achievement (Net Margin 5%)
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight [text-wrap:balance]">
              Struktur Fix Cost &amp; Target Kinerja 12 Bulan
            </h2>
          </div>

          <button
            type="button"
            onClick={onResetParams}
            className="no-print px-3.5 py-2 rounded-lg border border-slate-200 hover:bg-slate-50 hover:border-[#0167D2] text-xs font-semibold text-slate-700 transition-colors cursor-pointer"
          >
            Reset ke Realistic
          </button>
        </div>

        {/* OFFICIAL SPREADSHEET DATA: FIX COST + TARGET & ACHIEVEMENT */}
        <div className="space-y-8">
          {/* Table 1: Fix Cost */}
          <div className="space-y-2.5 print-avoid-break">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-base font-bold text-slate-950">Fix Cost</h3>
              <span className="text-xs text-slate-600">
                Total Bulanan: <strong className="font-bold text-slate-950">{formatRp(TOTAL_FIX_COST_MONTHLY_RP)}</strong> · Tahunan: <strong className="font-bold text-slate-950">{formatRp(TOTAL_FIX_COST_ANNUAL_RP)}</strong>
              </span>
            </div>

            <div className="overflow-x-auto border border-slate-200 rounded-lg bg-white">
              <table className="w-full text-xs sm:text-sm text-left border-collapse tabular-nums">
                <thead>
                  <tr className="bg-slate-900 text-white border-b border-slate-800">
                    <th className="p-3 font-semibold">Pembagian</th>
                    <th className="p-3 font-semibold text-right">Perbulan</th>
                    <th className="p-3 font-semibold text-right">Tahun</th>
                    <th className="p-3 font-semibold text-center">Porsi</th>
                    <th className="p-3 font-semibold hidden md:table-cell">Fungsi Operasional</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {FIX_COST_ITEMS.map((item) => (
                    <tr key={item.id} className="hover:bg-slate-50/70">
                      <td className="p-3 font-bold text-slate-950">{item.label}</td>
                      <td className="p-3 text-right font-semibold text-slate-900">{formatRp(item.monthlyRp)}</td>
                      <td className="p-3 text-right text-slate-700">{formatRp(item.annualRp)}</td>
                      <td className="p-3 text-center font-bold text-slate-950">{item.sharePct}%</td>
                      <td className="p-3 text-slate-600 hidden md:table-cell">{item.note}</td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr className="bg-slate-100 font-bold text-slate-950 border-t border-slate-300">
                    <td className="p-3">Total Fix Cost</td>
                    <td className="p-3 text-right">{formatRp(TOTAL_FIX_COST_MONTHLY_RP)}</td>
                    <td className="p-3 text-right">{formatRp(TOTAL_FIX_COST_ANNUAL_RP)}</td>
                    <td className="p-3 text-center">100%</td>
                    <td className="p-3 text-xs font-medium text-slate-600 hidden md:table-cell">
                      Plafon tetap bulanan selama 12 bulan.
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>

          {/* Table 2: Target & Achievement */}
          <div className="space-y-2.5 print-avoid-break">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-base font-bold text-slate-950">Target &amp; Achievement</h3>
              <span className="text-xs text-slate-600">
                Basis Bagi Hasil: <strong className="font-bold text-slate-950">60% Partner : 40% Owner</strong> (Net Margin 5%)
              </span>
            </div>

            <div className="overflow-x-auto border border-slate-200 rounded-lg bg-white">
              <table className="w-full text-xs text-right border-collapse tabular-nums">
                <thead>
                  <tr className="bg-slate-900 text-white border-b border-slate-800">
                    <th className="p-3 text-left font-semibold">Level</th>
                    <th className="p-3 font-semibold">Target Bulan</th>
                    <th className="p-3 text-center font-semibold">Bln</th>
                    <th className="p-3 font-semibold">Target Tahun</th>
                    <th className="p-3 font-semibold">Target Net Margin 5%</th>
                    <th className="p-3 font-semibold">Perbulan</th>
                    <th className="p-3 font-semibold">Partner (60%)</th>
                    <th className="p-3 font-semibold">Owner (40%)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {TARGET_ACHIEVEMENT_LEVELS.map((row) => {
                    const active = params.scenario === row.scenarioKey;
                    return (
                      <tr
                        key={row.level}
                        onClick={() =>
                          onUpdateParams({
                            scenario: row.scenarioKey,
                            dealScalePct: 100,
                            grossMarginPct: 5,
                            monthlySupportJt: 20,
                          })
                        }
                        className={`cursor-pointer transition-colors ${
                          active ? 'bg-slate-100 font-semibold' : 'hover:bg-slate-50'
                        }`}
                      >
                        <td className="p-3 text-left font-bold text-slate-950">
                          {row.level}
                        </td>
                        <td className="p-3 text-slate-700">{formatRp(row.targetMonthlyRp)}</td>
                        <td className="p-3 text-center text-slate-600">{row.months}</td>
                        <td className="p-3 text-slate-950 font-bold">{formatRp(row.targetAnnualRp)}</td>
                        <td className="p-3 text-slate-950 font-bold">{formatRp(row.targetNetMarginAnnualRp)}</td>
                        <td className="p-3 text-slate-700">{formatRp(row.netMarginMonthlyRp)}</td>
                        <td className="p-3 text-slate-950 font-bold">{formatRp(row.partnerMonthlyRp)}</td>
                        <td className="p-3 text-slate-900 font-semibold">{formatRp(row.ownerMonthlyRp)}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* WEB-ONLY INTERACTIVE SIMULASI HITUNG CALCULATOR (EXCLUDED FROM PDF PROPOSAL) */}
        <div
          data-testid="web-calculator-only"
          className="no-print bg-slate-50/70 border border-slate-200 rounded-lg p-5 sm:p-6 space-y-5"
        >
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-4">
            <div className="space-y-1">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-600">
                Simulasi Hitung Interaktif · Khusus Web
              </p>
              <h3 className="font-bold text-base sm:text-lg text-slate-950">
                Kalkulator Simulasi Omzet, Net Margin &amp; Fix Cost
              </h3>
              <p className="text-xs text-slate-600">
                Uji kombinasi omzet, margin, dan Fix Cost tanpa mengubah angka resmi proposal PDF.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 bg-white p-1 rounded-md border border-slate-200">
              <button
                type="button"
                onClick={() => applyCalcPreset(500)}
                className={`px-2.5 py-1.5 rounded text-xs font-semibold cursor-pointer ${
                  calcTargetMonthlyJt === 500 && calcNetMarginPct === 5
                    ? 'bg-[#0167D2] text-white'
                    : 'text-slate-600 hover:text-[#0167D2]'
                }`}
              >
                Worst (500 Jt)
              </button>
              <button
                type="button"
                onClick={() => applyCalcPreset(1000)}
                className={`px-2.5 py-1.5 rounded text-xs font-semibold cursor-pointer ${
                  calcTargetMonthlyJt === 1000 && calcNetMarginPct === 5
                    ? 'bg-[#0167D2] text-white'
                    : 'text-slate-600 hover:text-[#0167D2]'
                }`}
              >
                Realistic (1 M)
              </button>
              <button
                type="button"
                onClick={() => applyCalcPreset(1500)}
                className={`px-2.5 py-1.5 rounded text-xs font-semibold cursor-pointer ${
                  calcTargetMonthlyJt === 1500 && calcNetMarginPct === 5
                    ? 'bg-[#0167D2] text-white'
                    : 'text-slate-600 hover:text-[#0167D2]'
                }`}
              >
                Optimist (1,5 M)
              </button>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
            <label className="space-y-1.5 block bg-white p-3.5 rounded-lg border border-slate-200">
              <div className="flex justify-between">
                <span className="text-slate-600 font-medium">Target Omzet / Bln (Rp Jt)</span>
                <strong className="text-slate-950 tabular-nums">{calcTargetMonthlyJt.toLocaleString('id-ID')} Jt</strong>
              </div>
              <input
                type="number"
                min={50}
                max={10000}
                step={50}
                value={calcTargetMonthlyJt}
                onChange={(e) => setCalcTargetMonthlyJt(Math.max(0, Number(e.target.value) || 0))}
                className="w-full px-2.5 py-1.5 rounded border border-slate-300 text-slate-950 font-semibold tabular-nums focus:outline-none focus:border-slate-700"
              />
            </label>

            <label className="space-y-1.5 block bg-white p-3.5 rounded-lg border border-slate-200">
              <div className="flex justify-between">
                <span className="text-slate-600 font-medium">Durasi (Bulan)</span>
                <strong className="text-slate-950 tabular-nums">{calcMonths} Bln</strong>
              </div>
              <input
                type="number"
                min={1}
                max={36}
                step={1}
                value={calcMonths}
                onChange={(e) => setCalcMonths(Math.max(1, Math.min(36, Number(e.target.value) || 1)))}
                className="w-full px-2.5 py-1.5 rounded border border-slate-300 text-slate-950 font-semibold tabular-nums focus:outline-none focus:border-slate-700"
              />
            </label>

            <label className="space-y-1.5 block bg-white p-3.5 rounded-lg border border-slate-200">
              <div className="flex justify-between">
                <span className="text-slate-600 font-medium">Net Margin (%)</span>
                <strong className="text-slate-950 tabular-nums">{calcNetMarginPct}%</strong>
              </div>
              <input
                type="number"
                min={1}
                max={50}
                step={0.5}
                value={calcNetMarginPct}
                onChange={(e) => setCalcNetMarginPct(Math.max(0, Math.min(50, Number(e.target.value) || 0)))}
                className="w-full px-2.5 py-1.5 rounded border border-slate-300 text-slate-950 font-semibold tabular-nums focus:outline-none focus:border-slate-700"
              />
            </label>

            <label className="space-y-1.5 block bg-white p-3.5 rounded-lg border border-slate-200">
              <div className="flex justify-between">
                <span className="text-slate-600 font-medium">Porsi Partner (%)</span>
                <strong className="text-slate-950 tabular-nums">
                  {calcPartnerPct}% : {+(100 - calcPartnerPct).toFixed(1)}%
                </strong>
              </div>
              <input
                type="number"
                min={0}
                max={100}
                step={5}
                value={calcPartnerPct}
                onChange={(e) => setCalcPartnerPct(Math.max(0, Math.min(100, Number(e.target.value) || 0)))}
                className="w-full px-2.5 py-1.5 rounded border border-slate-300 text-slate-950 font-semibold tabular-nums focus:outline-none focus:border-slate-700"
              />
            </label>
          </div>

          <div className="grid sm:grid-cols-3 gap-4 text-xs">
            <label className="space-y-1.5 block bg-white p-3.5 rounded-lg border border-slate-200">
              <span className="text-slate-600 font-medium block">Cost Partner / Bln (Rp Jt)</span>
              <input
                type="number"
                min={0}
                max={200}
                step={1}
                value={calcCostPartnerJt}
                onChange={(e) => setCalcCostPartnerJt(Math.max(0, Number(e.target.value) || 0))}
                className="w-full px-2.5 py-1.5 rounded border border-slate-300 text-slate-950 font-semibold tabular-nums focus:outline-none focus:border-slate-700"
              />
            </label>

            <label className="space-y-1.5 block bg-white p-3.5 rounded-lg border border-slate-200">
              <span className="text-slate-600 font-medium block">Website + Sistem / Bln (Rp Jt)</span>
              <input
                type="number"
                min={0}
                max={200}
                step={1}
                value={calcWebSystemJt}
                onChange={(e) => setCalcWebSystemJt(Math.max(0, Number(e.target.value) || 0))}
                className="w-full px-2.5 py-1.5 rounded border border-slate-300 text-slate-950 font-semibold tabular-nums focus:outline-none focus:border-slate-700"
              />
            </label>

            <label className="space-y-1.5 block bg-white p-3.5 rounded-lg border border-slate-200">
              <span className="text-slate-600 font-medium block">Entertain &amp; Operational / Bln (Rp Jt)</span>
              <input
                type="number"
                min={0}
                max={200}
                step={1}
                value={calcEntertainOpsJt}
                onChange={(e) => setCalcEntertainOpsJt(Math.max(0, Number(e.target.value) || 0))}
                className="w-full px-2.5 py-1.5 rounded border border-slate-300 text-slate-950 font-semibold tabular-nums focus:outline-none focus:border-slate-700"
              />
            </label>
          </div>

          {/* Calculator Live Output Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 text-xs tabular-nums">
            <div className="bg-white border border-slate-200 rounded-lg p-3.5">
              <span className="text-slate-500 block text-[11px]">Target Total ({calcMonths} Bln)</span>
              <strong className="text-sm sm:text-base font-extrabold text-slate-950 block mt-1">
                {formatRp(calcResult.targetAnnualRp)}
              </strong>
            </div>
            <div className="bg-white border border-slate-200 rounded-lg p-3.5">
              <span className="text-slate-500 block text-[11px]">Net Margin ({calcNetMarginPct}%)</span>
              <strong className="text-sm sm:text-base font-extrabold text-slate-950 block mt-1">
                {formatRp(calcResult.netMarginAnnualRp)}
              </strong>
              <span className="text-[11px] text-slate-600">
                {formatRp(calcResult.netMarginMonthlyRp)} / bln
              </span>
            </div>
            <div className="bg-white border border-slate-200 rounded-lg p-3.5">
              <span className="text-slate-500 block text-[11px]">Partner ({calcPartnerPct}%)</span>
              <strong className="text-sm sm:text-base font-extrabold text-slate-950 block mt-1">
                {formatRp(calcResult.partnerMonthlyRp)}/bln
              </strong>
              <span className="text-[11px] text-slate-600">
                {formatRp(calcResult.partnerAnnualRp)} / {calcMonths} bln
              </span>
            </div>
            <div className="bg-white border border-slate-200 rounded-lg p-3.5">
              <span className="text-slate-500 block text-[11px]">Owner ({calcResult.ownerSharePct}%)</span>
              <strong className="text-sm sm:text-base font-extrabold text-slate-950 block mt-1">
                {formatRp(calcResult.ownerMonthlyRp)}/bln
              </strong>
              <span className="text-[11px] text-slate-600">
                {formatRp(calcResult.ownerAnnualRp)} / {calcMonths} bln
              </span>
            </div>
            <div className="bg-white border border-slate-200 rounded-lg p-3.5 col-span-2 lg:col-span-1">
              <span className="text-slate-500 block text-[11px]">Fix Cost &amp; Net Unit</span>
              <strong className="text-sm sm:text-base font-extrabold text-slate-950 block mt-1">
                {formatRp(calcResult.fixCostMonthlyRp)}/bln
              </strong>
              <span className="text-[11px] text-slate-600">
                Surplus: <strong className="font-semibold text-slate-900">{formatRp(calcResult.netMarginAfterFixCostAnnualRp)}</strong> ({calcResult.roiOverFixCostPct}% ROI)
              </span>
            </div>
          </div>
        </div>

        {/* Interactive Month Inspector Strip */}
        <div className="bg-white border border-slate-200 rounded-xl p-4 flex flex-wrap items-center justify-between gap-4 text-xs">
          <div>
            <span className="text-slate-500 uppercase font-semibold text-[11px] block">
              Inspektor Bulan (Hover Grafik)
            </span>
            <strong className="text-slate-950 text-sm">{inspectedRow.monthLabel}</strong>
          </div>
          <div className="flex flex-wrap gap-5 tabular-nums">
            <div>
              <span className="text-slate-500 block text-[10px]">Target Omzet</span>
              <strong className="text-slate-950">{formatJt(inspectedRow.grossRevenueJt)}</strong>
            </div>
            <div>
              <span className="text-slate-500 block text-[10px]">Net Margin (5%)</span>
              <strong className="text-slate-900">{formatJt(inspectedRow.grossProfitJt)}</strong>
            </div>
            <div>
              <span className="text-slate-500 block text-[10px]">Partner (60%)</span>
              <strong className="text-slate-900">{formatJt(inspectedRow.harryShareJt)}</strong>
            </div>
            <div>
              <span className="text-slate-500 block text-[10px]">Owner (40%)</span>
              <strong className="text-slate-900">{formatJt(inspectedRow.ownerShareJt)}</strong>
            </div>
            <div>
              <span className="text-slate-500 block text-[10px]">Fix Cost</span>
              <strong className="text-slate-700">{formatJt(inspectedRow.opexAndSupportJt)}</strong>
            </div>
          </div>
        </div>

        {/* 4 Harmonized Alfacom Brand SVG Charts */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Chart 1 */}
          <div className="min-w-0 bg-white border border-slate-200 rounded-lg p-5 space-y-3 print-avoid-break">
            <div className="flex items-center justify-between text-xs">
              <strong className="text-slate-950">1. Omzet Bulanan &amp; Akumulasi Tahun</strong>
              <span className="text-slate-500">Bar: Bulanan · Garis: Kumulatif</span>
            </div>
            <svg viewBox="0 0 490 220" className="w-full h-auto">
              {[0, 0.25, 0.5, 0.75, 1].map((t, idx) => {
                const y = 180 - t * 145;
                return (
                  <line key={idx} x1="66" y1={y} x2="478" y2={y} stroke="#E2E8F0" strokeWidth="1" />
                );
              })}
              {simulation.rows.map((r, i) => {
                const x = 72 + i * 33.5;
                const h = (r.grossRevenueJt / maxMonthlyRev) * 140;
                const y = 180 - h;
                const isHov = hoveredMonthIdx === i;
                return (
                  <g key={r.monthIndex} onMouseEnter={() => setHoveredMonthIdx(i)} className="cursor-pointer">
                    <rect x={x} y={y} width="19" height={Math.max(2, h)} rx="3" fill={isHov ? '#043CA1' : '#0167D2'} fillOpacity={isHov ? 1 : 0.78} />
                    <text x={x + 9.5} y="198" textAnchor="middle" fill="#475569" fontSize="9">M{r.monthIndex}</text>
                  </g>
                );
              })}
              <polyline
                fill="none"
                stroke="#0F172A"
                strokeWidth="2.2"
                points={simulation.rows
                  .map((r, i) => `${81.5 + i * 33.5},${180 - (r.cumRevenueJt / maxCumRev) * 145}`)
                  .join(' ')}
              />
              {simulation.rows.map((r, i) => (
                <circle
                  key={r.monthIndex}
                  cx={81.5 + i * 33.5}
                  cy={180 - (r.cumRevenueJt / maxCumRev) * 145}
                  r={hoveredMonthIdx === i ? 4.5 : 3}
                  fill="#043CA1"
                  stroke="#FFFFFF"
                  strokeWidth="1.5"
                  onMouseEnter={() => setHoveredMonthIdx(i)}
                  className="cursor-pointer"
                />
              ))}
              <text x="60" y="38" textAnchor="end" fill="#043CA1" fontSize="8.5">{formatJt(maxCumRev)}</text>
              <text x="60" y="182" textAnchor="end" fill="#64748B" fontSize="8.5">0</text>
            </svg>
          </div>

          {/* Chart 2 */}
          <div className="min-w-0 bg-white border border-slate-200 rounded-lg p-5 space-y-3 print-avoid-break">
            <div className="flex items-center justify-between text-xs">
              <strong className="text-slate-950">2. Distribusi Net Margin 5% (60% : 40%)</strong>
              <span className="text-slate-500">Biru: Partner · Hijau: Owner</span>
            </div>
            <svg viewBox="0 0 490 220" className="w-full h-auto">
              {[0, 0.25, 0.5, 0.75, 1].map((t, idx) => {
                const y = 180 - t * 145;
                return (
                  <line key={idx} x1="66" y1={y} x2="478" y2={y} stroke="#E2E8F0" strokeWidth="1" />
                );
              })}
              {simulation.rows.map((r, i) => {
                const x = 72 + i * 33.5;
                const hHarry = (r.harryShareJt / maxShare) * 145;
                const hOwner = (r.ownerShareJt / maxShare) * 145;
                const yHarry = 180 - hHarry;
                const yOwner = yHarry - hOwner;
                return (
                  <g key={r.monthIndex} onMouseEnter={() => setHoveredMonthIdx(i)} className="cursor-pointer">
                    <rect x={x} y={yHarry} width="19" height={Math.max(1, hHarry)} fill="#0167D2" rx="2" />
                    <rect x={x} y={yOwner} width="19" height={Math.max(1, hOwner)} fill="#22BC16" rx="2" />
                    <text x={x + 9.5} y="198" textAnchor="middle" fill="#475569" fontSize="9">M{r.monthIndex}</text>
                  </g>
                );
              })}
              <text x="60" y="38" textAnchor="end" fill="#475569" fontSize="8.5">{formatJt(maxShare)}</text>
              <text x="60" y="182" textAnchor="end" fill="#64748B" fontSize="8.5">0</text>
            </svg>
          </div>

          {/* Chart 3 */}
          <div className="min-w-0 bg-white border border-slate-200 rounded-lg p-5 space-y-3 print-avoid-break">
            <div className="flex items-center justify-between text-xs">
              <strong className="text-slate-950">3. Akumulasi Net Margin vs Fix Cost</strong>
              <span className="text-slate-600 font-medium">
                Margin 5% (Hijau) vs Fix Cost (Merah)
              </span>
            </div>
            <svg viewBox="0 0 490 220" className="w-full h-auto">
              {[0, 0.25, 0.5, 0.75, 1].map((t, idx) => {
                const y = 180 - t * 145;
                return (
                  <line key={idx} x1="66" y1={y} x2="478" y2={y} stroke="#E2E8F0" strokeWidth="1" />
                );
              })}
              <polygon
                fill="rgba(34, 188, 22, 0.12)"
                points={`81.5,180 ${simulation.rows
                  .map((r, i) => `${81.5 + i * 33.5},${180 - (r.cumGrossProfitJt / maxBepY) * 145}`)
                  .join(' ')} ${81.5 + 11 * 33.5},180`}
              />
              <polyline
                fill="none"
                stroke="#16A34A"
                strokeWidth="2.4"
                points={simulation.rows
                  .map((r, i) => `${81.5 + i * 33.5},${180 - (r.cumGrossProfitJt / maxBepY) * 145}`)
                  .join(' ')}
              />
              <polyline
                fill="none"
                stroke="#DC2626"
                strokeWidth="2"
                strokeDasharray="5 4"
                points={simulation.rows
                  .map((r, i) => `${81.5 + i * 33.5},${180 - (r.cumOpexJt / maxBepY) * 145}`)
                  .join(' ')}
              />
              {simulation.rows.map((r, i) => {
                const x = 81.5 + i * 33.5;
                const yGp = 180 - (r.cumGrossProfitJt / maxBepY) * 145;
                return (
                  <g key={r.monthIndex} onMouseEnter={() => setHoveredMonthIdx(i)} className="cursor-pointer">
                    <circle cx={x} cy={yGp} r={3} fill="#16A34A" stroke="#FFFFFF" strokeWidth="1.5" />
                    <text x={x} y="198" textAnchor="middle" fill="#475569" fontSize="9">M{r.monthIndex}</text>
                  </g>
                );
              })}
              <text x="60" y="38" textAnchor="end" fill="#15803D" fontSize="8.5">{formatJt(maxBepY)}</text>
              <text x="60" y="182" textAnchor="end" fill="#64748B" fontSize="8.5">0</text>
            </svg>
          </div>

          {/* Chart 4 */}
          <div className="min-w-0 bg-white border border-slate-200 rounded-lg p-5 space-y-3 print-avoid-break">
            <div className="flex items-center justify-between text-xs">
              <strong className="text-slate-950">4. Perbandingan 3 Level Target</strong>
              <span className="text-slate-500">Merah: Worst · Biru: Realistic · Hijau: Optimist</span>
            </div>
            <svg viewBox="0 0 490 220" className="w-full h-auto">
              {[0, 0.25, 0.5, 0.75, 1].map((t, idx) => {
                const y = 180 - t * 145;
                return (
                  <line key={idx} x1="66" y1={y} x2="478" y2={y} stroke="#E2E8F0" strokeWidth="1" />
                );
              })}
              {[
                { label: 'Target Thn', getter: (s: SimulationSummary) => s.totalRevenueJt, max: 18000 },
                { label: 'Margin 5%', getter: (s: SimulationSummary) => s.totalGrossProfitJt, max: 1000 },
                { label: 'Partner', getter: (s: SimulationSummary) => s.totalHarryShareJt, max: 1000 },
                { label: 'Owner', getter: (s: SimulationSummary) => s.totalOwnerShareJt, max: 1000 },
                { label: 'Fix Cost', getter: (s: SimulationSummary) => s.totalOpexJt, max: 1000 },
              ].map((metric, mIdx) => {
                const groupX = 80 + mIdx * 81;
                const colors = ['#DC2626', '#0167D2', '#22BC16'];
                return (
                  <g key={metric.label}>
                    {comparisonSummaries.map((cs, cIdx) => {
                      const val = Math.max(0, metric.getter(cs));
                      const h = (val / metric.max) * 140;
                      return (
                        <rect
                          key={cIdx}
                          x={groupX + cIdx * 17}
                          y={180 - h}
                          width="14"
                          height={Math.max(2, h)}
                          rx="2"
                          fill={colors[cIdx]}
                        />
                      );
                    })}
                    <text x={groupX + 24} y="198" textAnchor="middle" fill="#475569" fontSize="9" fontWeight="600">
                      {metric.label}
                    </text>
                  </g>
                );
              })}
              <text x="60" y="38" textAnchor="end" fill="#64748B" fontSize="8.5">100%</text>
              <text x="60" y="182" textAnchor="end" fill="#64748B" fontSize="8.5">0</text>
            </svg>
          </div>
        </div>

        {/* Complete 12-Month Ledger Table */}
        <div className="space-y-3">
          <h3 className="font-bold text-slate-950 text-base">
            Proyeksi Bulanan M1 – M12 ({TARGET_ACHIEVEMENT_LEVELS.find((l) => l.scenarioKey === params.scenario)?.level})
          </h3>
          <div className="overflow-x-auto border border-slate-200 rounded-lg">
            <table className="w-full text-[11px] text-right border-collapse tabular-nums">
              <thead>
                <tr className="bg-slate-900 text-white border-b border-slate-800">
                  <th className="p-2.5 text-left">Bulan</th>
                  <th className="p-2.5">Target Omzet</th>
                  <th className="p-2.5">Net Margin (5%)</th>
                  <th className="p-2.5">Partner (60%)</th>
                  <th className="p-2.5">Owner (40%)</th>
                  <th className="p-2.5">Fix Cost</th>
                  <th className="p-2.5">Cum. Omzet</th>
                  <th className="p-2.5">Cum. Margin</th>
                  <th className="p-2.5">Cum. Fix Cost</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {simulation.rows.map((r, i) => (
                  <tr
                    key={r.monthIndex}
                    onMouseEnter={() => setHoveredMonthIdx(i)}
                    className={hoveredMonthIdx === i ? 'bg-slate-100' : ''}
                  >
                    <td className="p-2.5 text-left font-bold text-slate-950">{r.monthLabel}</td>
                    <td className="p-2.5 font-bold text-slate-950">{formatJt(r.grossRevenueJt, false)}</td>
                    <td className="p-2.5 text-slate-900 font-semibold">{formatJt(r.grossProfitJt, false)}</td>
                    <td className="p-2.5 text-slate-900 font-semibold">{formatJt(r.harryShareJt, false)}</td>
                    <td className="p-2.5 text-slate-800 font-medium">{formatJt(r.ownerShareJt, false)}</td>
                    <td className="p-2.5 text-slate-600">{formatJt(r.opexAndSupportJt, false)}</td>
                    <td className="p-2.5 text-slate-700">{formatJt(r.cumRevenueJt)}</td>
                    <td className="p-2.5 text-slate-800">{formatJt(r.cumGrossProfitJt)}</td>
                    <td className="p-2.5 text-slate-600">{formatJt(r.cumOpexJt)}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="bg-slate-100 text-slate-950 font-bold border-t-2 border-slate-300">
                  <td className="p-3 text-left">TOTAL 12 BLN</td>
                  <td className="p-3">{formatJt(simulation.totalRevenueJt)}</td>
                  <td className="p-3">{formatJt(simulation.totalGrossProfitJt)}</td>
                  <td className="p-3">{formatJt(simulation.totalHarryShareJt)}</td>
                  <td className="p-3">{formatJt(simulation.totalOwnerShareJt)}</td>
                  <td className="p-3">{formatJt(simulation.totalOpexJt)}</td>
                  <td className="p-3">{formatJt(simulation.totalRevenueJt)}</td>
                  <td className="p-3">{formatJt(simulation.totalGrossProfitJt)}</td>
                  <td className="p-3">{formatJt(simulation.totalOpexJt)}</td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
};
