import {
  BlueprintSummary,
  CognitiveLevel,
  DifficultyLevel,
  ExamResult,
  ItemAnalysisStat,
  Question,
  QuestionBlueprint,
  QuestionType,
} from '../types/exam';

export function formatIndonesianDate(date = new Date()): string {
  return date.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export function formatQuestionTypeLabel(type: QuestionType): string {
  if (type === 'pgk') return 'Pilihan Ganda Kompleks (PGK)';
  if (type === 'pgk_kategori') return 'PGK Kategori (Benar / Salah)';
  return 'Pilihan Ganda (PG)';
}

export function formatCorrectAnswerDisplay(q: Question): string {
  if (q.type === 'pg') {
    return typeof q.correctAnswer === 'string' ? q.correctAnswer : '-';
  }
  if (q.type === 'pgk') {
    return Array.isArray(q.correctAnswer) ? q.correctAnswer.join(', ') : '-';
  }
  if (q.type === 'pgk_kategori' && q.statements) {
    return q.statements.map((s, idx) => `P${idx + 1}:${s.correctAnswer ? 'B' : 'S'}`).join(' | ');
  }
  return '-';
}

export function buildBlueprintSummary(questions: Question[]): BlueprintSummary {
  const total = Math.max(1, questions.length);

  const blueprints: QuestionBlueprint[] = questions.map((q, idx) => ({
    noSoal: idx + 1,
    questionId: q.id,
    elemen: q.elemen,
    tujuanPembelajaran: q.tujuanPembelajaran,
    materiPokok: q.topic,
    indikatorSoal: q.indikatorSoal,
    levelKognitif: q.levelKognitif,
    difficulty: q.difficulty,
    bentukSoal: formatQuestionTypeLabel(q.type),
    bobot: q.bobot || 1,
  }));

  const elemenMap = new Map<string, number>();
  questions.forEach((q) => {
    elemenMap.set(q.elemen, (elemenMap.get(q.elemen) || 0) + 1);
  });
  const elemenDistribution = Array.from(elemenMap.entries()).map(([elemen, count]) => ({
    elemen,
    count,
    percentage: Math.round((count / total) * 100),
  }));

  const levelMeta: Array<{ level: CognitiveLevel; label: string }> = [
    { level: 'L1', label: 'L1 · LOTS (Pengetahuan & Pemahaman)' },
    { level: 'L2', label: 'L2 · MOTS (Penerapan & Ilustrasi)' },
    { level: 'L3', label: 'L3 · HOTS (Analisis & Pemecahan Masalah)' },
  ];
  const levelDistribution = levelMeta.map((m) => {
    const count = questions.filter((q) => q.levelKognitif === m.level).length;
    return {
      level: m.level,
      label: m.label,
      count,
      percentage: Math.round((count / total) * 100),
    };
  });

  const difficulties: DifficultyLevel[] = ['Mudah', 'Sedang', 'Sukar'];
  const difficultyDistribution = difficulties.map((difficulty) => {
    const count = questions.filter((q) => q.difficulty === difficulty).length;
    return {
      difficulty,
      count,
      percentage: Math.round((count / total) * 100),
    };
  });

  const types: Array<{ type: QuestionType; label: string }> = [
    { type: 'pg', label: 'Pilihan Ganda (PG)' },
    { type: 'pgk', label: 'PG Kompleks (PGK)' },
    { type: 'pgk_kategori', label: 'PGK Kategori (B/S)' },
  ];
  const typeDistribution = types
    .map((t) => {
      const count = questions.filter((q) => q.type === t.type).length;
      return {
        type: t.type,
        label: t.label,
        count,
        percentage: Math.round((count / total) * 100),
      };
    })
    .filter((t) => t.count > 0);

  return {
    blueprints,
    elemenDistribution,
    levelDistribution,
    difficultyDistribution,
    typeDistribution,
  };
}

export function computeItemAnalysis(questions: Question[], results: ExamResult[]): ItemAnalysisStat[] {
  // Only results that have itemResponses recorded can feed per-item statistics
  const detailedResults = results.filter((r) => r.itemResponses && Object.keys(r.itemResponses).length > 0);
  const sortedByScore = [...detailedResults].sort((a, b) => (b.nilai || 0) - (a.nilai || 0));

  const groupSize = Math.max(1, Math.round(sortedByScore.length * 0.27));
  const upperGroup = sortedByScore.slice(0, groupSize);
  const lowerGroup = sortedByScore.slice(-groupSize);

  return questions.map((q, idx) => {
    let correctCount = 0;
    let partialCount = 0;
    let incorrectCount = 0;
    let totalScore = 0;
    let totalAttempts = 0;

    detailedResults.forEach((res) => {
      const resp = res.itemResponses?.[q.id];
      if (!resp) return;
      totalAttempts += 1;
      totalScore += Number(resp.score || 0);
      if (resp.status === 'benar' || resp.isCorrect) {
        correctCount += 1;
      } else if (resp.status === 'sebagian') {
        partialCount += 1;
      } else {
        incorrectCount += 1;
      }
    });

    const pIndex = totalAttempts > 0 ? Math.round((totalScore / totalAttempts) * 100) / 100 : 0;
    const pct = totalAttempts > 0 ? Math.round((totalScore / totalAttempts) * 100) : 0;

    let klasifikasiKesukaran: ItemAnalysisStat['klasifikasiKesukaran'] = 'Belum Ada Data';
    if (totalAttempts > 0) {
      if (pIndex >= 0.71) klasifikasiKesukaran = 'Mudah';
      else if (pIndex >= 0.31) klasifikasiKesukaran = 'Sedang';
      else klasifikasiKesukaran = 'Sukar';
    }

    let dayaPembeda = 0;
    if (detailedResults.length >= 2) {
      const upperAvg =
        upperGroup.reduce((sum, r) => sum + Number(r.itemResponses?.[q.id]?.score || 0), 0) / upperGroup.length;
      const lowerAvg =
        lowerGroup.reduce((sum, r) => sum + Number(r.itemResponses?.[q.id]?.score || 0), 0) / lowerGroup.length;
      dayaPembeda = Math.round((upperAvg - lowerAvg) * 100) / 100;
    }

    let interpretasiDayaPembeda = 'Belum Ada Data';
    let rekomendasi = 'Menunggu minimal 2 data pengerjaan lengkap';
    if (detailedResults.length >= 2) {
      if (dayaPembeda >= 0.4) {
        interpretasiDayaPembeda = 'Sangat Baik';
        rekomendasi = 'Pertahankan dalam bank soal';
      } else if (dayaPembeda >= 0.3) {
        interpretasiDayaPembeda = 'Baik';
        rekomendasi = 'Layak digunakan kembali';
      } else if (dayaPembeda >= 0.2) {
        interpretasiDayaPembeda = 'Cukup';
        rekomendasi = 'Pertimbangkan revisi pengecoh';
      } else if (dayaPembeda >= 0) {
        interpretasiDayaPembeda = 'Jelek';
        rekomendasi = 'Perlu revisi redaksi/pengecoh';
      } else {
        interpretasiDayaPembeda = 'Negatif (Ditolak)';
        rekomendasi = 'Ganti atau perbaiki kunci soal';
      }
    }

    return {
      questionId: q.id,
      questionNumber: idx + 1,
      elemen: q.elemen,
      topic: q.topic,
      type: q.type,
      levelKognitif: q.levelKognitif,
      difficulty: q.difficulty,
      correctAnswerDisplay: formatCorrectAnswerDisplay(q),
      totalAttempts,
      correctCount,
      partialCount,
      incorrectCount,
      persentaseKetercapaian: pct,
      indeksKesukaran: pIndex,
      klasifikasiKesukaran,
      dayaPembeda,
      interpretasiDayaPembeda,
      rekomendasi,
    };
  });
}

export function shuffleQuestions(questions: Question[]): Question[] {
  const shuffleTier = (tier: Question[]) => {
    const arr = tier.map((q) => ({
      ...q,
      originalQuestionId: q.originalQuestionId ?? q.id,
    }));
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  };

  const mudah = shuffleTier(questions.filter((q) => q.difficulty === 'Mudah'));
  const sedang = shuffleTier(questions.filter((q) => q.difficulty === 'Sedang'));
  const sukar = shuffleTier(questions.filter((q) => q.difficulty === 'Sukar'));
  const other = shuffleTier(
    questions.filter((q) => q.difficulty !== 'Mudah' && q.difficulty !== 'Sedang' && q.difficulty !== 'Sukar')
  );

  return [...mudah, ...sedang, ...sukar, ...other];
}
