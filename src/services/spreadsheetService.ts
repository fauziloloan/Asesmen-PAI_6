import { SCHOOL_CONFIG, STORAGE_KEYS } from '../constants/config';
import { ExamResult } from '../types/exam';

function broadcastSync(type: 'NEW_SUBMISSION' | 'DATA_DELETED' | 'DATA_CLEARED', payload?: Record<string, unknown>) {
  if (typeof window === 'undefined') return;
  try {
    if ('BroadcastChannel' in window) {
      const channel = new BroadcastChannel(STORAGE_KEYS.SYNC_CHANNEL);
      channel.postMessage({ type, ...payload });
      channel.close();
    }
  } catch {
    // Ignore BroadcastChannel errors in restricted contexts
  }
}

export function getGasUrl(): string {
  try {
    const custom = localStorage.getItem(STORAGE_KEYS.GAS_URL);
    if (custom && custom.trim().startsWith('http')) {
      return custom.trim();
    }
  } catch {
    // ignore
  }
  return SCHOOL_CONFIG.GOOGLE_APPS_SCRIPT_URL;
}

export function setGasUrl(url: string): void {
  try {
    const trimmed = url.trim();
    if (!trimmed) {
      localStorage.removeItem(STORAGE_KEYS.GAS_URL);
    } else {
      localStorage.setItem(STORAGE_KEYS.GAS_URL, trimmed);
    }
  } catch {
    // ignore
  }
}

export function getLocalExamResults(): ExamResult[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.RESULTS);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveLocalExamResults(results: ExamResult[]): void {
  try {
    localStorage.setItem(STORAGE_KEYS.RESULTS, JSON.stringify(results));
  } catch {
    // ignore quota errors
  }
}

function normalizeRemoteRow(row: Record<string, unknown>, idx: number): ExamResult {
  const nilai = Number(row['Nilai'] ?? row['nilai'] ?? row['score'] ?? 0);
  const statusRaw = String(row['Status'] ?? row['status'] ?? '');
  const status = statusRaw || (nilai >= SCHOOL_CONFIG.KKTP ? 'Lulus' : 'Belum Lulus');

  return {
    id: String(row['id'] ?? `gs-${idx}-${row['Timestamp'] ?? Date.now()}`),
    timestamp: String(row['Timestamp'] ?? row['timestamp'] ?? '-'),
    nama: String(row['Nama'] ?? row['nama'] ?? row['studentName'] ?? 'Tanpa Nama'),
    kelas: String(row['Kelas'] ?? row['kelas'] ?? SCHOOL_CONFIG.KELAS),
    noAbsen: String(row['Nomor Absen'] ?? row['noAbsen'] ?? row['absenNumber'] ?? '-'),
    tglLahir: String(row['Tanggal Lahir'] ?? row['tglLahir'] ?? row['birthDate'] ?? '-'),
    benar: Number(row['Benar'] ?? row['benar'] ?? row['correctCount'] ?? 0),
    salah: Number(row['Salah'] ?? row['salah'] ?? row['incorrectCount'] ?? 0),
    nilai,
    status,
    mataPelajaran: String(row['Mata Pelajaran'] ?? row['mataPelajaran'] ?? row['_sheetSource'] ?? SCHOOL_CONFIG.MATA_PELAJARAN),
    sekolah: String(row['Sekolah'] ?? row['sekolah'] ?? SCHOOL_CONFIG.SEKOLAH),
  };
}

export async function submitExamResult(result: ExamResult): Promise<{ remoteSynced: boolean; message?: string }> {
  const local = getLocalExamResults();
  const updated = [result, ...local.filter((r) => r.id !== result.id)];
  saveLocalExamResults(updated);

  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('sd2_exam_submitted', { detail: result }));
  }
  broadcastSync('NEW_SUBMISSION', { studentName: result.nama });

  const gasUrl = getGasUrl();
  if (!gasUrl) {
    return { remoteSynced: false, message: 'URL Google Apps Script belum dikonfigurasi.' };
  }

  try {
    const payload = {
      timestamp: result.timestamp,
      studentName: result.nama,
      nama: result.nama,
      className: result.kelas,
      kelas: result.kelas,
      absenNumber: result.noAbsen,
      noAbsen: result.noAbsen,
      birthDate: result.tglLahir,
      tglLahir: result.tglLahir,
      correctCount: result.benar,
      benar: result.benar,
      incorrectCount: result.salah,
      salah: result.salah,
      score: result.nilai,
      nilai: result.nilai,
      status: result.status,
      mataPelajaran: result.mataPelajaran || SCHOOL_CONFIG.MATA_PELAJARAN,
      sekolah: result.sekolah || SCHOOL_CONFIG.SEKOLAH,
    };

    await fetch(gasUrl, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload),
    });

    return { remoteSynced: true };
  } catch (err) {
    console.warn('Gagal sinkronisasi hasil ke Google Spreadsheet:', err);
    return { remoteSynced: false, message: 'Tersimpan lokal, gagal menghubungi Google Spreadsheet.' };
  }
}

export async function fetchExamResults(): Promise<{ results: ExamResult[]; source: 'remote' | 'local' }> {
  const local = getLocalExamResults();
  const gasUrl = getGasUrl();

  if (!gasUrl) {
    return { results: local, source: 'local' };
  }

  try {
    const url = `${gasUrl}${gasUrl.includes('?') ? '&' : '?'}mataPelajaran=ALL&t=${Date.now()}`;
    const res = await fetch(url, { method: 'GET' });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const json = await res.json();
    if (json && json.success && Array.isArray(json.data)) {
      const remoteRows: ExamResult[] = json.data.map((row: Record<string, unknown>, idx: number) =>
        normalizeRemoteRow(row, idx)
      );
      // Merge local detailed metadata (itemResponses, violationLogs) if matching nama + timestamp
      const merged = remoteRows.map((remote) => {
        const localMatch = local.find(
          (l) =>
            l.nama.trim().toLowerCase() === remote.nama.trim().toLowerCase() &&
            (l.timestamp === remote.timestamp || l.noAbsen === remote.noAbsen)
        );
        return localMatch ? { ...remote, ...localMatch, nilai: remote.nilai, status: remote.status } : remote;
      });
      // Also include any local results not yet reflected remotely
      const extraLocal = local.filter(
        (l) =>
          !merged.some(
            (m) =>
              m.nama.trim().toLowerCase() === l.nama.trim().toLowerCase() &&
              (m.timestamp === l.timestamp || m.noAbsen === l.noAbsen)
          )
      );
      return { results: [...extraLocal, ...merged], source: 'remote' };
    }
    throw new Error('Format respon tidak valid');
  } catch {
    return { results: local, source: 'local' };
  }
}

export async function deleteExamResult(
  timestamp: string,
  nama: string,
  mataPelajaran?: string
): Promise<void> {
  const local = getLocalExamResults();
  const filtered = local.filter((r) => !(r.timestamp === timestamp && r.nama === nama));
  saveLocalExamResults(filtered);
  broadcastSync('DATA_DELETED', { nama });

  const gasUrl = getGasUrl();
  if (!gasUrl) return;

  try {
    await fetch(gasUrl, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({
        action: 'delete',
        timestamp,
        nama,
        studentName: nama,
        mataPelajaran: mataPelajaran || SCHOOL_CONFIG.MATA_PELAJARAN,
      }),
    });
  } catch {
    // ignore remote errors
  }
}

export async function clearAllExamResults(
  mataPelajaran?: string,
  allSheets = false
): Promise<{ message: string }> {
  const local = getLocalExamResults();
  if (allSheets || !mataPelajaran) {
    saveLocalExamResults([]);
  } else {
    const filtered = local.filter(
      (r) => (r.mataPelajaran || SCHOOL_CONFIG.MATA_PELAJARAN).toUpperCase() !== mataPelajaran.toUpperCase()
    );
    saveLocalExamResults(filtered);
  }
  broadcastSync('DATA_CLEARED');

  const gasUrl = getGasUrl();
  if (!gasUrl) {
    return { message: 'Data lokal berhasil dikosongkan.' };
  }

  try {
    await fetch(gasUrl, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({
        action: 'clearAll',
        mataPelajaran: mataPelajaran || SCHOOL_CONFIG.MATA_PELAJARAN,
        allSheets,
      }),
    });
    return { message: 'Perintah hapus seluruh data telah dikirim ke Google Spreadsheet.' };
  } catch {
    return { message: 'Data lokal dikosongkan, namun sinkronisasi ke Spreadsheet gagal.' };
  }
}
