import React, { useState } from 'react';
import { ScenarioKey } from '../data/proposalData';
import {
  computeFinancialSimulation,
  formatJt,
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

  const inspectedRow = simulation.rows[hoveredMonthIdx] || simulation.rows[11];

  const scenKeys: ScenarioKey[] = ['conservative', 'base', 'optimistic'];
  const comparisonSummaries = scenKeys.map((key) =>
    computeFinancialSimulation({
      scenario: key,
      sharingBasis: params.sharingBasis,
      dealScalePct: 100,
      grossMarginPct: key === 'conservative' ? 30 : key === 'base' ? 32 : 34,
      passThroughPct: key === 'conservative' ? 25 : key === 'base' ? 22 : 20,
      monthlySupportJt: 15,
    })
  );

  const maxMonthlyRev = Math.max(200, ...simulation.rows.map((r) => r.grossRevenueJt));
  const maxCumRev = Math.max(1000, ...simulation.rows.map((r) => r.cumRevenueJt));
  const maxShare = Math.max(50, ...simulation.rows.map((r) => r.harryShareJt + r.ownerShareJt));
  const maxBepY = Math.max(
    500,
    ...simulation.rows.map((r) => Math.max(r.cumGrossProfitJt, r.cumOpexJt))
  );

  const stressTests = [
    {
      label: '1. Closing Rate Turun 20%',
      rev: simulation.totalRevenueJt * 0.8,
      gp: simulation.totalGrossProfitJt * 0.8,
      net: simulation.totalGrossProfitJt * 0.8 - simulation.totalOpexJt,
      mitigation: 'Kualifikasi SQL ketat & libatkan Presales saat presentasi.',
    },
    {
      label: '2. Average Deal Size Turun 15%',
      rev: simulation.totalRevenueJt * 0.85,
      gp: simulation.totalGrossProfitJt * 0.85,
      net: simulation.totalGrossProfitJt * 0.85 - simulation.totalOpexJt,
      mitigation: 'Upsell kontrak Managed IT (AMC) pada setiap pengadaan.',
    },
    {
      label: '3. Siklus Penjualan Mundur 2 Bulan',
      rev: simulation.totalRevenueJt * 0.75,
      gp: simulation.totalGrossProfitJt * 0.75,
      net: simulation.totalGrossProfitJt * 0.75 - simulation.totalOpexJt * 0.85,
      mitigation: 'Tranche modal 3 & 4 otomatis ditahan sesuai gate.',
    },
    {
      label: '4. Biaya Operasional Naik 20%',
      rev: simulation.totalRevenueJt,
      gp: simulation.totalGrossProfitJt,
      net: simulation.totalGrossProfitJt - simulation.totalOpexJt * 1.2,
      mitigation: 'Diserap Contingency Fund & realokasi ke kanal referral.',
    },
    {
      label: '5. Keterlambatan Bayar (DSO 75 Hari)',
      rev: simulation.totalRevenueJt,
      gp: simulation.totalGrossProfitJt,
      net: simulation.totalNetUnitContributionJt,
      mitigation: 'DP 30–50% untuk hardware & komisi dibayar Cash Basis.',
    },
  ];

  return (
    <section
      id="simulasi-keuangan"
      className="py-12 sm:py-16 bg-white border-b border-slate-200 overflow-x-clip print-break-before"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 min-w-0">
        {/* Header */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-3xl space-y-1">
            <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">
              07 · Bagi Hasil 60:40 &amp; Simulator 12 Bulan
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight [text-wrap:balance]">
              Simulasi Pembagian Hasil &amp; Proyeksi Keuangan
            </h2>
          </div>

          <button
            type="button"
            onClick={onResetParams}
            className="no-print px-3.5 py-2 rounded-lg border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-slate-700 transition-colors cursor-pointer"
          >
            Reset Simulator
          </button>
        </div>

        {/* Simulasi A vs B vs PE */}
        <div className="grid md:grid-cols-3 gap-4 text-xs">
          <div className="p-4 rounded-xl bg-white border border-rose-200 space-y-2.5">
            <div className="flex items-center justify-between">
              <strong className="text-rose-700 uppercase">Simulasi A · Omzet Bruto</strong>
              <span className="text-rose-600 font-semibold">Berisiko</span>
            </div>
            <p className="text-slate-600">
              Proyek Rp1 M (HPP 68%, Margin Rp320 Jt). Jika 60% dari omzet:
            </p>
            <div className="bg-slate-50 p-3 rounded-lg border border-slate-200 space-y-1 tabular-nums">
              <div className="flex justify-between"><span>Laba Kotor</span><span>Rp320 Jt</span></div>
              <div className="flex justify-between text-blue-700"><span>Harry (60% Omzet)</span><span>Rp600 Jt</span></div>
              <div className="flex justify-between text-rose-700 font-bold border-t border-slate-200 pt-1"><span>Sisa Owner</span><span>-Rp280 Jt</span></div>
            </div>
          </div>

          <div
            className={`p-4 rounded-xl border cursor-pointer transition-colors space-y-2.5 bg-white ${
              params.sharingBasis === 'contribution_margin'
                ? 'border-emerald-600 ring-1 ring-emerald-600'
                : 'border-slate-200 hover:border-emerald-400'
            }`}
            onClick={() => onUpdateParams({ sharingBasis: 'contribution_margin' })}
          >
            <div className="flex items-center justify-between">
              <strong className="text-emerald-700 uppercase">Simulasi B · Margin Kontribusi</strong>
              <span className="text-emerald-700 font-bold">Rekomendasi</span>
            </div>
            <p className="text-slate-600">
              Owner pulihkan 100% HPP dahulu, lalu margin Rp320 Jt dibagi 60:40:
            </p>
            <div className="bg-slate-50 p-3 rounded-lg border border-slate-200 space-y-1 tabular-nums">
              <div className="flex justify-between"><span>Net Margin</span><span>Rp320 Jt</span></div>
              <div className="flex justify-between text-blue-700"><span>Harry (60%)</span><span>Rp192 Jt</span></div>
              <div className="flex justify-between text-emerald-700 font-bold border-t border-slate-200 pt-1"><span>Owner Net (40%)</span><span>Rp128 Jt</span></div>
            </div>
          </div>

          <div
            className={`p-4 rounded-xl border cursor-pointer transition-colors space-y-2.5 bg-white ${
              params.sharingBasis === 'eligible_revenue'
                ? 'border-blue-600 ring-1 ring-blue-600'
                : 'border-slate-200 hover:border-blue-400'
            }`}
            onClick={() => onUpdateParams({ sharingBasis: 'eligible_revenue' })}
          >
            <div className="flex items-center justify-between">
              <strong className="text-blue-700 uppercase">Model PE · Pendapatan Eligible</strong>
              <span className="text-blue-700 font-bold">Ideal Jasa/SLA</span>
            </div>
            <p className="text-slate-600">
              Setelah PPN &amp; pass-through (22%) keluar, sisa PE Rp780 Jt dibagi 60:40:
            </p>
            <div className="bg-slate-50 p-3 rounded-lg border border-slate-200 space-y-1 tabular-nums">
              <div className="flex justify-between"><span>Pendapatan Eligible</span><span>Rp780 Jt</span></div>
              <div className="flex justify-between text-blue-700"><span>Harry (60%)</span><span>Rp468 Jt</span></div>
              <div className="flex justify-between text-emerald-700 font-bold border-t border-slate-200 pt-1"><span>Owner (40%)</span><span>Rp312 Jt</span></div>
            </div>
          </div>
        </div>

        {/* Clean Light Interactive Sliders Panel */}
        <div className="no-print bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h3 className="font-bold text-sm text-slate-950">
                Uji Sensitivitas Langsung
              </h3>
              <p className="text-xs text-slate-600">
                Geser parameter untuk melihat perubahan break-even dan bagi hasil secara instan.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-1 p-1 bg-white rounded-lg border border-slate-200">
              {(['conservative', 'base', 'optimistic'] as ScenarioKey[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() =>
                    onUpdateParams({
                      scenario: key,
                      dealScalePct: 100,
                      grossMarginPct: key === 'conservative' ? 30 : key === 'base' ? 32 : 34,
                      passThroughPct: key === 'conservative' ? 25 : key === 'base' ? 22 : 20,
                    })
                  }
                  className={`px-3 py-1.5 rounded-md text-xs font-semibold cursor-pointer ${
                    params.scenario === key ? 'bg-blue-600 text-white' : 'text-slate-600 hover:text-slate-950'
                  }`}
                >
                  {key === 'conservative' ? 'Target Dasar (4,8M)' : key === 'base' ? 'Growth Base (8,6M)' : 'Optimis (13,5M)'}
                </button>
              ))}
            </div>
          </div>

          <div className="grid sm:grid-cols-3 gap-6 text-xs">
            <label className="space-y-1.5 block">
              <div className="flex justify-between">
                <span className="text-slate-700 font-medium">Skala Omzet</span>
                <span className="font-bold text-blue-700 tabular-nums">{params.dealScalePct}%</span>
              </div>
              <input
                type="range"
                min={60}
                max={150}
                step={5}
                value={params.dealScalePct}
                onChange={(e) => onUpdateParams({ dealScalePct: Number(e.target.value) })}
                className="w-full accent-blue-600 cursor-pointer"
              />
              <span className="text-[11px] text-slate-500 block">
                Revenue: <strong className="text-slate-950">{formatJt(simulation.totalRevenueJt)}</strong>
              </span>
            </label>

            <label className="space-y-1.5 block">
              <div className="flex justify-between">
                <span className="text-slate-700 font-medium">Gross Margin</span>
                <span className="font-bold text-emerald-700 tabular-nums">{params.grossMarginPct}%</span>
              </div>
              <input
                type="range"
                min={18}
                max={50}
                step={1}
                value={params.grossMarginPct}
                onChange={(e) => onUpdateParams({ grossMarginPct: Number(e.target.value) })}
                className="w-full accent-emerald-600 cursor-pointer"
              />
              <span className="text-[11px] text-slate-500 block">
                Gross Profit: <strong className="text-slate-950">{formatJt(simulation.totalGrossProfitJt)}</strong>
              </span>
            </label>

            <label className="space-y-1.5 block">
              <div className="flex justify-between">
                <span className="text-slate-700 font-medium">Porsi Pass-Through</span>
                <span className="font-bold text-blue-700 tabular-nums">{params.passThroughPct}%</span>
              </div>
              <input
                type="range"
                min={0}
                max={45}
                step={1}
                value={params.passThroughPct}
                onChange={(e) => onUpdateParams({ passThroughPct: Number(e.target.value) })}
                className="w-full accent-blue-600 cursor-pointer"
              />
              <span className="text-[11px] text-slate-500 block">
                Pendapatan Eligible: <strong className="text-slate-950">{formatJt(simulation.totalEligibleRevenueJt)}</strong>
              </span>
            </label>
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
              <span className="text-slate-500 block text-[10px]">Revenue</span>
              <strong className="text-slate-950">{formatJt(inspectedRow.grossRevenueJt)}</strong>
            </div>
            <div>
              <span className="text-slate-500 block text-[10px]">Gross Profit</span>
              <strong className="text-emerald-700">{formatJt(inspectedRow.grossProfitJt)}</strong>
            </div>
            <div>
              <span className="text-slate-500 block text-[10px]">Harry (60%)</span>
              <strong className="text-blue-700">{formatJt(inspectedRow.harryShareJt)}</strong>
            </div>
            <div>
              <span className="text-slate-500 block text-[10px]">Owner (40%)</span>
              <strong className="text-emerald-700">{formatJt(inspectedRow.ownerShareJt)}</strong>
            </div>
            <div>
              <span className="text-slate-500 block text-[10px]">Cum. Cash Net</span>
              <strong className={inspectedRow.cumNetCashJt >= 0 ? 'text-emerald-700' : 'text-rose-600'}>
                {formatJt(inspectedRow.cumNetCashJt)}
              </strong>
            </div>
          </div>
        </div>

        {/* 4 Interactive Vector SVG Charts */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Chart 1 */}
          <div className="min-w-0 bg-white border border-slate-200 rounded-xl p-5 space-y-3 print-avoid-break">
            <div className="flex items-center justify-between text-xs">
              <strong className="text-slate-950">1. Pertumbuhan Revenue Bulanan &amp; Kumulatif</strong>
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
                    <rect x={x} y={y} width="19" height={Math.max(2, h)} rx="3" fill={isHov ? '#1D4ED8' : '#3B82F6'} />
                    <text x={x + 9.5} y="198" textAnchor="middle" fill="#475569" fontSize="9">M{r.monthIndex}</text>
                  </g>
                );
              })}
              <polyline
                fill="none"
                stroke="#0284C7"
                strokeWidth="2.5"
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
                  fill="#0284C7"
                  stroke="#FFFFFF"
                  strokeWidth="1.5"
                  onMouseEnter={() => setHoveredMonthIdx(i)}
                  className="cursor-pointer"
                />
              ))}
              <text x="60" y="38" textAnchor="end" fill="#0284C7" fontSize="8.5">{formatJt(maxCumRev)}</text>
              <text x="60" y="182" textAnchor="end" fill="#64748B" fontSize="8.5">0</text>
            </svg>
          </div>

          {/* Chart 2 */}
          <div className="min-w-0 bg-white border border-slate-200 rounded-xl p-5 space-y-3 print-avoid-break">
            <div className="flex items-center justify-between text-xs">
              <strong className="text-slate-950">2. Distribusi Bagi Hasil (60% : 40%)</strong>
              <span className="text-slate-500">Biru: Harry · Hijau: Owner</span>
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
                    <rect x={x} y={yHarry} width="19" height={Math.max(1, hHarry)} fill="#2563EB" rx="2" />
                    <rect x={x} y={yOwner} width="19" height={Math.max(1, hOwner)} fill="#059669" rx="2" />
                    <text x={x + 9.5} y="198" textAnchor="middle" fill="#475569" fontSize="9">M{r.monthIndex}</text>
                  </g>
                );
              })}
              <text x="60" y="38" textAnchor="end" fill="#475569" fontSize="8.5">{formatJt(maxShare)}</text>
              <text x="60" y="182" textAnchor="end" fill="#64748B" fontSize="8.5">0</text>
            </svg>
          </div>

          {/* Chart 3 */}
          <div className="min-w-0 bg-white border border-slate-200 rounded-xl p-5 space-y-3 print-avoid-break">
            <div className="flex items-center justify-between text-xs">
              <strong className="text-slate-950">3. Kurva Break-Even (GP vs OpEx)</strong>
              <span className="font-bold text-emerald-700">
                BEP: {simulation.breakEvenMonth ? `Bulan ke-${simulation.breakEvenMonth}` : 'Belum Tercapai'}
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
                fill="rgba(5, 150, 105, 0.12)"
                points={`81.5,180 ${simulation.rows
                  .map((r, i) => `${81.5 + i * 33.5},${180 - (r.cumGrossProfitJt / maxBepY) * 145}`)
                  .join(' ')} ${81.5 + 11 * 33.5},180`}
              />
              <polyline
                fill="none"
                stroke="#059669"
                strokeWidth="2.5"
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
                const isBep = simulation.breakEvenMonth === r.monthIndex;
                return (
                  <g key={r.monthIndex} onMouseEnter={() => setHoveredMonthIdx(i)} className="cursor-pointer">
                    <circle cx={x} cy={yGp} r={isBep ? 6 : 3} fill={isBep ? '#0F172A' : '#059669'} stroke="#FFFFFF" strokeWidth="1.5" />
                    <text x={x} y="198" textAnchor="middle" fill="#475569" fontSize="9">M{r.monthIndex}</text>
                  </g>
                );
              })}
              <text x="60" y="38" textAnchor="end" fill="#059669" fontSize="8.5">{formatJt(maxBepY)}</text>
              <text x="60" y="182" textAnchor="end" fill="#64748B" fontSize="8.5">0</text>
            </svg>
          </div>

          {/* Chart 4 */}
          <div className="min-w-0 bg-white border border-slate-200 rounded-xl p-5 space-y-3 print-avoid-break">
            <div className="flex items-center justify-between text-xs">
              <strong className="text-slate-950">4. Perbandingan 3 Skenario</strong>
              <span className="text-slate-500">Abu: 4,8M · Biru: 8,6M · Toska: 13,5M</span>
            </div>
            <svg viewBox="0 0 490 220" className="w-full h-auto">
              {[0, 0.25, 0.5, 0.75, 1].map((t, idx) => {
                const y = 180 - t * 145;
                return (
                  <line key={idx} x1="66" y1={y} x2="478" y2={y} stroke="#E2E8F0" strokeWidth="1" />
                );
              })}
              {[
                { label: 'Revenue', getter: (s: SimulationSummary) => s.totalRevenueJt },
                { label: 'Gross Profit', getter: (s: SimulationSummary) => s.totalGrossProfitJt },
                { label: 'Harry 60%', getter: (s: SimulationSummary) => s.totalHarryShareJt },
                { label: 'Owner 40%', getter: (s: SimulationSummary) => s.totalOwnerShareJt },
                { label: 'Net Contrib', getter: (s: SimulationSummary) => s.totalNetUnitContributionJt },
              ].map((metric, mIdx) => {
                const groupX = 80 + mIdx * 81;
                const colors = ['#94A3B8', '#2563EB', '#0284C7'];
                return (
                  <g key={metric.label}>
                    {comparisonSummaries.map((cs, cIdx) => {
                      const val = Math.max(0, metric.getter(cs));
                      const h = (val / 13500) * 145;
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
              <text x="60" y="38" textAnchor="end" fill="#64748B" fontSize="8.5">Rp13,5M</text>
              <text x="60" y="182" textAnchor="end" fill="#64748B" fontSize="8.5">0</text>
            </svg>
          </div>
        </div>

        {/* Stress Test Table */}
        <div className="space-y-3 print-avoid-break">
          <h3 className="font-bold text-slate-950 text-base">Uji Ketahanan Finansial</h3>
          <div className="overflow-x-auto border border-slate-200 rounded-xl">
            <table className="w-full text-xs text-left border-collapse tabular-nums">
              <thead>
                <tr className="bg-slate-50 text-slate-900 border-b border-slate-200">
                  <th className="p-3">Skenario Tekanan</th>
                  <th className="p-3 text-right">Revenue</th>
                  <th className="p-3 text-right">Gross Profit</th>
                  <th className="p-3 text-right">Net Unit</th>
                  <th className="p-3">Mitigasi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {stressTests.map((st) => (
                  <tr key={st.label}>
                    <td className="p-3 font-semibold text-slate-950">{st.label}</td>
                    <td className="p-3 text-right">{formatJt(st.rev)}</td>
                    <td className="p-3 text-right">{formatJt(st.gp)}</td>
                    <td className={`p-3 text-right font-bold ${st.net >= 0 ? 'text-emerald-700' : 'text-rose-700'}`}>
                      {st.net >= 0 ? '+' : ''}{formatJt(st.net)}
                    </td>
                    <td className="p-3 text-slate-600">{st.mitigation}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Complete 12-Month Ledger Table */}
        <div className="space-y-3">
          <h3 className="font-bold text-slate-950 text-base">Proyeksi Keuangan Bulan 1 – Bulan 12</h3>
          <div className="overflow-x-auto border border-slate-200 rounded-xl">
            <table className="w-full text-[11px] text-right border-collapse tabular-nums">
              <thead>
                <tr className="bg-slate-50 text-slate-900 border-b border-slate-200">
                  <th className="p-2.5 text-left">Bulan</th>
                  <th className="p-2.5">Leads</th>
                  <th className="p-2.5">Mtg</th>
                  <th className="p-2.5">Prop</th>
                  <th className="p-2.5">Deals</th>
                  <th className="p-2.5">Revenue</th>
                  <th className="p-2.5">COGS</th>
                  <th className="p-2.5">Gross Profit</th>
                  <th className="p-2.5">OpEx+Sup</th>
                  <th className="p-2.5 text-blue-700">Harry (60%)</th>
                  <th className="p-2.5 text-emerald-700">Owner (40%)</th>
                  <th className="p-2.5">Cum. Rev</th>
                  <th className="p-2.5">Cum. Cash</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {simulation.rows.map((r, i) => (
                  <tr
                    key={r.monthIndex}
                    onMouseEnter={() => setHoveredMonthIdx(i)}
                    className={hoveredMonthIdx === i ? 'bg-blue-50/70' : ''}
                  >
                    <td className="p-2.5 text-left font-semibold text-slate-950">{r.monthLabel}</td>
                    <td className="p-2.5">{r.leads}</td>
                    <td className="p-2.5">{r.meetings}</td>
                    <td className="p-2.5">{r.proposals}</td>
                    <td className="p-2.5 font-bold">{r.deals}</td>
                    <td className="p-2.5 font-bold text-slate-950">{formatJt(r.grossRevenueJt, false)}</td>
                    <td className="p-2.5 text-slate-500">({formatJt(r.cogsJt, false)})</td>
                    <td className="p-2.5 text-emerald-700 font-semibold">{formatJt(r.grossProfitJt, false)}</td>
                    <td className="p-2.5 text-slate-500">({formatJt(r.opexAndSupportJt, false)})</td>
                    <td className="p-2.5 text-blue-700 font-semibold">{formatJt(r.harryShareJt, false)}</td>
                    <td className="p-2.5 text-emerald-700 font-semibold">{formatJt(r.ownerShareJt, false)}</td>
                    <td className="p-2.5 text-slate-700">{formatJt(r.cumRevenueJt)}</td>
                    <td className={`p-2.5 font-bold ${r.cumNetCashJt >= 0 ? 'text-slate-950' : 'text-rose-600'}`}>
                      {formatJt(r.cumNetCashJt)}
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="bg-slate-100 text-slate-950 font-bold border-t-2 border-slate-300">
                  <td className="p-3 text-left">TOTAL 12 BLN</td>
                  <td className="p-3">{simulation.totalLeads.toLocaleString('id-ID')}</td>
                  <td className="p-3">{simulation.totalMeetings}</td>
                  <td className="p-3">{simulation.totalProposals}</td>
                  <td className="p-3">{simulation.totalDeals}</td>
                  <td className="p-3 text-blue-700">{formatJt(simulation.totalRevenueJt)}</td>
                  <td className="p-3">({formatJt(simulation.totalCogsJt)})</td>
                  <td className="p-3 text-emerald-700">{formatJt(simulation.totalGrossProfitJt)}</td>
                  <td className="p-3">({formatJt(simulation.totalOpexJt)})</td>
                  <td className="p-3 text-blue-700">{formatJt(simulation.totalHarryShareJt)}</td>
                  <td className="p-3 text-emerald-700">{formatJt(simulation.totalOwnerShareJt)}</td>
                  <td className="p-3">{formatJt(simulation.totalRevenueJt)}</td>
                  <td className="p-3 text-emerald-700">
                    {simulation.totalNetUnitContributionJt >= 0 ? '+' : ''}
                    {formatJt(simulation.totalNetUnitContributionJt)}
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
};
