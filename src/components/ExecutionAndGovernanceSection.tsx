import React, { useState } from 'react';
import { CheckSquare, Square } from 'lucide-react';
import {
  GANTT_WORKSTREAMS,
  KICKOFF_CHECKLIST,
  PLAN_30_60_90,
  RISK_REGISTER,
  RiskItem,
} from '../data/proposalData';
import { formatJt, SimulationSummary } from '../utils/financialModel';

interface ExecutionAndGovernanceSectionProps {
  simulation: SimulationSummary;
  checkedKickoffIds: string[];
  onToggleKickoff: (id: string) => void;
  signatoryName: string;
  signatoryRole: string;
  onChangeSignatoryName: (val: string) => void;
  onChangeSignatoryRole: (val: string) => void;
  onOpenExport: () => void;
}

export const ExecutionAndGovernanceSection: React.FC<ExecutionAndGovernanceSectionProps> = ({
  simulation,
  checkedKickoffIds,
  onToggleKickoff,
  signatoryName,
  signatoryRole,
  onChangeSignatoryName,
  onChangeSignatoryRole,
  onOpenExport,
}) => {
  const [roadmapTab, setRoadmapTab] = useState<'gantt' | 'sprint' | 'monthly'>('gantt');
  const [selectedRisk, setSelectedRisk] = useState<RiskItem>(RISK_REGISTER[0]);

  return (
    <section
      id="eksekusi-pks"
      className="py-12 sm:py-16 bg-white overflow-x-clip print-break-before"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* 10. Roadmap 12 Bulan */}
        <div className="space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-1">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-600">
                10 · Peta Jalan Eksekusi 12 Bulan
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950">
                Jadwal Kerja &amp; Gate Kuartalan (M3, M6, M9, M12)
              </h2>
            </div>

            <div className="no-print flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-md border border-slate-200">
              {[
                { key: 'gantt' as const, label: 'Gantt Chart 12 Bln' },
                { key: 'sprint' as const, label: 'Rencana 30-60-90 Hari' },
                { key: 'monthly' as const, label: 'Scorecard KPI' },
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setRoadmapTab(tab.key)}
                  className={`px-3 py-1.5 rounded text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    roadmapTab === tab.key
                      ? 'bg-[#0167D2] text-white'
                      : 'text-slate-600 hover:text-[#0167D2]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="border-t border-b border-slate-200 grid sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 text-xs bg-white">
            {[
              { q: 'Q1 · Bulan 1–3', title: 'Fondasi & Validasi', desc: 'Audit HPP, setup Web + CRM, 100 akun Jakarta & closing awal.' },
              { q: 'Q2 · Bulan 4–6', title: 'Repeatable Sales', desc: 'Masuk koridor Bekasi/Tangerang, aktifkan partner & jaga target Realistic.' },
              { q: 'Q3 · Bulan 7–9', title: 'Ekspansi Jabodetabek', desc: 'Masuk Bogor/Depok & konversi proyek menjadi kontrak AMC.' },
              { q: 'Q4 · Bulan 10–12', title: 'Skalasi & Retensi', desc: 'Kejar budget Q4 menuju Optimist, kunci renewal & audit Tahun-1.' },
            ].map((item) => (
              <div key={item.q} className="p-4 space-y-1">
                <span className="text-[11px] font-bold text-slate-600">{item.q}</span>
                <h3 className="font-bold text-sm text-slate-950">{item.title}</h3>
                <p className="text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          {/* Gantt */}
          <div className={roadmapTab === 'gantt' ? 'block' : 'hidden print-only'}>
            <div className="overflow-x-auto border border-slate-200 rounded-lg bg-white p-4">
              <table className="w-full text-[11px] border-collapse min-w-[660px]">
                <thead>
                  <tr className="bg-slate-900 text-white border-b border-slate-800 text-center">
                    <th className="p-2 text-left w-64">Workstream Eksekusi</th>
                    {Array.from({ length: 12 }, (_, idx) => (
                      <th key={idx} className="p-2 font-semibold">M{idx + 1}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 bg-white">
                  {GANTT_WORKSTREAMS.map((w, idx) => (
                    <tr key={w.name}>
                      <td className="p-2 font-medium text-slate-900">{w.name}</td>
                      {Array.from({ length: 12 }, (_, mIdx) => {
                        const m = mIdx + 1;
                        if (w.gates) {
                          const isGate = w.gates.includes(m);
                          return (
                            <td key={m} className="p-1.5 text-center font-bold text-[#DC2626] text-[10px]">
                              {isGate ? 'GATE' : ''}
                            </td>
                          );
                        }
                        const active = m >= w.start && m <= w.end;
                        return (
                          <td key={m} className="p-1.5">
                            <div
                              className={`h-2.5 rounded-xs ${
                                active
                                  ? idx >= 9
                                    ? 'bg-[#16A34A]'
                                    : 'bg-[#0167D2]'
                                  : 'bg-transparent'
                              }`}
                            />
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* 30-60-90 Day Sprint */}
          <div className={roadmapTab === 'sprint' ? 'block' : 'hidden print-only'}>
            <div className="border border-slate-200 rounded-lg overflow-hidden grid md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-slate-200 bg-white">
              {PLAN_30_60_90.map((p) => (
                <div key={p.phase} className="p-5 space-y-2.5 text-xs">
                  <div>
                    <span className="font-bold text-slate-600">{p.phase}</span>
                    <h3 className="font-bold text-slate-950 text-sm mt-0.5">{p.title}</h3>
                  </div>
                  <ul className="space-y-1 list-disc pl-4 text-slate-600">
                    {p.activities.map((a) => (
                      <li key={a}>{a}</li>
                    ))}
                  </ul>
                  <div className="pt-2.5 border-t border-slate-100 text-slate-700">
                    <strong className="font-bold text-slate-950">Output:</strong> {p.deliverables.join(' · ')}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* KPI Scorecard */}
          <div className={roadmapTab === 'monthly' ? 'block' : 'hidden print-only'}>
            <div className="overflow-x-auto border border-slate-200 rounded-lg">
              <table className="w-full text-xs text-left border-collapse tabular-nums">
                <thead>
                  <tr className="bg-slate-900 text-white border-b border-slate-800">
                    <th className="p-3">Pilar</th>
                    <th className="p-3">Indikator (12 Bulan)</th>
                    <th className="p-3 text-right">Worst (Min.)</th>
                    <th className="p-3 text-right">Target Aktif</th>
                    <th className="p-3 text-right">Optimist (Stretch)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 bg-white">
                  <tr>
                    <td className="p-3 font-bold text-slate-950">Activity</td>
                    <td className="p-3 text-slate-700">Outreach &amp; Discovery Meeting</td>
                    <td className="p-3 text-right text-slate-600">1.185 Leads · 268 Mtg</td>
                    <td className="p-3 text-right font-bold text-slate-950">{simulation.totalLeads} Leads · {simulation.totalMeetings} Mtg</td>
                    <td className="p-3 text-right text-slate-800 font-semibold">2.380 Leads · 584 Mtg</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-bold text-slate-950">Sales</td>
                    <td className="p-3 text-slate-700">Proposal &amp; Kontrak Menang</td>
                    <td className="p-3 text-right text-slate-600">104 Prop · 32 Deals</td>
                    <td className="p-3 text-right font-bold text-slate-950">{simulation.totalProposals} Prop · {simulation.totalDeals} Deals</td>
                    <td className="p-3 text-right text-slate-800 font-semibold">258 Prop · 75 Deals</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-bold text-slate-950">Financial</td>
                    <td className="p-3 text-slate-700">Omzet &amp; Net Margin (5%)</td>
                    <td className="p-3 text-right text-slate-600">Rp6,00 M · Rp300 Jt</td>
                    <td className="p-3 text-right font-bold text-slate-950">{formatJt(simulation.totalRevenueJt)} · {formatJt(simulation.totalGrossProfitJt)}</td>
                    <td className="p-3 text-right text-slate-800 font-semibold">Rp18,00 M · Rp900 Jt</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-bold text-slate-950">Strategic</td>
                    <td className="p-3 text-slate-700">Kontrak Recurring (AMC) &amp; Retensi</td>
                    <td className="p-3 text-right text-slate-600">12 AMC · ≥80% Retensi</td>
                    <td className="p-3 text-right font-bold text-slate-950">16 AMC · ≥85% Retensi</td>
                    <td className="p-3 text-right text-slate-800 font-semibold">24 AMC · ≥92% Retensi</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* 11. Interactive 5x5 Risk Matrix */}
        <div className="pt-8 border-t border-slate-200 space-y-6 print-avoid-break">
          <div className="max-w-2xl space-y-1">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-600">
              11 · Manajemen Risiko
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950">
              Matriks Risiko &amp; Mitigasi (14 Poin)
            </h2>
          </div>

          <div className="grid lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5 min-w-0 bg-slate-50/70 border border-slate-200 rounded-lg p-4 space-y-3">
              <p className="text-xs font-semibold text-slate-700">
                Klik kode R1–R14 untuk detail mitigasi
              </p>
              <div className="grid grid-cols-6 gap-1 text-[10px] text-center font-semibold">
                <div className="p-1.5 text-slate-500">P \ I</div>
                {[1, 2, 3, 4, 5].map((imp) => (
                  <div key={imp} className="p-1.5 bg-slate-200/70 rounded text-slate-700">I{imp}</div>
                ))}

                {[5, 4, 3, 2, 1].map((prob) => (
                  <React.Fragment key={prob}>
                    <div className="p-1.5 bg-slate-200/70 rounded text-slate-700">P{prob}</div>
                    {[1, 2, 3, 4, 5].map((imp) => {
                      const cellRisks = RISK_REGISTER.filter((r) => r.prob === prob && r.impact === imp);
                      const score = prob * imp;
                      const bg =
                        score >= 16
                          ? 'bg-red-50 text-red-900 border border-red-200'
                          : score >= 12
                          ? 'bg-amber-50 text-amber-900 border border-amber-200'
                          : score >= 6
                          ? 'bg-blue-50/70 text-[#043CA1] border border-blue-200/80'
                          : 'bg-green-50/70 text-green-900 border border-green-200/80';
                      return (
                        <div
                          key={`${prob}-${imp}`}
                          className={`p-1 rounded min-h-[32px] flex flex-wrap items-center justify-center gap-0.5 ${bg}`}
                        >
                          {cellRisks.map((cr) => (
                            <button
                              key={cr.code}
                              type="button"
                              onClick={() => setSelectedRisk(cr)}
                              className={`px-1 rounded text-[9.5px] font-bold cursor-pointer ${
                                selectedRisk.code === cr.code ? 'bg-[#0167D2] text-white' : ''
                              }`}
                            >
                              {cr.code}
                            </button>
                          ))}
                        </div>
                      );
                    })}
                  </React.Fragment>
                ))}
              </div>

              <div className="p-3 rounded bg-white border border-slate-200 text-xs space-y-1">
                <div className="flex items-center justify-between">
                  <strong className="font-bold text-slate-950">{selectedRisk.code}: {selectedRisk.title}</strong>
                  <span className="text-[11px] text-slate-700 font-bold">P{selectedRisk.prob} × I{selectedRisk.impact}</span>
                </div>
                <p className="text-slate-600">{selectedRisk.mitigation}</p>
              </div>
            </div>

            <div className="lg:col-span-7 min-w-0 overflow-x-auto max-h-[340px] overflow-y-auto border border-slate-200 rounded-lg bg-white">
              <table className="w-full text-[11px] text-left border-collapse">
                <thead className="sticky top-0 bg-slate-900 text-white border-b border-slate-800">
                  <tr>
                    <th className="p-2.5">Kode &amp; Risiko</th>
                    <th className="p-2.5">Skor</th>
                    <th className="p-2.5">Mitigasi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 bg-white">
                  {RISK_REGISTER.map((r) => (
                    <tr
                      key={r.code}
                      onClick={() => setSelectedRisk(r)}
                      className={`cursor-pointer ${
                        selectedRisk.code === r.code ? 'bg-slate-100' : 'hover:bg-slate-50'
                      }`}
                    >
                      <td className="p-2.5 font-bold text-slate-950">{r.code}. {r.title}</td>
                      <td className="p-2.5 text-slate-900 font-bold tabular-nums">{r.prob * r.impact}/25</td>
                      <td className="p-2.5 text-slate-600">{r.mitigation}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* 12. Term Sheet & Kick-Off Checklist */}
        <div className="pt-8 border-t border-slate-200 space-y-10">
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 min-w-0 space-y-4">
              <div className="space-y-1">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-600">
                  12 · Ringkasan Pokok Perjanjian (Term Sheet)
                </p>
                <h3 className="text-xl sm:text-2xl font-extrabold text-slate-950">
                  Tata Kelola &amp; Perlindungan Akun
                </h3>
              </div>

              <div className="overflow-x-auto border border-slate-200 rounded-lg">
                <table className="w-full text-xs text-left border-collapse">
                  <tbody className="divide-y divide-slate-200 bg-white">
                    <tr>
                      <td className="p-3 font-bold text-slate-950 w-1/3 bg-slate-50">Para Pihak &amp; Durasi</td>
                      <td className="p-3 text-slate-600"><strong className="font-bold text-slate-950">PT Alfacom</strong> ({signatoryName || 'Bpk. Sandra Mustofa'}) &amp; <strong className="font-bold text-slate-950">Harry Gultom</strong> · 12 Bulan (Jan–Des 2027), perpanjangan otomatis bila target tercapai.</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-bold text-slate-950 bg-slate-50">Bagi Hasil 60:40</td>
                      <td className="p-3 text-slate-600"><strong className="font-bold text-slate-950">60% Partner : 40% Owner</strong> dari Net Margin 5%, dibayar <strong className="font-semibold text-slate-950">Cash Basis</strong> bulanan.</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-bold text-slate-950 bg-slate-50">Fix Cost Operasional</td>
                      <td className="p-3 text-slate-600"><strong className="font-bold text-slate-950">Rp20 Jt/bln (Rp240 Jt/thn)</strong>: Partner Rp10 Jt, Web + Sistem Rp5 Jt, Ops Rp5 Jt.</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-bold text-slate-950 bg-slate-50">Target 12 Bulan</td>
                      <td className="p-3 text-slate-600">Worst <strong className="font-bold text-slate-950">Rp6 M</strong> · Realistic <strong className="font-bold text-slate-950">Rp12 M</strong> · Optimist <strong className="font-bold text-slate-950">Rp18 M</strong> (Net Margin 5%).</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-bold text-slate-950 bg-slate-50">Aset &amp; Perlindungan</td>
                      <td className="p-3 text-slate-600">Website, CRM &amp; data klien <strong className="font-bold text-slate-950">100% milik PT Alfacom</strong>; klien eksisting dikunci via Exclusion List (12–24 bln).</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Kick-Off Checklist */}
            <div className="lg:col-span-5 min-w-0 border border-slate-200 rounded-lg bg-white overflow-hidden">
              <div className="p-4 border-b border-slate-200 bg-slate-50 flex items-center justify-between text-xs">
                <strong className="font-bold text-slate-950 text-sm">
                  Checklist Kick-Off ({checkedKickoffIds.length}/{KICKOFF_CHECKLIST.length})
                </strong>
                <span className="font-bold text-slate-950 tabular-nums">
                  {Math.round((checkedKickoffIds.length / KICKOFF_CHECKLIST.length) * 100)}% Siap
                </span>
              </div>
              <div className="divide-y divide-slate-200 max-h-[300px] overflow-y-auto">
                {KICKOFF_CHECKLIST.map((item) => {
                  const checked = checkedKickoffIds.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onToggleKickoff(item.id)}
                      className={`w-full text-left p-3 flex items-start gap-2.5 transition-colors cursor-pointer ${
                        checked ? 'bg-slate-50' : 'bg-white hover:bg-slate-50/60'
                      }`}
                    >
                      {checked ? (
                        <CheckSquare className="w-4 h-4 text-[#16A34A] shrink-0 mt-0.5" aria-hidden="true" />
                      ) : (
                        <Square className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" aria-hidden="true" />
                      )}
                      <div className="text-xs">
                        <strong className="font-bold text-slate-950 block">{item.topic}</strong>
                        <span className="text-slate-600">{item.detail}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Formal Legal-Executive Approval & Signatory Sheet */}
          <div className="border-t border-b border-slate-200 pt-8 pb-8 space-y-6 print-avoid-break bg-white">
            <div className="max-w-3xl space-y-2">
              <p className="text-xs font-bold uppercase tracking-widest text-slate-600">
                13 · Lembar Persetujuan Prinsip
              </p>
              <h3 className="text-xl sm:text-2xl font-extrabold text-slate-950">
                “Harry Gultom hanya bertumbuh apabila PT Alfacom bertumbuh secara sehat dan menguntungkan.”
              </h3>
              <p className="text-sm text-slate-600">
                Persetujuan ini menjadi dasar penyusunan Perjanjian Kerja Sama (PKS) final sebelum Bulan ke-1 dimulai.
              </p>
            </div>

            <div className="no-print grid sm:grid-cols-2 gap-4 max-w-2xl">
              <label className="text-xs space-y-1 block">
                <span className="text-slate-700 font-medium">Nama Direktur PT Alfacom (Untuk PDF)</span>
                <input
                  type="text"
                  value={signatoryName}
                  onChange={(e) => onChangeSignatoryName(e.target.value)}
                  placeholder="Bpk. Sandra Mustofa"
                  className="w-full px-3.5 py-2 rounded-md bg-white border border-slate-300 text-slate-950 text-sm focus:outline-none focus:border-[#0167D2]"
                />
              </label>
              <label className="text-xs space-y-1 block">
                <span className="text-slate-700 font-medium">Jabatan Penandatangan</span>
                <input
                  type="text"
                  value={signatoryRole}
                  onChange={(e) => onChangeSignatoryRole(e.target.value)}
                  placeholder="Direktur"
                  className="w-full px-3.5 py-2 rounded-md bg-white border border-slate-300 text-slate-950 text-sm focus:outline-none focus:border-[#0167D2]"
                />
              </label>
            </div>

            <div className="grid sm:grid-cols-2 gap-10 pt-5 border-t border-slate-200 text-xs">
              <div className="space-y-12">
                <div>
                  <span className="text-slate-700 uppercase tracking-wider font-bold block">
                    Pihak Pertama · PT Alfacom
                  </span>
                  <span className="text-slate-500 text-[11px] block mt-0.5">
                    Jakarta, ____ ________________ 2027
                  </span>
                </div>
                <div className="pt-3 border-t border-slate-400 max-w-xs">
                  <strong className="font-bold text-slate-950 text-sm block">
                    {signatoryName || 'Bpk. Sandra Mustofa'}
                  </strong>
                  <span className="text-slate-600">{signatoryRole || 'Direktur'} PT Alfacom · Jakarta</span>
                </div>
              </div>

              <div className="space-y-12">
                <div>
                  <span className="text-slate-700 uppercase tracking-wider font-bold block">
                    Pihak Kedua · Mitra Bisnis
                  </span>
                  <span className="text-slate-500 text-[11px] block mt-0.5">
                    Jakarta, ____ ________________ 2027
                  </span>
                </div>
                <div className="pt-3 border-t border-slate-400 max-w-xs">
                  <strong className="font-bold text-slate-950 text-sm block">Harry Gultom</strong>
                  <span className="text-slate-600 font-medium">Strategic Business Development Partner</span>
                </div>
              </div>
            </div>

            <div className="no-print pt-2">
              <button
                type="button"
                onClick={onOpenExport}
                className="px-5 py-2.5 rounded-md bg-[#0167D2] hover:bg-[#043CA1] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                Download PDF Proposal
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
