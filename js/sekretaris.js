const TEMPLATE_SURAT = {
  U: {
    perihal: "Undangan Rapat Rutin PRAJA 21",
    showDetail: true,
    defaultDivisi: "PRESIDIUM",
    pembuka:
      "Dengan hormat, sehubungan dengan agenda rutin serta peningkatan koordinasi kepengurusan Perkumpulan Remaja RT 02 RW 01 (PRAJA 21), bersama ini kami mengundang Saudara/i untuk hadir pada kegiatan yang akan dilaksanakan pada:",
    penutup:
      "Mengingat pentingnya acara tersebut, dimohon kehadiran Saudara/i tepat pada waktunya. Atas perhatian dan kehadirannya kami ucapkan terima kasih."
  },
  Pm: {
    perihal: "Pemberitahuan Kegiatan PRAJA 21",
    showDetail: true,
    defaultDivisi: "PRESIDIUM",
    pembuka:
      "Dengan hormat, melalui surat ini kami pengurus Perkumpulan Remaja RT 02 RW 01 (PRAJA 21) bermaksud memberitahukan pelaksanaan kegiatan yang akan diselenggarakan pada:",
    penutup:
      "Demikian pemberitahuan ini kami sampaikan agar dapat menjadi perhatian bersama. Atas dukungan dan kerja samanya kami ucapkan terima kasih."
  },
  PIK: {
    perihal: "Permohonan Ijin Kegiatan",
    showDetail: true,
    defaultDivisi: "He",
    pembuka:
      "Dengan hormat, dalam rangka pelaksanaan program kerja Perkumpulan Remaja RT 02 RW 01 (PRAJA 21), kami memohon izin untuk menyelenggarakan kegiatan pada:",
    penutup:
      "Demikian permohonan izin kegiatan ini kami sampaikan. Besar harapan kami atas dukungan dan izin yang diberikan. Atas perhatiannya kami ucapkan terima kasih."
  },
  PA: {
    perihal: "Permohonan Peminjaman Alat",
    showDetail: true,
    defaultDivisi: "Pr",
    pembuka:
      "Dengan hormat, sehubungan dengan akan diadakannya kegiatan oleh PRAJA 21, kami bermaksud memohon izin peminjaman perlengkapan/alat pendukung untuk digunakan pada:",
    penutup:
      "Kami berkomitmen menjaga serta mengembalikan seluruh alat dalam kondisi baik sesuai waktu yang ditentukan. Atas bantuannya kami ucapkan terima kasih."
  },
  PT: {
    perihal: "Permohonan Peminjaman Tempat",
    showDetail: true,
    defaultDivisi: "He",
    pembuka:
      "Dengan hormat, dalam rangka mendukung kelancaran kegiatan Perkumpulan Remaja RT 02 RW 01 (PRAJA 21), kami memohon izin peminjaman tempat yang akan digunakan pada:",
    penutup:
      "Kami akan menjaga kebersihan dan ketertiban tempat selama serta setelah kegiatan berlangsung. Atas perhatian dan izin yang diberikan kami ucapkan terima kasih."
  },
  PS: {
    perihal: "Permohonan Sponsorship",
    showDetail: true,
    defaultDivisi: "He",
    pembuka:
      "Dengan hormat, sehubungan dengan penyelenggaraan kegiatan kepemudaan dan sosial oleh PRAJA 21, kami mengajak Bapak/Ibu/Pimpinan untuk berpartisipasi sebagai sponsor pada acara:",
    penutup:
      "Besar harapan kami terjalin kerja sama yang saling bermanfaat. Atas perhatian dan dukungan yang diberikan kami ucapkan terima kasih."
  },
  PD: {
    perihal: "Permohonan Donatur",
    showDetail: true,
    defaultDivisi: "Br",
    pembuka:
      "Dengan hormat, guna menyukseskan kegiatan sosial kemasyarakatan Perkumpulan Remaja RT 02 RW 01 (PRAJA 21), kami membuka kesempatan bagi Bapak/Ibu untuk berpartisipasi sebagai donatur pada:",
    penutup:
      "Semoga kebaikan dan dukungan Bapak/Ibu membawa manfaat bagi lingkungan kita bersama. Atas perhatian dan partisipasinya kami ucapkan terima kasih."
  },
  PP: {
    perihal: "Permohonan Pembicara / Moderator",
    showDetail: true,
    defaultDivisi: "Psm",
    pembuka:
      "Dengan hormat, dalam rangka meningkatkan wawasan dan kapasitas pemuda RT 02 RW 01, kami memohon kesediaan Bapak/Ibu/Saudara untuk berkenan menjadi pembicara/moderator pada:",
    penutup:
      "Besar harapan kami Bapak/Ibu/Saudara dapat berkenan hadir dan berbagi ilmu. Atas perhatian dan kesediaannya kami ucapkan terima kasih."
  },
  Del: {
    perihal: "Surat Tugas / Delegasi",
    showDetail: true,
    defaultDivisi: "PRESIDIUM",
    pembuka:
      "Dengan hormat, bersama surat ini pengurus PRAJA 21 menugaskan perwakilan anggota untuk menghadiri dan mewakili organisasi pada kegiatan berikut:",
    penutup:
      "Demikian surat delegasi ini dibuat untuk dapat dipergunakan sebagaimana mestinya."
  },
  Per: {
    perihal: "Surat Peringatan",
    showDetail: false,
    defaultDivisi: "PRESIDIUM",
    pembuka:
      "Dengan hormat, berdasarkan evaluasi kedisiplinan dan tata tertib Perkumpulan Remaja RT 02 RW 01 (PRAJA 21), bersama ini kami menyampaikan surat peringatan serta ajakan pembinaan agar dapat memperbaiki komitmen keanggotaan.",
    penutup:
      "Demikian surat peringatan ini disampaikan untuk menjadi perhatian bersama. Besar harapan kami agar hal ini dapat ditindaklanjuti secara kekeluargaan."
  },
  MO: {
    perihal: "MEMO Internal PRAJA 21",
    showDetail: false,
    defaultDivisi: "Se",
    pembuka:
      "Berikut disampaikan memo internal kepada pengurus/divisi terkait untuk segera ditindaklanjuti sesuai koordinasi organisasi PRAJA 21.",
    penutup:
      "Demikian memo ini disampaikan. Atas perhatian dan kerja samanya diucapkan terima kasih."
  },
  Ism: {
    perihal: "Surat Istimewa PRAJA 21",
    showDetail: false,
    defaultDivisi: "PRESIDIUM",
    pembuka:
      "Dengan hormat, melalui surat ini kami pengurus PRAJA 21 menyampaikan hal khusus yang memerlukan perhatian bersama dari seluruh pihak terkait.",
    penutup:
      "Demikian surat ini kami sampaikan untuk dipergunakan sebagaimana mestinya. Atas perhatiannya kami ucapkan terima kasih."
  },
  SI: {
    perihal: "Surat Pemberitahuan Tindak Lanjut (Somasi)",
    showDetail: false,
    defaultDivisi: "PRESIDIUM",
    pembuka:
      "Dengan hormat, melalui surat ini kami menyampaikan pemberitahuan tindak lanjut resmi terkait hal-hal yang perlu diselesaikan sesuai kesepakatan dan ketentuan organisasi PRAJA 21.",
    penutup:
      "Diharapkan pihak terkait dapat segera menghubungi pengurus untuk penyelesaian secara musyawarah."
  },
  Nov: {
    perihal: "Nota / Invoice Pembayaran PRAJA 21",
    showDetail: false,
    defaultDivisi: "Br",
    pembuka:
      "Dengan hormat, bersama surat ini kami sampaikan bukti/keterangan nota pembayaran terkait transaksi keuangan organisasi PRAJA 21.",
    penutup:
      "Untuk rincian item dan nominal pembayaran lengkap, silakan gunakan halaman Generator Nota / Invoice pada menu Keuangan."
  }
};

function formatTglIndoSk(dateStr) {
  if (!dateStr) return "-";
  const d = new Date(dateStr + "T00:00:00");
  if (isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
}

function populateSelects() {
  const selJenis = document.getElementById("skJenis");
  selJenis.innerHTML = PRAJA_KODE_SURAT.map(
    (k) => `<option value="${k.kode}">${k.kode} — ${k.nama}</option>`
  ).join("");
  selJenis.value = "U";

  const selDiv = document.getElementById("skDivisi");
  selDiv.innerHTML = PRAJA_KODE_DIVISI.map(
    (d) => `<option value="${d.kode}">${d.nama}</option>`
  ).join("");
  selDiv.value = "PRESIDIUM";
}

function applyTemplateByJenis(kode) {
  const tpl = TEMPLATE_SURAT[kode] || TEMPLATE_SURAT.U;
  document.getElementById("skPerihal").value = tpl.perihal;
  document.getElementById("skIsiPembuka").value = tpl.pembuka;
  document.getElementById("skIsiPenutup").value = tpl.penutup;
  if (tpl.defaultDivisi !== undefined) {
    document.getElementById("skDivisi").value = tpl.defaultDivisi;
  }
  const box = document.getElementById("skAcaraBox");
  const detailTbl = document.getElementById("prevSkDetailTable");
  if (box) box.style.display = tpl.showDetail ? "block" : "none";
  if (detailTbl) detailTbl.style.display = tpl.showDetail ? "table" : "none";
  updateNomorAndPreview();
}

function updateNomorAndPreview() {
  const kode = document.getElementById("skJenis").value;
  const divKode = document.getElementById("skDivisi").value;
  const tanggal = document.getElementById("skTanggal").value;
  const panitia = document.getElementById("skPanitia").value;

  const urut = prajaGetNextUrut();
  const nomor = prajaBuildNomorSurat({
    urut,
    kodeSurat: kode,
    kodeDivisi: divKode,
    mode: panitia.trim() ? "panitia" : "praja",
    namaPanitia: panitia,
    tanggal
  });
  document.getElementById("skNomor").value = nomor;

  // Kop Surat 2 Logo Logic
  const divObj = PRAJA_KODE_DIVISI.find((d) => d.kode === divKode) || PRAJA_KODE_DIVISI[0];
  const logoRight = document.getElementById("prevKopLogoRight");
  const kopDivLabel = document.getElementById("prevKopDivisi");
  if (divObj.logo) {
    logoRight.src = divObj.logo;
    logoRight.style.display = "block";
    kopDivLabel.textContent = divObj.labelKop;
    kopDivLabel.style.display = "block";
  } else {
    logoRight.style.display = "none";
    kopDivLabel.style.display = "none";
  }

  document.getElementById("prevSkDateLine").textContent =
    "Dusun Krajan, Desa Munding, " + formatTglIndoSk(tanggal);
  document.getElementById("prevSkNomor").textContent = nomor;
  document.getElementById("prevSkLampiran").textContent =
    document.getElementById("skLampiran").value || "-";
  document.getElementById("prevSkSifat").textContent =
    document.getElementById("skSifat").value;
  document.getElementById("prevSkPerihal").textContent =
    document.getElementById("skPerihal").value;
  document.getElementById("prevSkTujuan").textContent =
    document.getElementById("skTujuan").value;
  document.getElementById("prevSkPembuka").textContent =
    document.getElementById("skIsiPembuka").value;
  document.getElementById("prevSkPenutup").textContent =
    document.getElementById("skIsiPenutup").value;

  document.getElementById("prevSkHariTgl").textContent =
    document.getElementById("skHariTgl").value;
  document.getElementById("prevSkWaktu").textContent =
    document.getElementById("skWaktu").value;
  document.getElementById("prevSkTempat").textContent =
    document.getElementById("skTempatAcara").value;
  document.getElementById("prevSkAgenda").textContent =
    document.getElementById("skAgenda").value;

  const showTtd2 = document.getElementById("skShowTtd2").checked;
  const signGrid = document.getElementById("prevSkSignGrid");
  const ttd2Wrap = document.getElementById("prevSkTtd2Wrap");
  document.getElementById("prevSkTtd1Jab").textContent =
    document.getElementById("skTtd1Jab").value;
  document.getElementById("prevSkTtd1Nama").textContent =
    document.getElementById("skTtd1Nama").value;
  document.getElementById("prevSkTtd2Jab").textContent =
    document.getElementById("skTtd2Jab").value;
  document.getElementById("prevSkTtd2Nama").textContent =
    document.getElementById("skTtd2Nama").value;
  ttd2Wrap.style.display = showTtd2 ? "block" : "none";
  signGrid.className = showTtd2 ? "tnr-sign-grid" : "tnr-sign-grid single";
}

function renderHistoriTable() {
  const tbody = document.getElementById("historiSuratBody");
  if (!tbody) return;
  const all = prajaGetAllHistori();
  document.getElementById("statTotalSurat").textContent = all.length;
  document.getElementById("statNextNomor").textContent = prajaFormatUrut(prajaGetNextUrut());

  tbody.innerHTML = all
    .map((item) => {
      const aksi = item.bawaan
        ? '<span style="font-size:12px;color:#888;">Arsip Resmi</span>'
        : `<button type="button" class="btn-remove" data-delurut="${item.urut}" title="Hapus catatan">&times;</button>`;
      return `
        <tr>
          <td><strong>${prajaFormatUrut(item.urut)}</strong></td>
          <td><code>${item.nomor}</code></td>
          <td>${item.bulanLabel || item.tanggal}</td>
          <td><span class="badge-kode">${item.kode}</span></td>
          <td>${item.divisi}</td>
          <td>${item.perihal}</td>
          <td>${item.tujuan}</td>
          <td>${aksi}</td>
        </tr>
      `;
    })
    .join("");

  tbody.querySelectorAll("button[data-delurut]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      prajaDeleteCustomHistori(e.target.dataset.delurut);
      renderHistoriTable();
      updateNomorAndPreview();
    });
  });
}

function switchTab(tabName) {
  document.querySelectorAll(".sek-tab").forEach((b) => {
    b.classList.toggle("active", b.dataset.tab === tabName);
  });
  document.querySelectorAll(".sek-panel").forEach((p) => {
    p.classList.toggle("active", p.id === "tab-" + tabName);
  });
}

function initSekretaris() {
  const tglEl = document.getElementById("skTanggal");
  if (tglEl && !tglEl.value) tglEl.value = new Date().toISOString().slice(0, 10);

  populateSelects();
  applyTemplateByJenis("U");
  renderHistoriTable();

  document.querySelectorAll(".sek-tab").forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });

  if (window.location.hash === "#histori") switchTab("histori");
  else if (window.location.hash === "#dokumen") switchTab("dokumen");

  document.getElementById("skJenis").addEventListener("change", (e) => {
    applyTemplateByJenis(e.target.value);
  });

  [
    "skDivisi", "skPanitia", "skTanggal", "skLampiran", "skSifat",
    "skPerihal", "skTujuan", "skHariTgl", "skWaktu", "skTempatAcara",
    "skAgenda", "skIsiPembuka", "skIsiPenutup", "skTtd1Jab", "skTtd1Nama",
    "skTtd2Jab", "skTtd2Nama", "skShowTtd2"
  ].forEach((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener("input", updateNomorAndPreview);
      el.addEventListener("change", updateNomorAndPreview);
    }
  });

  document.getElementById("btnPrintSuratResmi").addEventListener("click", () => {
    window.print();
  });

  document.getElementById("btnCatatHistori").addEventListener("click", () => {
    const kode = document.getElementById("skJenis").value;
    const divKode = document.getElementById("skDivisi").value;
    const divObj = PRAJA_KODE_DIVISI.find((d) => d.kode === divKode) || PRAJA_KODE_DIVISI[0];
    const urut = prajaGetNextUrut();
    const nomor = document.getElementById("skNomor").value;
    const tanggal = document.getElementById("skTanggal").value;
    prajaAddHistoriEntry({
      urut,
      nomor,
      tanggal,
      bulanLabel: formatTglIndoSk(tanggal),
      kode,
      divisi: divObj.nama,
      perihal: document.getElementById("skPerihal").value,
      tujuan: document.getElementById("skTujuan").value.replace(/\n/g, ", ")
    });
    renderHistoriTable();
    updateNomorAndPreview();
    const st = document.getElementById("catatStatus");
    st.textContent = `Nomor ${nomor} berhasil dicatat ke Histori! Nomor berikutnya otomatis ${prajaFormatUrut(prajaGetNextUrut())}.`;
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initSekretaris);
} else {
  initSekretaris();
}
