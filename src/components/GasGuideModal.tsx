import React, { useState } from 'react';
import { X, Copy, Check, FileSpreadsheet, Code2, Layers } from 'lucide-react';
import { GOOGLE_APPS_SCRIPT_TEMPLATE } from '../constants/config';

interface GasGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const GasGuideModal: React.FC<GasGuideModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<'arsitektur' | 'panduan'>('arsitektur');

  if (!isOpen) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(GOOGLE_APPS_SCRIPT_TEMPLATE);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
      <div className="bg-white rounded-2xl max-w-3xl w-full p-6 shadow-xl border border-slate-200 max-h-[92vh] flex flex-col">
        <div className="flex items-center justify-between pb-4 border-b border-slate-200 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700">
              <FileSpreadsheet className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold text-slate-900">
                Integrasi 1 Spreadsheet untuk Banyak Mapel
              </h3>
              <p className="text-xs text-slate-500">
                Arsitektur Google Apps Script untuk merekap nilai lintas mata pelajaran
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup panduan"
            className="p-2 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex border-b border-slate-200 pt-3 gap-5 text-xs font-bold shrink-0">
          <button
            type="button"
            onClick={() => setActiveTab('arsitektur')}
            className={`pb-2.5 border-b-2 transition-colors flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'arsitektur'
                ? 'border-emerald-700 text-emerald-700'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <Layers className="w-4 h-4" aria-hidden="true" />
            <span>Arsitektur Multi-Mapel</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('panduan')}
            className={`pb-2.5 border-b-2 transition-colors flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'panduan'
                ? 'border-emerald-700 text-emerald-700'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <Code2 className="w-4 h-4" aria-hidden="true" />
            <span>Panduan Pasang &amp; Skrip Lengkap</span>
          </button>
        </div>

        <div className="overflow-y-auto py-4 space-y-4 text-xs sm:text-sm text-slate-700 pr-1 flex-1">
          {activeTab === 'arsitektur' ? (
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-950 space-y-1.5">
                <h4 className="font-bold text-sm">1 File Google Spreadsheet untuk Semua Mata Pelajaran</h4>
                <p className="text-xs leading-relaxed text-emerald-900">
                  Satu URL Web App Google Apps Script dapat menerima kiriman nilai dari berbagai aplikasi ujian (PAI &amp; BP, Matematika, IPAS, Bahasa Indonesia, Pendidikan Pancasila) dan otomatis membuat tab sheet terpisah per mata pelajaran.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-2">
                  <span className="font-bold text-slate-900 block">1. Aplikasi Web Ujian</span>
                  <p className="text-slate-600 leading-relaxed">
                    Setiap aplikasi mengirim field <code className="font-mono text-emerald-700">mataPelajaran</code> beserta nilai dan identitas siswa.
                  </p>
                </div>
                <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-2">
                  <span className="font-bold text-slate-900 block">2. Google Apps Script</span>
                  <p className="text-slate-600 leading-relaxed">
                    Fungsi <code className="font-mono text-emerald-700">doPost</code> dan <code className="font-mono text-emerald-700">doGet</code> mengarahkan data ke tab sheet sesuai mapel.
                  </p>
                </div>
                <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-2">
                  <span className="font-bold text-slate-900 block">3. Tab Sheet Otomatis</span>
                  <p className="text-slate-600 leading-relaxed">
                    Terbentuk tab rapi seperti <code className="font-mono text-slate-800">PENDIDIKAN_AGAMA_ISLAM_BP</code> dengan header otomatis.
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <ol className="list-decimal list-inside space-y-1.5 text-xs text-slate-700 leading-relaxed">
                <li>Buka Google Spreadsheet baru, lalu klik menu <strong>Ekstensi &rarr; Apps Script</strong>.</li>
                <li>Hapus kode bawaan dan tempel skrip lengkap di bawah ini.</li>
                <li>Klik <strong>Terapkan &rarr; Deployment Baru</strong>, pilih jenis <strong>Aplikasi Web</strong>.</li>
                <li>Setel akses ke <strong>Siapa saja (Anyone)</strong>, salin URL Web App yang dihasilkan, lalu tempel di Pengaturan URL Spreadsheet pada Panel Guru.</li>
              </ol>

              <div className="relative">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="absolute top-2.5 right-2.5 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold cursor-pointer"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Tersalin' : 'Salin Skrip'}</span>
                </button>
                <pre className="p-4 rounded-xl bg-slate-900 text-slate-100 text-[11px] font-mono overflow-x-auto max-h-80 leading-relaxed">
                  {GOOGLE_APPS_SCRIPT_TEMPLATE}
                </pre>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
