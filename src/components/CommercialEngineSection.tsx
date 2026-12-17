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
        {/* 05. 5 Paket Solusi Komersial */}
        <div className="space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl space-y-1">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-600">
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

          <div className="overflow-x-auto border border-slate-200 rounded-lg bg-white">
            <table className="w-full text-xs sm:text-sm text-left border-collapse">
              <thead>
                <tr className="bg-slate-900 text-white border-b border-slate-800">
                  <th className="p-3 font-semibold">Kode</th>
                  <th className="p-3 font-semibold">Nama Paket &amp; Peran</th>
                  <th className="p-3 font-semibold">Jenis</th>
                  <th className="p-3 font-semibold">Nilai Kontrak</th>
                  <th className="p-3 font-semibold">Acuan Margin</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {SOLUTION_PACKAGES.map((pkg) => {
                  const active = selectedPkg === pkg.code;
                  return (
                    <tr
                      key={pkg.code}
                      onClick={() => setSelectedPkg(pkg.code)}
                      className={`cursor-pointer transition-colors ${
                        active ? 'bg-slate-100' : 'hover:bg-slate-50'
                      }`}
                    >
                      <td className="p-3 font-bold text-slate-950 whitespace-nowrap">
                        Paket {pkg.code}
                      </td>
                      <td className="p-3">
                        <strong className="font-bold text-slate-950 block">{pkg.name}</strong>
                        <span className="text-xs text-slate-500">{pkg.role}</span>
                      </td>
                      <td
                        className={`p-3 whitespace-nowrap ${
                          pkg.isRecurring ? 'font-bold text-slate-950' : 'text-slate-600'
                        }`}
                      >
                        {pkg.isRecurring ? 'Recurring' : 'Project'}
                      </td>
                      <td className="p-3 font-bold text-slate-950 whitespace-nowrap tabular-nums">
                        {pkg.dealRange}
                      </td>
                      <td className="p-3 font-semibold text-slate-900 whitespace-nowrap">
                        {pkg.marginRange}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="border border-slate-200 rounded-lg p-5 bg-slate-50/50 grid md:grid-cols-12 gap-6 items-start">
            <div className="md:col-span-7 space-y-1.5">
              <p className="text-xs font-bold text-slate-600 uppercase tracking-wider">
                Spesifikasi Paket {activePackage.code} · {activePackage.role}
              </p>
              <h3 className="text-base sm:text-lg font-extrabold text-slate-950">
                {activePackage.name}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600">
                <strong className="font-bold text-slate-950">Masalah:</strong> {activePackage.painPoint}
              </p>
              <p className="text-xs sm:text-sm text-slate-700">
                <strong className="font-bold text-slate-950">Solusi:</strong> {activePackage.scope}
              </p>
            </div>
            <div className="md:col-span-5 border-t md:border-t-0 md:border-l border-slate-200 md:pl-5 pt-3 md:pt-0 space-y-2 text-xs">
              <div className="flex justify-between gap-2">
                <span className="text-slate-500">Target Segmen</span>
                <strong className="font-bold text-slate-950 text-right">{activePackage.target}</strong>
              </div>
              <div className="flex justify-between gap-2 border-t border-slate-200 pt-2">
                <span className="text-slate-500">Model Penagihan</span>
                <strong className="font-bold text-slate-950 text-right">{activePackage.pricingModel}</strong>
              </div>
              <div className="border-t border-slate-200 pt-2">
                <span className="text-slate-500 block">Jalur Ekspansi (Upsell)</span>
                <strong className="font-bold text-slate-950">{activePackage.upsellPath}</strong>
              </div>
            </div>
          </div>
        </div>

        {/* 06. Interactive 10-Stage B2B Funnel + Growth Flywheel */}
        <div className="grid lg:grid-cols-12 gap-8 items-start pt-8 border-t border-slate-200">
          <div className="lg:col-span-7 min-w-0 space-y-4">
            <div className="space-y-1">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-600">
                06 · Funnel B2B 10 Tahap
              </p>
              <h3 className="text-xl sm:text-2xl font-extrabold text-slate-950">
                Alur Pemetaan Akun Hingga Retensi
              </h3>
            </div>

            <div className="border border-slate-200 rounded-lg overflow-hidden grid grid-cols-2 sm:grid-cols-5 bg-white">
              {FUNNEL_STAGES.map((stage, idx) => {
                const active = activeFunnelIdx === idx;
                return (
                  <button
                    key={stage.step}
                    type="button"
                    onClick={() => setActiveFunnelIdx(idx)}
                    className={`p-3 text-left transition-colors cursor-pointer border-b border-r border-slate-200 ${
                      active ? 'bg-[#0167D2] text-white' : 'bg-white hover:bg-slate-50'
                    }`}
                  >
                    <span
                      className={`text-[10px] font-bold block ${
                        active ? 'text-blue-100' : 'text-slate-500'
                      }`}
                    >
                      {stage.step}. {stage.label}
                    </span>
                    <span
                      className={`text-sm font-extrabold block mt-1 tabular-nums ${
                        active ? 'text-white' : 'text-slate-950'
                      }`}
                    >
                      {funnelValues[idx]}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="border-t border-b border-slate-200 py-3.5 flex flex-wrap items-center justify-between gap-4 text-xs">
              <div className="space-y-0.5 max-w-md">
                <strong className="font-bold text-slate-950 text-sm">
                  {FUNNEL_STAGES[activeFunnelIdx].step}. {FUNNEL_STAGES[activeFunnelIdx].label}
                </strong>
                <p className="text-slate-600">{FUNNEL_STAGES[activeFunnelIdx].desc}</p>
              </div>
              <div className="text-right">
                <span className="text-slate-500 block">Benchmark Konversi</span>
                <strong className="font-bold text-slate-950">
                  {FUNNEL_STAGES[activeFunnelIdx].conversionNote}
                </strong>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 min-w-0 bg-slate-50/60 border border-slate-200 rounded-lg p-5">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-600 mb-3">
              PT Alfacom Growth Flywheel
            </p>
            <svg
              viewBox="0 0 420 250"
              className="w-full h-auto"
              role="img"
              aria-label="Diagram PT Alfacom Growth Flywheel"
            >
              <circle cx="210" cy="125" r="78" fill="none" stroke="#E2E8F0" strokeWidth="10" />
              <circle cx="210" cy="125" r="78" fill="none" stroke="#64748B" strokeWidth="1.5" strokeDasharray="6 5" />
              <circle cx="210" cy="125" r="42" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.5" />
              <text x="210" y="122" textAnchor="middle" fill="#0F172A" fontSize="10" fontWeight="800">ALFACOM</text>
              <text x="210" y="135" textAnchor="middle" fill="#475569" fontSize="9" fontWeight="700">FLYWHEEL</text>

              <rect x="130" y="8" width="160" height="36" rx="5" fill="#0F172A" />
              <text x="210" y="24" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="700">1. ENTRY AUDIT &amp; SETUP</text>
              <text x="210" y="36" textAnchor="middle" fill="#CBD5E1" fontSize="8">Pintu Masuk Cepat</text>

              <rect x="270" y="107" width="142" height="36" rx="5" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.6" />
              <text x="341" y="123" textAnchor="middle" fill="#0F172A" fontSize="9.5" fontWeight="700">2. DELIVERY SLA</text>
              <text x="341" y="135" textAnchor="middle" fill="#475569" fontSize="8">Eksekusi Presisi</text>

              <rect x="130" y="206" width="160" height="36" rx="5" fill="#0F172A" />
              <text x="210" y="222" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="700">3. KONTRAK RECURRING</text>
              <text x="210" y="234" textAnchor="middle" fill="#CBD5E1" fontSize="8">Managed IT Stabil</text>

              <rect x="8" y="107" width="142" height="36" rx="5" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.6" />
              <text x="79" y="123" textAnchor="middle" fill="#0F172A" fontSize="9.5" fontWeight="700">4. UPSELL &amp; REFERRAL</text>
              <text x="79" y="135" textAnchor="middle" fill="#475569" fontSize="8">Ekspansi Akun</text>
            </svg>
          </div>
        </div>

        {/* 07. 15 Kanal Akuisisi B2B & ABM */}
        <div className="space-y-4 pt-8 border-t border-slate-200">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h3 className="text-lg sm:text-xl font-extrabold text-slate-950">
              15 Kanal Akuisisi B2B &amp; ABM
            </h3>
            <div className="no-print flex flex-wrap gap-1 p-1 bg-slate-100 rounded-md border border-slate-200">
              {(
                ['Semua', 'Outbound & ABM', 'Partnership & Referral', 'Inbound & Digital', 'Retention & Expansion'] as const
              ).map((grp) => (
                <button
                  key={grp}
                  type="button"
                  onClick={() => setChannelGroup(grp)}
                  className={`px-3 py-1 rounded text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    channelGroup === grp
                      ? 'bg-[#0167D2] text-white'
                      : 'text-slate-600 hover:text-[#0167D2]'
                  }`}
                >
                  {grp}
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto border border-slate-200 rounded-lg bg-white">
            <table className="w-full text-xs text-left border-collapse">
              <thead>
                <tr className="bg-slate-900 text-white border-b border-slate-800">
                  <th className="p-2.5 w-12 font-semibold">No.</th>
                  <th className="p-2.5 font-semibold w-56">Kanal Akuisisi</th>
                  <th className="p-2.5 font-semibold w-44">Kategori</th>
                  <th className="p-2.5 font-semibold">Mekanisme Eksekusi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {filteredChannels.map((ch) => (
                  <tr key={ch.id} className="hover:bg-slate-50">
                    <td className="p-2.5 font-bold text-slate-950 tabular-nums">{ch.id}</td>
                    <td className="p-2.5 font-bold text-slate-950">{ch.name}</td>
                    <td className="p-2.5 text-slate-600 font-semibold">{ch.group}</td>
                    <td className="p-2.5 text-slate-600">{ch.desc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
};
