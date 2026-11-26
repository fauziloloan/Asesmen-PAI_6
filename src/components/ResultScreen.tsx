import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import {
  CheckCircle2,
  AlertTriangle,
  ShieldAlert,
  Download,
  RotateCcw,
  BookOpen,
} from 'lucide-react';
import { SCHOOL_CONFIG } from '../constants/config';
import { ExamResult, Question } from '../types/exam';
import { exportStudentResultPdf } from '../utils/pdfExport';
import { formatCorrectAnswerDisplay } from '../utils/analysisUtils';

interface ResultScreenProps {
  result: ExamResult;
  questions: Question[];
  allowReview: boolean;
  onRestart: () => void;
}

export const ResultScreen: React.FC<ResultScreenProps> = ({
  result,
  questions,
  allowReview,
  onRestart,
}) => {
  const isPassed = result.status === 'Lulus' || result.nilai >= SCHOOL_CONFIG.KKTP;
  const isViolationStopped = result.submissionReason === 'violation_limit';
  const violationsCount = result.violationsCount || 0;

  useEffect(() => {
    if (isPassed && !isViolationStopped) {
      try {
        confetti({ particleCount: 75, spread: 70, origin: { y: 0.6 } });
      } catch {
        // ignore confetti error
      }
    }
  }, [isPassed, isViolationStopped]);

  return (
    <section className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-6">
      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-10 text-center space-y-6">
        {/* Status Icon + Title */}
        <div className="space-y-3">
          <div
            className={`w-16 h-16 rounded-2xl mx-auto flex items-center justify-center ${
              isViolationStopped
                ? 'bg-red-50 text-red-600 border border-red-200'
                : isPassed
                ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                : 'bg-amber-50 text-amber-700 border border-amber-200'
            }`}
          >
            {isViolationStopped ? (
              <ShieldAlert className="w-8 h-8" aria-hidden="true" />
            ) : isPassed ? (
              <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
            ) : (
              <AlertTriangle className="w-8 h-8" aria-hidden="true" />
            )}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-medium text-slate-500">
            <span>{SCHOOL_CONFIG.SEKOLAH}</span>
            <span aria-hidden="true">·</span>
            <span>{SCHOOL_CONFIG.MATA_PELAJARAN}</span>
            <span aria-hidden="true">·</span>
            <span>Kelas {SCHOOL_CONFIG.KELAS}</span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Laporan Hasil Tes Sumatif
          </h1>
        </div>

        {/* Violation Alert if applicable */}
        {isViolationStopped ? (
          <div className="max-w-xl mx-auto p-4 rounded-xl bg-red-50 border border-red-200 text-left space-y-2">
            <div className="flex items-center gap-2 text-red-800 font-bold text-sm">
              <ShieldAlert className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Ujian Dihentikan Otomatis oleh Sistem (Auto-Submit)</span>
            </div>
            <p className="text-xs text-red-700 leading-relaxed">
              {result.terminationNote ||
                'Siswa terdeteksi meninggalkan halaman atau berpindah tab sebanyak 3 kali. Jawaban yang terisi telah dikunci otomatis.'}
            </p>
          </div>
        ) : violationsCount > 0 ? (
          <div className="max-w-xl mx-auto p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs text-left flex items-start gap-2.5">
            <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" aria-hidden="true" />
            <span>
              Tercatat <strong>{violationsCount} kali peringatan</strong> berpindah tab atau keluar layar selama pengerjaan ujian.
            </span>
          </div>
        ) : null}

        {/* Score Panel */}
        <div className="max-w-sm mx-auto p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
          <span className="text-xs font-semibold text-slate-500 block">Nilai Akhir Ujian</span>
          <div
            className={`text-5xl sm:text-6xl font-extrabold tabular-nums ${
              isPassed ? 'text-emerald-700' : 'text-amber-700'
            }`}
          >
            {result.nilai}
          </div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold pt-1">
            {isPassed ? (
              <span className="text-emerald-800 inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-700" aria-hidden="true" />
                LULUS · Mencapai KKTP ({SCHOOL_CONFIG.KKTP})
              </span>
            ) : (
              <span className="text-amber-800 inline-flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4 text-amber-700" aria-hidden="true" />
                BELUM LULUS · Perlu Remedial (KKTP {SCHOOL_CONFIG.KKTP})
              </span>
            )}
          </div>
        </div>

        {/* 4-Column Metadata Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-left">
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
            <span className="text-xs text-slate-500 block">Nama Siswa</span>
            <span className="text-sm font-bold text-slate-900 mt-0.5 block truncate">{result.nama}</span>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
            <span className="text-xs text-slate-500 block">Nomor Absen</span>
            <span className="text-sm font-bold text-slate-900 tabular-nums mt-0.5 block">
              {result.noAbsen} · Kelas {result.kelas}
            </span>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
            <span className="text-xs text-slate-500 block">Benar / Salah</span>
            <span className="text-sm font-bold text-slate-900 tabular-nums mt-0.5 block">
              {result.benar} Benar · {result.salah} Salah
            </span>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
            <span className="text-xs text-slate-500 block">Durasi</span>
            <span className="text-sm font-bold text-slate-900 tabular-nums mt-0.5 block">
              {result.durasiPengerjaan || '-'}
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            type="button"
            id="btn-download-student-pdf"
            onClick={() => exportStudentResultPdf(result)}
            className="inline-flex items-center gap-2 px-5 py-3 text-xs sm:text-sm font-bold text-white bg-emerald-700 hover:bg-emerald-800 rounded-xl transition-colors cursor-pointer min-h-[44px]"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            <span>Unduh Lembar Hasil (PDF)</span>
          </button>

          <button
            type="button"
            id="btn-restart-exam"
            onClick={onRestart}
            className="inline-flex items-center gap-2 px-5 py-3 text-xs sm:text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors cursor-pointer min-h-[44px]"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>Kembali ke Beranda</span>
          </button>
        </div>
      </div>

      {/* Optional Answer Key & Explanation Review */}
      {allowReview && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-5">
          <div className="flex items-center gap-2.5 pb-4 border-b border-slate-200">
            <BookOpen className="w-5 h-5 text-emerald-700" aria-hidden="true" />
            <div>
              <h2 className="text-base sm:text-lg font-bold text-slate-900">
                Pembahasan &amp; Kunci Jawaban
              </h2>
              <p className="text-xs text-slate-500">
                Diaktifkan oleh guru untuk bahan evaluasi mandiri peserta didik.
              </p>
            </div>
          </div>

          <div className="space-y-4">
            {questions.map((q, idx) => {
              const resp = result.itemResponses?.[q.id];
              const isCorrect = resp?.isCorrect;
              return (
                <div
                  key={q.id}
                  className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 space-y-2.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-bold text-slate-900 tabular-nums">
                      Soal {idx + 1} · {q.elemen}
                    </span>
                    <span
                      className={`font-bold ${
                        isCorrect ? 'text-emerald-700' : 'text-rose-700'
                      }`}
                    >
                      {isCorrect ? '✓ Benar' : '✕ Kurang Tepat'}
                    </span>
                  </div>
                  <p className="text-sm text-slate-800 leading-relaxed">{q.text}</p>
                  <div className="text-xs text-slate-600 space-y-1 pt-1">
                    <p>
                      Jawaban Anda:{' '}
                      <strong className="text-slate-900">{resp?.userAnswerText || '-'}</strong>
                    </p>
                    <p>
                      Kunci Jawaban:{' '}
                      <strong className="text-emerald-700">{formatCorrectAnswerDisplay(q)}</strong>
                    </p>
                    <p className="text-slate-700 pt-1 leading-relaxed">
                      <strong>Pembahasan:</strong> {q.explanation}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
};
