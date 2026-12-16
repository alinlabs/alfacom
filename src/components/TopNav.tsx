import React from 'react';
import { FileDown } from 'lucide-react';

interface TopNavProps {
  onOpenExport: () => void;
  isExporting?: boolean;
  scrollProgress?: number;
  onScrollTop?: () => void;
}

export const TopNav: React.FC<TopNavProps> = ({
  onOpenExport,
  isExporting = false,
  scrollProgress = 0,
  onScrollTop,
}) => {
  const clampedProgress = Math.max(0, Math.min(100, scrollProgress));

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
          className="flex flex-col min-w-0 leading-tight"
        >
          <span className="text-sm sm:text-base font-bold tracking-tight text-slate-950 whitespace-nowrap truncate">
            Proposal Kerja Sama
          </span>
          <span className="text-[10px] sm:text-[11px] font-normal tracking-wider text-slate-500 whitespace-nowrap truncate">
            PT ALFACOM × HARRY GULTOM
          </span>
        </a>

        <button
          type="button"
          onClick={onOpenExport}
          disabled={isExporting}
          aria-label="Download Proposal PDF"
          className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <FileDown className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span className="hidden sm:inline">
            {isExporting ? 'Menyusun PDF...' : 'Download Proposal PDF'}
          </span>
          <span className="sm:hidden">PDF</span>
        </button>
      </div>

      <div className="scroll-progress-track" aria-hidden="true">
        <svg
          className="scroll-progress-svg"
          viewBox="0 0 1000 3"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="headerScrollGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#cbd5e1" />
              <stop offset="50%" stopColor="#94a3b8" />
              <stop offset="100%" stopColor="#64748b" />
            </linearGradient>
          </defs>
          <rect
            x="0"
            y="0"
            width={clampedProgress * 10}
            height="3"
            fill="url(#headerScrollGradient)"
          />
        </svg>
      </div>
    </header>
  );
};
