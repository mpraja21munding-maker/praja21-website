// =========================================================================
// DATA LAPORAN KEUANGAN PRAJA 21
// Cara update dari Acode (Android):
// Cukup tambah baris baru di dalam daftar `transaksiKeuangan` di bawah ini.
// Tipe: "masuk" atau "keluar"
// Bulan format: "YYYY-MM" (contoh: "2026-12" untuk Desember 2026)
// =========================================================================
const transaksiKeuangan = [
  {
    tanggal: "2026-12-06",
    bulan: "2026-12",
    keterangan: "Pendapatan Jimpitan Tanggal 06/12",
    kategori: "Jimpitan Harian",
    tipe: "masuk",
    nominal: 31500
  },
  {
    tanggal: "2026-12-07",
    bulan: "2026-12",
    keterangan: "Rekap Jimpitan Harian Minggu 1 (Rp500 x 40 rumah x 7 hari)",
    kategori: "Jimpitan Harian",
    tipe: "masuk",
    nominal: 140000
  },
  {
    tanggal: "2026-12-07",
    bulan: "2026-12",
    keterangan: "Konsumsi Rapat Persiapan Penutupan Tahun",
    kategori: "Kegiatan & Rapat",
    tipe: "keluar",
    nominal: 85000
  }
];

function formatRupiah(angka) {
  return "Rp" + Number(angka).toLocaleString("id-ID");
}

function renderKeuangan() {
  const filterBulan = document.getElementById("filterBulan").value;
  const filterTipe = document.getElementById("filterTipe").value;
  const tbody = document.getElementById("tabelTransaksiBody");

  const filtered = transaksiKeuangan.filter((item) => {
    const matchBulan = filterBulan === "all" || item.bulan === filterBulan;
    const matchTipe = filterTipe === "all" || item.tipe === filterTipe;
    return matchBulan && matchTipe;
  });

  let totalMasuk = 0;
  let totalKeluar = 0;

  filtered.forEach((item) => {
    if (item.tipe === "masuk") totalMasuk += item.nominal;
    else totalKeluar += item.nominal;
  });

  document.getElementById("totalMasuk").textContent = formatRupiah(totalMasuk);
  document.getElementById("totalKeluar").textContent = formatRupiah(totalKeluar);
  document.getElementById("saldoAkhir").textContent = formatRupiah(totalMasuk - totalKeluar);

  if (filtered.length === 0) {
    tbody.innerHTML = '<tr><td colspan="5" style="text-align:center;">Belum ada data transaksi untuk filter ini.</td></tr>';
    return;
  }

  tbody.innerHTML = filtered
    .map((item) => {
      const isMasuk = item.tipe === "masuk";
      return `
        <tr>
          <td>${item.tanggal}</td>
          <td>${item.keterangan}</td>
          <td>${item.kategori}</td>
          <td><span class="badge-type ${isMasuk ? "badge-masuk" : "badge-keluar"}">${isMasuk ? "Pemasukan" : "Pengeluaran"}</span></td>
          <td class="${isMasuk ? "amount-masuk" : "amount-keluar"}">${isMasuk ? "+" : "-"} ${formatRupiah(item.nominal)}</td>
        </tr>
      `;
    })
    .join("");
}

function populateBulanFilter() {
  const select = document.getElementById("filterBulan");
  const bulanSet = [...new Set(transaksiKeuangan.map((t) => t.bulan))].sort().reverse();
  bulanSet.forEach((b) => {
    const opt = document.createElement("option");
    opt.value = b;
    opt.textContent = b;
    select.appendChild(opt);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  populateBulanFilter();
  renderKeuangan();
  document.getElementById("filterBulan").addEventListener("change", renderKeuangan);
  document.getElementById("filterTipe").addEventListener("change", renderKeuangan);
});
