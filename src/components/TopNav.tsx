import React from 'react';
import { FileDown } from 'lucide-react';

interface TopNavProps {
  onOpenExport: () => void;
  isExporting?: boolean;
  onScrollTop?: () => void;
}

export const TopNav: React.FC<TopNavProps> = ({
  onOpenExport,
  isExporting = false,
  onScrollTop,
}) => {
  return (
    <header className="no-print shrink-0 relative z-40 bg-white border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-4">
        <a
          href="#top"
          onClick={(e) => {
            if (onScrollTop) {
              e.preventDefault();
              onScrollTop();
            }
          }}
          className="flex items-center gap-2.5 sm:gap-3 min-w-0 group"
        >
          <img
            src="/gambar/icon-logo.webp"
            alt="Logo PT Alfacom"
            className="h-8 sm:h-9 w-auto shrink-0 object-contain"
          />
          <div className="flex flex-col min-w-0 leading-tight">
            <span className="text-sm sm:text-base font-bold tracking-tight text-slate-950 whitespace-nowrap truncate">
              Proposal Kerja Sama
            </span>
            <span className="text-[10px] sm:text-[11px] font-semibold tracking-wider whitespace-nowrap truncate text-slate-600">
              <strong className="font-bold text-slate-900">PT ALFACOM</strong> × HARRY GULTOM
            </span>
          </div>
        </a>

        <button
          type="button"
          onClick={onOpenExport}
          disabled={isExporting}
          aria-label="Download Proposal PDF"
          className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 rounded-lg bg-[#0167D2] hover:bg-[#043CA1] disabled:bg-slate-400 text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-xs"
        >
          <FileDown className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span className="hidden sm:inline">
            {isExporting ? 'Menyusun PDF...' : 'Download Proposal PDF'}
          </span>
          <span className="sm:hidden">PDF</span>
        </button>
      </div>
    </header>
  );
};
