// =========================================================================
// SISTEMATIKA & HISTORI PENOMORAN SURAT RESMI PRAJA 21 (TAHUN 2026)
// Mengacu pada dokumen resmi: assets/dokumen/Sistematika_Penomoran_PRAJA_21.pdf
// =========================================================================

const PRAJA_KODE_SURAT = [
  { kode: "PS", nama: "Permohonan Sponsorship", kategori: "Permohonan" },
  { kode: "PA", nama: "Permohonan Peminjaman Alat", kategori: "Permohonan" },
  { kode: "PT", nama: "Permohonan Peminjaman Tempat", kategori: "Permohonan" },
  { kode: "PD", nama: "Permohonan Donatur", kategori: "Permohonan" },
  { kode: "PIK", nama: "Permohonan Ijin Kegiatan", kategori: "Permohonan" },
  { kode: "PP", nama: "Permohonan Pembicara / Moderator", kategori: "Permohonan" },
  { kode: "Pm", nama: "Pemberitahuan / Pengumuman", kategori: "Umum" },
  { kode: "Del", nama: "Delegasi", kategori: "Umum" },
  { kode: "U", nama: "Undangan", kategori: "Umum" },
  { kode: "Per", nama: "Peringatan", kategori: "Khusus" },
  { kode: "MO", nama: "MEMO", kategori: "Internal" },
  { kode: "Ism", nama: "Istimewa", kategori: "Khusus" },
  { kode: "SI", nama: "Somasi", kategori: "Khusus" },
  { kode: "Nov", nama: "Nota / Invoice", kategori: "Keuangan" }
];

const PRAJA_KODE_DIVISI = [
  { kode: "", nama: "PRAJA 21 (Umum / Tanpa Kode Divisi)", logo: "", labelKop: "" },
  { kode: "PRESIDIUM", nama: "Presidium (Ketua & Wakil Ketua)", logo: "assets/logo/logo-presidium.jpg", labelKop: "PRESIDIUM PRAJA 21", pakaiKodeDivisi: false },
  { kode: "Kt", nama: "Ketua (Kt)", logo: "assets/logo/logo-presidium.jpg", labelKop: "KETUA PRAJA 21", pakaiKodeDivisi: true },
  { kode: "Wkt", nama: "Wakil Ketua (Wkt)", logo: "assets/logo/logo-presidium.jpg", labelKop: "WAKIL KETUA PRAJA 21", pakaiKodeDivisi: true },
  { kode: "Se", nama: "Sekretaris (Se)", logo: "assets/logo/logo-sekretaris.jpg", labelKop: "SEKRETARIAT PRAJA 21", pakaiKodeDivisi: true },
  { kode: "Br", nama: "Bendahara (Br)", logo: "assets/logo/logo-bendahara.jpg", labelKop: "BENDAHARA PRAJA 21", pakaiKodeDivisi: true },
  { kode: "He", nama: "Hubungan Masyarakat & Eksternal (He)", logo: "assets/logo/logo-humas.jpg", labelKop: "DIVISI HUMAS & EKSTERNAL", pakaiKodeDivisi: true },
  { kode: "Psm", nama: "Pengembangan Sumber Daya Manusia (Psm)", logo: "assets/logo/logo-psdm.jpg", labelKop: "DIVISI PSDM PRAJA 21", pakaiKodeDivisi: true },
  { kode: "Pr", nama: "Perlengkapan (Pr)", logo: "assets/logo/logo-perlengkapan.jpg", labelKop: "DIVISI PERLENGKAPAN", pakaiKodeDivisi: true },
  { kode: "Medfo", nama: "Media dan Informasi (Medfo)", logo: "assets/logo/logo-medinfo.jpg", labelKop: "DIVISI MEDIA & INFORMASI", pakaiKodeDivisi: true }
];

const ROMAWI_BULAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"];

// Histori resmi surat PRAJA 21 Tahun 2026 (001 s.d. 012)
// Mei (1), Juni (1), Juli (1), Agustus (1 rapat + 1 pengumuman), Sept (2), Okt (2), Nov (2), Des (1)
const PRAJA_HISTORI_DEFAULT_2026 = [
  {
    urut: 1,
    nomor: "001/U/PRAJA21/V/2026",
    tanggal: "2026-05",
    bulanLabel: "Mei 2026",
    kode: "U",
    divisi: "Presidium",
    perihal: "Undangan Rapat Rutin Bulan Mei 2026",
    tujuan: "Seluruh Anggota PRAJA 21",
    bawaan: true
  },
  {
    urut: 2,
    nomor: "002/U/PRAJA21/VI/2026",
    tanggal: "2026-06",
    bulanLabel: "Juni 2026",
    kode: "U",
    divisi: "Presidium",
    perihal: "Undangan Rapat Rutin Bulan Juni 2026",
    tujuan: "Seluruh Anggota PRAJA 21",
    bawaan: true
  },
  {
    urut: 3,
    nomor: "003/U/PRAJA21/VII/2026",
    tanggal: "2026-07",
    bulanLabel: "Juli 2026",
    kode: "U",
    divisi: "Presidium",
    perihal: "Undangan Rapat Rutin Bulan Juli 2026",
    tujuan: "Seluruh Anggota PRAJA 21",
    bawaan: true
  },
  {
    urut: 4,
    nomor: "004/U/PRAJA21/VIII/2026",
    tanggal: "2026-08-08",
    bulanLabel: "Agustus 2026",
    kode: "U",
    divisi: "Presidium",
    perihal: "Undangan Rapat Rutin (8 Agustus 2026)",
    tujuan: "Seluruh Anggota PRAJA 21",
    bawaan: true
  },
  {
    urut: 5,
    nomor: "005/Pm/PRAJA21/VIII/2026",
    tanggal: "2026-08-16",
    bulanLabel: "Agustus 2026",
    kode: "Pm",
    divisi: "Presidium",
    perihal: "Pengumuman Acara Tuguran & Doa Bersama (16 Agustus 2026)",
    tujuan: "Warga RT 02 RW 01 & Anggota PRAJA 21",
    bawaan: true
  },
  {
    urut: 6,
    nomor: "006/U/PRAJA21/IX/2026",
    tanggal: "2026-09",
    bulanLabel: "September 2026",
    kode: "U",
    divisi: "Presidium",
    perihal: "Undangan Rapat Rutin September 2026 (Ke-1)",
    tujuan: "Seluruh Anggota PRAJA 21",
    bawaan: true
  },
  {
    urut: 7,
    nomor: "007/U/PRAJA21/IX/2026",
    tanggal: "2026-09",
    bulanLabel: "September 2026",
    kode: "U",
    divisi: "Presidium",
    perihal: "Undangan Rapat Rutin September 2026 (Ke-2)",
    tujuan: "Seluruh Anggota PRAJA 21",
    bawaan: true
  },
  {
    urut: 8,
    nomor: "008/U/PRAJA21/X/2026",
    tanggal: "2026-10",
    bulanLabel: "Oktober 2026",
    kode: "U",
    divisi: "Presidium",
    perihal: "Undangan Rapat Rutin Oktober 2026 (Ke-1)",
    tujuan: "Seluruh Anggota PRAJA 21",
    bawaan: true
  },
  {
    urut: 9,
    nomor: "009/U/PRAJA21/X/2026",
    tanggal: "2026-10",
    bulanLabel: "Oktober 2026",
    kode: "U",
    divisi: "Presidium",
    perihal: "Undangan Rapat Rutin Oktober 2026 (Ke-2)",
    tujuan: "Seluruh Anggota PRAJA 21",
    bawaan: true
  },
  {
    urut: 10,
    nomor: "010/U/PRAJA21/XI/2026",
    tanggal: "2026-11",
    bulanLabel: "November 2026",
    kode: "U",
    divisi: "Presidium",
    perihal: "Undangan Rapat Rutin November 2026 (Ke-1)",
    tujuan: "Seluruh Anggota PRAJA 21",
    bawaan: true
  },
  {
    urut: 11,
    nomor: "011/U/PRAJA21/XI/2026",
    tanggal: "2026-11",
    bulanLabel: "November 2026",
    kode: "U",
    divisi: "Presidium",
    perihal: "Undangan Rapat Rutin November 2026 (Ke-2)",
    tujuan: "Seluruh Anggota PRAJA 21",
    bawaan: true
  },
  {
    urut: 12,
    nomor: "012/U/PRAJA21/XII/2026",
    tanggal: "2026-12",
    bulanLabel: "Desember 2026",
    kode: "U",
    divisi: "Presidium",
    perihal: "Undangan Rapat Rutin Bulan Desember 2026",
    tujuan: "Seluruh Anggota PRAJA 21",
    bawaan: true
  }
];

const PRAJA_STORAGE_KEY = "praja21_histori_surat_2026";

function prajaGetCustomHistori() {
  try {
    const raw = localStorage.getItem(PRAJA_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    return [];
  }
}

function prajaGetAllHistori() {
  return [...PRAJA_HISTORI_DEFAULT_2026, ...prajaGetCustomHistori()].sort(
    (a, b) => Number(a.urut) - Number(b.urut)
  );
}

function prajaGetNextUrut() {
  const all = prajaGetAllHistori();
  if (all.length === 0) return 1;
  const maxUrut = all.reduce((m, item) => Math.max(m, Number(item.urut) || 0), 12);
  return Math.max(13, maxUrut + 1);
}

function prajaFormatUrut(num) {
  return String(num).padStart(3, "0");
}

function prajaGetBulanRomawi(dateStr) {
  if (!dateStr) {
    const now = new Date();
    return { romawi: ROMAWI_BULAN[now.getMonth()], tahun: now.getFullYear() };
  }
  const parts = String(dateStr).split("-");
  const y = Number(parts[0]) || 2026;
  const m = Number(parts[1]) || 12;
  return { romawi: ROMAWI_BULAN[Math.max(0, Math.min(11, m - 1))], tahun: y };
}

function prajaBuildNomorSurat({ urut, kodeSurat, kodeDivisi = "", mode = "praja", namaPanitia = "", tanggal = "" }) {
  const numStr = prajaFormatUrut(urut || prajaGetNextUrut());
  const { romawi, tahun } = prajaGetBulanRomawi(tanggal);
  const ks = kodeSurat || "U";

  if (mode === "panitia" && namaPanitia && namaPanitia.trim()) {
    const clean = namaPanitia.trim().replace(/\s+/g, "");
    return `${numStr}/${ks}/${clean}/${romawi}/${tahun}`;
  }

  const divObj = PRAJA_KODE_DIVISI.find((d) => d.kode === kodeDivisi);
  const useDivCode = divObj && divObj.pakaiKodeDivisi && kodeDivisi;
  if (useDivCode) {
    return `${numStr}/${ks}/${kodeDivisi}/PRAJA21/${romawi}/${tahun}`;
  }

  return `${numStr}/${ks}/PRAJA21/${romawi}/${tahun}`;
}

function prajaAddHistoriEntry(entry) {
  const custom = prajaGetCustomHistori();
  const urut = Number(entry.urut) || prajaGetNextUrut();
  const newItem = {
    urut,
    nomor: entry.nomor,
    tanggal: entry.tanggal || new Date().toISOString().slice(0, 10),
    bulanLabel: entry.bulanLabel || "",
    kode: entry.kode || "U",
    divisi: entry.divisi || "PRAJA 21",
    perihal: entry.perihal || "-",
    tujuan: entry.tujuan || "-",
    bawaan: false
  };
  custom.push(newItem);
  try {
    localStorage.setItem(PRAJA_STORAGE_KEY, JSON.stringify(custom));
  } catch (e) {}
  return newItem;
}

function prajaDeleteCustomHistori(urut) {
  const custom = prajaGetCustomHistori().filter((item) => Number(item.urut) !== Number(urut));
  try {
    localStorage.setItem(PRAJA_STORAGE_KEY, JSON.stringify(custom));
  } catch (e) {}
}
