let recipients = [
  { nama: "Bapak / Ibu / Saudara Penerima 1", ket: "RT 02 RW 01, Dusun Krajan" },
  { nama: "Bapak / Ibu / Saudara Penerima 2", ket: "RT 02 RW 01, Dusun Krajan" }
];

let billItems = [
  { uraian: "Iuran / Tagihan Kegiatan PRAJA 21", qty: 1, harga: 50000 }
];

function formatRupiahST(angka) {
  return "Rp" + Number(angka || 0).toLocaleString("id-ID");
}

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function formatTanggalIndo(dateStr) {
  if (!dateStr) return "-";
  const d = new Date(dateStr + "T00:00:00");
  if (isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric"
  });
}

function renderRecipientsEditor() {
  const container = document.getElementById("recipientsContainer");
  if (!container) return;

  container.innerHTML = recipients
    .map(
      (rec, idx) => `
      <div class="recipient-row">
        <input type="text" value="${escapeHtml(rec.nama)}" data-ridx="${idx}" data-rfield="nama" placeholder="Nama penerima">
        <input type="text" value="${escapeHtml(rec.ket)}" data-ridx="${idx}" data-rfield="ket" placeholder="Alamat / Keterangan">
        <button type="button" class="btn-remove" data-rremove="${idx}" title="Hapus penerima">&times;</button>
      </div>
    `
    )
    .join("");

  container.querySelectorAll("input").forEach((inp) => {
    inp.addEventListener("input", (e) => {
      const i = Number(e.target.dataset.ridx);
      const f = e.target.dataset.rfield;
      recipients[i][f] = e.target.value;
      renderPreview();
    });
  });

  container.querySelectorAll("button[data-rremove]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      if (recipients.length <= 1) return;
      recipients.splice(Number(e.target.dataset.rremove), 1);
      const stNoEl = document.getElementById("stNomor");
  if (stNoEl && typeof prajaBuildNomorSurat === "function") {
    stNoEl.value = prajaBuildNomorSurat({
      kodeSurat: "Pm",
      kodeDivisi: "Br",
      tanggal: elTgl ? elTgl.value : ""
    });
  }
  renderRecipientsEditor();
      renderPreview();
    });
  });
}

function renderItemsEditor() {
  const container = document.getElementById("stItemsContainer");
  if (!container) return;

  container.innerHTML = billItems
    .map(
      (it, idx) => `
      <div class="item-row">
        <input type="text" value="${escapeHtml(it.uraian)}" data-iidx="${idx}" data-ifield="uraian" placeholder="Uraian tagihan">
        <input type="number" min="1" value="${it.qty}" data-iidx="${idx}" data-ifield="qty" placeholder="Qty">
        <input type="number" min="0" value="${it.harga}" data-iidx="${idx}" data-ifield="harga" placeholder="Nominal">
        <button type="button" class="btn-remove" data-iremove="${idx}" title="Hapus item">&times;</button>
      </div>
    `
    )
    .join("");

  container.querySelectorAll("input").forEach((inp) => {
    inp.addEventListener("input", (e) => {
      const i = Number(e.target.dataset.iidx);
      const f = e.target.dataset.ifield;
      billItems[i][f] = f === "uraian" ? e.target.value : Number(e.target.value || 0);
      renderPreview();
    });
  });

  container.querySelectorAll("button[data-iremove]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      if (billItems.length <= 1) return;
      billItems.splice(Number(e.target.dataset.iremove), 1);
      renderItemsEditor();
      renderPreview();
    });
  });
}

function buildSuratSheetHtml(targetRecipients, data) {
  let total = 0;
  const rowsHtml = billItems
    .map((it, idx) => {
      const qty = Number(it.qty || 0);
      const harga = Number(it.harga || 0);
      const sub = qty * harga;
      total += sub;
      return `
        <tr>
          <td>${idx + 1}</td>
          <td>${escapeHtml(it.uraian || "-")}</td>
          <td class="num">${qty}</td>
          <td class="num">${formatRupiahST(harga)}</td>
          <td class="num">${formatRupiahST(sub)}</td>
        </tr>
      `;
    })
    .join("");

  let kepadaHtml = "";
  if (targetRecipients.length === 1) {
    const r = targetRecipients[0];
    kepadaHtml = `
      <div class="surat-kepada">
        Kepada Yth.<br>
        <strong>${escapeHtml(r.nama || "-")}</strong><br>
        <span>${escapeHtml(r.ket || "di Tempat")}</span>
      </div>
    `;
  } else {
    const listHtml = targetRecipients
      .map(
        (r) =>
          `<li><strong>${escapeHtml(r.nama || "-")}</strong>${r.ket ? ` — ${escapeHtml(r.ket)}` : ""}</li>`
      )
      .join("");
    kepadaHtml = `
      <div class="surat-kepada">
        Kepada Yth.:
        <ul>${listHtml}</ul>
        <span>di Tempat</span>
      </div>
    `;
  }

  const signHtml = data.showTtd2
    ? `
      <div class="surat-sign-grid">
        <div>
          <div>${escapeHtml(data.ttd1Jabatan)}</div>
          <div class="surat-sign-space"></div>
          <div class="surat-sign-name">${escapeHtml(data.ttd1Nama || "........................")}</div>
        </div>
        <div>
          <div>${escapeHtml(data.ttd2Jabatan)}</div>
          <div class="surat-sign-space"></div>
          <div class="surat-sign-name">${escapeHtml(data.ttd2Nama || "........................")}</div>
        </div>
      </div>
    `
    : `
      <div class="surat-sign-grid single">
        <div>
          <div>${escapeHtml(data.ttd1Jabatan)}</div>
          <div class="surat-sign-space"></div>
          <div class="surat-sign-name">${escapeHtml(data.ttd1Nama || "........................")}</div>
        </div>
      </div>
    `;

  const dueHtml = data.batasWaktu
    ? `<div class="surat-due-box"><strong>Batas Waktu Pembayaran:</strong> ${escapeHtml(formatTanggalIndo(data.batasWaktu))}</div>`
    : "";

  const payHtml = data.metode
    ? `<div class="surat-pay-box"><strong>Metode / Instruksi Pembayaran:</strong><br>${escapeHtml(data.metode)}</div>`
    : "";

  return `
    <div class="surat-sheet">
      <div class="surat-kop">
        <img src="assets/logo/logo-praja21.png" alt="Logo PRAJA 21">
        <div class="surat-kop-text">
          <h3>PRAJA 21</h3>
          <div class="sub">PERKUMPULAN REMAJA RT 02 RW 01</div>
          <p>Dusun Krajan, Desa Munding, Kec. Bergas, Kab. Semarang<br>Email: mpraja21.munding@gmail.com | Instagram: @praja.21_</p>
        </div>
      </div>

      <div class="surat-date-line">
        ${escapeHtml(data.tempat)}, ${escapeHtml(formatTanggalIndo(data.tanggal))}
      </div>

      <table class="surat-meta-table">
        <tr><td>Nomor</td><td>:</td><td>${escapeHtml(data.nomor)}</td></tr>
        <tr><td>Lampiran</td><td>:</td><td>${escapeHtml(data.lampiran || "-")}</td></tr>
        <tr><td>Perihal</td><td>:</td><td><strong>${escapeHtml(data.perihal)}</strong></td></tr>
      </table>

      ${kepadaHtml}

      <div class="surat-body">
        <p>${escapeHtml(data.pembuka)}</p>

        <table class="inv-table">
          <thead>
            <tr>
              <th>No</th>
              <th>Uraian Tagihan</th>
              <th class="num">Qty</th>
              <th class="num">Nominal</th>
              <th class="num">Subtotal</th>
            </tr>
          </thead>
          <tbody>${rowsHtml}</tbody>
        </table>

        <div class="inv-total-box" style="margin-bottom:10px;">
          <div class="inv-total-inner">
            <span>Total Tagihan</span>
            <span>${formatRupiahST(total)}</span>
          </div>
        </div>

        ${dueHtml}
        ${payHtml}

        <p>${escapeHtml(data.penutup)}</p>
      </div>

      ${signHtml}
    </div>
  `;
}

function renderPreview() {
  const container = document.getElementById("suratPreviewContainer");
  const infoEl = document.getElementById("previewCountInfo");
  if (!container) return;

  const data = {
    nomor: document.getElementById("stNomor").value,
    tanggal: document.getElementById("stTanggal").value,
    lampiran: document.getElementById("stLampiran").value,
    tempat: document.getElementById("stTempat").value,
    perihal: document.getElementById("stPerihal").value,
    batasWaktu: document.getElementById("stBatasWaktu").value,
    mode: document.getElementById("stModeCetak").value,
    pembuka: document.getElementById("stPembuka").value,
    metode: document.getElementById("stMetode").value,
    penutup: document.getElementById("stPenutup").value,
    ttd1Jabatan: document.getElementById("stTtd1Jabatan").value,
    ttd1Nama: document.getElementById("stTtd1Nama").value,
    ttd2Jabatan: document.getElementById("stTtd2Jabatan").value,
    ttd2Nama: document.getElementById("stTtd2Nama").value,
    showTtd2: document.getElementById("stShowTtd2").checked
  };

  if (data.mode === "pisah") {
    container.innerHTML = recipients.map((r) => buildSuratSheetHtml([r], data)).join("");
    if (infoEl) infoEl.textContent = `${recipients.length} halaman surat (1 surat per penerima)`;
  } else {
    container.innerHTML = buildSuratSheetHtml(recipients, data);
    if (infoEl) infoEl.textContent = `1 surat bersama (${recipients.length} penerima)`;
  }
}

function initSuratTagihan() {
  const today = new Date().toISOString().slice(0, 10);
  const dueDate = new Date(Date.now() + 7 * 86400000).toISOString().slice(0, 10);
  const elTgl = document.getElementById("stTanggal");
  const elDue = document.getElementById("stBatasWaktu");
  if (elTgl && !elTgl.value) elTgl.value = today;
  if (elDue && !elDue.value) elDue.value = dueDate;

  renderRecipientsEditor();
  renderItemsEditor();
  renderPreview();

  const ids = [
    "stNomor", "stTanggal", "stLampiran", "stTempat", "stPerihal",
    "stBatasWaktu", "stModeCetak", "stPembuka", "stMetode", "stPenutup",
    "stTtd1Jabatan", "stTtd1Nama", "stTtd2Jabatan", "stTtd2Nama", "stShowTtd2"
  ];
  ids.forEach((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener("input", renderPreview);
      el.addEventListener("change", renderPreview);
    }
  });

  document.getElementById("btnAddRecipient").addEventListener("click", () => {
    recipients.push({
      nama: `Penerima ${recipients.length + 1}`,
      ket: "RT 02 RW 01, Dusun Krajan"
    });
    renderRecipientsEditor();
    renderPreview();
  });

  document.getElementById("btnAddStItem").addEventListener("click", () => {
    billItems.push({ uraian: "Item tagihan baru", qty: 1, harga: 0 });
    renderItemsEditor();
    renderPreview();
  });

  document.getElementById("btnPrintSurat").addEventListener("click", () => {
    window.print();
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initSuratTagihan);
} else {
  initSuratTagihan();
}
