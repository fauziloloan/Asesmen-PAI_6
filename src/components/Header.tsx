import React from 'react';
import { BookOpenCheck, Lock, ArrowLeft } from 'lucide-react';

interface HeaderProps {
  currentStage: 1 | 2 | 3 | 4;
  onOpenTeacherPanel: () => void;
  onBackToStudentView: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentStage,
  onOpenTeacherPanel,
  onBackToStudentView,
}) => {
  const isTeacherView = currentStage === 4;

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element Brand Wordmark */}
        <button
          type="button"
          onClick={isTeacherView ? onBackToStudentView : undefined}
          className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 rounded-md cursor-pointer"
        >
          <BookOpenCheck className="w-5 h-5 text-emerald-700 shrink-0" aria-hidden="true" />
          <span className="text-base sm:text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap">
            SDN 2 Loloan Timur
          </span>
        </button>

        {/* Zone 2: Concise single-line context links */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600" aria-label="Tahapan Asesmen">
          <span
            className={`whitespace-nowrap shrink-0 transition-colors ${
              currentStage === 1 ? 'text-emerald-700 font-semibold' : ''
            }`}
          >
            Identitas Siswa
          </span>
          <span
            className={`whitespace-nowrap shrink-0 transition-colors ${
              currentStage === 2 ? 'text-emerald-700 font-semibold' : ''
            }`}
          >
            Pengerjaan Soal
          </span>
          <span
            className={`whitespace-nowrap shrink-0 transition-colors ${
              currentStage === 3 ? 'text-emerald-700 font-semibold' : ''
            }`}
          >
            Laporan Hasil
          </span>
          <span
            className={`whitespace-nowrap shrink-0 transition-colors ${
              currentStage === 4 ? 'text-emerald-700 font-semibold' : ''
            }`}
          >
            Panel Guru
          </span>
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center shrink-0">
          {isTeacherView ? (
            <button
              type="button"
              id="btn-back-to-student"
              onClick={onBackToStudentView}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[40px]"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Kembali ke Ujian</span>
            </button>
          ) : (
            <button
              type="button"
              id="btn-open-teacher-panel"
              onClick={onOpenTeacherPanel}
              disabled={currentStage === 2}
              title={currentStage === 2 ? 'Selesaikan ujian terlebih dahulu untuk membuka Panel Guru' : 'Masuk ke Panel Guru'}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-emerald-700 hover:bg-emerald-800 disabled:opacity-45 disabled:cursor-not-allowed rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[40px]"
            >
              <Lock className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Panel Guru</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
