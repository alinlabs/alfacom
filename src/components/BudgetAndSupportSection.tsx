import React, { useState } from 'react';
import { BUDGET_PRESETS, BudgetPresetKey } from '../data/proposalData';
import { evaluateClawback, formatRp } from '../utils/financialModel';

interface BudgetAndSupportSectionProps {
  budgetPreset: BudgetPresetKey;
  onChangeBudgetPreset: (key: BudgetPresetKey) => void;
}

export const BudgetAndSupportSection: React.FC<BudgetAndSupportSectionProps> = ({
  budgetPreset,
  onChangeBudgetPreset,
}) => {
  const [activityPct, setActivityPct] = useState<number>(85);
  const [gpJt, setGpJt] = useState<number>(480);
  const [ownerBlocker, setOwnerBlocker] = useState<boolean>(false);

  const activeBudget = BUDGET_PRESETS[budgetPreset];
  const totalBudget = activeBudget.items.reduce((sum, i) => sum + i.amount, 0);

  const clawbackResult = evaluateClawback({
    monthsReceived: 12,
    monthlySupportRp: 15_000_000,
    activityAchievementPct: activityPct,
    cumulativeGrossProfitRp: gpJt * 1_000_000,
    ownerDelayExemption: ownerBlocker,
  });

  const supportSlices = [
    { label: 'Mobilitas & Client Meetings', amt: 4.5, pct: 30, color: '#0F172A' },
    { label: 'Business Networking & Event', amt: 3.0, pct: 20, color: '#2563EB' },
    { label: 'Presentasi & Proposal Kit', amt: 3.0, pct: 20, color: '#0284C7' },
    { label: 'LinkedIn & Database B2B', amt: 2.5, pct: 16.7, color: '#60A5FA' },
    { label: 'Administrasi & Cadangan', amt: 2.0, pct: 13.3, color: '#CBD5E1' },
  ];

  return (
    <section
      id="anggaran-dukungan"
      className="py-12 sm:py-16 bg-white border-b border-slate-200 overflow-x-clip print-break-before"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14 min-w-0">
        {/* 08. Alokasi Modal Strategis Rp1 Miliar */}
        <div className="space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl space-y-1">
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">
                08 · Plafon Modal Rp1 Miliar
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950">
                Alokasi Anggaran, 4 Tranche &amp; Batas Otorisasi
              </h2>
            </div>

            <div className="no-print flex flex-wrap gap-1 p-1 bg-slate-100 rounded-lg border border-slate-200">
              {(['balanced', 'delivery', 'conservative', 'aggressive'] as BudgetPresetKey[]).map(
                (key) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => onChangeBudgetPreset(key)}
                    className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      budgetPreset === key
                        ? 'bg-white text-slate-950 shadow-xs'
                        : 'text-slate-600 hover:text-slate-950'
                    }`}
                  >
                    {BUDGET_PRESETS[key].shortLabel}
                  </button>
                )
              )}
            </div>
          </div>

          <div className="grid lg:grid-cols-12 gap-6 items-stretch">
            {/* Horizontal Bar Visualization */}
            <div className="lg:col-span-7 min-w-0 bg-white border border-slate-200 rounded-xl p-5 space-y-4">
              <div className="flex items-center justify-between text-xs">
                <strong className="text-slate-950">{activeBudget.label}</strong>
                <span className="font-bold text-blue-700 tabular-nums">
                  Total: {formatRp(totalBudget)}
                </span>
              </div>
              <p className="text-xs text-slate-600">{activeBudget.description}</p>

              <div className="space-y-2.5 pt-1">
                {activeBudget.items.map((item) => {
                  const pct = (item.amount / 1_000_000_000) * 100;
                  return (
                    <div key={item.id} className="space-y-1 text-xs">
                      <div className="flex justify-between gap-2">
                        <span className="font-medium text-slate-800 truncate">{item.category}</span>
                        <span className="font-semibold text-slate-950 shrink-0 tabular-nums">
                          {formatRp(item.amount)} ({pct.toFixed(0)}%)
                        </span>
                      </div>
                      <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-blue-600 rounded-full"
                          style={{ width: `${Math.min(100, pct * 3.5)}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 4 Milestone Tranches + Authorization Controls */}
            <div className="lg:col-span-5 min-w-0 flex flex-col justify-between space-y-4">
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-3">
                <p className="text-xs font-bold uppercase tracking-wider text-blue-700">
                  Pencairan Bertahap (4 Tranche)
                </p>
                <div className="space-y-2 text-xs tabular-nums">
                  <div className="p-3 rounded-lg bg-white border border-slate-200 flex justify-between items-center gap-2">
                    <div>
                      <strong className="text-slate-950 block">Tranche 1 · Bulan 1</strong>
                      <span className="text-slate-500 text-[11px]">CRM, Sales Kit, Database Akun</span>
                    </div>
                    <span className="font-bold text-blue-700 shrink-0">Rp250 Jt (25%)</span>
                  </div>
                  <div className="p-3 rounded-lg bg-white border border-slate-200 flex justify-between items-center gap-2">
                    <div>
                      <strong className="text-slate-950 block">Tranche 2 · Bulan 4</strong>
                      <span className="text-slate-500 text-[11px]">Pipeline ≥3× target &amp; kontrak awal</span>
                    </div>
                    <span className="font-bold text-blue-700 shrink-0">Rp300 Jt (30%)</span>
                  </div>
                  <div className="p-3 rounded-lg bg-white border border-slate-200 flex justify-between items-center gap-2">
                    <div>
                      <strong className="text-slate-950 block">Tranche 3 · Bulan 7</strong>
                      <span className="text-slate-500 text-[11px]">Rev tercapai &amp; min. 3–4 AMC</span>
                    </div>
                    <span className="font-bold text-blue-700 shrink-0">Rp250 Jt (25%)</span>
                  </div>
                  <div className="p-3 rounded-lg bg-white border border-slate-200 flex justify-between items-center gap-2">
                    <div>
                      <strong className="text-slate-950 block">Tranche 4 · Bulan 10</strong>
                      <span className="text-slate-500 text-[11px]">Collection ≥90% &amp; cadangan skala</span>
                    </div>
                    <span className="font-bold text-emerald-700 shrink-0">Rp200 Jt (20%)</span>
                  </div>
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-2.5 text-xs">
                <strong className="text-slate-950 block">Batas Otorisasi Pengeluaran</strong>
                <div className="grid grid-cols-3 gap-2 text-center">
                  <div className="p-2 rounded-lg bg-slate-50 border border-slate-200">
                    <span className="font-bold text-slate-950 block">≤ Rp5 Jt</span>
                    <span className="text-[11px] text-slate-600">Harry (Rekap)</span>
                  </div>
                  <div className="p-2 rounded-lg bg-slate-50 border border-slate-200">
                    <span className="font-bold text-blue-700 block">Rp5–25 Jt</span>
                    <span className="text-[11px] text-slate-600">Finance/Owner</span>
                  </div>
                  <div className="p-2 rounded-lg bg-slate-50 border border-slate-200">
                    <span className="font-bold text-rose-700 block">&gt; Rp25 Jt</span>
                    <span className="text-[11px] text-slate-600">Dual Approval</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 3 Funding Options */}
          <div className="grid md:grid-cols-3 gap-4 text-xs">
            <div className="p-4 rounded-xl bg-white border-2 border-blue-600 space-y-1">
              <span className="font-bold text-blue-700 uppercase text-[11px]">Opsi 1 · Rekomendasi</span>
              <h3 className="font-bold text-slate-950 text-sm">100% Investasi Owner</h3>
              <p className="text-slate-600">Aset, CRM &amp; klien 100% milik PT Alfacom; modal dipulihkan dari arus kas unit.</p>
            </div>
            <div className="p-4 rounded-xl bg-white border border-slate-200 space-y-1">
              <span className="font-bold text-slate-500 uppercase text-[11px]">Opsi 2 · Co-Investment</span>
              <h3 className="font-bold text-slate-950 text-sm">Pendanaan Bersama (70:30)</h3>
              <p className="text-slate-600">Pokok modal kembali prorata sebelum laba dibagi sesuai kontribusi.</p>
            </div>
            <div className="p-4 rounded-xl bg-white border border-slate-200 space-y-1">
              <span className="font-bold text-slate-500 uppercase text-[11px]">Opsi 3 · Revolving Line</span>
              <h3 className="font-bold text-slate-950 text-sm">Rp350 Jt Growth + Rp650 Jt PO</h3>
              <p className="text-slate-600">Porsi Rp650 Jt hanya ditarik ketika sudah ada Purchase Order sah.</p>
            </div>
          </div>
        </div>

        {/* 09. Dukungan Awal Rp15 Jt/bln & Interactive 40% Clawback Simulator */}
        <div className="pt-8 border-t border-slate-200 space-y-6 print-avoid-break">
          <div className="max-w-3xl space-y-1">
            <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">
              09 · Dukungan Awal Rp15 Jt/bln &amp; Clawback 40%
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950">
              Skema Perlindungan Dua Arah (Maks. Pengembalian Rp72 Juta)
            </h2>
          </div>

          <div className="grid lg:grid-cols-12 gap-6 items-stretch">
            {/* Support Donut */}
            <div className="lg:col-span-5 min-w-0 bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between space-y-4">
              <div className="flex items-center justify-between text-xs">
                <strong className="text-slate-950">Rincian Rp15 Jt / Bulan</strong>
                <span className="font-bold text-slate-600">Total 12 Bln: Rp180 Jt</span>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-5">
                <svg viewBox="0 0 120 120" className="w-28 h-28 shrink-0">
                  {(() => {
                    let offset = 0;
                    const radius = 44;
                    const circ = 2 * Math.PI * radius;
                    return supportSlices.map((s) => {
                      const dash = (s.pct / 100) * circ;
                      const el = (
                        <circle
                          key={s.label}
                          cx="60"
                          cy="60"
                          r={radius}
                          fill="none"
                          stroke={s.color}
                          strokeWidth="18"
                          strokeDasharray={`${dash} ${circ - dash}`}
                          strokeDashoffset={-offset}
                          transform="rotate(-90 60 60)"
                        />
                      );
                      offset += dash;
                      return el;
                    });
                  })()}
                  <text x="60" y="57" textAnchor="middle" fill="#0F172A" fontSize="11" fontWeight="800">
                    Rp15 Jt
                  </text>
                  <text x="60" y="70" textAnchor="middle" fill="#64748B" fontSize="8">
                    per bulan
                  </text>
                </svg>

                <ul className="space-y-1.5 text-xs flex-1 min-w-0 w-full">
                  {supportSlices.map((s) => (
                    <li key={s.label} className="flex items-center justify-between gap-2 min-w-0">
                      <span className="flex items-center gap-1.5 text-slate-700 truncate min-w-0">
                        <span className="w-2.5 h-2.5 rounded-xs shrink-0" style={{ backgroundColor: s.color }} />
                        <span className="truncate">{s.label}</span>
                      </span>
                      <span className="font-semibold text-slate-950 shrink-0 tabular-nums">
                        Rp{s.amt.toFixed(1).replace('.', ',')} Jt
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="pt-3 border-t border-slate-100 text-[11px] text-slate-500">
                Terpisah dari bagi hasil 60%. Tanpa bunga atau denda; maksimal pengembalian 40% (Rp72 Jt).
              </p>
            </div>

            {/* Clean Light Interactive Clawback Evaluator */}
            <div className="lg:col-span-7 min-w-0 bg-slate-50 border border-slate-200 rounded-xl p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <strong className="text-sm text-slate-950 block">
                    Simulator Uji Trigger Clawback 40%
                  </strong>
                  <span className="text-xs text-slate-600">
                    Bebas pengembalian jika KPI ≥80% dan Gross Profit ≥Rp360 Jt.
                  </span>
                </div>
                <span
                  data-testid="clawback-traffic-light"
                  className={`text-xs font-bold ${
                    clawbackResult.trafficLight === 'GREEN'
                      ? 'text-emerald-700'
                      : clawbackResult.trafficLight === 'YELLOW'
                      ? 'text-amber-700'
                      : 'text-rose-700'
                  }`}
                >
                  Status: {clawbackResult.trafficLight}
                </span>
              </div>

              <div className="no-print grid sm:grid-cols-2 gap-5 text-xs">
                <label className="space-y-1.5 block">
                  <div className="flex justify-between">
                    <span className="text-slate-700 font-medium">Capaian Aktivitas KPI</span>
                    <span className="font-bold text-blue-700 tabular-nums">{activityPct}%</span>
                  </div>
                  <input
                    type="range"
                    min={30}
                    max={120}
                    step={5}
                    value={activityPct}
                    onChange={(e) => setActivityPct(Number(e.target.value))}
                    className="w-full accent-blue-600 cursor-pointer"
                  />
                </label>

                <label className="space-y-1.5 block">
                  <div className="flex justify-between">
                    <span className="text-slate-700 font-medium">Laba Kotor Kumulatif</span>
                    <span className="font-bold text-emerald-700 tabular-nums">Rp{gpJt} Jt</span>
                  </div>
                  <input
                    type="range"
                    min={100}
                    max={1200}
                    step={20}
                    value={gpJt}
                    onChange={(e) => setGpJt(Number(e.target.value))}
                    className="w-full accent-emerald-600 cursor-pointer"
                  />
                </label>
              </div>

              <label className="no-print flex items-center gap-2.5 text-xs text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={ownerBlocker}
                  onChange={(e) => setOwnerBlocker(e.target.checked)}
                  className="w-4 h-4 accent-blue-600 rounded cursor-pointer"
                />
                <span>
                  Pengecualian: Keterlambatan harga/stok internal PT Alfacom atau force majeure
                </span>
              </label>

              <div className="p-4 rounded-lg bg-white border border-slate-200 flex flex-wrap items-center justify-between gap-4 text-xs">
                <div className="space-y-1 max-w-md">
                  <strong className={clawbackResult.triggered ? 'text-amber-700' : 'text-emerald-700'}>
                    {clawbackResult.triggered ? 'Kewajiban Pengembalian 40% Aktif' : 'Bebas Kewajiban Pengembalian'}
                  </strong>
                  <p className="text-slate-600">{clawbackResult.reason}</p>
                </div>
                <div className="text-right tabular-nums">
                  <span className="text-slate-500 block text-[11px]">Nilai Pengembalian</span>
                  <strong className="text-xl text-slate-950">{formatRp(clawbackResult.clawbackAmountRp)}</strong>
                  {clawbackResult.triggered && (
                    <span className="block text-[11px] text-amber-700">
                      Cicilan {formatRp(clawbackResult.monthlyInstallment12mRp)}/bln (12×)
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
