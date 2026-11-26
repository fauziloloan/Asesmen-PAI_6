import { jsPDF } from 'jspdf';
import { SCHOOL_CONFIG } from '../constants/config';
import { ExamResult, Question } from '../types/exam';
import { buildBlueprintSummary, formatIndonesianDate } from './analysisUtils';

async function loadImageAsDataUrl(url: string): Promise<string | null> {
  try {
    const res = await fetch(url);
    const blob = await res.blob();
    return await new Promise<string | null>((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(typeof reader.result === 'string' ? reader.result : null);
      reader.onerror = () => resolve(null);
      reader.readAsDataURL(blob);
    });
  } catch {
    return null;
  }
}

function drawSchoolHeader(doc: jsPDF, pageWidth: number, margin: number, startY = 14): number {
  let y = startY;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(15, 23, 42);
  doc.text('PEMERINTAH KABUPATEN JEMBRANA', pageWidth / 2, y, { align: 'center' });
  y += 4.5;
  doc.text('DINAS PENDIDIKAN KEPEMUDAAN DAN OLAHRAGA', pageWidth / 2, y, { align: 'center' });
  y += 5.5;
  doc.setFontSize(13);
  doc.text(SCHOOL_CONFIG.SEKOLAH, pageWidth / 2, y, { align: 'center' });
  y += 4.5;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.text(SCHOOL_CONFIG.ALAMAT_SEKOLAH, pageWidth / 2, y, { align: 'center' });
  y += 2.5;
  doc.setDrawColor(15, 23, 42);
  doc.setLineWidth(0.8);
  doc.line(margin, y, pageWidth - margin, y);
  doc.setLineWidth(0.2);
  doc.line(margin, y + 0.8, pageWidth - margin, y + 0.8);
  return y + 6;
}

export function exportStudentResultPdf(result: ExamResult): void {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 15;
  const contentWidth = pageWidth - margin * 2;
  const isPassed = result.status === 'Lulus' || result.nilai >= SCHOOL_CONFIG.KKTP;

  let y = drawSchoolHeader(doc, pageWidth, margin, 15);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.text('LAPORAN HASIL TES SUMATIF PESERTA DIDIK', pageWidth / 2, y, { align: 'center' });
  y += 5;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.text(
    `Mata Pelajaran: ${result.mataPelajaran || SCHOOL_CONFIG.MATA_PELAJARAN} • Kelas ${result.kelas || SCHOOL_CONFIG.KELAS}`,
    pageWidth / 2,
    y,
    { align: 'center' }
  );
  y += 8;

  // Identity box
  doc.setDrawColor(203, 213, 225);
  doc.setFillColor(248, 250, 252);
  doc.roundedRect(margin, y, contentWidth, 34, 2, 2, 'FD');

  doc.setFontSize(9.5);
  const rows: Array<[string, string]> = [
    ['Nama Peserta Didik', result.nama || '-'],
    ['Nomor Absen / Kelas', `${result.noAbsen || '-'} / Kelas ${result.kelas || SCHOOL_CONFIG.KELAS}`],
    ['Tanggal Lahir', result.tglLahir || '-'],
    ['Waktu Pengerjaan', result.timestamp || '-'],
  ];
  rows.forEach(([label, value], i) => {
    const ry = y + 7 + i * 7;
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(71, 85, 105);
    doc.text(label, margin + 5, ry);
    doc.text(':', margin + 48, ry);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(15, 23, 42);
    doc.text(value, margin + 52, ry);
  });
  y += 42;

  // Score Summary Box
  doc.setDrawColor(isPassed ? 16 : 217, isPassed ? 185 : 119, isPassed ? 129 : 6);
  doc.setFillColor(isPassed ? 236 : 255, isPassed ? 253 : 251, isPassed ? 245 : 235);
  doc.roundedRect(margin, y, contentWidth, 38, 2.5, 2.5, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(51, 65, 85);
  doc.text('NILAI AKHIR TES SUMATIF', margin + 8, y + 10);

  doc.setFontSize(28);
  doc.setTextColor(isPassed ? 4 : 180, isPassed ? 120 : 83, isPassed ? 87 : 9);
  doc.text(String(result.nilai ?? 0), margin + 8, y + 25);

  doc.setFontSize(10);
  doc.text(
    isPassed ? 'LULUS (MENCAPAI KKTP)' : 'BELUM LULUS (PERLU REMEDIAL)',
    margin + 45,
    y + 18
  );
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(71, 85, 105);
  doc.text(
    `Jawaban Benar: ${result.benar}   |   Jawaban Salah: ${result.salah}   |   KKTP: ${SCHOOL_CONFIG.KKTP}`,
    margin + 45,
    y + 26
  );
  y += 48;

  // Integrity note if applicable
  if (result.submissionReason === 'violation_limit' || (result.violationsCount ?? 0) > 0) {
    doc.setDrawColor(252, 165, 165);
    doc.setFillColor(254, 242, 242);
    doc.roundedRect(margin, y, contentWidth, 16, 2, 2, 'FD');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(185, 28, 28);
    const note =
      result.submissionReason === 'violation_limit'
        ? `Catatan Sistem: Ujian dihentikan otomatis karena batas pelanggaran berpindah tab (${result.violationsCount}x).`
        : `Catatan Integritas: Tercatat ${result.violationsCount}x peringatan keluar halaman/tab selama ujian.`;
    doc.text(note, margin + 5, y + 9.5);
    y += 22;
  }

  // Feedback
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(15, 23, 42);
  doc.text('Catatan Guru Mata Pelajaran:', margin, y);
  y += 5.5;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(51, 65, 85);
  const feedback = isPassed
    ? 'Capaian kompetensi sangat memuaskan. Tingkatkan terus semangat belajar, ketelitian, dan pengamalan akhlak mulia dalam kehidupan sehari-hari.'
    : 'Perlu bimbingan dan pengulangan materi terutama pada pemahaman ayat Al-Qur’an, penerapan fikih, serta penalaran akidah, akhlak, dan sejarah Islam.';
  doc.text(feedback, margin, y, { maxWidth: contentWidth });
  y += 22;

  // Signature area
  const sigY = Math.max(y, 210);
  const leftX = margin + 5;
  const rightX = pageWidth - margin - 58;
  const todayStr = formatIndonesianDate();

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(30, 41, 59);
  doc.text('Mengetahui,', leftX, sigY);
  doc.text('Orang Tua / Wali Siswa,', leftX, sigY + 5);
  doc.text(`${SCHOOL_CONFIG.KOTA}, ${todayStr}`, rightX, sigY);
  doc.text('Guru Mata Pelajaran,', rightX, sigY + 5);

  const nameY = sigY + 26;
  doc.line(leftX, nameY, leftX + 46, nameY);
  doc.setFont('helvetica', 'bold');
  doc.text(SCHOOL_CONFIG.GURU, rightX, nameY - 1);
  doc.line(rightX, nameY, rightX + 52, nameY);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.2);
  doc.text(`${SCHOOL_CONFIG.LABEL_NIP_GURU}. ${SCHOOL_CONFIG.NIP_GURU}`, rightX, nameY + 4.5);

  const safeName = (result.nama || 'Siswa').replace(/[^a-zA-Z0-9_-]/g, '_');
  doc.save(`Hasil_Tes_Sumatif_${safeName}_Absen_${result.noAbsen || '0'}.pdf`);
}

export async function exportQuestionPaperPdf(questions: Question[]): Promise<void> {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 15;
  const contentWidth = pageWidth - margin * 2;
  let y = drawSchoolHeader(doc, pageWidth, margin, 14);

  const ensureSpace = (needed: number) => {
    if (y + needed > pageHeight - 16) {
      doc.addPage();
      y = 16;
      doc.setFont('helvetica', 'italic');
      doc.setFontSize(8);
      doc.setTextColor(100, 116, 139);
      doc.text(
        `${SCHOOL_CONFIG.SEKOLAH} | Naskah Soal Tes Sumatif ${SCHOOL_CONFIG.MATA_PELAJARAN} Kelas ${SCHOOL_CONFIG.KELAS}`,
        margin,
        y - 5
      );
      doc.setTextColor(15, 23, 42);
    }
  };

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11.5);
  doc.text('NASKAH SOAL TES SUMATIF AKHIR SEMESTER', pageWidth / 2, y, { align: 'center' });
  y += 6;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.text(`Mata Pelajaran : ${SCHOOL_CONFIG.MATA_PELAJARAN}`, margin, y);
  doc.text(`Kelas / Fase    : Kelas ${SCHOOL_CONFIG.KELAS} / Fase C`, 118, y);
  y += 4.5;
  doc.text(`Materi Pokok   : ${SCHOOL_CONFIG.MATERI}`, margin, y);
  doc.text('Alokasi Waktu  : 60 Menit', 118, y);
  y += 4.5;
  doc.text(`Kriteria KKTP  : ${SCHOOL_CONFIG.KKTP}`, margin, y);
  doc.text(`Jumlah Soal    : ${questions.length} Butir`, 118, y);
  y += 6;

  doc.setDrawColor(203, 213, 225);
  doc.setFillColor(248, 250, 252);
  doc.roundedRect(margin, y, contentWidth, 12, 1.5, 1.5, 'FD');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.text('Petunjuk Umum:', margin + 3, y + 4.5);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.text(
    '1. Tulislah identitas pada lembar jawaban. 2. Kerjakan soal dengan teliti dan jujur. 3. Periksa kembali jawaban sebelum dikumpulkan.',
    margin + 3,
    y + 9,
    { maxWidth: contentWidth - 6 }
  );
  y += 17;

  for (let i = 0; i < questions.length; i++) {
    const q = questions[i];
    ensureSpace(26);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    let typeLabel = 'Pilihan Ganda';
    if (q.type === 'pgk') typeLabel = 'Pilihan Ganda Kompleks (>1 jawaban benar)';
    if (q.type === 'pgk_kategori') typeLabel = 'PGK Kategori (Benar / Salah)';

    doc.setTextColor(15, 118, 110);
    doc.text(`Soal No. ${i + 1} · ${q.elemen} [${typeLabel}]`, margin, y);
    doc.setTextColor(15, 23, 42);
    y += 5;

    if (q.imageUrl) {
      const dataUrl = await loadImageAsDataUrl(q.imageUrl);
      if (dataUrl) {
        ensureSpace(54);
        try {
          doc.addImage(dataUrl, 'JPEG', margin + 2, y, 64, 48);
          y += 50;
        } catch {
          // ignore image load issues
        }
      }
      if (q.imageCaption) {
        doc.setFont('helvetica', 'italic');
        doc.setFontSize(7.5);
        doc.setTextColor(100, 116, 139);
        const capLines = doc.splitTextToSize(q.imageCaption, contentWidth - 4);
        doc.text(capLines, margin + 2, y);
        y += capLines.length * 3.5 + 2;
        doc.setTextColor(15, 23, 42);
      }
    }

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.5);
    const qLines = doc.splitTextToSize(q.text, contentWidth);
    ensureSpace(qLines.length * 4.5 + 14);
    doc.text(qLines, margin, y);
    y += qLines.length * 4.5 + 2;

    if (q.options && q.options.length > 0) {
      q.options.forEach((opt) => {
        ensureSpace(8);
        const optLines = doc.splitTextToSize(`${opt.id}. ${opt.text}`, contentWidth - 6);
        doc.text(optLines, margin + 4, y);
        y += optLines.length * 4.2 + 1;
      });
      y += 3;
    }

    if (q.statements && q.statements.length > 0) {
      q.statements.forEach((st, idx) => {
        ensureSpace(9);
        const stLines = doc.splitTextToSize(
          `Pernyataan ${idx + 1}: ${st.text}   [  ] Benar   [  ] Salah`,
          contentWidth - 6
        );
        doc.text(stLines, margin + 4, y);
        y += stLines.length * 4.4 + 1.5;
      });
      y += 3;
    }
  }

  doc.save(
    `Naskah_Soal_PAI_BP_Kelas_${SCHOOL_CONFIG.KELAS}_${SCHOOL_CONFIG.SEKOLAH.replace(/[^a-zA-Z0-9]/g, '_')}.pdf`
  );
}

export function exportKisiKisiPdf(questions: Question[]): void {
  const doc = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 12;
  const contentWidth = pageWidth - margin * 2;
  const summary = buildBlueprintSummary(questions);

  let y = drawSchoolHeader(doc, pageWidth, margin, 13);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.text('MATRIKS KISI-KISI PENULISAN SOAL TES SUMATIF', pageWidth / 2, y, { align: 'center' });
  y += 4.5;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.text(
    `Kurikulum Merdeka • Mata Pelajaran: ${SCHOOL_CONFIG.MATA_PELAJARAN} • Fase C / Kelas ${SCHOOL_CONFIG.KELAS}`,
    pageWidth / 2,
    y,
    { align: 'center' }
  );
  y += 6;

  // Summary strip
  doc.setDrawColor(203, 213, 225);
  doc.setFillColor(248, 250, 252);
  doc.roundedRect(margin, y, contentWidth, 9, 1.5, 1.5, 'FD');
  const l1 = summary.levelDistribution.find((l) => l.level === 'L1')?.count || 0;
  const l2 = summary.levelDistribution.find((l) => l.level === 'L2')?.count || 0;
  const l3 = summary.levelDistribution.find((l) => l.level === 'L3')?.count || 0;
  doc.setFontSize(8);
  doc.setTextColor(51, 65, 85);
  doc.text(
    `Total Soal: ${questions.length} Butir   |   Distribusi Kognitif: L1 (${l1}) · L2 (${l2}) · L3 (${l3})   |   Elemen: ${summary.elemenDistribution.map((e) => `${e.elemen} (${e.count})`).join(', ')}`,
    margin + 4,
    y + 5.8
  );
  y += 13;

  const cols = [
    { title: 'No', width: 9, align: 'center' as const },
    { title: 'Elemen / CP', width: 34, align: 'left' as const },
    { title: 'Tujuan Pembelajaran', width: 65, align: 'left' as const },
    { title: 'Materi Pokok', width: 38, align: 'left' as const },
    { title: 'Indikator Soal', width: 81, align: 'left' as const },
    { title: 'Level', width: 14, align: 'center' as const },
    { title: 'Kesukaran', width: 18, align: 'center' as const },
    { title: 'Bentuk', width: 14, align: 'center' as const },
  ];

  const drawTableHeader = (hy: number) => {
    doc.setFillColor(15, 118, 110);
    doc.rect(margin, hy, contentWidth, 7, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    let x = margin;
    cols.forEach((c) => {
      const tx = c.align === 'center' ? x + c.width / 2 : x + 1.5;
      doc.text(c.title, tx, hy + 4.7, { align: c.align });
      x += c.width;
    });
    doc.setTextColor(15, 23, 42);
  };

  drawTableHeader(y);
  y += 7;

  summary.blueprints.forEach((bp, idx) => {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.2);
    const tpLines = doc.splitTextToSize(bp.tujuanPembelajaran, cols[2].width - 3);
    const matLines = doc.splitTextToSize(bp.materiPokok, cols[3].width - 3);
    const indLines = doc.splitTextToSize(bp.indikatorSoal, cols[4].width - 3);
    const elLines = doc.splitTextToSize(bp.elemen, cols[1].width - 3);
    const maxLines = Math.max(tpLines.length, matLines.length, indLines.length, elLines.length, 1);
    const rowH = Math.max(6.5, maxLines * 3.4 + 3);

    if (y + rowH > pageHeight - 16) {
      doc.addPage();
      y = 14;
      drawTableHeader(y);
      y += 7;
    }

    doc.setFillColor(idx % 2 === 0 ? 255 : 248, idx % 2 === 0 ? 255 : 250, idx % 2 === 0 ? 255 : 252);
    doc.rect(margin, y, contentWidth, rowH, 'F');
    doc.setDrawColor(226, 232, 240);
    doc.rect(margin, y, contentWidth, rowH, 'S');

    let x = margin;
    const cellText = (lines: string[] | string, colIdx: number, bold = false) => {
      const c = cols[colIdx];
      doc.setFont('helvetica', bold ? 'bold' : 'normal');
      const tx = c.align === 'center' ? x + c.width / 2 : x + 1.5;
      doc.text(lines, tx, y + 4, { align: c.align });
      x += c.width;
    };

    cellText(String(bp.noSoal), 0, true);
    cellText(elLines, 1);
    cellText(tpLines, 2);
    cellText(matLines, 3);
    cellText(indLines, 4);
    cellText(bp.levelKognitif, 5, true);
    cellText(bp.difficulty, 6);
    cellText(bp.bentukSoal.includes('PGK') ? 'PGK' : 'PG', 7);

    y += rowH;
  });

  if (y + 34 > pageHeight - 10) {
    doc.addPage();
    y = 16;
  } else {
    y += 8;
  }

  const todayStr = formatIndonesianDate();
  const leftX = margin + 12;
  const rightX = pageWidth - margin - 65;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.text('Mengetahui,', leftX, y);
  doc.text('Kepala Sekolah,', leftX, y + 4.5);
  doc.text(`${SCHOOL_CONFIG.KOTA}, ${todayStr}`, rightX, y);
  doc.text('Guru Mata Pelajaran,', rightX, y + 4.5);

  const nameY = y + 21;
  doc.setFont('helvetica', 'bold');
  doc.text(SCHOOL_CONFIG.KEPALA_SEKOLAH, leftX, nameY);
  doc.line(leftX, nameY + 1, leftX + 52, nameY + 1);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.text(`NIP. ${SCHOOL_CONFIG.NIP_KEPALA_SEKOLAH}`, leftX, nameY + 5);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.text(SCHOOL_CONFIG.GURU, rightX, nameY);
  doc.line(rightX, nameY + 1, rightX + 52, nameY + 1);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.text(`${SCHOOL_CONFIG.LABEL_NIP_GURU}. ${SCHOOL_CONFIG.NIP_GURU}`, rightX, nameY + 5);

  doc.save(`Kisi_Kisi_PAI_BP_Kelas_${SCHOOL_CONFIG.KELAS}.pdf`);
}

export function exportRecapPdf(results: ExamResult[]): void {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 12;
  const contentWidth = pageWidth - margin * 2;

  const total = results.length;
  const passed = results.filter((r) => r.status === 'Lulus' || r.nilai >= SCHOOL_CONFIG.KKTP).length;
  const failed = total - passed;
  const passPct = total > 0 ? Math.round((passed / total) * 100) : 0;
  const avg = total > 0 ? (results.reduce((s, r) => s + (r.nilai || 0), 0) / total).toFixed(1) : '0';
  const maxScore = total > 0 ? Math.max(...results.map((r) => r.nilai || 0)) : 0;
  const minScore = total > 0 ? Math.min(...results.map((r) => r.nilai || 0)) : 0;

  let y = drawSchoolHeader(doc, pageWidth, margin, 14);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.text('DAFTAR REKAPITULASI NILAI HASIL TES SUMATIF', pageWidth / 2, y, { align: 'center' });
  y += 4.5;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.text(
    `Mata Pelajaran: ${SCHOOL_CONFIG.MATA_PELAJARAN} • Materi: ${SCHOOL_CONFIG.MATERI} • Kelas ${SCHOOL_CONFIG.KELAS} • KKTP: ${SCHOOL_CONFIG.KKTP}`,
    pageWidth / 2,
    y,
    { align: 'center' }
  );
  y += 6;

  // Stats Box
  doc.setDrawColor(203, 213, 225);
  doc.setFillColor(248, 250, 252);
  doc.roundedRect(margin, y, contentWidth, 14, 1.5, 1.5, 'FD');
  const stats = [
    { label: 'Total Peserta', val: `${total} Siswa` },
    { label: 'Jumlah Lulus', val: `${passed} Siswa (${passPct}%)` },
    { label: 'Belum Lulus', val: `${failed} Siswa` },
    { label: 'Rata-rata Nilai', val: `${avg}` },
    { label: 'Tertinggi / Terendah', val: `${maxScore} / ${minScore}` },
  ];
  const statW = contentWidth / stats.length;
  stats.forEach((st, idx) => {
    const cx = margin + idx * statW + statW / 2;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(100, 116, 139);
    doc.text(st.label, cx, y + 5, { align: 'center' });
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(30, 41, 59);
    doc.text(st.val, cx, y + 10.5, { align: 'center' });
  });
  doc.setTextColor(0, 0, 0);
  y += 18;

  const cols = [
    { key: 'no', title: 'No', width: 9, align: 'center' as const },
    { key: 'noAbsen', title: 'Absen', width: 13, align: 'center' as const },
    { key: 'nama', title: 'Nama Siswa', width: 56, align: 'left' as const },
    { key: 'kelas', title: 'Kelas', width: 12, align: 'center' as const },
    { key: 'benar', title: 'Benar', width: 13, align: 'center' as const },
    { key: 'salah', title: 'Salah', width: 13, align: 'center' as const },
    { key: 'nilai', title: 'Nilai', width: 14, align: 'center' as const },
    { key: 'status', title: 'Keterangan', width: 24, align: 'center' as const },
    { key: 'timestamp', title: 'Waktu Submit', width: 32, align: 'center' as const },
  ];

  const drawHeader = (hy: number) => {
    doc.setFillColor(15, 118, 110);
    doc.rect(margin, hy, contentWidth, 7, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    let x = margin;
    cols.forEach((c) => {
      const tx = c.align === 'center' ? x + c.width / 2 : x + 2;
      doc.text(c.title, tx, hy + 4.8, { align: c.align });
      x += c.width;
    });
    doc.setTextColor(0, 0, 0);
  };

  drawHeader(y);
  y += 7;

  if (results.length === 0) {
    doc.setFont('helvetica', 'italic');
    doc.setFontSize(8.5);
    doc.setTextColor(100, 100, 100);
    doc.text('Belum ada data nilai siswa yang tersimpan.', pageWidth / 2, y + 8, { align: 'center' });
    y += 16;
  } else {
    results.forEach((r, idx) => {
      if (y + 6.5 > pageHeight - 38) {
        doc.addPage();
        y = 15;
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(8.5);
        doc.setTextColor(71, 85, 105);
        doc.text('Lanjutan Rekapitulasi Nilai Siswa:', margin, y - 2);
        drawHeader(y);
        y += 7;
      }

      const even = idx % 2 === 0;
      doc.setFillColor(even ? 255 : 248, even ? 255 : 250, even ? 255 : 252);
      doc.rect(margin, y, contentWidth, 6.5, 'F');
      doc.setDrawColor(226, 232, 240);
      doc.rect(margin, y, contentWidth, 6.5, 'S');

      const isPass = r.status === 'Lulus' || r.nilai >= SCHOOL_CONFIG.KKTP;
      let x = margin;
      cols.forEach((c) => {
        let val = '';
        if (c.key === 'no') val = String(idx + 1);
        else if (c.key === 'noAbsen') val = String(r.noAbsen || '-');
        else if (c.key === 'nama') val = r.nama || '-';
        else if (c.key === 'kelas') val = r.kelas || SCHOOL_CONFIG.KELAS;
        else if (c.key === 'benar') val = String(r.benar ?? 0);
        else if (c.key === 'salah') val = String(r.salah ?? 0);
        else if (c.key === 'nilai') val = String(r.nilai ?? 0);
        else if (c.key === 'status') {
          if (r.submissionReason === 'violation_limit') val = 'Auto-Submit';
          else if ((r.violationsCount ?? 0) > 0) val = isPass ? `Lulus (!${r.violationsCount}x)` : `Remedial (!${r.violationsCount}x)`;
          else val = isPass ? 'Lulus' : 'Remedial';
        } else if (c.key === 'timestamp') val = (r.timestamp || '-').substring(0, 16);

        doc.setFont('helvetica', c.key === 'nilai' ? 'bold' : 'normal');
        doc.setFontSize(7.8);
        if (c.key === 'status') {
          if (r.submissionReason === 'violation_limit') doc.setTextColor(220, 38, 38);
          else doc.setTextColor(isPass ? 22 : 185, isPass ? 101 : 28, isPass ? 52 : 28);
        } else if (c.key === 'nilai') {
          doc.setTextColor(isPass ? 15 : 185, isPass ? 23 : 28, isPass ? 42 : 28);
        } else {
          doc.setTextColor(30, 41, 59);
        }

        const tx = c.align === 'center' ? x + c.width / 2 : x + 2;
        if (c.key === 'nama') {
          const truncated = doc.splitTextToSize(val, c.width - 3)[0] || val;
          doc.text(truncated, tx, y + 4.5);
        } else {
          doc.text(val, tx, y + 4.5, { align: c.align });
        }
        x += c.width;
      });
      doc.setTextColor(0, 0, 0);
      y += 6.5;
    });
  }

  if (y + 38 > pageHeight - 16) {
    doc.addPage();
    y = 18;
  } else {
    y += 8;
  }

  const todayStr = formatIndonesianDate();
  const leftX = margin + 8;
  const rightX = pageWidth - margin - 55;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(30, 41, 59);
  doc.text('Mengetahui,', leftX, y);
  doc.text('Kepala Sekolah,', leftX, y + 4.5);
  doc.text(`${SCHOOL_CONFIG.KOTA}, ${todayStr}`, rightX, y);
  doc.text('Guru Mata Pelajaran,', rightX, y + 4.5);

  const nameY = y + 23;
  doc.setFont('helvetica', 'bold');
  doc.text(SCHOOL_CONFIG.KEPALA_SEKOLAH, leftX, nameY);
  doc.line(leftX, nameY + 1, leftX + 50, nameY + 1);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.text(`NIP. ${SCHOOL_CONFIG.NIP_KEPALA_SEKOLAH}`, leftX, nameY + 5);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.text(SCHOOL_CONFIG.GURU, rightX, nameY);
  doc.line(rightX, nameY + 1, rightX + 50, nameY + 1);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.text(`${SCHOOL_CONFIG.LABEL_NIP_GURU}. ${SCHOOL_CONFIG.NIP_GURU}`, rightX, nameY + 5);

  const pages = doc.getNumberOfPages();
  for (let p = 1; p <= pages; p++) {
    doc.setPage(p);
    doc.setFont('helvetica', 'italic');
    doc.setFontSize(7);
    doc.setTextColor(148, 163, 184);
    doc.text(
      `Dokumen Rekapitulasi Nilai Resmi • ${SCHOOL_CONFIG.SEKOLAH} • Dicetak otomatis sistem`,
      margin,
      pageHeight - 6
    );
    doc.text(`Halaman ${p} dari ${pages}`, pageWidth - margin, pageHeight - 6, { align: 'right' });
  }

  doc.save(`Rekap_Nilai_Tes_Sumatif_PAI_BP_Kelas_${SCHOOL_CONFIG.KELAS}.pdf`);
}
