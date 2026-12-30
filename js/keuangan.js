// =========================================================================
// DATA LAPORAN KEUANGAN PRAJA 21 (PERIODE MEI - DESEMBER 2026)
// Cara update dari Acode (Android):
// Tambahkan atau ubah baris di dalam `transaksiKeuangan` di bawah ini.
// Tipe: "masuk" atau "keluar" | Format bulan: "YYYY-MM"
// =========================================================================
const namaBulan = {
  "2026-05": "Mei 2026",
  "2026-06": "Juni 2026",
  "2026-07": "Juli 2026",
  "2026-08": "Agustus 2026",
  "2026-09": "September 2026",
  "2026-10": "Oktober 2026",
  "2026-11": "November 2026",
  "2026-12": "Desember 2026"
};

const transaksiKeuangan = [
  {
    "tanggal": "2026-05-01",
    "bulan": "2026-05",
    "keterangan": "Sisa Kas Periode Sebelumnya",
    "kategori": "Saldo Awal",
    "tipe": "masuk",
    "nominal": 700000
  },
  {
    "tanggal": "2026-05-17",
    "bulan": "2026-05",
    "keterangan": "Jimpitan Harian (17 Mei 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 21500
  },
  {
    "tanggal": "2026-05-18",
    "bulan": "2026-05",
    "keterangan": "Jimpitan Harian (18 Mei 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 20000
  },
  {
    "tanggal": "2026-05-19",
    "bulan": "2026-05",
    "keterangan": "Jimpitan Harian (19 Mei 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 16500
  },
  {
    "tanggal": "2026-05-20",
    "bulan": "2026-05",
    "keterangan": "Jimpitan Harian (20 Mei 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 18000
  },
  {
    "tanggal": "2026-05-21",
    "bulan": "2026-05",
    "keterangan": "Jimpitan Harian (21 Mei 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 16500
  },
  {
    "tanggal": "2026-05-22",
    "bulan": "2026-05",
    "keterangan": "Jimpitan Harian (22 Mei 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 17500
  },
  {
    "tanggal": "2026-05-23",
    "bulan": "2026-05",
    "keterangan": "Jimpitan Harian (23 Mei 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 20500
  },
  {
    "tanggal": "2026-05-24",
    "bulan": "2026-05",
    "keterangan": "Jimpitan Harian (24 Mei 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 18500
  },
  {
    "tanggal": "2026-05-25",
    "bulan": "2026-05",
    "keterangan": "Jimpitan Harian (25 Mei 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 23000
  },
  {
    "tanggal": "2026-05-26",
    "bulan": "2026-05",
    "keterangan": "Jimpitan Harian (26 Mei 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 17000
  },
  {
    "tanggal": "2026-05-27",
    "bulan": "2026-05",
    "keterangan": "Jimpitan Harian (27 Mei 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 30500
  },
  {
    "tanggal": "2026-05-28",
    "bulan": "2026-05",
    "keterangan": "Jimpitan Harian (28 Mei 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 21000
  },
  {
    "tanggal": "2026-05-29",
    "bulan": "2026-05",
    "keterangan": "Jimpitan Harian (29 Mei 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 16000
  },
  {
    "tanggal": "2026-05-30",
    "bulan": "2026-05",
    "keterangan": "Jimpitan Harian (30 Mei 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 21500
  },
  {
    "tanggal": "2026-06-01",
    "bulan": "2026-06",
    "keterangan": "Jimpitan Harian (1 Juni 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 17500
  },
  {
    "tanggal": "2026-06-02",
    "bulan": "2026-06",
    "keterangan": "Jimpitan Harian (2 Juni 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 18000
  },
  {
    "tanggal": "2026-06-03",
    "bulan": "2026-06",
    "keterangan": "Jimpitan Harian (3 Juni 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 19000
  },
  {
    "tanggal": "2026-06-04",
    "bulan": "2026-06",
    "keterangan": "Jimpitan Harian (4 Juni 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 16500
  },
  {
    "tanggal": "2026-06-05",
    "bulan": "2026-06",
    "keterangan": "Jimpitan Harian (5 Juni 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 20500
  },
  {
    "tanggal": "2026-06-06",
    "bulan": "2026-06",
    "keterangan": "Jimpitan Harian (6 Juni 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 19500
  },
  {
    "tanggal": "2026-06-07",
    "bulan": "2026-06",
    "keterangan": "Jimpitan Harian (7 Juni 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 19000
  },
  {
    "tanggal": "2026-06-08",
    "bulan": "2026-06",
    "keterangan": "Jimpitan Harian (8 Juni 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 19500
  },
  {
    "tanggal": "2026-06-09",
    "bulan": "2026-06",
    "keterangan": "Jimpitan Harian (9 Juni 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 34000
  },
  {
    "tanggal": "2026-06-10",
    "bulan": "2026-06",
    "keterangan": "Jimpitan Harian (10 Juni 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 18500
  },
  {
    "tanggal": "2026-06-11",
    "bulan": "2026-06",
    "keterangan": "Jimpitan Harian (11 Juni 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 18000
  },
  {
    "tanggal": "2026-06-12",
    "bulan": "2026-06",
    "keterangan": "Jimpitan Harian (12 Juni 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 18000
  },
  {
    "tanggal": "2026-06-13",
    "bulan": "2026-06",
    "keterangan": "Jimpitan Harian (13 Juni 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 17000
  },
  {
    "tanggal": "2026-06-14",
    "bulan": "2026-06",
    "keterangan": "Jimpitan Harian (14 Juni 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 18500
  },
  {
    "tanggal": "2026-06-15",
    "bulan": "2026-06",
    "keterangan": "Jimpitan Harian (15 Juni 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 20500
  },
  {
    "tanggal": "2026-06-16",
    "bulan": "2026-06",
    "keterangan": "Jimpitan Harian (16 Juni 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 17500
  },
  {
    "tanggal": "2026-06-17",
    "bulan": "2026-06",
    "keterangan": "Jimpitan Harian (17 Juni 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 22500
  },
  {
    "tanggal": "2026-06-18",
    "bulan": "2026-06",
    "keterangan": "Jimpitan Harian (18 Juni 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 19000
  },
  {
    "tanggal": "2026-06-19",
    "bulan": "2026-06",
    "keterangan": "Jimpitan Harian (19 Juni 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 15500
  },
  {
    "tanggal": "2026-06-20",
    "bulan": "2026-06",
    "keterangan": "Jimpitan Harian (20 Juni 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 19000
  },
  {
    "tanggal": "2026-06-21",
    "bulan": "2026-06",
    "keterangan": "Jimpitan Harian (21 Juni 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 19500
  },
  {
    "tanggal": "2026-06-22",
    "bulan": "2026-06",
    "keterangan": "Jimpitan Harian (22 Juni 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 19500
  },
  {
    "tanggal": "2026-06-23",
    "bulan": "2026-06",
    "keterangan": "Jimpitan Harian (23 Juni 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 19500
  },
  {
    "tanggal": "2026-06-24",
    "bulan": "2026-06",
    "keterangan": "Jimpitan Harian (24 Juni 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 18000
  },
  {
    "tanggal": "2026-06-25",
    "bulan": "2026-06",
    "keterangan": "Jimpitan Harian (25 Juni 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 20000
  },
  {
    "tanggal": "2026-06-26",
    "bulan": "2026-06",
    "keterangan": "Jimpitan Harian (26 Juni 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 35500
  },
  {
    "tanggal": "2026-06-27",
    "bulan": "2026-06",
    "keterangan": "Jimpitan Harian (27 Juni 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 21500
  },
  {
    "tanggal": "2026-06-28",
    "bulan": "2026-06",
    "keterangan": "Jimpitan Harian (28 Juni 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 20000
  },
  {
    "tanggal": "2026-06-29",
    "bulan": "2026-06",
    "keterangan": "Jimpitan Harian (29 Juni 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 19000
  },
  {
    "tanggal": "2026-06-30",
    "bulan": "2026-06",
    "keterangan": "Jimpitan Harian (30 Juni 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 17500
  },
  {
    "tanggal": "2026-07-01",
    "bulan": "2026-07",
    "keterangan": "Jimpitan Harian (1 Juli 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 17500
  },
  {
    "tanggal": "2026-07-02",
    "bulan": "2026-07",
    "keterangan": "Jimpitan Harian (2 Juli 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 16500
  },
  {
    "tanggal": "2026-07-03",
    "bulan": "2026-07",
    "keterangan": "Jimpitan Harian (3 Juli 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 18000
  },
  {
    "tanggal": "2026-07-04",
    "bulan": "2026-07",
    "keterangan": "Jimpitan Harian (4 Juli 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 19000
  },
  {
    "tanggal": "2026-07-05",
    "bulan": "2026-07",
    "keterangan": "Jimpitan Harian (5 Juli 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 25000
  },
  {
    "tanggal": "2026-07-06",
    "bulan": "2026-07",
    "keterangan": "Jimpitan Harian (6 Juli 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 17500
  },
  {
    "tanggal": "2026-07-07",
    "bulan": "2026-07",
    "keterangan": "Jimpitan Harian (7 Juli 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 17000
  },
  {
    "tanggal": "2026-07-08",
    "bulan": "2026-07",
    "keterangan": "Jimpitan Harian (8 Juli 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 15500
  },
  {
    "tanggal": "2026-07-09",
    "bulan": "2026-07",
    "keterangan": "Jimpitan Harian (9 Juli 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 19500
  },
  {
    "tanggal": "2026-07-10",
    "bulan": "2026-07",
    "keterangan": "Jimpitan Harian (10 Juli 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 17000
  },
  {
    "tanggal": "2026-07-11",
    "bulan": "2026-07",
    "keterangan": "Jimpitan Harian (11 Juli 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 19000
  },
  {
    "tanggal": "2026-07-12",
    "bulan": "2026-07",
    "keterangan": "Jimpitan Harian (12 Juli 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 16000
  },
  {
    "tanggal": "2026-07-13",
    "bulan": "2026-07",
    "keterangan": "Jimpitan Harian (13 Juli 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 25500
  },
  {
    "tanggal": "2026-07-14",
    "bulan": "2026-07",
    "keterangan": "Jimpitan Harian (14 Juli 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 18000
  },
  {
    "tanggal": "2026-07-15",
    "bulan": "2026-07",
    "keterangan": "Jimpitan Harian (15 Juli 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 16000
  },
  {
    "tanggal": "2026-07-16",
    "bulan": "2026-07",
    "keterangan": "Jimpitan Harian (16 Juli 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 19000
  },
  {
    "tanggal": "2026-07-17",
    "bulan": "2026-07",
    "keterangan": "Jimpitan Harian (17 Juli 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 15000
  },
  {
    "tanggal": "2026-07-18",
    "bulan": "2026-07",
    "keterangan": "Jimpitan Harian (18 Juli 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 21500
  },
  {
    "tanggal": "2026-07-19",
    "bulan": "2026-07",
    "keterangan": "Jimpitan Harian (19 Juli 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 20000
  },
  {
    "tanggal": "2026-07-20",
    "bulan": "2026-07",
    "keterangan": "Jimpitan Harian (20 Juli 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 16000
  },
  {
    "tanggal": "2026-07-21",
    "bulan": "2026-07",
    "keterangan": "Jimpitan Harian (21 Juli 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 19000
  },
  {
    "tanggal": "2026-07-22",
    "bulan": "2026-07",
    "keterangan": "Jimpitan Harian (22 Juli 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 18000
  },
  {
    "tanggal": "2026-07-23",
    "bulan": "2026-07",
    "keterangan": "Jimpitan Harian (23 Juli 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 19000
  },
  {
    "tanggal": "2026-07-24",
    "bulan": "2026-07",
    "keterangan": "Jimpitan Harian (24 Juli 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 16000
  },
  {
    "tanggal": "2026-07-25",
    "bulan": "2026-07",
    "keterangan": "Jimpitan Harian (25 Juli 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 29000
  },
  {
    "tanggal": "2026-07-26",
    "bulan": "2026-07",
    "keterangan": "Jimpitan Harian (26 Juli 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 17500
  },
  {
    "tanggal": "2026-07-27",
    "bulan": "2026-07",
    "keterangan": "Jimpitan Harian (27 Juli 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 21500
  },
  {
    "tanggal": "2026-07-28",
    "bulan": "2026-07",
    "keterangan": "Jimpitan Harian (28 Juli 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 17500
  },
  {
    "tanggal": "2026-07-29",
    "bulan": "2026-07",
    "keterangan": "Jimpitan Harian (29 Juli 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 20500
  },
  {
    "tanggal": "2026-07-30",
    "bulan": "2026-07",
    "keterangan": "Jimpitan Harian (30 Juli 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 16500
  },
  {
    "tanggal": "2026-07-31",
    "bulan": "2026-07",
    "keterangan": "Jimpitan Harian (31 Juli 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 24000
  },
  {
    "tanggal": "2026-08-01",
    "bulan": "2026-08",
    "keterangan": "Jimpitan Harian (1 Agustus 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 20500
  },
  {
    "tanggal": "2026-08-02",
    "bulan": "2026-08",
    "keterangan": "Jimpitan Harian (2 Agustus 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 23500
  },
  {
    "tanggal": "2026-08-03",
    "bulan": "2026-08",
    "keterangan": "Jimpitan Harian (3 Agustus 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 23000
  },
  {
    "tanggal": "2026-08-04",
    "bulan": "2026-08",
    "keterangan": "Jimpitan Harian (4 Agustus 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 17000
  },
  {
    "tanggal": "2026-08-05",
    "bulan": "2026-08",
    "keterangan": "Jimpitan Harian (5 Agustus 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 18500
  },
  {
    "tanggal": "2026-08-06",
    "bulan": "2026-08",
    "keterangan": "Jimpitan Harian (6 Agustus 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 16000
  },
  {
    "tanggal": "2026-08-07",
    "bulan": "2026-08",
    "keterangan": "Jimpitan Harian (7 Agustus 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 19500
  },
  {
    "tanggal": "2026-08-08",
    "bulan": "2026-08",
    "keterangan": "Jimpitan Harian (8 Agustus 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 16000
  },
  {
    "tanggal": "2026-08-09",
    "bulan": "2026-08",
    "keterangan": "Jimpitan Harian (9 Agustus 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 20500
  },
  {
    "tanggal": "2026-08-10",
    "bulan": "2026-08",
    "keterangan": "Jimpitan Harian (10 Agustus 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 17500
  },
  {
    "tanggal": "2026-08-11",
    "bulan": "2026-08",
    "keterangan": "Jimpitan Harian (11 Agustus 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 16000
  },
  {
    "tanggal": "2026-08-12",
    "bulan": "2026-08",
    "keterangan": "Jimpitan Harian (12 Agustus 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 18500
  },
  {
    "tanggal": "2026-08-13",
    "bulan": "2026-08",
    "keterangan": "Jimpitan Harian (13 Agustus 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 21500
  },
  {
    "tanggal": "2026-08-14",
    "bulan": "2026-08",
    "keterangan": "Jimpitan Harian (14 Agustus 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 17500
  },
  {
    "tanggal": "2026-08-15",
    "bulan": "2026-08",
    "keterangan": "Jimpitan Harian (15 Agustus 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 18500
  },
  {
    "tanggal": "2026-08-16",
    "bulan": "2026-08",
    "keterangan": "Jimpitan Harian (Libur)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 0
  },
  {
    "tanggal": "2026-08-17",
    "bulan": "2026-08",
    "keterangan": "Apresiasi Warga",
    "kategori": "Dana Bantuan",
    "tipe": "masuk",
    "nominal": 500000
  },
  {
    "tanggal": "2026-08-17",
    "bulan": "2026-08",
    "keterangan": "Acara Tuguran & Doa Bersama Malam 17 Agustus (doorprize, hadiah, dekorasi, cat jalan, bendera jalan)",
    "kategori": "Kegiatan & Acara",
    "tipe": "keluar",
    "nominal": 935100
  },
  {
    "tanggal": "2026-08-17",
    "bulan": "2026-08",
    "keterangan": "Jimpitan Harian (17 Agustus 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 34500
  },
  {
    "tanggal": "2026-08-18",
    "bulan": "2026-08",
    "keterangan": "Jimpitan Harian (18 Agustus 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 15000
  },
  {
    "tanggal": "2026-08-19",
    "bulan": "2026-08",
    "keterangan": "Jimpitan Harian (19 Agustus 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 25000
  },
  {
    "tanggal": "2026-08-20",
    "bulan": "2026-08",
    "keterangan": "Jimpitan Harian (20 Agustus 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 18000
  },
  {
    "tanggal": "2026-08-21",
    "bulan": "2026-08",
    "keterangan": "Jimpitan Harian (21 Agustus 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 15500
  },
  {
    "tanggal": "2026-08-22",
    "bulan": "2026-08",
    "keterangan": "Jimpitan Harian (22 Agustus 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 19000
  },
  {
    "tanggal": "2026-08-23",
    "bulan": "2026-08",
    "keterangan": "Jimpitan Harian (23 Agustus 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 35000
  },
  {
    "tanggal": "2026-08-24",
    "bulan": "2026-08",
    "keterangan": "Jimpitan Harian (24 Agustus 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 21000
  },
  {
    "tanggal": "2026-08-25",
    "bulan": "2026-08",
    "keterangan": "Jimpitan Harian (25 Agustus 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 17500
  },
  {
    "tanggal": "2026-08-26",
    "bulan": "2026-08",
    "keterangan": "Jimpitan Harian (26 Agustus 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 16000
  },
  {
    "tanggal": "2026-08-27",
    "bulan": "2026-08",
    "keterangan": "Jimpitan Harian (27 Agustus 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 19000
  },
  {
    "tanggal": "2026-08-28",
    "bulan": "2026-08",
    "keterangan": "Jimpitan Harian (28 Agustus 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 25500
  },
  {
    "tanggal": "2026-08-29",
    "bulan": "2026-08",
    "keterangan": "Jimpitan Harian (29 Agustus 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 17000
  },
  {
    "tanggal": "2026-08-30",
    "bulan": "2026-08",
    "keterangan": "Jimpitan Harian (30 Agustus 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 24000
  },
  {
    "tanggal": "2026-08-31",
    "bulan": "2026-08",
    "keterangan": "Jimpitan Harian (31 Agustus 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 44500
  },
  {
    "tanggal": "2026-09-01",
    "bulan": "2026-09",
    "keterangan": "Jimpitan Harian (1 September 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 17000
  },
  {
    "tanggal": "2026-09-02",
    "bulan": "2026-09",
    "keterangan": "Jimpitan Harian (2 September 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 17000
  },
  {
    "tanggal": "2026-09-03",
    "bulan": "2026-09",
    "keterangan": "Jimpitan Harian (3 September 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 18000
  },
  {
    "tanggal": "2026-09-04",
    "bulan": "2026-09",
    "keterangan": "Jimpitan Harian (4 September 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 37500
  },
  {
    "tanggal": "2026-09-05",
    "bulan": "2026-09",
    "keterangan": "Jimpitan Harian (5 September 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 20000
  },
  {
    "tanggal": "2026-09-06",
    "bulan": "2026-09",
    "keterangan": "Jimpitan Harian (6 September 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 19000
  },
  {
    "tanggal": "2026-09-07",
    "bulan": "2026-09",
    "keterangan": "Jimpitan Harian (7 September 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 21000
  },
  {
    "tanggal": "2026-09-08",
    "bulan": "2026-09",
    "keterangan": "Jimpitan Harian (8 September 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 18000
  },
  {
    "tanggal": "2026-09-09",
    "bulan": "2026-09",
    "keterangan": "Jimpitan Harian (9 September 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 17000
  },
  {
    "tanggal": "2026-09-10",
    "bulan": "2026-09",
    "keterangan": "Jimpitan Harian (10 September 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 14500
  },
  {
    "tanggal": "2026-09-11",
    "bulan": "2026-09",
    "keterangan": "Jimpitan Harian (11 September 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 23000
  },
  {
    "tanggal": "2026-09-12",
    "bulan": "2026-09",
    "keterangan": "Jimpitan Harian (12 September 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 24500
  },
  {
    "tanggal": "2026-09-13",
    "bulan": "2026-09",
    "keterangan": "Jimpitan Harian (13 September 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 22500
  },
  {
    "tanggal": "2026-09-14",
    "bulan": "2026-09",
    "keterangan": "Jimpitan Harian (14 September 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 17500
  },
  {
    "tanggal": "2026-09-15",
    "bulan": "2026-09",
    "keterangan": "Jimpitan Harian (15 September 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 18000
  },
  {
    "tanggal": "2026-09-16",
    "bulan": "2026-09",
    "keterangan": "Jimpitan Harian (16 September 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 15500
  },
  {
    "tanggal": "2026-09-17",
    "bulan": "2026-09",
    "keterangan": "Jimpitan Harian (17 September 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 16000
  },
  {
    "tanggal": "2026-09-18",
    "bulan": "2026-09",
    "keterangan": "Jimpitan Harian (18 September 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 13000
  },
  {
    "tanggal": "2026-09-19",
    "bulan": "2026-09",
    "keterangan": "Jimpitan Harian (19 September 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 17500
  },
  {
    "tanggal": "2026-09-20",
    "bulan": "2026-09",
    "keterangan": "Jimpitan Harian (20 September 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 21000
  },
  {
    "tanggal": "2026-09-21",
    "bulan": "2026-09",
    "keterangan": "Jimpitan Harian (21 September 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 16500
  },
  {
    "tanggal": "2026-09-22",
    "bulan": "2026-09",
    "keterangan": "Jimpitan Harian (22 September 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 15500
  },
  {
    "tanggal": "2026-09-23",
    "bulan": "2026-09",
    "keterangan": "Jimpitan Harian (23 September 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 16500
  },
  {
    "tanggal": "2026-09-24",
    "bulan": "2026-09",
    "keterangan": "Jimpitan Harian (24 September 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 27000
  },
  {
    "tanggal": "2026-09-25",
    "bulan": "2026-09",
    "keterangan": "Jimpitan Harian (25 September 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 22000
  },
  {
    "tanggal": "2026-09-26",
    "bulan": "2026-09",
    "keterangan": "Jimpitan Harian (26 September 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 15000
  },
  {
    "tanggal": "2026-09-27",
    "bulan": "2026-09",
    "keterangan": "Jimpitan Harian (27 September 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 25500
  },
  {
    "tanggal": "2026-09-28",
    "bulan": "2026-09",
    "keterangan": "Jimpitan Harian (28 September 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 28000
  },
  {
    "tanggal": "2026-09-29",
    "bulan": "2026-09",
    "keterangan": "Jimpitan Harian (29 September 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 19000
  },
  {
    "tanggal": "2026-09-30",
    "bulan": "2026-09",
    "keterangan": "Jimpitan Harian (30 September 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 14000
  },
  {
    "tanggal": "2026-10-01",
    "bulan": "2026-10",
    "keterangan": "Iuran Anggota Acara HUT PRAJA 21 & Camping di Basecamp Perantunan (Rp50.000/anggota)",
    "kategori": "Iuran Acara",
    "tipe": "masuk",
    "nominal": 1278000
  },
  {
    "tanggal": "2026-10-01",
    "bulan": "2026-10",
    "keterangan": "Acara Ulang Tahun PRAJA 21 & Camping di Basecamp Perantunan (kekurangan Rp143.500 diambilkan dari kas)",
    "kategori": "Kegiatan & Acara",
    "tipe": "keluar",
    "nominal": 1421500
  },
  {
    "tanggal": "2026-10-01",
    "bulan": "2026-10",
    "keterangan": "Jimpitan Harian (1 Oktober 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 14000
  },
  {
    "tanggal": "2026-10-02",
    "bulan": "2026-10",
    "keterangan": "Jimpitan Harian (2 Oktober 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 19000
  },
  {
    "tanggal": "2026-10-03",
    "bulan": "2026-10",
    "keterangan": "Jimpitan Harian (3 Oktober 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 19500
  },
  {
    "tanggal": "2026-10-04",
    "bulan": "2026-10",
    "keterangan": "Jimpitan Harian (4 Oktober 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 20000
  },
  {
    "tanggal": "2026-10-05",
    "bulan": "2026-10",
    "keterangan": "Jimpitan Harian (5 Oktober 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 20000
  },
  {
    "tanggal": "2026-10-06",
    "bulan": "2026-10",
    "keterangan": "Jimpitan Harian (6 Oktober 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 20000
  },
  {
    "tanggal": "2026-10-07",
    "bulan": "2026-10",
    "keterangan": "Jimpitan Harian (7 Oktober 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 15000
  },
  {
    "tanggal": "2026-10-08",
    "bulan": "2026-10",
    "keterangan": "Jimpitan Harian (8 Oktober 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 25000
  },
  {
    "tanggal": "2026-10-09",
    "bulan": "2026-10",
    "keterangan": "Jimpitan Harian (9 Oktober 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 18000
  },
  {
    "tanggal": "2026-10-10",
    "bulan": "2026-10",
    "keterangan": "Jimpitan Harian (10 Oktober 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 25000
  },
  {
    "tanggal": "2026-10-11",
    "bulan": "2026-10",
    "keterangan": "Jimpitan Harian (11 Oktober 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 17000
  },
  {
    "tanggal": "2026-10-12",
    "bulan": "2026-10",
    "keterangan": "Jimpitan Harian (12 Oktober 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 22500
  },
  {
    "tanggal": "2026-10-13",
    "bulan": "2026-10",
    "keterangan": "Jimpitan Harian (13 Oktober 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 15000
  },
  {
    "tanggal": "2026-10-14",
    "bulan": "2026-10",
    "keterangan": "Jimpitan Harian (14 Oktober 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 24500
  },
  {
    "tanggal": "2026-10-15",
    "bulan": "2026-10",
    "keterangan": "Jimpitan Harian (15 Oktober 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 16000
  },
  {
    "tanggal": "2026-10-16",
    "bulan": "2026-10",
    "keterangan": "Jimpitan Harian (16 Oktober 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 22000
  },
  {
    "tanggal": "2026-10-17",
    "bulan": "2026-10",
    "keterangan": "Jimpitan Harian (17 Oktober 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 21500
  },
  {
    "tanggal": "2026-10-18",
    "bulan": "2026-10",
    "keterangan": "Jimpitan Harian (18 Oktober 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 17500
  },
  {
    "tanggal": "2026-10-19",
    "bulan": "2026-10",
    "keterangan": "Jimpitan Harian (19 Oktober 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 20000
  },
  {
    "tanggal": "2026-10-20",
    "bulan": "2026-10",
    "keterangan": "Jimpitan Harian (20 Oktober 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 15000
  },
  {
    "tanggal": "2026-10-21",
    "bulan": "2026-10",
    "keterangan": "Jimpitan Harian (21 Oktober 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 18000
  },
  {
    "tanggal": "2026-10-22",
    "bulan": "2026-10",
    "keterangan": "Jimpitan Harian (22 Oktober 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 14000
  },
  {
    "tanggal": "2026-10-23",
    "bulan": "2026-10",
    "keterangan": "Jimpitan Harian (23 Oktober 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 16000
  },
  {
    "tanggal": "2026-10-24",
    "bulan": "2026-10",
    "keterangan": "Jimpitan Harian (24 Oktober 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 14500
  },
  {
    "tanggal": "2026-10-25",
    "bulan": "2026-10",
    "keterangan": "Jimpitan Harian (25 Oktober 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 13500
  },
  {
    "tanggal": "2026-10-26",
    "bulan": "2026-10",
    "keterangan": "Jimpitan Harian (26 Oktober 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 18500
  },
  {
    "tanggal": "2026-10-27",
    "bulan": "2026-10",
    "keterangan": "Jimpitan Harian (27 Oktober 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 15500
  },
  {
    "tanggal": "2026-10-28",
    "bulan": "2026-10",
    "keterangan": "Jimpitan Harian (28 Oktober 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 25000
  },
  {
    "tanggal": "2026-10-29",
    "bulan": "2026-10",
    "keterangan": "Jimpitan Harian (29 Oktober 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 18000
  },
  {
    "tanggal": "2026-10-30",
    "bulan": "2026-10",
    "keterangan": "Jimpitan Harian (30 Oktober 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 14500
  },
  {
    "tanggal": "2026-10-31",
    "bulan": "2026-10",
    "keterangan": "Jimpitan Harian (31 Oktober 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 14500
  },
  {
    "tanggal": "2026-11-01",
    "bulan": "2026-11",
    "keterangan": "Jimpitan Harian (1 November 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 17500
  },
  {
    "tanggal": "2026-11-02",
    "bulan": "2026-11",
    "keterangan": "Jimpitan Harian (2 November 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 27500
  },
  {
    "tanggal": "2026-11-03",
    "bulan": "2026-11",
    "keterangan": "Jimpitan Harian (3 November 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 16500
  },
  {
    "tanggal": "2026-11-04",
    "bulan": "2026-11",
    "keterangan": "Jimpitan Harian (4 November 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 19000
  },
  {
    "tanggal": "2026-11-05",
    "bulan": "2026-11",
    "keterangan": "Jimpitan Harian (5 November 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 16500
  },
  {
    "tanggal": "2026-11-06",
    "bulan": "2026-11",
    "keterangan": "Jimpitan Harian (6 November 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 17000
  },
  {
    "tanggal": "2026-11-07",
    "bulan": "2026-11",
    "keterangan": "Jimpitan Harian (7 November 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 19000
  },
  {
    "tanggal": "2026-11-08",
    "bulan": "2026-11",
    "keterangan": "Jimpitan Harian (8 November 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 20500
  },
  {
    "tanggal": "2026-11-09",
    "bulan": "2026-11",
    "keterangan": "Jimpitan Harian (9 November 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 17500
  },
  {
    "tanggal": "2026-11-10",
    "bulan": "2026-11",
    "keterangan": "Jimpitan Harian (10 November 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 19000
  },
  {
    "tanggal": "2026-11-11",
    "bulan": "2026-11",
    "keterangan": "Jimpitan Harian (11 November 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 15000
  },
  {
    "tanggal": "2026-11-12",
    "bulan": "2026-11",
    "keterangan": "Jimpitan Harian (12 November 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 20000
  },
  {
    "tanggal": "2026-11-13",
    "bulan": "2026-11",
    "keterangan": "Jimpitan Harian (13 November 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 23000
  },
  {
    "tanggal": "2026-11-14",
    "bulan": "2026-11",
    "keterangan": "Jimpitan Harian (14 November 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 17000
  },
  {
    "tanggal": "2026-11-15",
    "bulan": "2026-11",
    "keterangan": "Jimpitan Harian (15 November 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 14000
  },
  {
    "tanggal": "2026-11-16",
    "bulan": "2026-11",
    "keterangan": "Jimpitan Harian (16 November 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 20500
  },
  {
    "tanggal": "2026-11-17",
    "bulan": "2026-11",
    "keterangan": "Jimpitan Harian (Libur)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 0
  },
  {
    "tanggal": "2026-11-18",
    "bulan": "2026-11",
    "keterangan": "Jimpitan Harian (18 November 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 30000
  },
  {
    "tanggal": "2026-11-19",
    "bulan": "2026-11",
    "keterangan": "Jimpitan Harian (19 November 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 17500
  },
  {
    "tanggal": "2026-11-20",
    "bulan": "2026-11",
    "keterangan": "Jimpitan Harian (20 November 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 19000
  },
  {
    "tanggal": "2026-11-21",
    "bulan": "2026-11",
    "keterangan": "Jimpitan Harian (21 November 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 19000
  },
  {
    "tanggal": "2026-11-22",
    "bulan": "2026-11",
    "keterangan": "Jimpitan Harian (22 November 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 19500
  },
  {
    "tanggal": "2026-11-23",
    "bulan": "2026-11",
    "keterangan": "Jimpitan Harian (23 November 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 15500
  },
  {
    "tanggal": "2026-11-24",
    "bulan": "2026-11",
    "keterangan": "Jimpitan Harian (24 November 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 16500
  },
  {
    "tanggal": "2026-11-25",
    "bulan": "2026-11",
    "keterangan": "Jimpitan Harian (25 November 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 16500
  },
  {
    "tanggal": "2026-11-26",
    "bulan": "2026-11",
    "keterangan": "Jimpitan Harian (26 November 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 18500
  },
  {
    "tanggal": "2026-11-27",
    "bulan": "2026-11",
    "keterangan": "Jimpitan Harian (27 November 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 16500
  },
  {
    "tanggal": "2026-11-28",
    "bulan": "2026-11",
    "keterangan": "Jimpitan Harian (28 November 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 18500
  },
  {
    "tanggal": "2026-11-29",
    "bulan": "2026-11",
    "keterangan": "Jimpitan Harian (29 November 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 29000
  },
  {
    "tanggal": "2026-11-30",
    "bulan": "2026-11",
    "keterangan": "Jimpitan Harian (30 November 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 16000
  },
  {
    "tanggal": "2026-12-01",
    "bulan": "2026-12",
    "keterangan": "Jimpitan Harian (1 Desember 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 15000
  },
  {
    "tanggal": "2026-12-02",
    "bulan": "2026-12",
    "keterangan": "Jimpitan Harian (2 Desember 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 26000
  },
  {
    "tanggal": "2026-12-03",
    "bulan": "2026-12",
    "keterangan": "Jimpitan Harian (3 Desember 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 15500
  },
  {
    "tanggal": "2026-12-04",
    "bulan": "2026-12",
    "keterangan": "Jimpitan Harian (4 Desember 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 14500
  },
  {
    "tanggal": "2026-12-05",
    "bulan": "2026-12",
    "keterangan": "Jimpitan Harian (5 Desember 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 21500
  },
  {
    "tanggal": "2026-12-06",
    "bulan": "2026-12",
    "keterangan": "Jimpitan Harian (6 Desember 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 31500
  },
  {
    "tanggal": "2026-12-07",
    "bulan": "2026-12",
    "keterangan": "Jimpitan Harian ( 7 Desember 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 35500
  },
  {
    "tanggal": "2026-12-08",
    "bulan": "2026-12",
    "keterangan": "Jimpitan Harian ( 8 Desember 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 20000
  },
  {
    "tanggal": "2026-12-09",
    "bulan": "2026-12",
    "keterangan": "Jimpitan Harian (9 Desember 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 15000
  },
  {
    "tanggal": "2026-12-10",
    "bulan": "2026-12",
    "keterangan": "Jimpitan Harian (10 Desember 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 17000
  },
  {
    "tanggal": "2026-12-11",
    "bulan": "2026-12",
    "keterangan": "Jimpitan Harian (11 Desember 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 16000
  },
  {
    "tanggal": "2026-12-12",
    "bulan": "2026-12",
    "keterangan": "Jimpitan Harian (12 Desember 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 17500
  },
  {
    "tanggal": "2026-12-13",
    "bulan": "2026-12",
    "keterangan": "Jimpitan Harian (13 Desember 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 21000
  },
  {
    "tanggal": "2026-12-14",
    "bulan": "2026-12",
    "keterangan": "Jimpitan Harian (Libur)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 0
  },
  {
    "tanggal": "2026-12-15",
    "bulan": "2026-12",
    "keterangan": "Jimpitan Harian (15 Desember 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 26000
  },
  {
    "tanggal": "2026-12-16",
    "bulan": "2026-12",
    "keterangan": "Jimpitan Harian (16 Desember 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 55500
  },
  {
    "tanggal": "2026-12-17",
    "bulan": "2026-12",
    "keterangan": "Jimpitan Harian (17 Desember 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 16000
  },
  {
    "tanggal": "2026-12-18",
    "bulan": "2026-12",
    "keterangan": "Jimpitan Harian (18 Desember 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 14500
  },
  {
    "tanggal": "2026-12-19",
    "bulan": "2026-12",
    "keterangan": "Jimpitan Harian (Libur)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 0
  },
  {
    "tanggal": "2026-12-20",
    "bulan": "2026-12",
    "keterangan": "Jimpitan Harian (20 Desember 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 33500
  },
  {
    "tanggal": "2026-12-21",
    "bulan": "2026-12",
    "keterangan": "Jimpitan Harian (Libur)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 0
  },
  {
    "tanggal": "2026-12-22",
    "bulan": "2026-12",
    "keterangan": "Jimpitan Harian (22 Desember 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 26500
  },
  {
    "tanggal": "2026-12-23",
    "bulan": "2026-12",
    "keterangan": "Jimpitan Harian (23 Desember 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 26500
  },
  {
    "tanggal": "2026-12-24",
    "bulan": "2026-12",
    "keterangan": "Jimpitan Harian (24 Desember 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 14000
  },
  {
    "tanggal": "2026-12-25",
    "bulan": "2026-12",
    "keterangan": "Jimpitan Harian (25 Desember 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 19000
  },
  {
    "tanggal": "2026-12-26",
    "bulan": "2026-12",
    "keterangan": "Jimpitan Harian (26 Desember 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 25000
  },
  {
    "tanggal": "2026-12-27",
    "bulan": "2026-12",
    "keterangan": "Jimpitan Harian (27 Desember 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 16500
  },
  {
    "tanggal": "2026-12-28",
    "bulan": "2026-12",
    "keterangan": "Jimpitan Harian (28 Desember 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 18000
  },
  {
    "tanggal": "2026-12-29",
    "bulan": "2026-12",
    "keterangan": "Jimpitan Harian (29 Desember 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 15000
  },
  {
    "tanggal": "2026-12-30",
    "bulan": "2026-12",
    "keterangan": "Jimpitan Harian (30 Desember 2026)",
    "kategori": "Jimpitan Harian",
    "tipe": "masuk",
    "nominal": 17500
  },
];


// =========================================================================
// RINCIAN SUBKATEGORI PENGELUARAN (BARANG / KEBUTUHAN YANG DIBELI)
// Cara update dari Acode:
// Tambahkan item baru ke dalam array `rincianPengeluaran` di bawah ini.
// Jika harga per item diketahui, isi `nominal` dengan angka (misal: 150000).
// Jika masih berupa paket gabungan acara, isi `nominal: null` dan `catatanNominal`.
// =========================================================================
const rincianPengeluaran = [
  {
    "tanggal": "2026-08-17",
    "bulan": "2026-08",
    "kegiatan": "Acara Tuguran & Doa Bersama Malam 17 Agustus 2026",
    "subkategori": "Dekorasi & Lingkungan",
    "rincianBarang": "Bendera Plastik",
    "nominal": 38000,
    "catatanNominal": ""
  },
  {
    "tanggal": "2026-08-17",
    "bulan": "2026-08",
    "kegiatan": "Acara Tuguran & Doa Bersama Malam 17 Agustus 2026",
    "subkategori": "Dekorasi & Lingkungan",
    "rincianBarang": "Benang",
    "nominal": 10000,
    "catatanNominal": ""
  },
  {
    "tanggal": "2026-08-17",
    "bulan": "2026-08",
    "kegiatan": "Acara Tuguran & Doa Bersama Malam 17 Agustus 2026",
    "subkategori": "Dekorasi & Lingkungan",
    "rincianBarang": "Cat Putih",
    "nominal": 70000,
    "catatanNominal": ""
  },
  {
    "tanggal": "2026-08-17",
    "bulan": "2026-08",
    "kegiatan": "Acara Tuguran & Doa Bersama Malam 17 Agustus 2026",
    "subkategori": "Dekorasi & Lingkungan",
    "rincianBarang": "Cat Hitam",
    "nominal": 105000,
    "catatanNominal": ""
  },
  {
    "tanggal": "2026-08-17",
    "bulan": "2026-08",
    "kegiatan": "Acara Tuguran & Doa Bersama Malam 17 Agustus 2026",
    "subkategori": "Dekorasi & Lingkungan",
    "rincianBarang": "Kuas",
    "nominal": 14000,
    "catatanNominal": ""
  },
  {
    "tanggal": "2026-08-17",
    "bulan": "2026-08",
    "kegiatan": "Acara Tuguran & Doa Bersama Malam 17 Agustus 2026",
    "subkategori": "Hadiah & Doorprize",
    "rincianBarang": "Tempat Tisue",
    "nominal": 6000,
    "catatanNominal": ""
  },
  {
    "tanggal": "2026-08-17",
    "bulan": "2026-08",
    "kegiatan": "Acara Tuguran & Doa Bersama Malam 17 Agustus 2026",
    "subkategori": "Hadiah & Doorprize",
    "rincianBarang": "Baskom",
    "nominal": 6000,
    "catatanNominal": ""
  },
  {
    "tanggal": "2026-08-17",
    "bulan": "2026-08",
    "kegiatan": "Acara Tuguran & Doa Bersama Malam 17 Agustus 2026",
    "subkategori": "Hadiah & Doorprize",
    "rincianBarang": "Nampan",
    "nominal": 6000,
    "catatanNominal": ""
  },
  {
    "tanggal": "2026-08-17",
    "bulan": "2026-08",
    "kegiatan": "Acara Tuguran & Doa Bersama Malam 17 Agustus 2026",
    "subkategori": "Hadiah & Doorprize",
    "rincianBarang": "Telenan",
    "nominal": 10000,
    "catatanNominal": ""
  },
  {
    "tanggal": "2026-08-17",
    "bulan": "2026-08",
    "kegiatan": "Acara Tuguran & Doa Bersama Malam 17 Agustus 2026",
    "subkategori": "Hadiah & Doorprize",
    "rincianBarang": "Tumbler",
    "nominal": 6000,
    "catatanNominal": ""
  },
  {
    "tanggal": "2026-08-17",
    "bulan": "2026-08",
    "kegiatan": "Acara Tuguran & Doa Bersama Malam 17 Agustus 2026",
    "subkategori": "Hadiah & Doorprize",
    "rincianBarang": "Pisau",
    "nominal": 6000,
    "catatanNominal": ""
  },
  {
    "tanggal": "2026-08-17",
    "bulan": "2026-08",
    "kegiatan": "Acara Tuguran & Doa Bersama Malam 17 Agustus 2026",
    "subkategori": "Hadiah & Doorprize",
    "rincianBarang": "Toples",
    "nominal": 6000,
    "catatanNominal": ""
  },
  {
    "tanggal": "2026-08-17",
    "bulan": "2026-08",
    "kegiatan": "Acara Tuguran & Doa Bersama Malam 17 Agustus 2026",
    "subkategori": "Hadiah & Doorprize",
    "rincianBarang": "Sotil",
    "nominal": 6000,
    "catatanNominal": ""
  },
  {
    "tanggal": "2026-08-17",
    "bulan": "2026-08",
    "kegiatan": "Acara Tuguran & Doa Bersama Malam 17 Agustus 2026",
    "subkategori": "Hadiah & Doorprize",
    "rincianBarang": "Gelas",
    "nominal": 6000,
    "catatanNominal": ""
  },
  {
    "tanggal": "2026-08-17",
    "bulan": "2026-08",
    "kegiatan": "Acara Tuguran & Doa Bersama Malam 17 Agustus 2026",
    "subkategori": "Hadiah & Doorprize",
    "rincianBarang": "Mangkok",
    "nominal": 6000,
    "catatanNominal": ""
  },
  {
    "tanggal": "2026-08-17",
    "bulan": "2026-08",
    "kegiatan": "Acara Tuguran & Doa Bersama Malam 17 Agustus 2026",
    "subkategori": "Hadiah & Doorprize",
    "rincianBarang": "Tepak",
    "nominal": 6000,
    "catatanNominal": ""
  },
  {
    "tanggal": "2026-08-17",
    "bulan": "2026-08",
    "kegiatan": "Acara Tuguran & Doa Bersama Malam 17 Agustus 2026",
    "subkategori": "Hadiah & Doorprize",
    "rincianBarang": "Gayung",
    "nominal": 6000,
    "catatanNominal": ""
  },
  {
    "tanggal": "2026-08-17",
    "bulan": "2026-08",
    "kegiatan": "Acara Tuguran & Doa Bersama Malam 17 Agustus 2026",
    "subkategori": "Hadiah & Doorprize",
    "rincianBarang": "Wadah Bumbu",
    "nominal": 10000,
    "catatanNominal": ""
  },
  {
    "tanggal": "2026-08-17",
    "bulan": "2026-08",
    "kegiatan": "Acara Tuguran & Doa Bersama Malam 17 Agustus 2026",
    "subkategori": "Hadiah & Doorprize",
    "rincianBarang": "Teko",
    "nominal": 6000,
    "catatanNominal": ""
  },
  {
    "tanggal": "2026-08-17",
    "bulan": "2026-08",
    "kegiatan": "Acara Tuguran & Doa Bersama Malam 17 Agustus 2026",
    "subkategori": "Hadiah & Doorprize",
    "rincianBarang": "Engkrak",
    "nominal": 10000,
    "catatanNominal": ""
  },
  {
    "tanggal": "2026-08-17",
    "bulan": "2026-08",
    "kegiatan": "Acara Tuguran & Doa Bersama Malam 17 Agustus 2026",
    "subkategori": "Hadiah & Doorprize",
    "rincianBarang": "Keset",
    "nominal": 6000,
    "catatanNominal": ""
  },
  {
    "tanggal": "2026-08-17",
    "bulan": "2026-08",
    "kegiatan": "Acara Tuguran & Doa Bersama Malam 17 Agustus 2026",
    "subkategori": "Hadiah & Doorprize",
    "rincianBarang": "Lap",
    "nominal": 6000,
    "catatanNominal": ""
  },
  {
    "tanggal": "2026-08-17",
    "bulan": "2026-08",
    "kegiatan": "Acara Tuguran & Doa Bersama Malam 17 Agustus 2026",
    "subkategori": "Hadiah & Doorprize",
    "rincianBarang": "Hanger",
    "nominal": 6000,
    "catatanNominal": ""
  },
  {
    "tanggal": "2026-08-17",
    "bulan": "2026-08",
    "kegiatan": "Acara Tuguran & Doa Bersama Malam 17 Agustus 2026",
    "subkategori": "Hadiah & Doorprize",
    "rincianBarang": "Tempat Sabun",
    "nominal": 6000,
    "catatanNominal": ""
  },
  {
    "tanggal": "2026-08-17",
    "bulan": "2026-08",
    "kegiatan": "Acara Tuguran & Doa Bersama Malam 17 Agustus 2026",
    "subkategori": "Hadiah & Doorprize",
    "rincianBarang": "Celengan",
    "nominal": 10000,
    "catatanNominal": ""
  },
  {
    "tanggal": "2026-08-17",
    "bulan": "2026-08",
    "kegiatan": "Acara Tuguran & Doa Bersama Malam 17 Agustus 2026",
    "subkategori": "Dekorasi & Lingkungan",
    "rincianBarang": "Balon",
    "nominal": 21000,
    "catatanNominal": ""
  },
  {
    "tanggal": "2026-08-17",
    "bulan": "2026-08",
    "kegiatan": "Acara Tuguran & Doa Bersama Malam 17 Agustus 2026",
    "subkategori": "Konsumsi & Bahan Acara",
    "rincianBarang": "Arang",
    "nominal": 35000,
    "catatanNominal": ""
  },
  {
    "tanggal": "2026-08-17",
    "bulan": "2026-08",
    "kegiatan": "Acara Tuguran & Doa Bersama Malam 17 Agustus 2026",
    "subkategori": "Konsumsi & Bahan Acara",
    "rincianBarang": "Tusuk Sate",
    "nominal": 14000,
    "catatanNominal": ""
  },
  {
    "tanggal": "2026-08-17",
    "bulan": "2026-08",
    "kegiatan": "Acara Tuguran & Doa Bersama Malam 17 Agustus 2026",
    "subkategori": "Dekorasi & Lingkungan",
    "rincianBarang": "Double Tape",
    "nominal": 8000,
    "catatanNominal": ""
  },
  {
    "tanggal": "2026-08-17",
    "bulan": "2026-08",
    "kegiatan": "Acara Tuguran & Doa Bersama Malam 17 Agustus 2026",
    "subkategori": "Konsumsi & Bahan Acara",
    "rincianBarang": "Gula",
    "nominal": 29000,
    "catatanNominal": ""
  },
  {
    "tanggal": "2026-08-17",
    "bulan": "2026-08",
    "kegiatan": "Acara Tuguran & Doa Bersama Malam 17 Agustus 2026",
    "subkategori": "Konsumsi & Bahan Acara",
    "rincianBarang": "Telor",
    "nominal": 27000,
    "catatanNominal": ""
  },
  {
    "tanggal": "2026-08-17",
    "bulan": "2026-08",
    "kegiatan": "Acara Tuguran & Doa Bersama Malam 17 Agustus 2026",
    "subkategori": "Konsumsi & Bahan Acara",
    "rincianBarang": "Masako",
    "nominal": 5000,
    "catatanNominal": ""
  },
  {
    "tanggal": "2026-08-17",
    "bulan": "2026-08",
    "kegiatan": "Acara Tuguran & Doa Bersama Malam 17 Agustus 2026",
    "subkategori": "Konsumsi & Bahan Acara",
    "rincianBarang": "Beras",
    "nominal": 80000,
    "catatanNominal": ""
  },
  {
    "tanggal": "2026-08-17",
    "bulan": "2026-08",
    "kegiatan": "Acara Tuguran & Doa Bersama Malam 17 Agustus 2026",
    "subkategori": "Konsumsi & Bahan Acara",
    "rincianBarang": "Tepung",
    "nominal": 14000,
    "catatanNominal": ""
  },
  {
    "tanggal": "2026-08-17",
    "bulan": "2026-08",
    "kegiatan": "Acara Tuguran & Doa Bersama Malam 17 Agustus 2026",
    "subkategori": "Konsumsi & Bahan Acara",
    "rincianBarang": "Kopi Hitam",
    "nominal": 34000,
    "catatanNominal": ""
  },
  {
    "tanggal": "2026-08-17",
    "bulan": "2026-08",
    "kegiatan": "Acara Tuguran & Doa Bersama Malam 17 Agustus 2026",
    "subkategori": "Konsumsi & Bahan Acara",
    "rincianBarang": "Kopi Goodday",
    "nominal": 16000,
    "catatanNominal": ""
  },
  {
    "tanggal": "2026-08-17",
    "bulan": "2026-08",
    "kegiatan": "Acara Tuguran & Doa Bersama Malam 17 Agustus 2026",
    "subkategori": "Konsumsi & Bahan Acara",
    "rincianBarang": "Mie Instan",
    "nominal": 31500,
    "catatanNominal": ""
  },
  {
    "tanggal": "2026-08-17",
    "bulan": "2026-08",
    "kegiatan": "Acara Tuguran & Doa Bersama Malam 17 Agustus 2026",
    "subkategori": "Konsumsi & Bahan Acara",
    "rincianBarang": "Teh Kepyur",
    "nominal": 4000,
    "catatanNominal": ""
  },
  {
    "tanggal": "2026-08-17",
    "bulan": "2026-08",
    "kegiatan": "Acara Tuguran & Doa Bersama Malam 17 Agustus 2026",
    "subkategori": "Konsumsi & Bahan Acara",
    "rincianBarang": "Teh Celup",
    "nominal": 12000,
    "catatanNominal": ""
  },
  {
    "tanggal": "2026-08-17",
    "bulan": "2026-08",
    "kegiatan": "Acara Tuguran & Doa Bersama Malam 17 Agustus 2026",
    "subkategori": "Konsumsi & Bahan Acara",
    "rincianBarang": "Garam",
    "nominal": 5000,
    "catatanNominal": ""
  },
  {
    "tanggal": "2026-08-17",
    "bulan": "2026-08",
    "kegiatan": "Acara Tuguran & Doa Bersama Malam 17 Agustus 2026",
    "subkategori": "Konsumsi & Bahan Acara",
    "rincianBarang": "Micin",
    "nominal": 5000,
    "catatanNominal": ""
  },
  {
    "tanggal": "2026-08-17",
    "bulan": "2026-08",
    "kegiatan": "Acara Tuguran & Doa Bersama Malam 17 Agustus 2026",
    "subkategori": "Kebersihan",
    "rincianBarang": "Sunlight",
    "nominal": 5000,
    "catatanNominal": ""
  },
  {
    "tanggal": "2026-08-17",
    "bulan": "2026-08",
    "kegiatan": "Acara Tuguran & Doa Bersama Malam 17 Agustus 2026",
    "subkategori": "Kebersihan",
    "rincianBarang": "Sabun Cair",
    "nominal": 11000,
    "catatanNominal": ""
  },
  {
    "tanggal": "2026-08-17",
    "bulan": "2026-08",
    "kegiatan": "Acara Tuguran & Doa Bersama Malam 17 Agustus 2026",
    "subkategori": "Konsumsi & Bahan Acara",
    "rincianBarang": "Mentega",
    "nominal": 20000,
    "catatanNominal": ""
  },
  {
    "tanggal": "2026-08-17",
    "bulan": "2026-08",
    "kegiatan": "Acara Tuguran & Doa Bersama Malam 17 Agustus 2026",
    "subkategori": "Konsumsi & Bahan Acara",
    "rincianBarang": "Saus Sambal",
    "nominal": 16000,
    "catatanNominal": ""
  },
  {
    "tanggal": "2026-08-17",
    "bulan": "2026-08",
    "kegiatan": "Acara Tuguran & Doa Bersama Malam 17 Agustus 2026",
    "subkategori": "Konsumsi & Bahan Acara",
    "rincianBarang": "Saus Tomat",
    "nominal": null,
    "catatanNominal": "-"
  },
  {
    "tanggal": "2026-08-17",
    "bulan": "2026-08",
    "kegiatan": "Acara Tuguran & Doa Bersama Malam 17 Agustus 2026",
    "subkategori": "Konsumsi & Bahan Acara",
    "rincianBarang": "Boncabe",
    "nominal": 8000,
    "catatanNominal": ""
  },
  {
    "tanggal": "2026-08-17",
    "bulan": "2026-08",
    "kegiatan": "Acara Tuguran & Doa Bersama Malam 17 Agustus 2026",
    "subkategori": "Konsumsi & Bahan Acara",
    "rincianBarang": "Kecap",
    "nominal": 24000,
    "catatanNominal": ""
  },
  {
    "tanggal": "2026-08-17",
    "bulan": "2026-08",
    "kegiatan": "Acara Tuguran & Doa Bersama Malam 17 Agustus 2026",
    "subkategori": "Hadiah & Doorprize",
    "rincianBarang": "Permen",
    "nominal": 28000,
    "catatanNominal": ""
  },
  {
    "tanggal": "2026-08-17",
    "bulan": "2026-08",
    "kegiatan": "Acara Tuguran & Doa Bersama Malam 17 Agustus 2026",
    "subkategori": "Konsumsi & Bahan Acara",
    "rincianBarang": "Sosis",
    "nominal": 38000,
    "catatanNominal": ""
  },
  {
    "tanggal": "2026-08-17",
    "bulan": "2026-08",
    "kegiatan": "Acara Tuguran & Doa Bersama Malam 17 Agustus 2026",
    "subkategori": "Konsumsi & Bahan Acara",
    "rincianBarang": "Bakso",
    "nominal": 60000,
    "catatanNominal": ""
  },
  {
    "tanggal": "2026-08-17",
    "bulan": "2026-08",
    "kegiatan": "Acara Tuguran & Doa Bersama Malam 17 Agustus 2026",
    "subkategori": "Administrasi & Cetak",
    "rincianBarang": "Print & FC",
    "nominal": 11600,
    "catatanNominal": ""
  },
  {
    "tanggal": "2026-10-01",
    "bulan": "2026-10",
    "kegiatan": "Acara Ulang Tahun PRAJA 21 & Camping di Basecamp Perantunan",
    "subkategori": "Perlengkapan & Logistik Camping",
    "rincianBarang": "Kebutuhan camping, perlengkapan kegiatan, dan operasional basecamp (kekurangan Rp143.500 diambilkan dari kas)",
    "nominal": 1421500,
    "catatanNominal": ""
  }
];

function renderSubkategoriPengeluaran() {
  const tbody = document.getElementById("tabelSubkategoriBody");
  const tfoot = document.getElementById("tabelSubkategoriFoot");
  if (!tbody) return;

  const elBulan = document.getElementById("filterBulan");
  const filterBulan = elBulan ? elBulan.value : "all";

  const filtered = rincianPengeluaran.filter((item) => {
    return filterBulan === "all" || item.bulan === filterBulan;
  });

  if (filtered.length === 0) {
    tbody.innerHTML = '<tr><td colspan="5" style="text-align:center;">Belum ada rincian barang pengeluaran untuk bulan ini.</td></tr>';
    if (tfoot) tfoot.innerHTML = "";
    return;
  }

  let totalSub = 0;
  tbody.innerHTML = filtered
    .map((item) => {
      const hasNom = typeof item.nominal === "number" && item.nominal > 0;
      if (hasNom) totalSub += item.nominal;
      const nominalCell = hasNom
        ? `<span class="amount-keluar">${formatRupiah(item.nominal)}</span>`
        : `<span class="subcat-note">${item.catatanNominal || "-"}</span>`;
      return `
        <tr>
          <td>${item.tanggal}</td>
          <td>${item.kegiatan}</td>
          <td><span class="badge-subcat">${item.subkategori}</span></td>
          <td>${item.rincianBarang}</td>
          <td>${nominalCell}</td>
        </tr>
      `;
    })
    .join("");

  if (tfoot) {
    tfoot.innerHTML = `
      <tr style="background:#f8f9fb;font-weight:700;">
        <td colspan="4" style="text-align:right;">Total Rincian Ditampilkan (${filtered.length} item)</td>
        <td class="amount-keluar">${formatRupiah(totalSub)}</td>
      </tr>
    `;
  }
}

function formatRupiah(angka) {
  return "Rp" + Number(angka).toLocaleString("id-ID");
}

function renderRekapJimpitan() {
  const container = document.getElementById("rekapJimpitanBody");
  if (!container) return;

  const perBulan = {};
  transaksiKeuangan.forEach((item) => {
    if (item.kategori === "Jimpitan Harian") {
      perBulan[item.bulan] = (perBulan[item.bulan] || 0) + item.nominal;
    }
  });

  const rows = Object.keys(perBulan)
    .sort()
    .map((b) => `
      <tr>
        <td>${namaBulan[b] || b}</td>
        <td class="amount-masuk">${formatRupiah(perBulan[b])}</td>
      </tr>
    `)
    .join("");

  container.innerHTML = rows;
}

function renderKeuangan() {
  const elBulan = document.getElementById("filterBulan");
  const elTipe = document.getElementById("filterTipe");
  const elKat = document.getElementById("filterKategori");

  const filterBulan = elBulan ? elBulan.value : "all";
  const filterTipe = elTipe ? elTipe.value : "all";
  const filterKategori = elKat ? elKat.value : "all";
  const tbody = document.getElementById("tabelTransaksiBody");

  const filtered = transaksiKeuangan.filter((item) => {
    const matchBulan = filterBulan === "all" || item.bulan === filterBulan;
    const matchTipe = filterTipe === "all" || item.tipe === filterTipe;
    const matchKategori = filterKategori === "all" || item.kategori === filterKategori;
    return matchBulan && matchTipe && matchKategori;
  });

  let totalMasuk = 0;
  let totalKeluar = 0;

  filtered.forEach((item) => {
    if (item.tipe === "masuk") totalMasuk += item.nominal;
    else totalKeluar += item.nominal;
  });

  const elMasuk = document.getElementById("totalMasuk");
  const elKeluar = document.getElementById("totalKeluar");
  const elSaldo = document.getElementById("saldoAkhir");
  if (elMasuk) elMasuk.textContent = formatRupiah(totalMasuk);
  if (elKeluar) elKeluar.textContent = formatRupiah(totalKeluar);
  if (elSaldo) elSaldo.textContent = formatRupiah(totalMasuk - totalKeluar);

  if (!tbody) return;

  if (filtered.length === 0) {
    tbody.innerHTML = '<tr><td colspan="5" style="text-align:center;">Belum ada data transaksi untuk filter ini.</td></tr>';
    return;
  }

  tbody.innerHTML = filtered
    .map((item) => {
      const isMasuk = item.tipe === "masuk";
      const nominalText = item.nominal === 0 ? "Libur / -" : `${isMasuk ? "+" : "-"} ${formatRupiah(item.nominal)}`;
      return `
        <tr>
          <td>${item.tanggal}</td>
          <td>${item.keterangan}</td>
          <td>${item.kategori}</td>
          <td><span class="badge-type ${isMasuk ? "badge-masuk" : "badge-keluar"}">${isMasuk ? "Pemasukan" : "Pengeluaran"}</span></td>
          <td class="${isMasuk ? "amount-masuk" : "amount-keluar"}">${nominalText}</td>
        </tr>
      `;
    })
    .join("");
}

function populateFilters() {
  const selectBulan = document.getElementById("filterBulan");
  if (selectBulan) {
    const bulanSet = [...new Set(transaksiKeuangan.map((t) => t.bulan))].sort().reverse();
    bulanSet.forEach((b) => {
      const opt = document.createElement("option");
      opt.value = b;
      opt.textContent = namaBulan[b] || b;
      selectBulan.appendChild(opt);
    });
  }

  const selectKat = document.getElementById("filterKategori");
  if (selectKat) {
    const katSet = [...new Set(transaksiKeuangan.map((t) => t.kategori))].sort();
    katSet.forEach((k) => {
      const opt = document.createElement("option");
      opt.value = k;
      opt.textContent = k;
      selectKat.appendChild(opt);
    });
  }
}

function initKeuangan() {
  populateFilters();
  renderRekapJimpitan();
  renderKeuangan();
  renderSubkategoriPengeluaran();

  const elBulan = document.getElementById("filterBulan");
  const elTipe = document.getElementById("filterTipe");
  const elKat = document.getElementById("filterKategori");
  if (elBulan) elBulan.addEventListener("change", () => { renderKeuangan(); renderSubkategoriPengeluaran(); });
  if (elTipe) elTipe.addEventListener("change", renderKeuangan);
  if (elKat) elKat.addEventListener("change", renderKeuangan);
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initKeuangan);
} else {
  initKeuangan();
}
