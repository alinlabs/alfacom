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
  customSignatory: string;
  signatoryRole?: string;
  customPeriod: string;
  coverTheme?: 'navy' | 'editorial';
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  scenario,
  onChangeScenario,
  sharingBasis,
  onChangeBasis,
  simulation,
  onOpenExport,
  customSignatory,
  signatoryRole = 'Direktur',
  customPeriod,
}) => {
  const scenMeta = SCENARIO_DATA[scenario];

  return (
    <section id="top" className="bg-white text-slate-950 border-b border-slate-200 overflow-x-clip">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-10">
        {/* Clean Editorial Header Meta */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-slate-200 text-xs sm:text-sm text-slate-500">
          <p className="font-semibold text-blue-700">
            Proposal Kerja Sama · Jakarta &amp; Jabodetabek · {customPeriod}
          </p>
          <p>
            Untuk <strong className="text-slate-900">{customSignatory || 'Bpk. Sandra Mustofa'} ({signatoryRole} PT Alfacom)</strong> · Oleh <strong className="text-slate-900">Harry Gultom</strong>
          </p>
        </div>

        {/* Hero Proposition Split */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-7 min-w-0 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.12] text-slate-950 [text-wrap:balance]">
                Mesin Pertumbuhan B2B PT Alfacom — Kemitraan Hasil 60:40
              </h1>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                Program 12 bulan untuk membangun unit akuisisi pasar korporasi IT di Jabodetabek dengan bagi hasil{' '}
                <strong className="text-slate-950">60% Harry Gultom : 40% Owner</strong>, dukungan awal{' '}
                <strong className="text-slate-950">Rp15 jt/bln</strong> (proteksi pengembalian 40% / maks. Rp72 jt), dan plafon modal{' '}
                <strong className="text-slate-950">Rp1 Miliar</strong> berbasis milestone.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={onOpenExport}
                className="px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                Download Proposal PDF
              </button>
              <a
                href="#simulasi-keuangan"
                className="px-5 py-2.5 rounded-lg border border-slate-300 hover:border-slate-500 text-slate-700 hover:text-slate-950 text-sm font-medium transition-colors"
              >
                Lihat Simulasi Keuangan
              </a>
            </div>
          </div>

          {/* Clean Light Vector Partnership Diagram */}
          <div className="lg:col-span-5 min-w-0 bg-slate-50 border border-slate-200 rounded-xl p-5 flex flex-col justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-blue-700">
                Arsitektur Kemitraan
              </p>
              <p className="text-xs text-slate-600 mt-1">
                Sinergi delivery PT Alfacom dan mesin komersial Harry Gultom.
              </p>
            </div>

            <svg
              viewBox="0 0 420 215"
              className="w-full h-auto my-3"
              role="img"
              aria-label="Diagram alur kemitraan PT Alfacom dan Harry Gultom"
            >
              <rect x="8" y="10" width="175" height="80" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
              <text x="95" y="32" textAnchor="middle" fill="#2563EB" fontSize="9.5" fontWeight="700">PRINSIPAL OPERASIONAL</text>
              <text x="95" y="50" textAnchor="middle" fill="#0F172A" fontSize="13" fontWeight="800">PT ALFACOM</text>
              <text x="95" y="67" textAnchor="middle" fill="#475569" fontSize="9">Produk, Teknis, Delivery &amp; Modal</text>
              <text x="95" y="80" textAnchor="middle" fill="#475569" fontSize="9">40% Bagi Hasil · 100% Aset Klien</text>

              <rect x="237" y="10" width="175" height="80" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
              <text x="324" y="32" textAnchor="middle" fill="#0284C7" fontSize="9.5" fontWeight="700">GROWTH PARTNER</text>
              <text x="324" y="50" textAnchor="middle" fill="#0F172A" fontSize="13" fontWeight="800">HARRY GULTOM</text>
              <text x="324" y="67" textAnchor="middle" fill="#475569" fontSize="9">Pasar, ABM, Pipeline &amp; Closing</text>
              <text x="324" y="80" textAnchor="middle" fill="#475569" fontSize="9">60% Bagi Hasil · Clawback 40%</text>

              <line x1="183" y1="50" x2="237" y2="50" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="4 3" />
              <line x1="210" y1="50" x2="210" y2="118" stroke="#2563EB" strokeWidth="2" />

              <rect x="35" y="118" width="350" height="86" rx="10" fill="#FFFFFF" stroke="#2563EB" strokeWidth="1.5" />
              <text x="210" y="140" textAnchor="middle" fill="#2563EB" fontSize="9.5" fontWeight="700">UNIT PERTUMBUHAN B2B JABODETABEK</text>
              <text x="210" y="162" textAnchor="middle" fill="#0F172A" fontSize="14" fontWeight="800">
                {scenMeta.label}
              </text>
              <text x="210" y="182" textAnchor="middle" fill="#475569" fontSize="10">
                {simulation.totalDeals} Kontrak · {scenMeta.recurringClientsTarget} Klien Recurring · BEP Bulan ke-{simulation.breakEvenMonth ?? '-'}
              </text>
            </svg>
          </div>
        </div>

        {/* Clean 4-Column KPI Strip */}
        <div
          id="ringkasan"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-6 border-t border-slate-200"
        >
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-5">
            <p className="text-xs text-slate-500 font-medium">Proyeksi Revenue (12 Bln)</p>
            <p
              data-testid="hero-kpi-revenue"
              className="text-2xl sm:text-3xl font-extrabold text-slate-950 mt-1.5 tabular-nums"
            >
              {formatJt(simulation.totalRevenueJt)}
            </p>
            <p className="text-xs text-blue-700 mt-1 tabular-nums">
              {simulation.totalDeals} Transaksi · ADS {formatJt(simulation.avgDealSizeJt)}
            </p>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-xl p-5">
            <p className="text-xs text-slate-500 font-medium">
              {sharingBasis === 'contribution_margin' ? 'Margin Kontribusi (GP)' : 'Pendapatan Eligible (PE)'}
            </p>
            <p
              data-testid="hero-kpi-pool"
              className="text-2xl sm:text-3xl font-extrabold text-slate-950 mt-1.5 tabular-nums"
            >
              {formatJt(
                sharingBasis === 'contribution_margin'
                  ? simulation.totalGrossProfitJt
                  : simulation.totalEligibleRevenueJt
              )}
            </p>
            <p className="text-xs text-slate-600 mt-1 tabular-nums">
              Gross Profit: {formatJt(simulation.totalGrossProfitJt)} ({Math.round((simulation.totalGrossProfitJt / Math.max(1, simulation.totalRevenueJt)) * 100)}%)
            </p>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-xl p-5">
            <p className="text-xs text-slate-500 font-medium">Bagi Hasil 60 : 40</p>
            <p
              data-testid="hero-kpi-split"
              className="text-lg xl:text-xl font-extrabold text-slate-950 mt-2 tabular-nums whitespace-nowrap"
            >
              {formatJt(simulation.totalHarryShareJt)} : {formatJt(simulation.totalOwnerShareJt)}
            </p>
            <p className="text-xs text-slate-600 mt-1.5">Harry (60%) : Owner (40%)</p>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-xl p-5">
            <p className="text-xs text-slate-500 font-medium">Kontribusi Bersih Unit &amp; ROI</p>
            <p
              data-testid="hero-kpi-net"
              className={`text-2xl sm:text-3xl font-extrabold mt-1.5 tabular-nums ${
                simulation.totalNetUnitContributionJt >= 0 ? 'text-emerald-700' : 'text-rose-700'
              }`}
            >
              {simulation.totalNetUnitContributionJt >= 0 ? '+' : ''}
              {formatJt(simulation.totalNetUnitContributionJt)}
            </p>
            <p className="text-xs text-slate-600 mt-1 tabular-nums">
              ROI {simulation.roiPct}% · BEP Bulan ke-{simulation.breakEvenMonth ?? '-'}
            </p>
          </div>
        </div>

        {/* Clean Scenario & Basis Controls */}
        <div className="no-print bg-slate-50 border border-slate-200 rounded-xl p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <p className="text-xs text-slate-600">
            <strong className="text-slate-950">Skenario Aktif:</strong> Pilih target &amp; basis bagi hasil untuk memperbarui seluruh simulasi.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex flex-wrap items-center gap-1 p-1 bg-white rounded-lg border border-slate-200">
              {(['conservative', 'base', 'optimistic'] as ScenarioKey[]).map((key) => {
                const active = scenario === key;
                const labels: Record<ScenarioKey, string> = {
                  conservative: 'Target Dasar (Rp4,8 M)',
                  base: 'Growth Base (Rp8,6 M)',
                  optimistic: 'Optimis (Rp13,5 M)',
                };
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => onChangeScenario(key)}
                    className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-blue-600 text-white'
                        : 'text-slate-600 hover:text-slate-950'
                    }`}
                  >
                    {labels[key]}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-1 p-1 bg-white rounded-lg border border-slate-200">
              <button
                type="button"
                onClick={() => onChangeBasis('contribution_margin')}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  sharingBasis === 'contribution_margin'
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:text-slate-950'
                }`}
              >
                Margin Kontribusi
              </button>
              <button
                type="button"
                onClick={() => onChangeBasis('eligible_revenue')}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  sharingBasis === 'eligible_revenue'
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:text-slate-950'
                }`}
              >
                Pendapatan Eligible (PE)
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
