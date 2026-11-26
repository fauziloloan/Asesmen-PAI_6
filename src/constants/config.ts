export const SCHOOL_CONFIG = {
  SEKOLAH: 'SD NEGERI 2 LOLOAN TIMUR',
  ALAMAT_SEKOLAH: 'Jembrana',
  KOTA: 'Jembrana',
  KELAS: 'VI',
  MATA_PELAJARAN: 'Pendidikan Agama Islam dan Budi Pekerti',
  MATERI: "Al-Qur'an, Aqidah, Akhlak, Fikih, dan Sejarah Kebudayaan Islam",
  GURU: 'Siti Humairoh, S.Pd',
  LABEL_NIP_GURU: 'NIPPPK',
  NIP_GURU: '199606212024212012',
  KEPALA_SEKOLAH: 'Drs. H. Ali Fauzi, M.Pd.I',
  NIP_KEPALA_SEKOLAH: '196612311989041006',
  KKTP: 75,
  EXAM_DURATION_SECONDS: 60 * 60, // 60 menit
  MAX_VIOLATIONS: 3,
  ADMIN_PASSWORD: 'GURUADMIN',
  GOOGLE_APPS_SCRIPT_URL:
    'https://script.google.com/macros/s/AKfycbxkOkeUaANRii6gaCj5vocUi3dDdZGDnppsmsFkmw1COxnxZbHedV63P9BbDbdrJoYZ0w/exec',
};

export const STORAGE_KEYS = {
  QUESTIONS: 'sd2_loloan_timur_pai_questions_v2',
  RESULTS: 'sd2_loloan_timur_pai_results_v1',
  ALLOW_REVIEW: 'sd2_loloan_timur_allow_review',
  STRICT_MODE: 'sd2_loloan_timur_strict_exam_mode',
  GAS_URL: 'sd2_loloan_timur_gas_url_v1',
  LIVE_SYNC: 'sd2_loloan_timur_live_sync',
  SYNC_CHANNEL: 'sd2_loloan_timur_exam_sync_channel',
};

export const MONTH_OPTIONS = [
  'Januari',
  'Februari',
  'Maret',
  'April',
  'Mei',
  'Juni',
  'Juli',
  'Agustus',
  'September',
  'Oktober',
  'November',
  'Desember',
];

export const GOOGLE_APPS_SCRIPT_TEMPLATE = `/**
 * SKRIP GOOGLE APPS SCRIPT UNTUK REKAP MULTI-MAPEL & MULTI-APLIKASI
 * DALAM 1 FILE GOOGLE SPREADSHEET (SEKOLAH DASAR - JEMBRANA)
 *
 * FITUR UNGGULAN:
 * 1. Mendukung berbagai Mata Pelajaran (PAI & BP, Matematika, IPAS, Bahasa Indonesia, dll.)
 * 2. Mendukung banyak Aplikasi Web yang mengarah ke 1 URL Spreadsheet yang sama.
 * 3. AUTO TAB-ROUTING: Data otomatis masuk ke Tab Sheet sesuai nama Mata Pelajaran.
 */

function doGet(e) {
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var targetSheetName = (e && e.parameter && (e.parameter.mataPelajaran || e.parameter.sheet))
      ? String(e.parameter.mataPelajaran || e.parameter.sheet).trim()
      : "";

    var sheetsToRead = [];
    if (targetSheetName && targetSheetName.toUpperCase() !== "ALL") {
      var s = ss.getSheetByName(targetSheetName);
      if (s) {
        sheetsToRead.push(s);
      } else {
        var all = ss.getSheets();
        for (var m = 0; m < all.length; m++) {
          if (all[m].getName().toUpperCase() === targetSheetName.toUpperCase()) {
            sheetsToRead.push(all[m]);
            break;
          }
        }
        if (sheetsToRead.length === 0) {
          sheetsToRead.push(ss.getActiveSheet());
        }
      }
    } else {
      sheetsToRead = ss.getSheets();
    }

    var allResults = [];
    for (var k = 0; k < sheetsToRead.length; k++) {
      var currentSheet = sheetsToRead[k];
      var sheetName = currentSheet.getName();
      var data = currentSheet.getDataRange().getValues();
      if (data.length <= 1) continue;

      var headers = data[0];
      for (var i = 1; i < data.length; i++) {
        var row = data[i];
        if (!row[1] && !row[0]) continue;

        var item = { _sheetSource: sheetName };
        for (var j = 0; j < headers.length; j++) {
          var headerKey = String(headers[j]).trim();
          item[headerKey] = row[j];
        }
        if (!item["Mata Pelajaran"] && !item["mataPelajaran"]) {
          item["Mata Pelajaran"] = sheetName;
        }
        allResults.push(item);
      }
    }

    return ContentService.createTextOutput(JSON.stringify({ success: true, data: allResults }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({ success: false, error: error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doPost(e) {
  try {
    var raw = e.postData ? e.postData.contents : "{}";
    var contents = JSON.parse(raw);
    var ss = SpreadsheetApp.getActiveSpreadsheet();

    var rawSubject = contents.mataPelajaran || contents.subject || "PENDIDIKAN AGAMA ISLAM & BP";
    var sheetName = String(rawSubject).trim().toUpperCase().replace(/[^A-Z0-9_]/g, "_");
    if (!sheetName) sheetName = "PENDIDIKAN_AGAMA_ISLAM_BP";

    var sheet = ss.getSheetByName(sheetName);
    if (!sheet) {
      sheet = ss.insertSheet(sheetName);
      var headerRow = [
        "Timestamp", "Nama", "Kelas", "Nomor Absen", "Tanggal Lahir",
        "Benar", "Salah", "Nilai", "Status", "Mata Pelajaran", "Sekolah"
      ];
      sheet.appendRow(headerRow);
      var headerRange = sheet.getRange(1, 1, 1, headerRow.length);
      headerRange.setFontWeight("bold");
      headerRange.setBackground("#1d4ed8");
      headerRange.setFontColor("#ffffff");
      headerRange.setHorizontalAlignment("center");
      sheet.setFrozenRows(1);
    }

    if (contents.action === "delete") {
      var data = sheet.getDataRange().getValues();
      var targetTimestamp = String(contents.timestamp || "").trim();
      var targetNama = String(contents.nama || contents.studentName || "").trim().toLowerCase();

      for (var i = data.length - 1; i >= 1; i--) {
        var rowTime = String(data[i][0]).trim();
        var rowName = String(data[i][1]).trim().toLowerCase();
        if ((targetTimestamp && rowTime === targetTimestamp) || (targetNama && rowName === targetNama)) {
          sheet.deleteRow(i + 1);
          return ContentService.createTextOutput(JSON.stringify({
            success: true,
            message: "Data siswa berhasil dihapus dari tab [" + sheetName + "]"
          })).setMimeType(ContentService.MimeType.JSON);
        }
      }
      return ContentService.createTextOutput(JSON.stringify({
        success: false,
        message: "Data tidak ditemukan di tab " + sheetName
      })).setMimeType(ContentService.MimeType.JSON);
    }

    if (contents.action === "clearAll" || contents.action === "deleteAll") {
      if (contents.allSheets === true) {
        var allSheets = ss.getSheets();
        for (var sIdx = 0; sIdx < allSheets.length; sIdx++) {
          var s = allSheets[sIdx];
          var lRow = s.getLastRow();
          if (lRow > 1) s.deleteRows(2, lRow - 1);
        }
        return ContentService.createTextOutput(JSON.stringify({
          success: true,
          message: "Seluruh data siswa di SEMUA tab mata pelajaran berhasil dihapus."
        })).setMimeType(ContentService.MimeType.JSON);
      } else {
        var lastRow = sheet.getLastRow();
        if (lastRow > 1) sheet.deleteRows(2, lastRow - 1);
        return ContentService.createTextOutput(JSON.stringify({
          success: true,
          message: "Seluruh data siswa pada tab [" + sheetName + "] berhasil dihapus."
        })).setMimeType(ContentService.MimeType.JSON);
      }
    }

    var timestamp = contents.timestamp || Utilities.formatDate(new Date(), "GMT+8", "dd/MM/yyyy HH:mm:ss");
    var nama = contents.studentName || contents.nama || "";
    var kelas = contents.className || contents.kelas || "VI";
    var noAbsen = contents.absenNumber || contents.noAbsen || "";
    var tglLahir = contents.birthDate || contents.tglLahir || "";
    var benar = contents.correctCount !== undefined ? contents.correctCount : (contents.benar || 0);
    var salah = contents.incorrectCount !== undefined ? contents.incorrectCount : (contents.salah || 0);
    var nilai = contents.score !== undefined ? contents.score : (contents.nilai || 0);
    var status = contents.status || (Number(nilai) >= 75 ? "Lulus" : "Belum Lulus");
    var mapel = contents.mataPelajaran || "Pendidikan Agama Islam & BP";
    var sekolah = contents.sekolah || "SD NEGERI 2 LOLOAN TIMUR";

    sheet.appendRow([timestamp, nama, kelas, noAbsen, tglLahir, benar, salah, nilai, status, mapel, sekolah]);

    return ContentService.createTextOutput(JSON.stringify({
      success: true,
      message: "Nilai berhasil disimpan ke Google Spreadsheet tab [" + sheetName + "]"
    })).setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({
      success: false,
      error: error.toString()
    })).setMimeType(ContentService.MimeType.JSON);
  }
}`;
