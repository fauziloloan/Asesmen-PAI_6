import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import {
  RefreshCw,
  Download,
  FileSpreadsheet,
  Trash2,
  Settings,
  BookOpen,
  BarChart3,
  ClipboardList,
  Edit3,
  RotateCcw,
  CheckCircle2,
  AlertTriangle,
  ShieldAlert,
  Search,
  Eye,
  Code2,
  X,
  Save,
} from 'lucide-react';
import { SCHOOL_CONFIG, STORAGE_KEYS } from '../constants/config';
import {
  clearAllExamResults,
  deleteExamResult,
  fetchExamResults,
  getGasUrl,
  getLocalExamResults,
  setGasUrl,
} from '../services/spreadsheetService';
import { ExamResult, Question } from '../types/exam';
import {
  buildBlueprintSummary,
  computeItemAnalysis,
  formatCorrectAnswerDisplay,
} from '../utils/analysisUtils';
import { exportItemAnalysisExcel, exportRecapExcel } from '../utils/excelExport';
import {
  exportKisiKisiPdf,
  exportQuestionPaperPdf,
  exportRecapPdf,
  exportStudentResultPdf,
} from '../utils/pdfExport';
import { GasGuideModal } from './GasGuideModal';
import { QuestionEditorModal } from './QuestionEditorModal';

interface TeacherPanelProps {
  questions: Question[];
  onUpdateQuestion: (updated: Question) => void;
  onResetDefaultQuestions: () => void;
  allowReview: boolean;
  onToggleAllowReview: (val: boolean) => void;
  strictSecurityMode: boolean;
  onToggleStrictSecurityMode: (val: boolean) => void;
}

type TeacherTab = 'rekap' | 'kisikisi' | 'banksoal' | 'analisis' | 'pengaturan';

export const TeacherPanel: React.FC<TeacherPanelProps> = ({
  questions,
  onUpdateQuestion,
  onResetDefaultQuestions,
  allowReview,
  onToggleAllowReview,
  strictSecurityMode,
  onToggleStrictSecurityMode,
}) => {
  const [activeTab, setActiveTab] = useState<TeacherTab>('rekap');
  const [results, setResults] = useState<ExamResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isBackgroundSyncing, setIsBackgroundSyncing] = useState(false);
  const [syncNotice, setSyncNotice] = useState<string | null>(null);
  const [toast, setToast] = useState<{ type: 'success' | 'info'; message: string } | null>(null);
  const [lastSyncedAt, setLastSyncedAt] = useState('');
  const [liveSyncEnabled, setLiveSyncEnabled] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.LIVE_SYNC);
      return saved !== null ? saved === 'true' : true;
    } catch {
      return true;
    }
  });

  // Filters & sorting for Rekap
  const [searchQuery, setSearchQuery] = useState('');
  const [subjectFilter, setSubjectFilter] = useState('Semua');
  const [statusFilter, setStatusFilter] = useState('Semua');
  const [sortField, setSortField] = useState<'timestamp' | 'nama' | 'noAbsen' | 'nilai'>('timestamp');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;

  // Modals
  const [detailResult, setDetailResult] = useState<ExamResult | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<ExamResult | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [clearAllOpen, setClearAllOpen] = useState(false);
  const [clearConfirmText, setClearConfirmText] = useState('');
  const [isClearingAll, setIsClearingAll] = useState(false);

  const [editingQuestion, setEditingQuestion] = useState<Question | null>(null);
  const [gasGuideOpen, setGasGuideOpen] = useState(false);
  const [gasUrlInput, setGasUrlInput] = useState(() => getGasUrl());
  const [resetConfirmOpen, setResetConfirmOpen] = useState(false);

  // Filters for Kisi-Kisi & Bank Soal
  const [bpSearch, setBpSearch] = useState('');
  const [bpElemen, setBpElemen] = useState('Semua');
  const [bpLevel, setBpLevel] = useState('Semua');
  const [bankSearch, setBankSearch] = useState('');
  const [bankElemen, setBankElemen] = useState('Semua');
  const [isDownloadingPaper, setIsDownloadingPaper] = useState(false);

  const isFetchingRef = useRef(false);

  const showToast = (type: 'success' | 'info', message: string) => {
    setToast({ type, message });
    setTimeout(() => setToast(null), 5000);
  };

  const loadData = useCallback(async (background = false) => {
    if (isFetchingRef.current) return;
    isFetchingRef.current = true;
    if (background) setIsBackgroundSyncing(true);
    else setIsLoading(true);

    try {
      const { results: fetched, source } = await fetchExamResults();
      setResults(fetched);
      setLastSyncedAt(new Date().toLocaleTimeString('id-ID'));
      if (source === 'local') {
        setSyncNotice(
          'Menampilkan data dari memori lokal perangkat. Pastikan URL Google Apps Script aktif untuk sinkronisasi cloud.'
        );
      } else {
        setSyncNotice(null);
      }
    } catch {
      setResults(getLocalExamResults());
      setSyncNotice('Gagal menghubungi Google Spreadsheet. Data dimuat dari memori lokal.');
    } finally {
      setIsLoading(false);
      setIsBackgroundSyncing(false);
      isFetchingRef.current = false;
    }
  }, []);

  useEffect(() => {
    loadData(false);
    const interval = setInterval(() => {
      if (liveSyncEnabled && !document.hidden) loadData(true);
    }, 12000);

    const onFocus = () => {
      if (liveSyncEnabled) loadData(true);
    };
    const onSubmitted = () => loadData(true);

    let bc: BroadcastChannel | null = null;
    if (typeof window !== 'undefined' && 'BroadcastChannel' in window) {
      bc = new BroadcastChannel(STORAGE_KEYS.SYNC_CHANNEL);
      bc.onmessage = () => loadData(true);
    }

    window.addEventListener('focus', onFocus);
    window.addEventListener('sd2_exam_submitted', onSubmitted);
    return () => {
      clearInterval(interval);
      window.removeEventListener('focus', onFocus);
      window.removeEventListener('sd2_exam_submitted', onSubmitted);
      bc?.close();
    };
  }, [liveSyncEnabled, loadData]);

  const toggleLiveSync = () => {
    setLiveSyncEnabled((prev) => {
      const next = !prev;
      try {
        localStorage.setItem(STORAGE_KEYS.LIVE_SYNC, String(next));
      } catch {
        // ignore
      }
      if (next) loadData(true);
      return next;
    });
  };

  const subjectOptions = useMemo(() => {
    const set = new Set<string>([SCHOOL_CONFIG.MATA_PELAJARAN]);
    results.forEach((r) => {
      if (r.mataPelajaran) set.add(r.mataPelajaran);
    });
    return Array.from(set);
  }, [results]);

  const kpiStats = useMemo(() => {
    const total = results.length;
    if (total === 0) return { total: 0, passed: 0, remedial: 0, avg: 0 };
    const passed = results.filter(
      (r) => r.status === 'Lulus' || r.nilai >= SCHOOL_CONFIG.KKTP
    ).length;
    const remedial = total - passed;
    const avg =
      Math.round((results.reduce((s, r) => s + Number(r.nilai || 0), 0) / total) * 10) / 10;
    return { total, passed, remedial, avg };
  }, [results]);

  const filteredResults = useMemo(() => {
    let list = [...results];
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (r) => r.nama.toLowerCase().includes(q) || String(r.noAbsen).toLowerCase().includes(q)
      );
    }
    if (subjectFilter !== 'Semua') {
      list = list.filter(
        (r) => (r.mataPelajaran || SCHOOL_CONFIG.MATA_PELAJARAN).toUpperCase() === subjectFilter.toUpperCase()
      );
    }
    if (statusFilter !== 'Semua') {
      list = list.filter((r) => {
        const isPass = r.status === 'Lulus' || r.nilai >= SCHOOL_CONFIG.KKTP;
        return statusFilter === 'Lulus' ? isPass : !isPass;
      });
    }

    list.sort((a, b) => {
      let va: string | number = a[sortField] ?? '';
      let vb: string | number = b[sortField] ?? '';
      if (sortField === 'nilai' || sortField === 'noAbsen') {
        va = Number(va) || 0;
        vb = Number(vb) || 0;
      } else {
        va = String(va).toLowerCase();
        vb = String(vb).toLowerCase();
      }
      if (va < vb) return sortDir === 'asc' ? -1 : 1;
      if (va > vb) return sortDir === 'asc' ? 1 : -1;
      return 0;
    });

    return list;
  }, [results, searchQuery, subjectFilter, statusFilter, sortField, sortDir]);

  const totalPages = Math.max(1, Math.ceil(filteredResults.length / pageSize));
  const paginatedResults = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredResults.slice(start, start + pageSize);
  }, [filteredResults, currentPage]);

  const toggleSort = (field: typeof sortField) => {
    if (sortField === field) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortField(field);
      setSortDir('asc');
    }
  };

  const handleDeleteRow = async () => {
    if (!deleteTarget) return;
    setIsDeleting(true);
    try {
      await deleteExamResult(
        deleteTarget.timestamp,
        deleteTarget.nama,
        deleteTarget.mataPelajaran
      );
      setResults((prev) => prev.filter((r) => r.id !== deleteTarget.id));
      showToast('success', `Data siswa "${deleteTarget.nama}" berhasil dihapus.`);
    } finally {
      setIsDeleting(false);
      setDeleteTarget(null);
    }
  };

  const handleClearAll = async () => {
    setIsClearingAll(true);
    try {
      const targetSubj = subjectFilter !== 'Semua' ? subjectFilter : undefined;
      const resp = await clearAllExamResults(targetSubj, subjectFilter === 'Semua');
      setResults((prev) =>
        subjectFilter === 'Semua'
          ? []
          : prev.filter(
              (r) => (r.mataPelajaran || SCHOOL_CONFIG.MATA_PELAJARAN).toUpperCase() !== subjectFilter.toUpperCase()
            )
      );
      showToast('success', resp.message);
    } finally {
      setIsClearingAll(false);
      setClearAllOpen(false);
      setClearConfirmText('');
    }
  };

  // Kisi-kisi & Analysis
  const blueprintSummary = useMemo(() => buildBlueprintSummary(questions), [questions]);
  const filteredBlueprints = useMemo(() => {
    return blueprintSummary.blueprints.filter((bp) => {
      if (bpSearch.trim()) {
        const q = bpSearch.toLowerCase();
        const hit =
          bp.materiPokok.toLowerCase().includes(q) ||
          bp.indikatorSoal.toLowerCase().includes(q) ||
          bp.tujuanPembelajaran.toLowerCase().includes(q) ||
          bp.elemen.toLowerCase().includes(q);
        if (!hit) return false;
      }
      if (bpElemen !== 'Semua' && bp.elemen !== bpElemen) return false;
      if (bpLevel !== 'Semua' && bp.levelKognitif !== bpLevel) return false;
      return true;
    });
  }, [blueprintSummary.blueprints, bpSearch, bpElemen, bpLevel]);

  const elemenOptions = useMemo(
    () => Array.from(new Set(questions.map((q) => q.elemen))),
    [questions]
  );

  const filteredBankQuestions = useMemo(() => {
    return questions.filter((q) => {
      if (bankElemen !== 'Semua' && q.elemen !== bankElemen) return false;
      if (bankSearch.trim()) {
        const s = bankSearch.toLowerCase();
        return (
          q.text.toLowerCase().includes(s) ||
          q.topic.toLowerCase().includes(s) ||
          String(q.id).includes(s)
        );
      }
      return true;
    });
  }, [questions, bankElemen, bankSearch]);

  const itemAnalysisStats = useMemo(
    () => computeItemAnalysis(questions, results),
    [questions, results]
  );

  const handleDownloadQuestionPaper = async () => {
    setIsDownloadingPaper(true);
    try {
      await exportQuestionPaperPdf(questions);
    } finally {
      setIsDownloadingPaper(false);
    }
  };

  const handleSaveGasUrl = (e: React.FormEvent) => {
    e.preventDefault();
    setGasUrl(gasUrlInput);
    showToast('success', 'URL Google Apps Script berhasil disimpan.');
    loadData(false);
  };

  const tabs: Array<{ id: TeacherTab; label: string; icon: React.ReactNode }> = [
    { id: 'rekap', label: 'Rekap Nilai', icon: <ClipboardList className="w-4 h-4" /> },
    { id: 'kisikisi', label: 'Kisi-Kisi Soal', icon: <BookOpen className="w-4 h-4" /> },
    { id: 'banksoal', label: 'Bank Soal & Naskah', icon: <Edit3 className="w-4 h-4" /> },
    { id: 'analisis', label: 'Analisis Butir Soal', icon: <BarChart3 className="w-4 h-4" /> },
    { id: 'pengaturan', label: 'Pengaturan', icon: <Settings className="w-4 h-4" /> },
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
      {/* Header Banner */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
            <span>Panel Guru</span>
            <span aria-hidden="true">·</span>
            <span>{SCHOOL_CONFIG.SEKOLAH}</span>
            <span aria-hidden="true">·</span>
            <span>Kelas {SCHOOL_CONFIG.KELAS}</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight mt-1">
            Rekapitulasi &amp; Pengelolaan Tes Sumatif
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={toggleLiveSync}
            className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-xl border transition-colors cursor-pointer whitespace-nowrap min-h-[40px] ${
              liveSyncEnabled
                ? 'bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-emerald-100'
                : 'bg-slate-100 text-slate-600 border-slate-200 hover:bg-slate-200'
            }`}
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isBackgroundSyncing ? 'animate-spin' : ''}`} aria-hidden="true" />
            <span>
              {liveSyncEnabled ? `Live Auto-Sync${lastSyncedAt ? ` · ${lastSyncedAt}` : ''}` : 'Auto-Sync Dijeda'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => loadData(false)}
            disabled={isLoading}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-white bg-emerald-700 hover:bg-emerald-800 rounded-xl transition-colors cursor-pointer disabled:opacity-50 whitespace-nowrap min-h-[40px]"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} aria-hidden="true" />
            <span>Muat Ulang</span>
          </button>
        </div>
      </div>

      {/* Toast Notification */}
      {toast && (
        <div
          role="status"
          className={`p-3.5 rounded-xl border text-xs sm:text-sm flex items-center justify-between gap-3 ${
            toast.type === 'success'
              ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
              : 'bg-amber-50 border-amber-200 text-amber-900'
          }`}
        >
          <span className="font-semibold">{toast.message}</span>
          <button type="button" onClick={() => setToast(null)} className="text-slate-500 hover:text-slate-800 p-1 cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Segmented Navigation Tabs */}
      <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-slate-200/70 rounded-xl overflow-x-auto">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[40px] ${
                isActive
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: REKAP NILAI */}
      {activeTab === 'rekap' && (
        <div className="space-y-6">
          {/* 4-Column KPI Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5">
              <span className="text-xs font-medium text-slate-500 block">Total Peserta</span>
              <span className="text-2xl font-extrabold text-slate-900 tabular-nums mt-1 block">
                {kpiStats.total} Siswa
              </span>
            </div>
            <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5">
              <span className="text-xs font-medium text-slate-500 block">Tuntas (KKTP {SCHOOL_CONFIG.KKTP})</span>
              <span className="text-2xl font-extrabold text-emerald-700 tabular-nums mt-1 block">
                {kpiStats.passed} Siswa
              </span>
            </div>
            <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5">
              <span className="text-xs font-medium text-slate-500 block">Perlu Remedial</span>
              <span className="text-2xl font-extrabold text-amber-700 tabular-nums mt-1 block">
                {kpiStats.remedial} Siswa
              </span>
            </div>
            <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5">
              <span className="text-xs font-medium text-slate-500 block">Rata-Rata Nilai</span>
              <span className="text-2xl font-extrabold text-slate-900 tabular-nums mt-1 block">
                {kpiStats.avg}
              </span>
            </div>
          </div>

          {syncNotice && (
            <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs flex items-center justify-between gap-3">
              <span>{syncNotice}</span>
              <button
                type="button"
                onClick={() => setActiveTab('pengaturan')}
                className="px-3 py-1.5 bg-amber-200 hover:bg-amber-300 text-amber-950 font-bold rounded-lg whitespace-nowrap cursor-pointer"
              >
                Atur URL
              </button>
            </div>
          )}

          {/* Filter & Export Controls */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-4">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2.5 flex-1">
                <div className="relative flex-1 min-w-[200px] max-w-xs">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      setCurrentPage(1);
                    }}
                    placeholder="Cari nama atau no absen..."
                    className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-600 focus:outline-none min-h-[40px]"
                  />
                </div>

                <select
                  aria-label="Filter mata pelajaran"
                  value={subjectFilter}
                  onChange={(e) => {
                    setSubjectFilter(e.target.value);
                    setCurrentPage(1);
                  }}
                  className="px-3 py-2 text-xs sm:text-sm rounded-xl border border-slate-300 bg-white focus:ring-2 focus:ring-emerald-600 focus:outline-none min-h-[40px]"
                >
                  <option value="Semua">Semua Mapel</option>
                  {subjectOptions.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>

                <select
                  aria-label="Filter status kelulusan"
                  value={statusFilter}
                  onChange={(e) => {
                    setStatusFilter(e.target.value);
                    setCurrentPage(1);
                  }}
                  className="px-3 py-2 text-xs sm:text-sm rounded-xl border border-slate-300 bg-white focus:ring-2 focus:ring-emerald-600 focus:outline-none min-h-[40px]"
                >
                  <option value="Semua">Semua Status</option>
                  <option value="Lulus">Lulus</option>
                  <option value="Belum Lulus">Belum Lulus</option>
                </select>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => exportRecapPdf(filteredResults.length > 0 ? filteredResults : results)}
                  disabled={results.length === 0}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold text-rose-700 bg-rose-50 hover:bg-rose-100 border border-rose-200 rounded-xl disabled:opacity-45 cursor-pointer whitespace-nowrap min-h-[40px]"
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Unduh Rekap PDF</span>
                </button>

                <button
                  type="button"
                  onClick={() => exportRecapExcel(results, questions)}
                  disabled={results.length === 0}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 rounded-xl disabled:opacity-45 cursor-pointer whitespace-nowrap min-h-[40px]"
                >
                  <FileSpreadsheet className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Unduh Excel (.xlsx)</span>
                </button>

                <button
                  type="button"
                  onClick={() => setClearAllOpen(true)}
                  disabled={results.length === 0}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold text-red-700 bg-red-50 hover:bg-red-100 border border-red-200 rounded-xl disabled:opacity-45 cursor-pointer whitespace-nowrap min-h-[40px]"
                >
                  <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Hapus Semua</span>
                </button>
              </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full text-left text-xs border-collapse">
                <thead className="bg-slate-50 text-slate-700 font-bold border-b border-slate-200">
                  <tr>
                    <th className="py-3 px-3 text-center w-12">No</th>
                    <th
                      className="py-3 px-3 cursor-pointer hover:bg-slate-100"
                      onClick={() => toggleSort('timestamp')}
                    >
                      Timestamp
                    </th>
                    <th
                      className="py-3 px-3 cursor-pointer hover:bg-slate-100"
                      onClick={() => toggleSort('nama')}
                    >
                      Nama Siswa
                    </th>
                    <th className="py-3 px-3">Mata Pelajaran</th>
                    <th
                      className="py-3 px-3 text-center cursor-pointer hover:bg-slate-100"
                      onClick={() => toggleSort('noAbsen')}
                    >
                      Absen
                    </th>
                    <th className="py-3 px-3 text-center text-emerald-700">Benar</th>
                    <th className="py-3 px-3 text-center text-rose-700">Salah</th>
                    <th
                      className="py-3 px-3 text-center cursor-pointer hover:bg-slate-100"
                      onClick={() => toggleSort('nilai')}
                    >
                      Nilai
                    </th>
                    <th className="py-3 px-3 text-center">Status</th>
                    <th className="py-3 px-3 text-center">Integritas</th>
                    <th className="py-3 px-3 text-center w-28">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {isLoading ? (
                    <tr>
                      <td colSpan={11} className="py-12 text-center text-slate-500">
                        Memuat data hasil tes...
                      </td>
                    </tr>
                  ) : paginatedResults.length === 0 ? (
                    <tr>
                      <td colSpan={11} className="py-12 text-center text-slate-500">
                        {results.length === 0
                          ? 'Belum ada data nilai siswa yang terekam.'
                          : 'Tidak ada data yang cocok dengan filter pencarian.'}
                      </td>
                    </tr>
                  ) : (
                    paginatedResults.map((row, idx) => {
                      const num = (currentPage - 1) * pageSize + idx + 1;
                      const isPass = row.status === 'Lulus' || row.nilai >= SCHOOL_CONFIG.KKTP;
                      return (
                        <tr key={row.id} className="hover:bg-slate-50 transition-colors">
                          <td className="py-3 px-3 text-center font-mono text-slate-500 tabular-nums">
                            {num}
                          </td>
                          <td className="py-3 px-3 font-mono text-[11px] text-slate-600 whitespace-nowrap tabular-nums">
                            {row.timestamp}
                          </td>
                          <td className="py-3 px-3 font-semibold text-slate-900">{row.nama}</td>
                          <td className="py-3 px-3 text-slate-600">
                            {row.mataPelajaran || SCHOOL_CONFIG.MATA_PELAJARAN}
                          </td>
                          <td className="py-3 px-3 text-center font-mono font-semibold text-slate-700 tabular-nums">
                            {row.noAbsen}
                          </td>
                          <td className="py-3 px-3 text-center font-bold text-emerald-700 tabular-nums">
                            {row.benar}
                          </td>
                          <td className="py-3 px-3 text-center font-bold text-rose-700 tabular-nums">
                            {row.salah}
                          </td>
                          <td className="py-3 px-3 text-center font-extrabold text-sm tabular-nums text-slate-900">
                            {row.nilai}
                          </td>
                          <td className="py-3 px-3 text-center whitespace-nowrap">
                            {isPass ? (
                              <span className="inline-flex items-center gap-1 font-bold text-emerald-700">
                                <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                                Lulus
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 font-bold text-amber-700">
                                <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
                                Remedial
                              </span>
                            )}
                          </td>
                          <td className="py-3 px-3 text-center whitespace-nowrap">
                            {row.submissionReason === 'violation_limit' ? (
                              <span className="inline-flex items-center gap-1 font-bold text-red-700">
                                <ShieldAlert className="w-3.5 h-3.5" aria-hidden="true" />
                                Auto-Submit (3x)
                              </span>
                            ) : (row.violationsCount ?? 0) > 0 ? (
                              <span className="text-amber-700 font-semibold tabular-nums">
                                {row.violationsCount}x Peringatan
                              </span>
                            ) : (
                              <span className="text-slate-500">Bersih</span>
                            )}
                          </td>
                          <td className="py-3 px-3 text-center">
                            <div className="inline-flex items-center gap-1">
                              <button
                                type="button"
                                onClick={() => setDetailResult(row)}
                                title="Lihat detail hasil"
                                className="p-1.5 text-slate-500 hover:text-emerald-700 hover:bg-emerald-50 rounded-lg cursor-pointer"
                              >
                                <Eye className="w-4 h-4" />
                              </button>
                              <button
                                type="button"
                                onClick={() => setDeleteTarget(row)}
                                title="Hapus data siswa"
                                className="p-1.5 text-slate-500 hover:text-red-700 hover:bg-red-50 rounded-lg cursor-pointer"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>

            {totalPages > 1 && (
              <div className="flex items-center justify-between text-xs text-slate-600 pt-1">
                <span className="tabular-nums">
                  Halaman {currentPage} dari {totalPages} ({filteredResults.length} data)
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={currentPage === 1}
                    onClick={() => setCurrentPage((p) => p - 1)}
                    className="px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
                  >
                    Sebelumnya
                  </button>
                  <button
                    type="button"
                    disabled={currentPage === totalPages}
                    onClick={() => setCurrentPage((p) => p + 1)}
                    className="px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
                  >
                    Berikutnya
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: KISI-KISI SOAL */}
      {activeTab === 'kisikisi' && (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-bold text-slate-900">Matriks Kisi-Kisi Penulisan Soal</h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                Pemetaan Capaian Pembelajaran, Tujuan Pembelajaran, Indikator Soal, dan Level Kognitif ({questions.length} butir).
              </p>
            </div>
            <button
              type="button"
              onClick={() => exportKisiKisiPdf(questions)}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-bold text-white bg-emerald-700 hover:bg-emerald-800 rounded-xl transition-colors cursor-pointer whitespace-nowrap min-h-[42px]"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span>Unduh PDF Kisi-Kisi Resmi</span>
            </button>
          </div>

          {/* Distribution Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-3">
              <h3 className="text-xs font-bold text-slate-700">Distribusi Elemen / CP</h3>
              <div className="space-y-2.5">
                {blueprintSummary.elemenDistribution.map((el) => (
                  <div key={el.elemen} className="text-xs">
                    <div className="flex justify-between text-slate-700 mb-1">
                      <span className="truncate pr-2">{el.elemen}</span>
                      <span className="font-bold tabular-nums">
                        {el.count} ({el.percentage}%)
                      </span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-emerald-600" style={{ width: `${el.percentage}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-3">
              <h3 className="text-xs font-bold text-slate-700">Distribusi Level Kognitif</h3>
              <div className="space-y-2.5">
                {blueprintSummary.levelDistribution.map((lv) => (
                  <div key={lv.level} className="text-xs">
                    <div className="flex justify-between text-slate-700 mb-1">
                      <span>{lv.label}</span>
                      <span className="font-bold tabular-nums">
                        {lv.count} ({lv.percentage}%)
                      </span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-blue-600" style={{ width: `${lv.percentage}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-3">
              <h3 className="text-xs font-bold text-slate-700">Tingkat Kesukaran</h3>
              <div className="space-y-2.5">
                {blueprintSummary.difficultyDistribution.map((df) => (
                  <div key={df.difficulty} className="text-xs">
                    <div className="flex justify-between text-slate-700 mb-1">
                      <span>{df.difficulty}</span>
                      <span className="font-bold tabular-nums">
                        {df.count} ({df.percentage}%)
                      </span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-slate-700" style={{ width: `${df.percentage}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Kisi-kisi Table */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <input
                type="text"
                value={bpSearch}
                onChange={(e) => setBpSearch(e.target.value)}
                placeholder="Cari materi atau indikator..."
                className="flex-1 min-w-[200px] max-w-xs px-3 py-2 text-xs sm:text-sm rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-600 focus:outline-none min-h-[40px]"
              />
              <select
                aria-label="Filter elemen kisi-kisi"
                value={bpElemen}
                onChange={(e) => setBpElemen(e.target.value)}
                className="px-3 py-2 text-xs sm:text-sm rounded-xl border border-slate-300 bg-white min-h-[40px]"
              >
                <option value="Semua">Semua Elemen</option>
                {elemenOptions.map((el) => (
                  <option key={el} value={el}>
                    {el}
                  </option>
                ))}
              </select>
              <select
                aria-label="Filter level kognitif"
                value={bpLevel}
                onChange={(e) => setBpLevel(e.target.value)}
                className="px-3 py-2 text-xs sm:text-sm rounded-xl border border-slate-300 bg-white min-h-[40px]"
              >
                <option value="Semua">Semua Level</option>
                <option value="L1">L1</option>
                <option value="L2">L2</option>
                <option value="L3">L3</option>
              </select>
            </div>

            <div className="overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full text-left text-xs border-collapse">
                <thead className="bg-slate-50 text-slate-700 font-bold border-b border-slate-200">
                  <tr>
                    <th className="py-3 px-3 text-center w-12">No</th>
                    <th className="py-3 px-3 w-40">Elemen / CP</th>
                    <th className="py-3 px-3">Tujuan Pembelajaran</th>
                    <th className="py-3 px-3 w-44">Materi Pokok</th>
                    <th className="py-3 px-3">Indikator Soal</th>
                    <th className="py-3 px-3 text-center w-16">Level</th>
                    <th className="py-3 px-3 text-center w-24">Kesukaran</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {filteredBlueprints.map((bp) => (
                    <tr key={bp.questionId} className="hover:bg-slate-50">
                      <td className="py-3 px-3 text-center font-mono font-bold tabular-nums">{bp.noSoal}</td>
                      <td className="py-3 px-3 font-medium text-slate-900">{bp.elemen}</td>
                      <td className="py-3 px-3 text-slate-600 leading-relaxed">{bp.tujuanPembelajaran}</td>
                      <td className="py-3 px-3 text-slate-800 font-medium">{bp.materiPokok}</td>
                      <td className="py-3 px-3 text-slate-600 leading-relaxed">{bp.indikatorSoal}</td>
                      <td className="py-3 px-3 text-center font-mono font-bold">{bp.levelKognitif}</td>
                      <td className="py-3 px-3 text-center">{bp.difficulty}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: BANK SOAL & NASKAH */}
      {activeTab === 'banksoal' && (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-bold text-slate-900">Bank Soal &amp; Naskah Cetak</h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                Kelola butir soal aktif, sunting redaksi atau kunci jawaban, dan unduh naskah siap cetak.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={handleDownloadQuestionPaper}
                disabled={isDownloadingPaper}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-bold text-white bg-emerald-700 hover:bg-emerald-800 rounded-xl cursor-pointer disabled:opacity-50 min-h-[42px]"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>{isDownloadingPaper ? 'Menyiapkan PDF...' : 'Unduh Naskah Soal (PDF)'}</span>
              </button>
              <button
                type="button"
                onClick={() => setResetConfirmOpen(true)}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs sm:text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl cursor-pointer min-h-[42px]"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>Reset Soal Default</span>
              </button>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <input
                type="text"
                value={bankSearch}
                onChange={(e) => setBankSearch(e.target.value)}
                placeholder="Cari nomor, topik, atau teks soal..."
                className="flex-1 min-w-[200px] max-w-sm px-3 py-2 text-xs sm:text-sm rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-600 focus:outline-none min-h-[40px]"
              />
              <select
                aria-label="Filter elemen bank soal"
                value={bankElemen}
                onChange={(e) => setBankElemen(e.target.value)}
                className="px-3 py-2 text-xs sm:text-sm rounded-xl border border-slate-300 bg-white min-h-[40px]"
              >
                <option value="Semua">Semua Elemen</option>
                {elemenOptions.map((el) => (
                  <option key={el} value={el}>
                    {el}
                  </option>
                ))}
              </select>
            </div>

            <div className="divide-y divide-slate-200">
              {filteredBankQuestions.map((q) => (
                <div key={q.id} className="py-4 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div className="space-y-1.5 flex-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span className="font-bold text-slate-900 tabular-nums">Soal #{q.id}</span>
                      <span aria-hidden="true">·</span>
                      <span>{q.elemen}</span>
                      <span aria-hidden="true">·</span>
                      <span>{q.topic}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono">{q.levelKognitif} / {q.difficulty}</span>
                    </div>
                    <p className="text-sm text-slate-800 leading-relaxed">{q.text}</p>
                    <p className="text-xs text-emerald-700 font-semibold">
                      Kunci: {formatCorrectAnswerDisplay(q)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setEditingQuestion(q)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl shrink-0 cursor-pointer self-start"
                  >
                    <Edit3 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Edit Soal</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: ANALISIS BUTIR SOAL */}
      {activeTab === 'analisis' && (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-bold text-slate-900">Analisis Butir Soal (Teori Tes Klasik)</h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                Menghitung Indeks Kesukaran Empiris (P) dan Daya Pembeda (D) berdasarkan data respons peserta didik.
              </p>
            </div>
            <button
              type="button"
              onClick={() => exportItemAnalysisExcel(results, questions)}
              disabled={results.length === 0}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-bold text-white bg-emerald-700 hover:bg-emerald-800 rounded-xl cursor-pointer disabled:opacity-45 min-h-[42px]"
            >
              <FileSpreadsheet className="w-4 h-4" aria-hidden="true" />
              <span>Unduh Matriks Analisis (.xlsx)</span>
            </button>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead className="bg-slate-50 text-slate-700 font-bold border-b border-slate-200">
                  <tr>
                    <th className="py-3 px-3 text-center w-12">No</th>
                    <th className="py-3 px-3">Elemen &amp; Materi</th>
                    <th className="py-3 px-3 text-center">Kunci</th>
                    <th className="py-3 px-3 text-center">Benar</th>
                    <th className="py-3 px-3 text-center">Salah</th>
                    <th className="py-3 px-3 text-center">Ketercapaian</th>
                    <th className="py-3 px-3 text-center">Kesukaran (P)</th>
                    <th className="py-3 px-3 text-center">Daya Pembeda (D)</th>
                    <th className="py-3 px-3">Rekomendasi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {itemAnalysisStats.map((st) => (
                    <tr key={st.questionId} className="hover:bg-slate-50">
                      <td className="py-3 px-3 text-center font-mono font-bold tabular-nums">
                        {st.questionNumber}
                      </td>
                      <td className="py-3 px-3">
                        <span className="font-semibold text-slate-900 block">{st.topic}</span>
                        <span className="text-[11px] text-slate-500">
                          {st.elemen} · {st.levelKognitif}
                        </span>
                      </td>
                      <td className="py-3 px-3 text-center font-mono font-bold">{st.correctAnswerDisplay}</td>
                      <td className="py-3 px-3 text-center font-bold text-emerald-700 tabular-nums">
                        {st.correctCount}
                      </td>
                      <td className="py-3 px-3 text-center font-bold text-rose-700 tabular-nums">
                        {st.incorrectCount}
                      </td>
                      <td className="py-3 px-3 text-center font-mono tabular-nums">
                        {st.persentaseKetercapaian}%
                      </td>
                      <td className="py-3 px-3 text-center tabular-nums">
                        <span className="font-mono font-bold">{st.indeksKesukaran}</span>
                        <span className="text-[11px] text-slate-500 block">{st.klasifikasiKesukaran}</span>
                      </td>
                      <td className="py-3 px-3 text-center tabular-nums">
                        <span className="font-mono font-bold">{st.dayaPembeda}</span>
                        <span className="text-[11px] text-slate-500 block">{st.interpretasiDayaPembeda}</span>
                      </td>
                      <td className="py-3 px-3 text-slate-600">{st.rekomendasi}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 5: PENGATURAN */}
      {activeTab === 'pengaturan' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Exam Behavior Controls */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-5">
            <div>
              <h2 className="text-base sm:text-lg font-bold text-slate-900">Pengaturan Pelaksanaan Ujian</h2>
              <p className="text-xs text-slate-500 mt-1">
                Atur keamanan ujian dan akses pembahasan setelah siswa selesai mengerjakan.
              </p>
            </div>

            <div className="space-y-4 pt-2 border-t border-slate-100">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-slate-900">
                    Izinkan Siswa Melihat Pembahasan &amp; Kunci
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">
                    Jika diaktifkan, halaman laporan hasil tes siswa menampilkan kunci jawaban dan pembahasan lengkap.
                  </p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={allowReview}
                  onClick={() => onToggleAllowReview(!allowReview)}
                  className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors ${
                    allowReview ? 'bg-emerald-700' : 'bg-slate-300'
                  }`}
                >
                  <span
                    className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow transition ${
                      allowReview ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>

              <div className="flex items-start justify-between gap-4 pt-4 border-t border-slate-100">
                <div>
                  <p className="text-sm font-semibold text-slate-900">
                    Mode Pengawasan Ketat (Anti-Pindah Tab)
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">
                    Mengaktifkan layar penuh dan memantau perpindahan tab browser dengan batas 3 kali pelanggaran sebelum auto-submit.
                  </p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={strictSecurityMode}
                  onClick={() => onToggleStrictSecurityMode(!strictSecurityMode)}
                  className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors ${
                    strictSecurityMode ? 'bg-emerald-700' : 'bg-slate-300'
                  }`}
                >
                  <span
                    className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow transition ${
                      strictSecurityMode ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>
            </div>
          </div>

          {/* Google Spreadsheet Configuration */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-base sm:text-lg font-bold text-slate-900">
                  Sinkronisasi Google Spreadsheet
                </h2>
                <p className="text-xs text-slate-500 mt-1">
                  Hubungkan aplikasi dengan URL Web App Google Apps Script sekolah.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setGasGuideOpen(true)}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-bold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 rounded-xl cursor-pointer whitespace-nowrap"
              >
                <Code2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Panduan &amp; Skrip GAS</span>
              </button>
            </div>

            <form onSubmit={handleSaveGasUrl} className="space-y-4 pt-2 border-t border-slate-100">
              <div>
                <label htmlFor="input-gas-url" className="block text-xs font-semibold text-slate-700 mb-1.5">
                  URL Google Apps Script Web App (/exec)
                </label>
                <input
                  id="input-gas-url"
                  type="url"
                  value={gasUrlInput}
                  onChange={(e) => setGasUrlInput(e.target.value)}
                  placeholder="https://script.google.com/macros/s/.../exec"
                  className="w-full px-3.5 py-2.5 text-xs font-mono rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-600 focus:outline-none min-h-[44px]"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setGasUrlInput(SCHOOL_CONFIG.GOOGLE_APPS_SCRIPT_URL);
                    setGasUrl('');
                    showToast('info', 'URL Spreadsheet dikembalikan ke konfigurasi bawaan sekolah.');
                  }}
                  className="text-xs font-semibold text-slate-600 hover:text-slate-900 underline cursor-pointer"
                >
                  Gunakan URL Bawaan Sekolah
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs sm:text-sm font-bold text-white bg-emerald-700 hover:bg-emerald-800 rounded-xl cursor-pointer"
                >
                  <Save className="w-4 h-4" aria-hidden="true" />
                  <span>Simpan URL</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Student Result Detail Modal */}
      {detailResult && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 border border-slate-200 shadow-xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200">
              <h3 className="text-base font-bold text-slate-900">Detail Hasil Peserta Didik</h3>
              <button
                type="button"
                onClick={() => setDetailResult(null)}
                className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-2 text-xs sm:text-sm">
              <div className="flex justify-between py-1">
                <span className="text-slate-500">Nama Siswa</span>
                <span className="font-bold text-slate-900">{detailResult.nama}</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-slate-500">Nomor Absen / Kelas</span>
                <span className="font-medium text-slate-800 tabular-nums">
                  {detailResult.noAbsen} / Kelas {detailResult.kelas}
                </span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-slate-500">Tanggal Lahir</span>
                <span className="font-medium text-slate-800">{detailResult.tglLahir || '-'}</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-slate-500">Waktu Pengerjaan</span>
                <span className="font-medium text-slate-800 tabular-nums">{detailResult.timestamp}</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-slate-500">Benar / Salah / Nilai</span>
                <span className="font-bold text-emerald-700 tabular-nums">
                  {detailResult.benar} Benar · {detailResult.salah} Salah · Nilai {detailResult.nilai}
                </span>
              </div>
            </div>
            <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => exportStudentResultPdf(detailResult)}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-white bg-emerald-700 hover:bg-emerald-800 rounded-xl cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Download Lembar Hasil (PDF)</span>
              </button>
              <button
                type="button"
                onClick={() => setDetailResult(null)}
                className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl cursor-pointer"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Single Result Confirmation */}
      {deleteTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 border border-slate-200 shadow-xl space-y-4">
            <h4 className="text-base font-bold text-slate-900">Hapus Data Nilai Siswa?</h4>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Data atas nama <strong>{deleteTarget.nama}</strong> (Absen {deleteTarget.noAbsen}) akan dihapus dari daftar lokal dan Google Spreadsheet.
            </p>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                disabled={isDeleting}
                onClick={() => setDeleteTarget(null)}
                className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl cursor-pointer"
              >
                Batal
              </button>
              <button
                type="button"
                disabled={isDeleting}
                onClick={handleDeleteRow}
                className="px-4 py-2 text-xs font-bold text-white bg-red-600 hover:bg-red-700 rounded-xl cursor-pointer disabled:opacity-50"
              >
                {isDeleting ? 'Menghapus...' : 'Ya, Hapus Data'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Clear All Results Confirmation */}
      {clearAllOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 border border-slate-200 shadow-xl space-y-4">
            <h4 className="text-base font-bold text-slate-900">Konfirmasi Hapus Semua Data</h4>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Tindakan ini akan menghapus seluruh rekapan nilai siswa pada filter aktif ({subjectFilter}). Ketik <strong className="text-red-600">HAPUS</strong> untuk melanjutkan.
            </p>
            <input
              type="text"
              value={clearConfirmText}
              onChange={(e) => setClearConfirmText(e.target.value)}
              placeholder="Ketik HAPUS..."
              className="w-full px-3 py-2 text-xs sm:text-sm font-bold uppercase rounded-xl border border-slate-300 focus:ring-2 focus:ring-red-500 focus:outline-none"
            />
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                disabled={isClearingAll}
                onClick={() => {
                  setClearAllOpen(false);
                  setClearConfirmText('');
                }}
                className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl cursor-pointer"
              >
                Batal
              </button>
              <button
                type="button"
                disabled={isClearingAll || clearConfirmText.trim().toUpperCase() !== 'HAPUS'}
                onClick={handleClearAll}
                className="px-4 py-2 text-xs font-bold text-white bg-red-600 hover:bg-red-700 rounded-xl cursor-pointer disabled:opacity-40"
              >
                {isClearingAll ? 'Menghapus...' : `Hapus Semua (${results.length})`}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Reset Default Questions Confirmation */}
      {resetConfirmOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 border border-slate-200 shadow-xl space-y-4">
            <h4 className="text-base font-bold text-slate-900">Kembalikan Soal ke Pengaturan Awal?</h4>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Seluruh perubahan yang pernah Anda lakukan pada Bank Soal akan dikembalikan ke 50 soal standar bawaan.
            </p>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setResetConfirmOpen(false)}
                className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl cursor-pointer"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={() => {
                  onResetDefaultQuestions();
                  setResetConfirmOpen(false);
                  showToast('success', 'Bank soal berhasil dikembalikan ke default.');
                }}
                className="px-4 py-2 text-xs font-bold text-white bg-slate-900 hover:bg-slate-800 rounded-xl cursor-pointer"
              >
                Ya, Reset Soal
              </button>
            </div>
          </div>
        </div>
      )}

      <QuestionEditorModal
        question={editingQuestion}
        isOpen={Boolean(editingQuestion)}
        onClose={() => setEditingQuestion(null)}
        onSave={(updated) => {
          onUpdateQuestion(updated);
          showToast('success', `Soal #${updated.id} berhasil diperbarui.`);
        }}
      />

      <GasGuideModal isOpen={gasGuideOpen} onClose={() => setGasGuideOpen(false)} />
    </section>
  );
};
