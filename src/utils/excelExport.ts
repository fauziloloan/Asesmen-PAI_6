import * as XLSX from 'xlsx';
import { SCHOOL_CONFIG } from '../constants/config';
import { ExamResult, Question } from '../types/exam';
import { computeItemAnalysis, formatQuestionTypeLabel } from './analysisUtils';

function sanitizeSheetName(name: string): string {
  return name.replace(/[\\/?*[\]:]/g, '').slice(0, 31) || 'Sheet';
}

function buildWorksheet(rows: Array<Array<string | number>>, minWidth = 10, maxWidth = 44): XLSX.WorkSheet {
  const ws = XLSX.utils.aoa_to_sheet(rows);
  const colCount = rows[0]?.length || 0;
  const cols: XLSX.ColInfo[] = [];

  for (let c = 0; c < colCount; c++) {
    let maxLen = minWidth;
    for (let r = 0; r < rows.length; r++) {
      const val = rows[r]?.[c];
      const len = String(val ?? '').length + 2;
      if (len > maxLen) maxLen = len;
    }
    cols.push({ wch: Math.min(maxLen, maxWidth) });
  }
  ws['!cols'] = cols;
  if (rows.length > 1 && colCount > 0) {
    ws['!autofilter'] = {
      ref: XLSX.utils.encode_range({ s: { r: 0, c: 0 }, e: { r: rows.length - 1, c: colCount - 1 } }),
    };
  }
  return ws;
}

function describeIntegrity(result: ExamResult): { statusSubmit: string; catatan: string; logHistory: string } {
  const statusSubmit =
    result.submissionReason === 'violation_limit'
      ? 'Auto-Submit (Batas Pelanggaran 3x)'
      : result.submissionReason === 'time_up'
      ? 'Auto-Submit (Waktu Habis)'
      : 'Submit Normal';

  const catatan =
    result.terminationNote ||
    (result.violationsCount && result.violationsCount > 0
      ? `${result.violationsCount}x peringatan pindah tab`
      : 'Bersih');

  const logHistory =
    result.violationLogs && result.violationLogs.length > 0
      ? result.violationLogs.map((v) => `${v.timestamp} (${v.reason})`).join('; ')
      : '-';

  return { statusSubmit, catatan, logHistory };
}

export function exportRecapExcel(results: ExamResult[], questions: Question[]): void {
  const wb = XLSX.utils.book_new();

  // Sheet 1: Rekap Nilai
  const recapHeader = [
    'No',
    'Timestamp',
    'Nama Siswa',
    'Mata Pelajaran',
    'Kelas',
    'Nomor Absen',
    'Tanggal Lahir',
    'Benar',
    'Salah',
    'Nilai',
    'Status',
    'Durasi Pengerjaan',
    'Jumlah Pelanggaran',
    'Status Pengerjaan',
    'Catatan Integritas',
  ];
  const recapRows = results.map((r, idx) => {
    const isPass = r.status === 'Lulus' || (r.nilai ?? 0) >= SCHOOL_CONFIG.KKTP;
    const { statusSubmit, catatan } = describeIntegrity(r);
    return [
      idx + 1,
      r.timestamp || '-',
      r.nama || '-',
      r.mataPelajaran || SCHOOL_CONFIG.MATA_PELAJARAN,
      r.kelas || SCHOOL_CONFIG.KELAS,
      r.noAbsen || '-',
      r.tglLahir || '-',
      Number(r.benar ?? 0),
      Number(r.salah ?? 0),
      Number(r.nilai ?? 0),
      isPass ? 'Lulus' : 'Belum Lulus',
      r.durasiPengerjaan || '-',
      Number(r.violationsCount ?? 0),
      statusSubmit,
      catatan,
    ];
  });
  XLSX.utils.book_append_sheet(wb, buildWorksheet([recapHeader, ...recapRows]), sanitizeSheetName('Rekap Nilai'));

  // Sheet 2: Ringkasan Statistik
  const total = results.length;
  const passed = results.filter((r) => r.status === 'Lulus' || (r.nilai ?? 0) >= SCHOOL_CONFIG.KKTP).length;
  const failed = total - passed;
  const avg = total > 0 ? Math.round((results.reduce((s, r) => s + (r.nilai ?? 0), 0) / total) * 10) / 10 : 0;
  const sorted = [...results].sort((a, b) => (b.nilai ?? 0) - (a.nilai ?? 0));
  const top = sorted[0];
  const bottom = sorted[sorted.length - 1];
  const excellent = results.filter((r) => (r.nilai ?? 0) >= 90).length;
  const passing = results.filter((r) => (r.nilai ?? 0) >= SCHOOL_CONFIG.KKTP && (r.nilai ?? 0) < 90).length;
  const remedial = results.filter((r) => (r.nilai ?? 0) < SCHOOL_CONFIG.KKTP).length;
  const totalViolations = results.reduce((s, r) => s + Number(r.violationsCount ?? 0), 0);
  const autoStopped = results.filter((r) => r.submissionReason === 'violation_limit').length;

  const summaryRows: Array<Array<string | number>> = [
    ['Indikator Statistik', 'Nilai / Ringkasan', 'Keterangan'],
    ['Satuan Pendidikan', SCHOOL_CONFIG.SEKOLAH, SCHOOL_CONFIG.ALAMAT_SEKOLAH],
    ['Mata Pelajaran Utama', SCHOOL_CONFIG.MATA_PELAJARAN, `Materi: ${SCHOOL_CONFIG.MATERI}`],
    ['Kelas & KKTP Acuan', SCHOOL_CONFIG.KELAS, `KKTP Minimal: ${SCHOOL_CONFIG.KKTP}`],
    ['Total Peserta Ujian', total, 'Seluruh data siswa terekam'],
    ['Jumlah Tuntas (Lulus KKTP)', passed, total > 0 ? `${Math.round((passed / total) * 1000) / 10}%` : '0%'],
    ['Jumlah Remedial (Belum Tuntas)', failed, total > 0 ? `${Math.round((failed / total) * 1000) / 10}%` : '0%'],
    ['Rata-Rata Nilai Kelas', avg, `Batas KKTP: ${SCHOOL_CONFIG.KKTP}`],
    ['Nilai Tertinggi', top ? Number(top.nilai ?? 0) : 0, top ? `${top.nama} (Absen ${top.noAbsen})` : '-'],
    ['Nilai Terendah', bottom ? Number(bottom.nilai ?? 0) : 0, bottom ? `${bottom.nama} (Absen ${bottom.noAbsen})` : '-'],
    ['Distribusi Nilai 90 - 100 (Sangat Baik)', excellent, 'Kategori Pengayaan'],
    [`Distribusi Nilai ${SCHOOL_CONFIG.KKTP} - 89 (Tuntas)`, passing, 'Memenuhi KKTP'],
    [`Distribusi Nilai < ${SCHOOL_CONFIG.KKTP} (Remedial)`, remedial, 'Perlu Tindak Lanjut'],
    ['Total Kejadian Pindah Tab (Pelanggaran)', totalViolations, 'Akumulasi log keamanan siswa'],
    ['Siswa Auto-Submit (Batas Pelanggaran 3x)', autoStopped, 'Dihentikan otomatis sistem'],
  ];
  XLSX.utils.book_append_sheet(wb, buildWorksheet(summaryRows, 14, 48), sanitizeSheetName('Ringkasan Statistik'));

  // Sheet 3: Detail Butir Soal
  const stats = computeItemAnalysis(questions, results);
  const itemHeader = [
    'No Soal',
    'Elemen / CP',
    'Topik / Materi Pokok',
    'Bentuk Soal',
    'Level Kognitif',
    'Kunci Jawaban',
    'Jumlah Benar',
    'Benar Sebagian',
    'Jumlah Salah',
    'Ketercapaian (%)',
    'Kesukaran Empiris',
    'Daya Pembeda (D)',
    'Interpretasi Daya Pembeda',
  ];
  const itemRows = stats.map((st) => [
    st.questionNumber,
    st.elemen,
    st.topic,
    formatQuestionTypeLabel(st.type),
    st.levelKognitif,
    st.correctAnswerDisplay,
    st.correctCount,
    st.partialCount,
    st.incorrectCount,
    st.persentaseKetercapaian,
    st.klasifikasiKesukaran,
    st.dayaPembeda,
    st.interpretasiDayaPembeda,
  ]);
  XLSX.utils.book_append_sheet(wb, buildWorksheet([itemHeader, ...itemRows], 10, 40), sanitizeSheetName('Detail Jawaban & Butir'));

  const today = new Date().toISOString().slice(0, 10);
  XLSX.writeFile(wb, `Rekap_Nilai_Tes_Sumatif_Kelas_${SCHOOL_CONFIG.KELAS}_${today}.xlsx`);
}

export function exportItemAnalysisExcel(results: ExamResult[], questions: Question[]): void {
  const wb = XLSX.utils.book_new();
  const stats = computeItemAnalysis(questions, results);

  // Sheet 1: Matriks Jawaban
  const matrixHeader = [
    'No',
    'Absen',
    'Nama Siswa',
    'Kelas',
    ...questions.map((_, idx) => `S${idx + 1}`),
    'Total Benar',
    'Nilai',
    'Status',
    'Durasi',
    'Pelanggaran',
    'Waktu Submit',
  ];

  const matrixRows = results.map((r, idx) => {
    const scores = questions.map((q) => {
      const resp = r.itemResponses?.[q.id];
      return resp ? Number(resp.score) : '-';
    });
    const isPass = r.status === 'Lulus' || (r.nilai ?? 0) >= SCHOOL_CONFIG.KKTP;
    return [
      idx + 1,
      r.noAbsen || '-',
      r.nama || '-',
      r.kelas || SCHOOL_CONFIG.KELAS,
      ...scores,
      Number(r.benar ?? 0),
      Number(r.nilai ?? 0),
      isPass ? 'Lulus' : 'Belum Lulus',
      r.durasiPengerjaan || '-',
      Number(r.violationsCount ?? 0),
      r.timestamp || '-',
    ];
  });

  const footerCorrect = ['', '', 'Jumlah Benar per Soal', '', ...stats.map((s) => s.correctCount), '', '', '', '', '', ''];
  const footerPct = ['', '', 'Ketercapaian (%)', '', ...stats.map((s) => s.persentaseKetercapaian), '', '', '', '', '', ''];
  const footerDiff = ['', '', 'Kesukaran Empiris', '', ...stats.map((s) => s.klasifikasiKesukaran), '', '', '', '', '', ''];
  const footerDisc = ['', '', 'Daya Pembeda (D)', '', ...stats.map((s) => s.dayaPembeda), '', '', '', '', '', ''];

  XLSX.utils.book_append_sheet(
    wb,
    buildWorksheet([matrixHeader, ...matrixRows, footerCorrect, footerPct, footerDiff, footerDisc], 6, 32),
    sanitizeSheetName('Matriks Jawaban')
  );

  // Sheet 2: Statistik Butir Soal
  const statHeader = [
    'No Soal',
    'Elemen',
    'Topik / Materi Pokok',
    'Level Kognitif',
    'Kunci Jawaban',
    'Jumlah Benar',
    'Jumlah Salah',
    'Ketercapaian (%)',
    'Indeks Kesukaran (P)',
    'Klasifikasi Kesukaran',
    'Daya Pembeda (D)',
    'Interpretasi',
    'Rekomendasi',
  ];
  const statRows = stats.map((s) => [
    s.questionNumber,
    s.elemen,
    s.topic,
    s.levelKognitif,
    s.correctAnswerDisplay,
    s.correctCount,
    s.incorrectCount,
    s.persentaseKetercapaian,
    s.indeksKesukaran,
    s.klasifikasiKesukaran,
    s.dayaPembeda,
    s.interpretasiDayaPembeda,
    s.rekomendasi,
  ]);
  XLSX.utils.book_append_sheet(wb, buildWorksheet([statHeader, ...statRows], 10, 42), sanitizeSheetName('Statistik Butir Soal'));

  // Sheet 3: Rekap Nilai & Integritas
  const integrityHeader = [
    'No',
    'Absen',
    'Nama Siswa',
    'Kelas',
    'Mata Pelajaran',
    'Benar',
    'Salah',
    'Nilai',
    'Status',
    'Pelanggaran',
    'Status Pengerjaan',
    'Catatan Integritas',
    'Riwayat Waktu Pelanggaran',
    'Timestamp',
  ];
  const integrityRows = results.map((r, idx) => {
    const isPass = r.status === 'Lulus' || (r.nilai ?? 0) >= SCHOOL_CONFIG.KKTP;
    const { statusSubmit, catatan, logHistory } = describeIntegrity(r);
    return [
      idx + 1,
      r.noAbsen || '-',
      r.nama || '-',
      r.kelas || SCHOOL_CONFIG.KELAS,
      r.mataPelajaran || SCHOOL_CONFIG.MATA_PELAJARAN,
      Number(r.benar ?? 0),
      Number(r.salah ?? 0),
      Number(r.nilai ?? 0),
      isPass ? 'Lulus' : 'Belum Lulus',
      Number(r.violationsCount ?? 0),
      statusSubmit,
      catatan,
      logHistory,
      r.timestamp || '-',
    ];
  });
  XLSX.utils.book_append_sheet(
    wb,
    buildWorksheet([integrityHeader, ...integrityRows], 10, 48),
    sanitizeSheetName('Rekap Nilai & Integritas')
  );

  const today = new Date().toISOString().slice(0, 10);
  XLSX.writeFile(wb, `Matriks_Analisis_Butir_Soal_Kelas_${SCHOOL_CONFIG.KELAS}_${today}.xlsx`);
}
