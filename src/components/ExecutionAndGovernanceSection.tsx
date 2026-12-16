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
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">
                10 · Peta Jalan Eksekusi 12 Bulan
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950">
                Jadwal Kerja &amp; Gate Kuartalan (M3, M6, M9, M12)
              </h2>
            </div>

            <div className="no-print flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg border border-slate-200">
              {[
                { key: 'gantt' as const, label: 'Gantt Chart 12 Bln' },
                { key: 'sprint' as const, label: 'Rencana 30-60-90 Hari' },
                { key: 'monthly' as const, label: 'Scorecard KPI' },
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setRoadmapTab(tab.key)}
                  className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    roadmapTab === tab.key
                      ? 'bg-white text-slate-950 shadow-xs'
                      : 'text-slate-600 hover:text-slate-950'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
            {[
              { q: 'Q1 · Bulan 1–3', title: 'Fondasi & Validasi', desc: 'Audit HPP, setup CRM, 100 akun prioritas & 2–3 closing awal.' },
              { q: 'Q2 · Bulan 4–6', title: 'Repeatable Sales', desc: 'Rekrut tim inti, masuk Bekasi/Tangerang & aktifkan partner.' },
              { q: 'Q3 · Bulan 7–9', title: 'Ekspansi Jabodetabek', desc: 'Masuk Bogor/Depok & konversi proyek ke kontrak AMC.' },
              { q: 'Q4 · Bulan 10–12', title: 'Skalasi & Retensi', desc: 'Tangkap budget Q4, kunci renewal & audit ROI Tahun-1.' },
            ].map((item) => (
              <div key={item.q} className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                <span className="text-[11px] font-bold text-blue-700">{item.q}</span>
                <h3 className="font-bold text-sm text-slate-950">{item.title}</h3>
                <p className="text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          {/* Gantt */}
          <div className={roadmapTab === 'gantt' ? 'block' : 'hidden print-only'}>
            <div className="overflow-x-auto border border-slate-200 rounded-xl bg-white p-4">
              <table className="w-full text-[11px] border-collapse min-w-[660px]">
                <thead>
                  <tr className="bg-slate-50 text-slate-900 border-b border-slate-200 text-center">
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
                            <td key={m} className="p-1.5 text-center font-bold text-amber-700 text-[10px]">
                              {isGate ? 'GATE' : ''}
                            </td>
                          );
                        }
                        const active = m >= w.start && m <= w.end;
                        return (
                          <td key={m} className="p-1.5">
                            <div
                              className={`h-2.5 rounded ${
                                active
                                  ? idx >= 9
                                    ? 'bg-emerald-600'
                                    : 'bg-blue-600'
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
            <div className="grid md:grid-cols-3 gap-4">
              {PLAN_30_60_90.map((p) => (
                <div key={p.phase} className="p-4 rounded-xl bg-white border border-slate-200 space-y-2.5 text-xs">
                  <div>
                    <span className="font-bold text-blue-700">{p.phase}</span>
                    <h3 className="font-bold text-slate-950 text-sm mt-0.5">{p.title}</h3>
                  </div>
                  <ul className="space-y-1 list-disc pl-4 text-slate-600">
                    {p.activities.map((a) => (
                      <li key={a}>{a}</li>
                    ))}
                  </ul>
                  <div className="pt-2.5 border-t border-slate-100 text-slate-700">
                    <strong className="text-slate-950">Output:</strong> {p.deliverables.join(' · ')}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* KPI Scorecard */}
          <div className={roadmapTab === 'monthly' ? 'block' : 'hidden print-only'}>
            <div className="overflow-x-auto border border-slate-200 rounded-xl">
              <table className="w-full text-xs text-left border-collapse tabular-nums">
                <thead>
                  <tr className="bg-slate-50 text-slate-900 border-b border-slate-200">
                    <th className="p-3">Pilar</th>
                    <th className="p-3">Indikator (12 Bulan)</th>
                    <th className="p-3 text-right">Minimum</th>
                    <th className="p-3 text-right text-blue-700">Target Aktif</th>
                    <th className="p-3 text-right text-emerald-700">Stretch</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 bg-white">
                  <tr>
                    <td className="p-3 font-bold text-slate-950">Activity</td>
                    <td className="p-3">Outreach &amp; Discovery Meeting</td>
                    <td className="p-3 text-right">1.400 Leads · 320 Mtg</td>
                    <td className="p-3 text-right font-bold">{simulation.totalLeads} Leads · {simulation.totalMeetings} Mtg</td>
                    <td className="p-3 text-right">2.400 Leads · 600 Mtg</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-bold text-slate-950">Sales</td>
                    <td className="p-3">Proposal &amp; Kontrak Menang</td>
                    <td className="p-3 text-right">140 Prop · 24 Deals</td>
                    <td className="p-3 text-right font-bold">{simulation.totalProposals} Prop · {simulation.totalDeals} Deals</td>
                    <td className="p-3 text-right">290 Prop · 68 Deals</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-bold text-slate-950">Financial</td>
                    <td className="p-3">Revenue &amp; Collection</td>
                    <td className="p-3 text-right">Rp4,80 M · ≥88% Cash</td>
                    <td className="p-3 text-right font-bold">{formatJt(simulation.totalRevenueJt)} · ≥93% Cash</td>
                    <td className="p-3 text-right">Rp13,50 M · ≥96% Cash</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-bold text-slate-950">Strategic</td>
                    <td className="p-3">Kontrak Recurring (AMC)</td>
                    <td className="p-3 text-right">6 AMC · ≥80% Retensi</td>
                    <td className="p-3 text-right font-bold">12–16 AMC · ≥85% Retensi</td>
                    <td className="p-3 text-right">24 AMC · ≥92% Retensi</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* 11. Interactive 5x5 Risk Matrix */}
        <div className="pt-8 border-t border-slate-200 space-y-6 print-avoid-break">
          <div className="max-w-2xl space-y-1">
            <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">
              11 · Manajemen Risiko
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950">
              Matriks Risiko &amp; Mitigasi (14 Poin)
            </h2>
          </div>

          <div className="grid lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5 min-w-0 bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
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
                          ? 'bg-rose-100 text-rose-900 border border-rose-300'
                          : score >= 12
                          ? 'bg-amber-100 text-amber-900 border border-amber-300'
                          : score >= 6
                          ? 'bg-yellow-50 text-slate-900 border border-yellow-200'
                          : 'bg-emerald-50 text-emerald-900 border border-emerald-200';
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
                                selectedRisk.code === cr.code ? 'bg-slate-950 text-white' : ''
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

              <div className="p-3 rounded-lg bg-white border border-slate-200 text-xs space-y-1">
                <div className="flex items-center justify-between">
                  <strong className="text-slate-950">{selectedRisk.code}: {selectedRisk.title}</strong>
                  <span className="text-[11px] text-slate-500">P{selectedRisk.prob} × I{selectedRisk.impact}</span>
                </div>
                <p className="text-slate-600">{selectedRisk.mitigation}</p>
              </div>
            </div>

            <div className="lg:col-span-7 min-w-0 overflow-x-auto max-h-[340px] overflow-y-auto border border-slate-200 rounded-xl bg-white">
              <table className="w-full text-[11px] text-left border-collapse">
                <thead className="sticky top-0 bg-slate-50 text-slate-900 border-b border-slate-200">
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
                        selectedRisk.code === r.code ? 'bg-blue-50/70' : 'hover:bg-slate-50'
                      }`}
                    >
                      <td className="p-2.5 font-semibold text-slate-950">{r.code}. {r.title}</td>
                      <td className="p-2.5 text-slate-700 tabular-nums">{r.prob * r.impact}/25</td>
                      <td className="p-2.5 text-slate-600">{r.mitigation}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* 12. Term Sheet & Kick-Off Checklist */}
        <div className="pt-8 border-t border-slate-200 space-y-8">
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 min-w-0 space-y-4">
              <div className="space-y-1">
                <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">
                  12 · Ringkasan Pokok Perjanjian (Term Sheet)
                </p>
                <h3 className="text-xl sm:text-2xl font-extrabold text-slate-950">
                  Tata Kelola &amp; Perlindungan Akun
                </h3>
              </div>

              <div className="overflow-x-auto border border-slate-200 rounded-xl">
                <table className="w-full text-xs text-left border-collapse">
                  <tbody className="divide-y divide-slate-200 bg-white">
                    <tr>
                      <td className="p-3 font-semibold text-slate-950 w-1/3">Para Pihak &amp; Durasi</td>
                      <td className="p-3 text-slate-700">PT Alfacom (Direktur: Bpk. Sandra Mustofa) &amp; Harry Gultom · 12 Bulan (Jan–Des 2027), perpanjangan otomatis jika KPI ≥85%.</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-semibold text-slate-950">Bagi Hasil 60:40</td>
                      <td className="p-3 text-slate-700"><strong>60% Harry : 40% PT Alfacom</strong> dibayar secara Cash Basis (Net Margin atau PE).</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-semibold text-slate-950">Dukungan &amp; Clawback</td>
                      <td className="p-3 text-slate-700">Rp15 Jt/bln; jika gagal objektif, kembali 40% (maks. Rp72 Jt) tanpa bunga.</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-semibold text-slate-950">Modal Rp1 Miliar</td>
                      <td className="p-3 text-slate-700">Cair dalam 4 Tranche sesuai milestone; seluruh aset &amp; CRM milik PT Alfacom.</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-semibold text-slate-950">Non-Circumvention</td>
                      <td className="p-3 text-slate-700">Klien eksisting PT Alfacom di Exclusion List; kontrak aktif dihitung sunset 12–24 bln.</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Kick-Off Checklist (Minimal essential checkboxes) */}
            <div className="lg:col-span-5 min-w-0 bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-3">
              <div className="flex items-center justify-between text-sm">
                <strong className="text-slate-950">
                  Checklist Kick-Off ({checkedKickoffIds.length}/{KICKOFF_CHECKLIST.length})
                </strong>
                <span className="text-xs font-bold text-blue-700">
                  {Math.round((checkedKickoffIds.length / KICKOFF_CHECKLIST.length) * 100)}% Siap
                </span>
              </div>
              <div className="space-y-2 max-h-[290px] overflow-y-auto pr-1">
                {KICKOFF_CHECKLIST.map((item) => {
                  const checked = checkedKickoffIds.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onToggleKickoff(item.id)}
                      className={`w-full text-left p-3 rounded-lg border flex items-start gap-2.5 transition-colors cursor-pointer ${
                        checked
                          ? 'bg-emerald-50/70 border-emerald-300'
                          : 'bg-white border-slate-200 hover:border-slate-400'
                      }`}
                    >
                      {checked ? (
                        <CheckSquare className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
                      ) : (
                        <Square className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" aria-hidden="true" />
                      )}
                      <div className="text-xs">
                        <strong className="text-slate-950 block">{item.topic}</strong>
                        <span className="text-slate-600">{item.detail}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Light Executive Signatory & Download Card */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6 print-avoid-break">
            <div className="max-w-3xl space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">
                13 · Lembar Persetujuan Prinsip
              </p>
              <h3 className="text-xl sm:text-2xl font-extrabold text-slate-950">
                “Harry Gultom hanya bertumbuh apabila PT Alfacom bertumbuh secara sehat dan menguntungkan.”
              </h3>
              <p className="text-sm text-slate-600">
                Menjadi dasar penyusunan Perjanjian Kerja Sama (PKS) final sebelum eksekusi dimulai.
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
                  className="w-full px-3.5 py-2 rounded-lg bg-white border border-slate-300 text-slate-950 text-sm focus:outline-none focus:border-blue-600"
                />
              </label>
              <label className="text-xs space-y-1 block">
                <span className="text-slate-700 font-medium">Jabatan Penandatangan</span>
                <input
                  type="text"
                  value={signatoryRole}
                  onChange={(e) => onChangeSignatoryRole(e.target.value)}
                  placeholder="Direktur"
                  className="w-full px-3.5 py-2 rounded-lg bg-white border border-slate-300 text-slate-950 text-sm focus:outline-none focus:border-blue-600"
                />
              </label>
            </div>

            <div className="grid sm:grid-cols-2 gap-6 pt-5 border-t border-slate-200 text-xs">
              <div className="space-y-8">
                <span className="text-slate-500 uppercase tracking-wider block">
                  Pihak Pertama · PT Alfacom
                </span>
                <div className="pt-3 border-t border-slate-300">
                  <strong className="text-slate-950 text-sm block">
                    {signatoryName || 'Bpk. Sandra Mustofa'}
                  </strong>
                  <span className="text-slate-600">{signatoryRole || 'Direktur'} PT Alfacom · Jakarta</span>
                </div>
              </div>
              <div className="space-y-8">
                <span className="text-slate-500 uppercase tracking-wider block">
                  Pihak Kedua · Mitra Bisnis
                </span>
                <div className="pt-3 border-t border-slate-300">
                  <strong className="text-slate-950 text-sm block">Harry Gultom</strong>
                  <span className="text-blue-700">Strategic Business Development Partner</span>
                </div>
              </div>
            </div>

            <div className="no-print pt-1">
              <button
                type="button"
                onClick={onOpenExport}
                className="px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors cursor-pointer"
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
