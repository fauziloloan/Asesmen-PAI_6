/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Header } from './components/Header';
import { QuizScreen } from './components/QuizScreen';
import { ResultScreen } from './components/ResultScreen';
import { StartScreen } from './components/StartScreen';
import { TeacherAuthModal } from './components/TeacherAuthModal';
import { TeacherPanel } from './components/TeacherPanel';
import { SCHOOL_CONFIG, STORAGE_KEYS } from './constants/config';
import { DEFAULT_QUESTIONS } from './data/questions';
import { ExamResult, Question, StudentIdentity } from './types/exam';

export default function App() {
  const [currentStage, setCurrentStage] = useState<1 | 2 | 3 | 4>(1);
  const [prevStage, setPrevStage] = useState<1 | 2 | 3 | 4>(1);
  const [studentIdentity, setStudentIdentity] = useState<StudentIdentity | null>(null);
  const [examResult, setExamResult] = useState<ExamResult | null>(null);

  const [questions, setQuestions] = useState<Question[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.QUESTIONS);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length === DEFAULT_QUESTIONS.length) {
          return parsed;
        }
      }
    } catch {
      // ignore parse errors
    }
    return DEFAULT_QUESTIONS;
  });

  const [allowReview, setAllowReview] = useState<boolean>(() => {
    try {
      return localStorage.getItem(STORAGE_KEYS.ALLOW_REVIEW) === 'true';
    } catch {
      return false;
    }
  });

  const [strictSecurityMode, setStrictSecurityMode] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.STRICT_MODE);
      if (saved !== null) return saved === 'true';
    } catch {
      // ignore
    }
    return true;
  });

  const [isTeacherAuthenticated, setIsTeacherAuthenticated] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);

  const handleUpdateQuestion = (updated: Question) => {
    setQuestions((prev) => {
      const next = prev.map((q) => (q.id === updated.id ? updated : q));
      try {
        localStorage.setItem(STORAGE_KEYS.QUESTIONS, JSON.stringify(next));
      } catch {
        // ignore storage quota errors
      }
      return next;
    });
  };

  const handleResetDefaultQuestions = () => {
    setQuestions(DEFAULT_QUESTIONS);
    try {
      localStorage.setItem(STORAGE_KEYS.QUESTIONS, JSON.stringify(DEFAULT_QUESTIONS));
    } catch {
      // ignore
    }
  };

  const handleToggleAllowReview = (val: boolean) => {
    setAllowReview(val);
    try {
      localStorage.setItem(STORAGE_KEYS.ALLOW_REVIEW, String(val));
    } catch {
      // ignore
    }
  };

  const handleToggleStrictSecurityMode = (val: boolean) => {
    setStrictSecurityMode(val);
    try {
      localStorage.setItem(STORAGE_KEYS.STRICT_MODE, String(val));
    } catch {
      // ignore
    }
  };

  const handleStartExam = (identity: StudentIdentity) => {
    setStudentIdentity(identity);
    setCurrentStage(2);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFinishExam = (result: ExamResult) => {
    setExamResult(result);
    setCurrentStage(3);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRestart = () => {
    setExamResult(null);
    setCurrentStage(1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenTeacherPanel = () => {
    if (isTeacherAuthenticated) {
      setPrevStage(currentStage);
      setCurrentStage(4);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setAuthModalOpen(true);
    }
  };

  const handleAuthSuccess = () => {
    setIsTeacherAuthenticated(true);
    setAuthModalOpen(false);
    setPrevStage(currentStage);
    setCurrentStage(4);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToStudentView = () => {
    setCurrentStage(prevStage === 4 ? 1 : prevStage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Header
        currentStage={currentStage}
        onOpenTeacherPanel={handleOpenTeacherPanel}
        onBackToStudentView={handleBackToStudentView}
      />

      <main className="flex-1">
        {currentStage === 1 && (
          <StartScreen
            onStartExam={handleStartExam}
            initialIdentity={studentIdentity || undefined}
            strictSecurityMode={strictSecurityMode}
            totalQuestions={questions.length}
          />
        )}

        {currentStage === 2 && studentIdentity && (
          <QuizScreen
            student={studentIdentity}
            questions={questions}
            strictSecurityMode={strictSecurityMode}
            onFinishExam={handleFinishExam}
          />
        )}

        {currentStage === 3 && examResult && (
          <ResultScreen
            result={examResult}
            questions={questions}
            allowReview={allowReview}
            onRestart={handleRestart}
          />
        )}

        {currentStage === 4 && (
          <TeacherPanel
            questions={questions}
            onUpdateQuestion={handleUpdateQuestion}
            onResetDefaultQuestions={handleResetDefaultQuestions}
            allowReview={allowReview}
            onToggleAllowReview={handleToggleAllowReview}
            strictSecurityMode={strictSecurityMode}
            onToggleStrictSecurityMode={handleToggleStrictSecurityMode}
          />
        )}
      </main>

      <footer className="bg-white border-t border-slate-200 py-5 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span className="font-semibold text-slate-700">{SCHOOL_CONFIG.SEKOLAH}</span>
          <span>
            {SCHOOL_CONFIG.MATA_PELAJARAN} · Kelas {SCHOOL_CONFIG.KELAS} · KKTP {SCHOOL_CONFIG.KKTP}
          </span>
        </div>
      </footer>

      <TeacherAuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        onSuccess={handleAuthSuccess}
      />
    </div>
  );
}
