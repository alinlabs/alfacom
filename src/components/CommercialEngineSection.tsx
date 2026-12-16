import React, { useState } from 'react';
import {
  ABM_CHANNELS,
  ChannelItem,
  FUNNEL_STAGES,
  SOLUTION_PACKAGES,
} from '../data/proposalData';
import { SimulationSummary } from '../utils/financialModel';

interface CommercialEngineSectionProps {
  simulation: SimulationSummary;
}

export const CommercialEngineSection: React.FC<CommercialEngineSectionProps> = ({
  simulation,
}) => {
  const [selectedPkg, setSelectedPkg] = useState<'A' | 'B' | 'C' | 'D' | 'E'>('D');
  const [channelGroup, setChannelGroup] = useState<'Semua' | ChannelItem['group']>('Semua');
  const [activeFunnelIdx, setActiveFunnelIdx] = useState<number>(7);

  const activePackage =
    SOLUTION_PACKAGES.find((p) => p.code === selectedPkg) || SOLUTION_PACKAGES[0];

  const filteredChannels =
    channelGroup === 'Semua'
      ? ABM_CHANNELS
      : ABM_CHANNELS.filter((c) => c.group === channelGroup);

  const mappedAccounts = Math.round(simulation.totalLeads * 1.61);
  const sqlLeads = Math.round(simulation.totalLeads * 0.398);
  const assessments = Math.round(simulation.totalMeetings * 0.622);
  const negotiations = Math.round(simulation.totalProposals * 0.449);

  const funnelValues = [
    `${mappedAccounts.toLocaleString('id-ID')} Akun`,
    `${simulation.totalLeads.toLocaleString('id-ID')} Outreach`,
    `${sqlLeads.toLocaleString('id-ID')} SQL`,
    `${simulation.totalMeetings.toLocaleString('id-ID')} Meeting`,
    `${assessments.toLocaleString('id-ID')} Audit`,
    `${simulation.totalProposals.toLocaleString('id-ID')} Proposal`,
    `${negotiations.toLocaleString('id-ID')} Nego`,
    `${simulation.totalDeals} Closing`,
    `≥90% On-Time`,
    `≥85% Retensi`,
  ];

  return (
    <section className="py-12 sm:py-16 bg-white border-b border-slate-200 overflow-x-clip">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14 min-w-0">
        {/* 05. 5 Commercial Solution Packages */}
        <div className="space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl space-y-1">
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">
                05 · 5 Paket Solusi (Land &amp; Expand)
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950">
                Tangga Penawaran: Dari Audit Awal ke Kontrak Berulang
              </h2>
            </div>
            <p className="text-xs text-slate-500">
              Divalidasi dengan katalog aktual PT Alfacom di minggu ke-1
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {SOLUTION_PACKAGES.map((pkg) => {
              const active = selectedPkg === pkg.code;
              return (
                <button
                  key={pkg.code}
                  type="button"
                  onClick={() => setSelectedPkg(pkg.code)}
                  className={`text-left p-4 rounded-xl border transition-colors flex flex-col justify-between cursor-pointer ${
                    active
                      ? 'bg-blue-50/70 border-blue-600 ring-1 ring-blue-600'
                      : 'bg-white border-slate-200 hover:border-slate-400'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between text-xs mb-1.5">
                      <span className="font-bold text-blue-700">Paket {pkg.code}</span>
                      <span className="text-[11px] text-slate-500">
                        {pkg.isRecurring ? 'Recurring' : 'Project'}
                      </span>
                    </div>
                    <h3 className="font-bold text-sm text-slate-950 leading-snug">{pkg.name}</h3>
                  </div>
                  <div className="mt-3 pt-2.5 border-t border-slate-200 text-xs">
                    <span className="block text-[11px] text-slate-500">Nilai Kontrak</span>
                    <strong className="text-slate-950">{pkg.dealRange}</strong>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Selected Package Detail */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 grid md:grid-cols-12 gap-6 items-start">
            <div className="md:col-span-7 space-y-2">
              <p className="text-xs font-semibold text-blue-700 uppercase">
                Paket {activePackage.code} · {activePackage.role}
              </p>
              <h3 className="text-lg font-extrabold text-slate-950">{activePackage.name}</h3>
              <p className="text-sm text-slate-600">
                <strong className="text-slate-900">Masalah:</strong> {activePackage.painPoint}
              </p>
              <p className="text-sm text-slate-700">
                <strong className="text-slate-900">Solusi:</strong> {activePackage.scope}
              </p>
            </div>
            <div className="md:col-span-5 bg-white border border-slate-200 rounded-xl p-4 space-y-2.5 text-xs">
              <div className="flex justify-between gap-2">
                <span className="text-slate-500">Target</span>
                <strong className="text-slate-900 text-right">{activePackage.target}</strong>
              </div>
              <div className="flex justify-between gap-2 border-t border-slate-100 pt-2">
                <span className="text-slate-500">Est. Gross Margin</span>
                <strong className="text-emerald-700">{activePackage.marginRange}</strong>
              </div>
              <div className="border-t border-slate-100 pt-2">
                <span className="text-slate-500 block">Jalur Ekspansi</span>
                <strong className="text-blue-700">{activePackage.upsellPath}</strong>
              </div>
            </div>
          </div>
        </div>

        {/* 06. Interactive 10-Stage B2B Funnel + Light Growth Flywheel */}
        <div className="grid lg:grid-cols-12 gap-8 items-start pt-8 border-t border-slate-200">
          <div className="lg:col-span-7 min-w-0 space-y-4">
            <div className="space-y-1">
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">
                06 · Funnel B2B 10 Tahap
              </p>
              <h3 className="text-xl sm:text-2xl font-extrabold text-slate-950">
                Alur Pemetaan Akun Hingga Retensi
              </h3>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
              {FUNNEL_STAGES.map((stage, idx) => {
                const active = activeFunnelIdx === idx;
                return (
                  <button
                    key={stage.step}
                    type="button"
                    onClick={() => setActiveFunnelIdx(idx)}
                    className={`p-3 rounded-xl border text-left transition-colors cursor-pointer ${
                      active
                        ? 'bg-blue-50 border-blue-600 ring-1 ring-blue-600'
                        : 'bg-white border-slate-200 hover:border-slate-400'
                    }`}
                  >
                    <span className="text-[10px] font-bold block text-blue-700">
                      {stage.step}. {stage.label}
                    </span>
                    <span className="text-sm font-bold text-slate-950 block mt-1 tabular-nums">
                      {funnelValues[idx]}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex flex-wrap items-center justify-between gap-4 text-xs">
              <div className="space-y-0.5 max-w-md">
                <strong className="text-slate-950 text-sm">
                  {FUNNEL_STAGES[activeFunnelIdx].step}. {FUNNEL_STAGES[activeFunnelIdx].label}
                </strong>
                <p className="text-slate-600">{FUNNEL_STAGES[activeFunnelIdx].desc}</p>
              </div>
              <div className="text-right">
                <span className="text-slate-500 block">Benchmark</span>
                <strong className="text-blue-700">
                  {FUNNEL_STAGES[activeFunnelIdx].conversionNote}
                </strong>
              </div>
            </div>
          </div>

          {/* Clean Light Vector Growth Flywheel */}
          <div className="lg:col-span-5 min-w-0 bg-slate-50 border border-slate-200 rounded-xl p-5">
            <p className="text-xs font-bold uppercase tracking-wider text-blue-700 mb-3">
              PT Alfacom Growth Flywheel
            </p>
            <svg
              viewBox="0 0 420 250"
              className="w-full h-auto"
              role="img"
              aria-label="Diagram PT Alfacom Growth Flywheel"
            >
              <circle cx="210" cy="125" r="78" fill="none" stroke="#CBD5E1" strokeWidth="10" />
              <circle cx="210" cy="125" r="78" fill="none" stroke="#2563EB" strokeWidth="1.5" strokeDasharray="6 5" />
              <circle cx="210" cy="125" r="40" fill="#FFFFFF" stroke="#2563EB" strokeWidth="1.5" />
              <text x="210" y="122" textAnchor="middle" fill="#0F172A" fontSize="10" fontWeight="800">ALFACOM</text>
              <text x="210" y="135" textAnchor="middle" fill="#2563EB" fontSize="9" fontWeight="700">FLYWHEEL</text>

              <rect x="130" y="8" width="160" height="36" rx="8" fill="#2563EB" />
              <text x="210" y="24" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="700">1. ENTRY AUDIT &amp; SETUP</text>
              <text x="210" y="36" textAnchor="middle" fill="#DBEAFE" fontSize="8">Pintu Masuk Cepat</text>

              <rect x="270" y="107" width="142" height="36" rx="8" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.5" />
              <text x="341" y="123" textAnchor="middle" fill="#0F172A" fontSize="9.5" fontWeight="700">2. DELIVERY SLA</text>
              <text x="341" y="135" textAnchor="middle" fill="#475569" fontSize="8">Eksekusi Presisi</text>

              <rect x="130" y="206" width="160" height="36" rx="8" fill="#059669" />
              <text x="210" y="222" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="700">3. KONTRAK RECURRING</text>
              <text x="210" y="234" textAnchor="middle" fill="#ECFDF5" fontSize="8">Managed IT Stabil</text>

              <rect x="8" y="107" width="142" height="36" rx="8" fill="#FFFFFF" stroke="#2563EB" strokeWidth="1.5" />
              <text x="79" y="123" textAnchor="middle" fill="#0F172A" fontSize="9.5" fontWeight="700">4. UPSELL &amp; REFERRAL</text>
              <text x="79" y="135" textAnchor="middle" fill="#475569" fontSize="8">Ekspansi Akun</text>
            </svg>
          </div>
        </div>

        {/* 07. 15 Filterable ABM Channels */}
        <div className="space-y-4 pt-8 border-t border-slate-200">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h3 className="text-lg sm:text-xl font-extrabold text-slate-950">
              15 Kanal Akuisisi B2B &amp; ABM
            </h3>
            <div className="no-print flex flex-wrap gap-1 p-1 bg-slate-100 rounded-lg border border-slate-200">
              {(
                ['Semua', 'Outbound & ABM', 'Partnership & Referral', 'Inbound & Digital', 'Retention & Expansion'] as const
              ).map((grp) => (
                <button
                  key={grp}
                  type="button"
                  onClick={() => setChannelGroup(grp)}
                  className={`px-3 py-1 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    channelGroup === grp
                      ? 'bg-white text-slate-950 shadow-xs'
                      : 'text-slate-600 hover:text-slate-950'
                  }`}
                >
                  {grp}
                </button>
              ))}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3 text-xs">
            {filteredChannels.map((ch) => (
              <div key={ch.id} className="p-3.5 rounded-xl bg-white border border-slate-200 space-y-1">
                <div className="flex items-center justify-between text-[11px] text-slate-400">
                  <span className="font-bold text-blue-700">{ch.id}</span>
                  <span>{ch.group}</span>
                </div>
                <strong className="text-slate-950 block">{ch.name}</strong>
                <p className="text-slate-600 leading-relaxed">{ch.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
