import React from 'react';
import { SCENARIO_DATA, ScenarioKey, SharingBasis } from '../data/proposalData';
import { formatJt, SimulationSummary } from '../utils/financialModel';

interface HeroSectionProps {
  scenario: ScenarioKey;
  onChangeScenario: (s: ScenarioKey) => void;
  sharingBasis: SharingBasis;
  onChangeBasis: (b: SharingBasis) => void;
  simulation: SimulationSummary;
  onOpenExport: () => void;
  onGoToFinancials?: () => void;
  customSignatory: string;
  signatoryRole?: string;
  customPeriod: string;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  scenario,
  onChangeScenario,
  simulation,
  onOpenExport,
  onGoToFinancials,
  customSignatory,
  signatoryRole = 'Direktur',
  customPeriod,
}) => {
  const scenMeta = SCENARIO_DATA[scenario];
  const monthlyRevJt = simulation.rows[0]?.grossRevenueJt ?? 1000;
  const monthlyMarginJt = simulation.rows[0]?.grossProfitJt ?? 50;
  const monthlyPartnerJt = simulation.rows[0]?.harryShareJt ?? 30;
  const monthlyOwnerJt = simulation.rows[0]?.ownerShareJt ?? 20;

  return (
    <section id="top" className="bg-white text-slate-950 border-b border-slate-200 overflow-x-clip">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-12 space-y-6 sm:space-y-10">
        {/* Executive Letterhead + Proposition */}
        <div className="grid lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-7 min-w-0 space-y-4 sm:space-y-6">
            <div className="space-y-2 sm:space-y-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <img
                  src="/gambar/text-logo.webp"
                  alt="Alfacom"
                  className="h-4 sm:h-[18px] w-auto object-contain"
                />
                <span className="text-slate-300 text-xs">·</span>
                <p className="text-[11px] sm:text-xs font-bold uppercase tracking-widest text-slate-700">
                  PT Alfacom × Harry Gultom
                </p>
              </div>
              <h1 className="text-[1.45rem] sm:text-[2.6rem] font-extrabold tracking-tight leading-[1.15] sm:leading-[1.12] text-slate-950 [text-wrap:balance]">
                Proposal Kerja Sama Pengembangan Pasar B2B &amp; Kemitraan Net Margin 60:40
              </h1>
              <p className="text-[13px] sm:text-base text-slate-600 leading-relaxed max-w-2xl">
                Skema <strong className="font-bold text-slate-950">12 bulan</strong> untuk membangun unit akuisisi B2B PT Alfacom di Jabodetabek. Menggunakan acuan <strong className="font-bold text-slate-950">Net Margin 5%</strong>, bagi hasil <strong className="font-bold text-slate-950">60% Partner : 40% Owner</strong>, dan <strong className="font-bold text-slate-950">Fix Cost Rp20 Jt/bln</strong> untuk mengejar target Realistic <strong className="font-bold text-slate-950">Rp12 M/tahun</strong>.
              </p>
            </div>

            {/* Formal Memorandum Metadata Table */}
            <div className="border-t border-b border-slate-200 divide-y divide-slate-200 text-xs sm:text-sm">
              <div className="py-2 sm:py-2.5 grid sm:grid-cols-12 gap-0.5 sm:gap-4">
                <span className="sm:col-span-4 text-slate-500 font-medium">Kepada Yth. (Pihak Pertama)</span>
                <span className="sm:col-span-8 font-bold text-slate-950">
                  {customSignatory || 'Bpk. Sandra Mustofa'} — {signatoryRole} PT Alfacom
                </span>
              </div>
              <div className="py-2 sm:py-2.5 grid sm:grid-cols-12 gap-0.5 sm:gap-4">
                <span className="sm:col-span-4 text-slate-500 font-medium">Diajukan Oleh (Pihak Kedua)</span>
                <span className="sm:col-span-8 font-bold text-slate-950">
                  Harry Gultom — Strategic Business Development Partner
                </span>
              </div>
              <div className="py-2 sm:py-2.5 grid sm:grid-cols-12 gap-0.5 sm:gap-4">
                <span className="sm:col-span-4 text-slate-500 font-medium">Wilayah &amp; Periode</span>
                <span className="sm:col-span-8 text-slate-700 font-medium">
                  DKI Jakarta &amp; Jabodetabek · <strong className="font-semibold text-slate-950">{customPeriod}</strong>
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={onOpenExport}
                className="px-5 py-2.5 rounded-md bg-[#0167D2] hover:bg-[#043CA1] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                Download Proposal PDF
              </button>
              <a
                href="#simulasi-keuangan"
                onClick={(e) => {
                  if (onGoToFinancials) {
                    e.preventDefault();
                    onGoToFinancials();
                  }
                }}
                className="px-5 py-2.5 rounded-md border border-slate-300 hover:border-[#0167D2] text-slate-700 hover:text-[#0167D2] text-sm font-medium transition-colors"
              >
                Rincian Fix Cost &amp; Target
              </a>
            </div>
          </div>

          {/* Harmonized Partnership Architecture Diagram */}
          <div className="lg:col-span-5 min-w-0 border border-slate-200 rounded-lg p-5 bg-slate-50/60 space-y-3">
            <div className="border-b border-slate-200 pb-3 flex items-center justify-between gap-2">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-600">
                  Bagan Tata Kelola Kemitraan
                </p>
                <p className="text-sm font-bold text-slate-950 mt-0.5">
                  Pembagian Peran Prinsipal &amp; Mitra
                </p>
              </div>
              <div className="flex items-center gap-1" aria-hidden="true">
                <span className="w-2 h-2 rounded-full bg-[#0167D2]" />
                <span className="w-2 h-2 rounded-full bg-[#22BC16]" />
                <span className="w-2 h-2 rounded-full bg-[#E60404]" />
              </div>
            </div>

            <svg
              viewBox="0 0 420 215"
              className="w-full h-auto"
              role="img"
              aria-label="Diagram alur kemitraan PT Alfacom dan Harry Gultom"
            >
              <rect x="8" y="10" width="175" height="80" rx="5" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
              <text x="95" y="32" textAnchor="middle" fill="#475569" fontSize="9" fontWeight="700">PIHAK PERTAMA</text>
              <text x="95" y="50" textAnchor="middle" fill="#0F172A" fontSize="13" fontWeight="800">PT ALFACOM</text>
              <text x="95" y="67" textAnchor="middle" fill="#475569" fontSize="9">Produk, Teknis &amp; Fix Cost 20 Jt/bln</text>
              <text x="95" y="80" textAnchor="middle" fill="#0F172A" fontSize="9" fontWeight="700">40% Net Margin · 100% Aset Klien</text>

              <rect x="237" y="10" width="175" height="80" rx="5" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
              <text x="324" y="32" textAnchor="middle" fill="#475569" fontSize="9" fontWeight="700">PIHAK KEDUA</text>
              <text x="324" y="50" textAnchor="middle" fill="#0F172A" fontSize="13" fontWeight="800">HARRY GULTOM</text>
              <text x="324" y="67" textAnchor="middle" fill="#475569" fontSize="9">Pasar, Website/CRM &amp; Closing</text>
              <text x="324" y="80" textAnchor="middle" fill="#0F172A" fontSize="9" fontWeight="700">60% Net Margin (Target 5%)</text>

              <line x1="183" y1="50" x2="237" y2="50" stroke="#94A3B8" strokeWidth="1.4" strokeDasharray="4 3" />
              <line x1="210" y1="50" x2="210" y2="118" stroke="#64748B" strokeWidth="1.6" />

              <rect x="28" y="118" width="364" height="84" rx="5" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.4" />
              <line x1="28" y1="118" x2="246" y2="118" stroke="#0167D2" strokeWidth="2.5" />
              <line x1="246" y1="118" x2="337" y2="118" stroke="#22BC16" strokeWidth="2.5" />
              <line x1="337" y1="118" x2="392" y2="118" stroke="#E60404" strokeWidth="2.5" />
              <text x="210" y="140" textAnchor="middle" fill="#475569" fontSize="9" fontWeight="700">ACUAN SKENARIO TARGET (12 BULAN)</text>
              <text x="210" y="162" textAnchor="middle" fill="#0F172A" fontSize="13.5" fontWeight="800">
                {scenMeta.label}
              </text>
              <text x="210" y="181" textAnchor="middle" fill="#334155" fontSize="9.5" fontWeight="600">
                {formatJt(monthlyRevJt)}/bln · Margin {formatJt(monthlyMarginJt)}/bln · Partner {formatJt(monthlyPartnerJt)} : Owner {formatJt(monthlyOwnerJt)}
              </text>
            </svg>
          </div>
        </div>

        {/* Hairline Institutional KPI Bar */}
        <div
          id="ringkasan"
          className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-0 sm:border-t sm:border-b sm:border-slate-300 sm:divide-y lg:divide-y-0 lg:divide-x sm:divide-slate-200 bg-white"
        >
          <div className="border border-slate-200 rounded-md p-3 sm:border-0 sm:rounded-none sm:py-5 sm:px-5 lg:first:pl-0">
            <p className="text-[10px] sm:text-[11px] uppercase tracking-wider text-slate-500 font-semibold">
              Target Tahun (12 Bln)
            </p>
            <p
              data-testid="hero-kpi-revenue"
              className="text-xl sm:text-3xl font-extrabold text-slate-950 mt-1 sm:mt-1.5 tabular-nums"
            >
              {formatJt(simulation.totalRevenueJt)}
            </p>
            <p className="text-[11px] sm:text-xs text-slate-600 mt-1 tabular-nums">
              Target Bulan: <strong className="font-semibold text-slate-900">{formatJt(monthlyRevJt)} / bln</strong>
            </p>
          </div>

          <div className="border border-slate-200 rounded-md p-3 sm:border-0 sm:rounded-none sm:py-5 sm:px-5">
            <p className="text-[10px] sm:text-[11px] uppercase tracking-wider text-slate-500 font-semibold">
              Target Net Margin (5%)
            </p>
            <p
              data-testid="hero-kpi-pool"
              className="text-xl sm:text-3xl font-extrabold text-slate-950 mt-1 sm:mt-1.5 tabular-nums"
            >
              {formatJt(simulation.totalGrossProfitJt)}
            </p>
            <p className="text-[11px] sm:text-xs text-slate-600 mt-1 tabular-nums">
              Perbulan: <strong className="font-semibold text-slate-900">{formatJt(monthlyMarginJt)} / bln</strong>
            </p>
          </div>

          <div className="border border-slate-200 rounded-md p-3 sm:border-0 sm:rounded-none sm:py-5 sm:px-5">
            <p className="text-[10px] sm:text-[11px] uppercase tracking-wider text-slate-500 font-semibold">
              Bagi Hasil 60 : 40 (/ Bln)
            </p>
            <p
              data-testid="hero-kpi-split"
              className="text-sm sm:text-lg xl:text-xl font-extrabold text-slate-950 mt-1.5 sm:mt-2 tabular-nums whitespace-nowrap"
            >
              {formatJt(monthlyPartnerJt)} : {formatJt(monthlyOwnerJt)}
            </p>
            <p className="text-[11px] sm:text-xs text-slate-600 mt-1 sm:mt-1.5 tabular-nums">
              Partner <strong className="font-semibold text-slate-900">{formatJt(simulation.totalHarryShareJt)}</strong> : Owner <strong className="font-semibold text-slate-900">{formatJt(simulation.totalOwnerShareJt)}</strong>/thn
            </p>
          </div>

          <div className="border border-slate-200 rounded-md p-3 sm:border-0 sm:rounded-none sm:py-5 sm:px-5 lg:last:pr-0">
            <p className="text-[10px] sm:text-[11px] uppercase tracking-wider text-slate-500 font-semibold">
              Fix Cost Operasional
            </p>
            <p
              data-testid="hero-kpi-net"
              className="text-xl sm:text-3xl font-extrabold text-slate-950 mt-1 sm:mt-1.5 tabular-nums"
            >
              {formatJt(simulation.totalOpexJt)}
            </p>
            <p className="text-[11px] sm:text-xs text-slate-600 mt-1 tabular-nums">
              <strong className="font-semibold text-slate-900">Rp20 Jt/bln</strong> (10 + 5 + 5 Jt)
            </p>
          </div>
        </div>

        {/* Clean Level Selector Strip */}
        <div className="no-print flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
          <p className="text-xs text-slate-600">
            <strong className="font-bold text-slate-950">Skenario Target:</strong> Pilih proyeksi 12 bulan untuk memperbarui seluruh simulasi.
          </p>

          <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-md border border-slate-200">
            {(['conservative', 'base', 'optimistic'] as ScenarioKey[]).map((key) => {
              const active = scenario === key;
              const labels: Record<ScenarioKey, string> = {
                conservative: 'Worst (Rp6 M)',
                base: 'Realistic (Rp12 M)',
                optimistic: 'Optimist (Rp18 M)',
              };
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => onChangeScenario(key)}
                  className={`px-3 py-1.5 rounded text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#0167D2] text-white'
                      : 'text-slate-600 hover:text-[#0167D2]'
                  }`}
                >
                  {labels[key]}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
