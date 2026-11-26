import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import {
  Clock,
  ChevronLeft,
  ChevronRight,
  Send,
  ShieldAlert,
  AlertTriangle,
  ImageOff,
  CheckCircle2,
} from 'lucide-react';
import { SCHOOL_CONFIG } from '../constants/config';
import { submitExamResult } from '../services/spreadsheetService';
import { ExamResult, ItemResponse, Question, StudentIdentity, ViolationLog } from '../types/exam';
import { shuffleQuestions } from '../utils/analysisUtils';

interface QuizScreenProps {
  student: StudentIdentity;
  questions: Question[];
  strictSecurityMode: boolean;
  onFinishExam: (result: ExamResult) => void;
}

type AnswerMap = Record<number, string | string[] | Record<string, boolean>>;

function formatTimer(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function formatDurationText(elapsedSeconds: number): string {
  const m = Math.floor(elapsedSeconds / 60);
  const s = elapsedSeconds % 60;
  return `${m} menit ${s} detik`;
}

export const QuizScreen: React.FC<QuizScreenProps> = ({
  student,
  questions,
  strictSecurityMode,
  onFinishExam,
}) => {
  const activeQuestions = useMemo(() => shuffleQuestions(questions), [questions]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<AnswerMap>({});
  const [timeLeft, setTimeLeft] = useState(SCHOOL_CONFIG.EXAM_DURATION_SECONDS);
  const [violationsCount, setViolationsCount] = useState(0);
  const [warningModal, setWarningModal] = useState<{ count: number; reason: string } | null>(null);
  const [confirmSubmitOpen, setConfirmSubmitOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [autoSubmitStatus, setAutoSubmitStatus] = useState('');
  const [imageFailedMap, setImageFailedMap] = useState<Record<number, boolean>>({});

  const startTimeRef = useRef(Date.now());
  const isFinishedRef = useRef(false);
  const violationsCountRef = useRef(0);
  const violationLogsRef = useRef<ViolationLog[]>([]);
  const lastViolationAtRef = useRef(0);
  const answersRef = useRef<AnswerMap>({});
  answersRef.current = answers;

  const currentQuestion = activeQuestions[currentIndex];
  const totalQuestions = activeQuestions.length;

  const isQuestionAnswered = useCallback(
    (idx: number, map: AnswerMap = answers): boolean => {
      const q = activeQuestions[idx];
      const ans = map[idx];
      if (!q || ans === undefined) return false;
      if (q.type === 'pg') return typeof ans === 'string' && ans.length > 0;
      if (q.type === 'pgk') return Array.isArray(ans) && ans.length > 0;
      if (q.type === 'pgk_kategori' && typeof ans === 'object' && !Array.isArray(ans)) {
        return (q.statements || []).every((st) => ans[st.id] !== undefined);
      }
      return false;
    },
    [activeQuestions, answers]
  );

  const answeredCount = useMemo(() => {
    let count = 0;
    for (let i = 0; i < totalQuestions; i++) {
      if (isQuestionAnswered(i, answers)) count += 1;
    }
    return count;
  }, [answers, isQuestionAnswered, totalQuestions]);

  const progressPercent = Math.round((answeredCount / Math.max(1, totalQuestions)) * 100);

  const buildResult = useCallback(
    (
      submissionReason: 'normal' | 'time_up' | 'violation_limit',
      terminationNote?: string
    ): ExamResult => {
      let totalScore = 0;
      let exactCorrectCount = 0;
      const itemResponses: Record<number, ItemResponse> = {};
      const detailJawaban: Record<string, unknown> = {};
      const currentAns = answersRef.current;

      activeQuestions.forEach((q, idx) => {
        const userAns = currentAns[idx];
        const origQ = questions.find((item) => item.id === q.originalQuestionId) || q;
        detailJawaban[String(origQ.id)] = userAns ?? null;

        if (q.type === 'pg') {
          const correctOpt = origQ.options?.find((opt) => opt.id === origQ.correctAnswer);
          const isCorrect = Boolean(correctOpt && userAns === correctOpt.text);
          if (isCorrect) {
            totalScore += 1;
            exactCorrectCount += 1;
          }
          itemResponses[origQ.id] = {
            questionId: origQ.id,
            isCorrect,
            score: isCorrect ? 1 : 0,
            maxScore: 1,
            status: isCorrect ? 'benar' : 'salah',
            userAnswerText: typeof userAns === 'string' ? userAns : '-',
          };
        } else if (q.type === 'pgk') {
          const correctIds = Array.isArray(origQ.correctAnswer) ? origQ.correctAnswer : [];
          const correctTexts = (origQ.options || [])
            .filter((o) => correctIds.includes(o.id))
            .map((o) => o.text);
          const selectedTexts = Array.isArray(userAns) ? userAns : [];
          const allMatch =
            correctTexts.length === selectedTexts.length &&
            correctTexts.every((t) => selectedTexts.includes(t));
          const partialMatches = selectedTexts.filter((t) => correctTexts.includes(t)).length;

          if (allMatch && correctTexts.length > 0) {
            totalScore += 1;
            exactCorrectCount += 1;
            itemResponses[origQ.id] = {
              questionId: origQ.id,
              isCorrect: true,
              score: 1,
              maxScore: 1,
              status: 'benar',
              userAnswerText: selectedTexts.join(', '),
            };
          } else if (partialMatches > 0) {
            const partial = Math.round((partialMatches / Math.max(1, correctTexts.length)) * 100) / 100;
            totalScore += partial;
            itemResponses[origQ.id] = {
              questionId: origQ.id,
              isCorrect: false,
              score: partial,
              maxScore: 1,
              status: 'sebagian',
              userAnswerText: selectedTexts.join(', '),
            };
          } else {
            itemResponses[origQ.id] = {
              questionId: origQ.id,
              isCorrect: false,
              score: 0,
              maxScore: 1,
              status: 'salah',
              userAnswerText: selectedTexts.length > 0 ? selectedTexts.join(', ') : 'Kosong',
            };
          }
        } else if (q.type === 'pgk_kategori') {
          const statements = origQ.statements || [];
          const ansObj =
            typeof userAns === 'object' && userAns !== null && !Array.isArray(userAns)
              ? userAns
              : {};
          let matches = 0;
          statements.forEach((st) => {
            if (ansObj[st.id] === st.correctAnswer) matches += 1;
          });

          if (matches === statements.length && statements.length > 0) {
            totalScore += 1;
            exactCorrectCount += 1;
            itemResponses[origQ.id] = {
              questionId: origQ.id,
              isCorrect: true,
              score: 1,
              maxScore: 1,
              status: 'benar',
              userAnswerText: 'Semua Benar',
            };
          } else if (matches > 0) {
            const partial = Math.round((matches / Math.max(1, statements.length)) * 100) / 100;
            totalScore += partial;
            itemResponses[origQ.id] = {
              questionId: origQ.id,
              isCorrect: false,
              score: partial,
              maxScore: 1,
              status: 'sebagian',
              userAnswerText: `${matches}/${statements.length} Pernyataan Benar`,
            };
          } else {
            itemResponses[origQ.id] = {
              questionId: origQ.id,
              isCorrect: false,
              score: 0,
              maxScore: 1,
              status: 'salah',
              userAnswerText: 'Salah Semua',
            };
          }
        }
      });

      const finalScore = Math.round((totalScore / Math.max(1, totalQuestions)) * 100);
      const wrongCount = totalQuestions - exactCorrectCount;
      const status = finalScore >= SCHOOL_CONFIG.KKTP ? 'Lulus' : 'Belum Lulus';
      const elapsed = Math.max(1, Math.round((Date.now() - startTimeRef.current) / 1000));
      const tglLahirStr = student.tglLahir
        ? `${student.tglLahir.hari} ${student.tglLahir.bulan} ${student.tglLahir.tahun}`
        : '-';

      return {
        id: `res-${Date.now()}`,
        timestamp: new Date().toLocaleString('id-ID'),
        nama: student.nama,
        noAbsen: student.noAbsen,
        kelas: SCHOOL_CONFIG.KELAS,
        tglLahir: tglLahirStr,
        mataPelajaran: SCHOOL_CONFIG.MATA_PELAJARAN,
        sekolah: SCHOOL_CONFIG.SEKOLAH,
        benar: exactCorrectCount,
        salah: wrongCount,
        nilai: finalScore,
        status,
        durasiPengerjaan: formatDurationText(elapsed),
        detailJawaban,
        itemResponses,
        violationsCount: violationsCountRef.current,
        violationLogs: [...violationLogsRef.current],
        submissionReason,
        terminationNote,
      };
    },
    [activeQuestions, questions, student, totalQuestions]
  );

  const exitFullscreenSafely = async () => {
    try {
      if (document.fullscreenElement && document.exitFullscreen) {
        await document.exitFullscreen();
      }
    } catch {
      // ignore fullscreen exit errors
    }
  };

  const finalizeAndSubmit = useCallback(
    async (reason: 'normal' | 'time_up' | 'violation_limit', note?: string) => {
      if (isFinishedRef.current) return;
      isFinishedRef.current = true;
      setIsSubmitting(true);
      setConfirmSubmitOpen(false);
      setWarningModal(null);

      if (reason === 'violation_limit') {
        setAutoSubmitStatus(
          'Ujian dihentikan otomatis karena pelanggaran berpindah tab/halaman mencapai 3 kali. Sedang mengirim jawaban...'
        );
      } else if (reason === 'time_up') {
        setAutoSubmitStatus('Waktu ujian telah habis. Sedang mengirim jawaban...');
      }

      const result = buildResult(reason, note);
      try {
        await submitExamResult(result);
      } finally {
        await exitFullscreenSafely();
        onFinishExam(result);
      }
    },
    [buildResult, onFinishExam]
  );

  // Request fullscreen on start if strictSecurityMode is active
  useEffect(() => {
    if (!strictSecurityMode) return;
    const req = async () => {
      try {
        if (document.documentElement.requestFullscreen && !document.fullscreenElement) {
          await document.documentElement.requestFullscreen();
        }
      } catch {
        // Ignore if browser blocks automatic fullscreen
      }
    };
    req();
  }, [strictSecurityMode]);

  // Countdown Timer
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          finalizeAndSubmit('time_up', 'Waktu pengerjaan 60 menit telah habis.');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [finalizeAndSubmit]);

  // Anti-Cheating Visibility / Blur Monitor
  useEffect(() => {
    if (!strictSecurityMode) return;

    const recordViolation = (reason: string) => {
      if (isFinishedRef.current) return;
      const now = Date.now();
      if (now - lastViolationAtRef.current < 1500) return;
      lastViolationAtRef.current = now;

      const nextCount = violationsCountRef.current + 1;
      violationsCountRef.current = nextCount;
      setViolationsCount(nextCount);

      const logEntry: ViolationLog = {
        timestamp: new Date().toLocaleTimeString('id-ID'),
        reason,
      };
      violationLogsRef.current = [...violationLogsRef.current, logEntry];

      if (nextCount >= SCHOOL_CONFIG.MAX_VIOLATIONS) {
        finalizeAndSubmit(
          'violation_limit',
          `Ujian dihentikan otomatis karena terdeteksi meninggalkan halaman atau berpindah tab sebanyak ${SCHOOL_CONFIG.MAX_VIOLATIONS} kali.`
        );
      } else {
        setWarningModal({ count: nextCount, reason });
      }
    };

    const onVisibility = () => {
      if (document.visibilityState === 'hidden') {
        recordViolation('Berpindah tab atau meminimalkan jendela browser');
      }
    };
    const onBlur = () => {
      recordViolation('Fokus layar keluar dari halaman ujian');
    };

    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('blur', onBlur);
    return () => {
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('blur', onBlur);
    };
  }, [strictSecurityMode, finalizeAndSubmit]);

  const handleSelectSingle = (optionText: string) => {
    setAnswers((prev) => ({ ...prev, [currentIndex]: optionText }));
  };

  const handleToggleMulti = (optionText: string) => {
    setAnswers((prev) => {
      const existing = Array.isArray(prev[currentIndex]) ? (prev[currentIndex] as string[]) : [];
      const updated = existing.includes(optionText)
        ? existing.filter((t) => t !== optionText)
        : [...existing, optionText];
      return { ...prev, [currentIndex]: updated };
    });
  };

  const handleSelectStatement = (statementId: string, val: boolean) => {
    setAnswers((prev) => {
      const currentObj =
        typeof prev[currentIndex] === 'object' && prev[currentIndex] !== null && !Array.isArray(prev[currentIndex])
          ? { ...(prev[currentIndex] as Record<string, boolean>) }
          : {};
      currentObj[statementId] = val;
      return { ...prev, [currentIndex]: currentObj };
    });
  };

  const isLowTime = timeLeft <= 300;

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Top Exam Status Bar */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:px-6 flex flex-wrap items-center justify-between gap-4">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
            <span className="font-semibold text-slate-800">{student.nama}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">Absen {student.noAbsen}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">
              {answeredCount}/{totalQuestions} Terjawab ({progressPercent}%)
            </span>
          </div>
          <div className="w-48 sm:w-72 h-1.5 bg-slate-100 rounded-full overflow-hidden mt-2">
            <div
              className="h-full bg-emerald-600 transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          {strictSecurityMode && violationsCount > 0 && (
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-50 border border-amber-200 text-amber-800 text-xs font-semibold tabular-nums">
              <AlertTriangle className="w-3.5 h-3.5 text-amber-600" aria-hidden="true" />
              <span>Peringatan {violationsCount}/{SCHOOL_CONFIG.MAX_VIOLATIONS}</span>
            </div>
          )}

          <div
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border text-sm font-mono font-bold tabular-nums ${
              isLowTime
                ? 'bg-red-50 border-red-200 text-red-700'
                : 'bg-slate-50 border-slate-200 text-slate-900'
            }`}
          >
            <Clock className="w-4 h-4" aria-hidden="true" />
            <span>{formatTimer(timeLeft)}</span>
          </div>
        </div>
      </div>

      {/* Two-Zone Exam Workspace: 70% Question Stage + 30% Navigator */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Main Question Stage */}
        <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-100">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
              <span className="font-bold text-emerald-700 tabular-nums">
                Soal {currentIndex + 1} dari {totalQuestions}
              </span>
              <span aria-hidden="true">·</span>
              <span>{currentQuestion.elemen}</span>
              <span aria-hidden="true">·</span>
              <span>{currentQuestion.topic}</span>
            </div>
            <span className="text-xs font-mono text-slate-500 tabular-nums">
              {currentQuestion.levelKognitif === 'L1'
                ? 'LOTS'
                : currentQuestion.levelKognitif === 'L2'
                ? 'MOTS'
                : 'HOTS'}{' '}
              · {currentQuestion.difficulty === 'Sukar' ? 'Sulit' : currentQuestion.difficulty}
            </span>
          </div>

          {/* Optional Illustration */}
          {currentQuestion.imageUrl && (
            <figure className="rounded-xl overflow-hidden border border-slate-200 bg-slate-50">
              {!imageFailedMap[currentQuestion.id] ? (
                <img
                  src={currentQuestion.imageUrl}
                  alt={currentQuestion.imageCaption || `Ilustrasi soal nomor ${currentIndex + 1}`}
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setImageFailedMap((prev) => ({ ...prev, [currentQuestion.id]: true }))
                  }
                  className="w-full max-h-80 object-cover"
                />
              ) : (
                <div className="w-full h-48 flex flex-col items-center justify-center gap-2 bg-slate-100 text-slate-500 px-4 text-center">
                  <ImageOff className="w-6 h-6" aria-hidden="true" />
                  <p className="text-xs font-medium">{currentQuestion.topic}</p>
                </div>
              )}
              {currentQuestion.imageCaption && (
                <figcaption className="px-4 py-2.5 text-xs text-slate-600 bg-slate-50 border-t border-slate-200">
                  {currentQuestion.imageCaption}
                </figcaption>
              )}
            </figure>
          )}

          {/* Question Prompt */}
          <div className="text-base sm:text-lg text-slate-900 leading-relaxed font-medium">
            {currentQuestion.text}
          </div>

          {/* Answer Options */}
          {currentQuestion.type === 'pg' && currentQuestion.options && (
            <div className="space-y-3 pt-1" role="radiogroup" aria-label="Pilihan Jawaban">
              {currentQuestion.options.map((opt) => {
                const isSelected = answers[currentIndex] === opt.text;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => handleSelectSingle(opt.text)}
                    className={`w-full text-left p-4 rounded-xl border transition-all flex items-start gap-3.5 cursor-pointer min-h-[52px] focus-visible:outline-2 focus-visible:outline-emerald-700 ${
                      isSelected
                        ? 'bg-emerald-50 border-emerald-600 text-slate-900'
                        : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-slate-800'
                    }`}
                  >
                    <span
                      className={`w-7 h-7 rounded-lg text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 tabular-nums ${
                        isSelected
                          ? 'bg-emerald-700 text-white'
                          : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {opt.id}
                    </span>
                    <span className="text-sm sm:text-base leading-relaxed">{opt.text}</span>
                  </button>
                );
              })}
            </div>
          )}

          {currentQuestion.type === 'pgk' && currentQuestion.options && (
            <div className="space-y-3 pt-1">
              <p className="text-xs font-semibold text-emerald-700">
                Pilih lebih dari satu jawaban yang benar:
              </p>
              {currentQuestion.options.map((opt) => {
                const selectedArr = Array.isArray(answers[currentIndex])
                  ? (answers[currentIndex] as string[])
                  : [];
                const isSelected = selectedArr.includes(opt.text);
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => handleToggleMulti(opt.text)}
                    className={`w-full text-left p-4 rounded-xl border transition-all flex items-start gap-3.5 cursor-pointer min-h-[52px] ${
                      isSelected
                        ? 'bg-emerald-50 border-emerald-600 text-slate-900'
                        : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-slate-800'
                    }`}
                  >
                    <span
                      className={`w-7 h-7 rounded-lg text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 ${
                        isSelected ? 'bg-emerald-700 text-white' : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {isSelected ? '✓' : opt.id}
                    </span>
                    <span className="text-sm sm:text-base leading-relaxed">{opt.text}</span>
                  </button>
                );
              })}
            </div>
          )}

          {currentQuestion.type === 'pgk_kategori' && currentQuestion.statements && (
            <div className="space-y-3 pt-1">
              <p className="text-xs font-semibold text-emerald-700">
                Tentukan Benar atau Salah untuk setiap pernyataan berikut:
              </p>
              {currentQuestion.statements.map((st, sIdx) => {
                const ansObj =
                  typeof answers[currentIndex] === 'object' &&
                  answers[currentIndex] !== null &&
                  !Array.isArray(answers[currentIndex])
                    ? (answers[currentIndex] as Record<string, boolean>)
                    : {};
                const selectedVal = ansObj[st.id];
                return (
                  <div
                    key={st.id}
                    className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <p className="text-sm text-slate-800 leading-relaxed">
                      <span className="font-semibold text-slate-900 mr-1.5">{sIdx + 1}.</span>
                      {st.text}
                    </p>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleSelectStatement(st.id, true)}
                        className={`px-3.5 py-2 text-xs font-semibold rounded-lg border cursor-pointer min-h-[40px] ${
                          selectedVal === true
                            ? 'bg-emerald-700 text-white border-emerald-700'
                            : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
                        }`}
                      >
                        Benar
                      </button>
                      <button
                        type="button"
                        onClick={() => handleSelectStatement(st.id, false)}
                        className={`px-3.5 py-2 text-xs font-semibold rounded-lg border cursor-pointer min-h-[40px] ${
                          selectedVal === false
                            ? 'bg-rose-700 text-white border-rose-700'
                            : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
                        }`}
                      >
                        Salah
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Prev / Next Navigation */}
          <div className="pt-5 border-t border-slate-100 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
              disabled={currentIndex === 0}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 disabled:opacity-40 disabled:cursor-not-allowed rounded-xl transition-colors cursor-pointer min-h-[44px]"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              <span>Sebelumnya</span>
            </button>

            {currentIndex < totalQuestions - 1 ? (
              <button
                type="button"
                onClick={() => setCurrentIndex((i) => Math.min(totalQuestions - 1, i + 1))}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-xl transition-colors cursor-pointer min-h-[44px]"
              >
                <span>Selanjutnya</span>
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            ) : (
              <button
                type="button"
                id="btn-open-submit-confirm"
                onClick={() => setConfirmSubmitOpen(true)}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold text-white bg-blue-700 hover:bg-blue-800 rounded-xl transition-colors cursor-pointer min-h-[44px]"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                <span>Selesai &amp; Kumpulkan</span>
              </button>
            )}
          </div>
        </div>

        {/* Right Sidebar: Question Navigator */}
        <aside className="lg:col-span-4 bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 space-y-5">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900">Navigasi Nomor Soal</h3>
            <span className="text-xs text-slate-500 tabular-nums">
              {answeredCount}/{totalQuestions}
            </span>
          </div>

          <div className="grid grid-cols-5 sm:grid-cols-10 lg:grid-cols-5 gap-2">
            {activeQuestions.map((q, idx) => {
              const answered = isQuestionAnswered(idx, answers);
              const isCurrent = idx === currentIndex;
              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => setCurrentIndex(idx)}
                  aria-label={`Soal nomor ${idx + 1}${answered ? ' sudah dijawab' : ' belum dijawab'}`}
                  className={`h-10 rounded-lg text-xs font-bold tabular-nums transition-colors cursor-pointer border ${
                    isCurrent
                      ? 'bg-slate-900 text-white border-slate-900'
                      : answered
                      ? 'bg-emerald-50 text-emerald-800 border-emerald-300 hover:bg-emerald-100'
                      : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>

          <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-emerald-100 border border-emerald-400 inline-block" />
              Terjawab
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-white border border-slate-300 inline-block" />
              Belum
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-slate-900 inline-block" />
              Aktif
            </span>
          </div>

          <button
            type="button"
            onClick={() => setConfirmSubmitOpen(true)}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-xs sm:text-sm font-bold text-white bg-blue-700 hover:bg-blue-800 rounded-xl transition-colors cursor-pointer min-h-[44px]"
          >
            <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
            <span>Kumpulkan Jawaban</span>
          </button>
        </aside>
      </div>

      {/* Warning Modal for Tab Switch / Blur */}
      {warningModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 border border-slate-200 shadow-xl space-y-4">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
                <ShieldAlert className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h4 className="text-base font-bold text-slate-900">
                  Peringatan Integritas ({warningModal.count}/{SCHOOL_CONFIG.MAX_VIOLATIONS})
                </h4>
                <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                  Sistem mendeteksi Anda meninggalkan layar ujian ({warningModal.reason}). Jika mencapai {SCHOOL_CONFIG.MAX_VIOLATIONS} kali, ujian akan otomatis dikumpulkan.
                </p>
              </div>
            </div>
            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={() => setWarningModal(null)}
                className="px-5 py-2.5 text-xs sm:text-sm font-bold text-white bg-slate-900 hover:bg-slate-800 rounded-xl cursor-pointer min-h-[44px]"
              >
                Saya Mengerti &amp; Lanjutkan
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Confirmation Modal */}
      {confirmSubmitOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 border border-slate-200 shadow-xl space-y-4">
            <h4 className="text-lg font-bold text-slate-900">Konfirmasi Pengumpulan Jawaban</h4>
            <p className="text-sm text-slate-600 leading-relaxed">
              Anda telah menjawab <strong className="text-slate-900 tabular-nums">{answeredCount} dari {totalQuestions}</strong> soal.
              {answeredCount < totalQuestions
                ? ` Masih terdapat ${totalQuestions - answeredCount} soal yang belum diisi.`
                : ' Seluruh soal telah terjawab.'}
            </p>
            <div className="flex items-center justify-end gap-2.5 pt-2">
              <button
                type="button"
                disabled={isSubmitting}
                onClick={() => setConfirmSubmitOpen(false)}
                className="px-4 py-2.5 text-xs sm:text-sm font-semibold text-slate-700 hover:bg-slate-100 rounded-xl cursor-pointer min-h-[44px]"
              >
                Periksa Lagi
              </button>
              <button
                type="button"
                id="btn-confirm-submit"
                disabled={isSubmitting}
                onClick={() => finalizeAndSubmit('normal')}
                className="px-5 py-2.5 text-xs sm:text-sm font-bold text-white bg-emerald-700 hover:bg-emerald-800 rounded-xl cursor-pointer disabled:opacity-50 min-h-[44px]"
              >
                {isSubmitting ? 'Mengirim Jawaban...' : 'Ya, Kumpulkan Sekarang'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Auto-Submit Overlay */}
      {autoSubmitStatus && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 border border-slate-200 shadow-xl text-center space-y-3">
            <ShieldAlert className="w-10 h-10 text-rose-600 mx-auto" aria-hidden="true" />
            <h4 className="text-base font-bold text-slate-900">Mengakhiri Ujian</h4>
            <p className="text-sm text-slate-600 leading-relaxed">{autoSubmitStatus}</p>
          </div>
        </div>
      )}
    </section>
  );
};
