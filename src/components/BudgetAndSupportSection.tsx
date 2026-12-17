import React, { useState } from 'react';
import {
  BUDGET_PRESETS,
  BudgetPresetKey,
  FIX_COST_ITEMS,
  TOTAL_FIX_COST_ANNUAL_RP,
  TOTAL_FIX_COST_MONTHLY_RP,
} from '../data/proposalData';
import { evaluateClawback, formatRp } from '../utils/financialModel';

interface BudgetAndSupportSectionProps {
  budgetPreset: BudgetPresetKey;
  onChangeBudgetPreset: (key: BudgetPresetKey) => void;
}

export const BudgetAndSupportSection: React.FC<BudgetAndSupportSectionProps> = ({
  budgetPreset,
}) => {
  const [activityPct, setActivityPct] = useState<number>(85);
  const [marginJt, setMarginJt] = useState<number>(600);
  const [ownerBlocker, setOwnerBlocker] = useState<boolean>(false);

  const activeBudget = BUDGET_PRESETS[budgetPreset];

  const evalResult = evaluateClawback({
    monthsReceived: 12,
    monthlySupportRp: TOTAL_FIX_COST_MONTHLY_RP,
    activityAchievementPct: activityPct,
    cumulativeGrossProfitRp: marginJt * 1_000_000,
    ownerDelayExemption: ownerBlocker,
  });

  const fixCostSlices = [
    { label: 'Cost Partner', amt: 10, pct: 50, color: '#0167D2' },
    { label: 'Website + Sistem', amt: 5, pct: 25, color: '#22BC16' },
    { label: 'Entertain & Operational', amt: 5, pct: 25, color: '#E60404' },
  ];

  return (
    <section
      id="anggaran-dukungan"
      className="py-12 sm:py-16 bg-white border-b border-slate-200 overflow-x-clip print-break-before"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14 min-w-0">
        {/* 08. Alokasi Fix Cost Rp20 Jt/Bln */}
        <div className="space-y-6">
          <div className="max-w-2xl space-y-1">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-600">
              08 · Alokasi Fix Cost Operasional
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950">
              Struktur Fix Cost Rp20 Jt / Bulan (Rp240 Jt / Tahun)
            </h2>
          </div>

          <div className="grid lg:grid-cols-12 gap-6 items-stretch">
            {/* Donut & Fix Cost Breakdown */}
            <div className="lg:col-span-6 min-w-0 bg-white border border-slate-200 rounded-lg p-5 flex flex-col justify-between space-y-5">
              <div className="flex items-center justify-between text-xs">
                <strong className="font-bold text-slate-950">Pembagian Fix Cost Bulanan</strong>
                <span className="font-extrabold text-slate-950 tabular-nums">
                  {formatRp(TOTAL_FIX_COST_MONTHLY_RP)} / bln
                </span>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-6">
                <svg viewBox="0 0 120 120" className="w-32 h-32 shrink-0">
                  {(() => {
                    let offset = 0;
                    const radius = 44;
                    const circ = 2 * Math.PI * radius;
                    return fixCostSlices.map((s) => {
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
                    Rp20 Jt
                  </text>
                  <text x="60" y="70" textAnchor="middle" fill="#64748B" fontSize="8">
                    per bulan
                  </text>
                </svg>

                <ul className="space-y-3 text-xs flex-1 min-w-0 w-full">
                  {FIX_COST_ITEMS.map((item, idx) => (
                    <li key={item.id} className="space-y-1">
                      <div className="flex items-center justify-between gap-2 min-w-0">
                        <span className="flex items-center gap-2 font-bold text-slate-950 truncate min-w-0">
                          <span
                            className="w-2.5 h-2.5 rounded-xs shrink-0"
                            style={{ backgroundColor: fixCostSlices[idx].color }}
                          />
                          <span className="truncate">{item.label}</span>
                        </span>
                        <span className="font-bold text-slate-950 shrink-0 tabular-nums">
                          {formatRp(item.monthlyRp)} ({item.sharePct}%)
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-600 pl-4">{item.note}</p>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-3 border-t border-slate-100 flex justify-between text-xs text-slate-600 tabular-nums">
                <span>Akumulasi 12 Bulan</span>
                <strong className="font-bold text-slate-950">{formatRp(TOTAL_FIX_COST_ANNUAL_RP)}</strong>
              </div>
            </div>

            {/* Rincian KPI & Tata Kelola Fix Cost */}
            <div className="lg:col-span-6 min-w-0 border border-slate-200 rounded-lg bg-white overflow-hidden flex flex-col justify-between">
              <div className="p-4 border-b border-slate-200 bg-slate-50/70 space-y-1">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-700">
                  Kontrol &amp; Akuntabilitas Fix Cost
                </p>
                <p className="text-xs text-slate-600">{activeBudget.description}</p>
              </div>

              <div className="overflow-x-auto flex-1">
                <table className="w-full text-xs text-left border-collapse tabular-nums">
                  <thead>
                    <tr className="bg-slate-900 text-white border-b border-slate-800">
                      <th className="p-3 font-semibold">Pos Biaya</th>
                      <th className="p-3 font-semibold text-right">Tahunan</th>
                      <th className="p-3 font-semibold">KPI &amp; Kontrol</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {activeBudget.items.map((item) => (
                      <tr key={item.id}>
                        <td className="p-3">
                          <strong className="font-bold text-slate-950 block">{item.category}</strong>
                          <span className="text-[11px] text-slate-500">{item.timeline}</span>
                        </td>
                        <td className="p-3 text-right font-bold text-slate-950 whitespace-nowrap">
                          {formatRp(item.amount)}
                        </td>
                        <td className="p-3 text-slate-600">{item.kpi}</td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr className="bg-slate-100 font-bold text-slate-950 border-t border-slate-300">
                      <td className="p-3">Total Plafon 12 Bulan</td>
                      <td className="p-3 text-right">{formatRp(TOTAL_FIX_COST_ANNUAL_RP)}</td>
                      <td className="p-3 font-semibold text-slate-700">Audit Bulanan</td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>
          </div>
        </div>

        {/* 09. Evaluasi Kinerja Kuartalan */}
        <div className="pt-8 border-t border-slate-200 space-y-6 print-avoid-break">
          <div className="max-w-3xl space-y-1">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-600">
              09 · Evaluasi Pencapaian &amp; Kepatuhan Target
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950">
              Tolok Ukur Evaluasi: Worst (Rp300 Jt) hingga Realistic (Rp600 Jt)
            </h2>
          </div>

          <div className="bg-slate-50/60 border border-slate-200 rounded-lg p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <strong className="text-sm font-bold text-slate-950 block">
                  Parameter Uji Net Margin 5%
                </strong>
                <span className="text-xs text-slate-600">
                  Target sehat terpenuhi bila <strong className="font-semibold text-slate-950">aktivitas ≥80%</strong> dan <strong className="font-semibold text-slate-950">Net Margin ≥Rp300 Jt/tahun</strong>.
                </span>
              </div>
              <span
                data-testid="clawback-traffic-light"
                className={`text-xs font-bold ${
                  evalResult.trafficLight === 'GREEN'
                    ? 'text-[#15803D]'
                    : evalResult.trafficLight === 'YELLOW'
                    ? 'text-amber-600'
                    : 'text-[#DC2626]'
                }`}
              >
                Status: {evalResult.trafficLight}
              </span>
            </div>

            <div className="no-print grid sm:grid-cols-2 gap-5 text-xs">
              <label className="space-y-1.5 block">
                <div className="flex justify-between">
                  <span className="text-slate-700 font-medium">Capaian Aktivitas KPI</span>
                  <span className="font-bold text-slate-950 tabular-nums">{activityPct}%</span>
                </div>
                <input
                  type="range"
                  min={30}
                  max={120}
                  step={5}
                  value={activityPct}
                  onChange={(e) => setActivityPct(Number(e.target.value))}
                  className="w-full accent-[#0167D2] cursor-pointer"
                />
              </label>

              <label className="space-y-1.5 block">
                <div className="flex justify-between">
                  <span className="text-slate-700 font-medium">Net Margin 5% Kumulatif (12 Bln)</span>
                  <span className="font-bold text-slate-950 tabular-nums">Rp{marginJt} Jt</span>
                </div>
                <input
                  type="range"
                  min={100}
                  max={900}
                  step={25}
                  value={marginJt}
                  onChange={(e) => setMarginJt(Number(e.target.value))}
                  className="w-full accent-[#16A34A] cursor-pointer"
                />
              </label>
            </div>

            <label className="no-print flex items-center gap-2.5 text-xs text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={ownerBlocker}
                onChange={(e) => setOwnerBlocker(e.target.checked)}
                className="w-4 h-4 accent-[#0167D2] rounded cursor-pointer"
              />
              <span>
                Pengecualian: keterlambatan harga/stok internal PT Alfacom atau force majeure
              </span>
            </label>

            <div className="p-4 rounded-lg bg-white border border-slate-200 flex flex-wrap items-center justify-between gap-4 text-xs">
              <div className="space-y-1 max-w-md">
                <strong className="font-bold text-slate-950">
                  {evalResult.triggered ? 'Evaluasi Penyesuaian Aktif' : 'Kinerja Sesuai Target Kemitraan'}
                </strong>
                <p className="text-slate-600">{evalResult.reason}</p>
              </div>
              <div className="text-right tabular-nums">
                <span className="text-slate-500 block text-[11px]">Batas Penyesuaian</span>
                <strong className="text-xl font-extrabold text-slate-950">{formatRp(evalResult.clawbackAmountRp)}</strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
