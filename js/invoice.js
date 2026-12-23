let invoiceItems = [
  { nama: "Iuran / Pembayaran Kegiatan PRAJA 21", qty: 1, harga: 50000 }
];

function formatRp(num) {
  return "Rp" + Number(num || 0).toLocaleString("id-ID");
}

function renderItemInputs() {
  const container = document.getElementById("itemsContainer");
  if (!container) return;

  container.innerHTML = invoiceItems
    .map(
      (item, idx) => `
      <div class="item-row">
        <input type="text" placeholder="Nama item / keperluan" value="${item.nama}" data-idx="${idx}" data-field="nama">
        <input type="number" min="1" placeholder="Qty" value="${item.qty}" data-idx="${idx}" data-field="qty">
        <input type="number" min="0" placeholder="Harga (Rp)" value="${item.harga}" data-idx="${idx}" data-field="harga">
        <button type="button" class="btn-remove" data-remove="${idx}" title="Hapus item">&times;</button>
      </div>
    `
    )
    .join("");

  container.querySelectorAll("input").forEach((inp) => {
    inp.addEventListener("input", (e) => {
      const i = Number(e.target.dataset.idx);
      const field = e.target.dataset.field;
      invoiceItems[i][field] = field === "nama" ? e.target.value : Number(e.target.value || 0);
      updatePreview();
    });
  });

  container.querySelectorAll(".btn-remove").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const i = Number(e.target.dataset.remove);
      if (invoiceItems.length > 1) {
        invoiceItems.splice(i, 1);
        const noEl = document.getElementById("inpNomor");
  if (noEl && typeof prajaBuildNomorSurat === "function") {
    noEl.value = prajaBuildNomorSurat({
      kodeSurat: "Nov",
      kodeDivisi: "Br",
      tanggal: tglEl ? tglEl.value : ""
    });
  }
  renderItemInputs();
        updatePreview();
      }
    });
  });
}

function updatePreview() {
  const val = (id, fallback = "") => {
    const el = document.getElementById(id);
    return el ? el.value : fallback;
  };

  document.getElementById("prevJenis").textContent = val("inpJenis", "NOTA PEMBAYARAN");
  document.getElementById("prevNomor").textContent = "No: " + (val("inpNomor") || "-");
  document.getElementById("prevTanggal").textContent = "Tanggal: " + (val("inpTanggal") || "-");
  document.getElementById("prevPihak").textContent = val("inpPihak") || "Warga / Mitra PRAJA 21";
  document.getElementById("prevMetode").textContent = val("inpMetode", "Tunai");
  document.getElementById("prevCatatan").textContent = val("inpCatatan") || "-";
  document.getElementById("prevJabatan").textContent = val("inpJabatan", "Bendahara 1 PRAJA 21");
  document.getElementById("prevPenandatangan").textContent = val("inpNamaTtd") || "........................";

  const statusVal = val("inpStatus", "LUNAS");
  const statusEl = document.getElementById("prevStatus");
  statusEl.textContent = statusVal;
  statusEl.className = "inv-status-badge " + (statusVal === "LUNAS" ? "status-lunas" : "status-belum");

  let total = 0;
  const tbody = document.getElementById("prevItemsBody");
  tbody.innerHTML = invoiceItems
    .map((item, idx) => {
      const sub = (item.qty || 0) * (item.harga || 0);
      total += sub;
      return `
        <tr>
          <td>${idx + 1}</td>
          <td>${item.nama || "-"}</td>
          <td class="num">${item.qty || 0}</td>
          <td class="num">${formatRp(item.harga)}</td>
          <td class="num">${formatRp(sub)}</td>
        </tr>
      `;
    })
    .join("");

  document.getElementById("prevTotal").textContent = formatRp(total);
}

function initInvoice() {
  const tglEl = document.getElementById("inpTanggal");
  if (tglEl && !tglEl.value) {
    tglEl.value = new Date().toISOString().slice(0, 10);
  }

  renderItemInputs();
  updatePreview();

  const addBtn = document.getElementById("btnAddItem");
  if (addBtn) {
    addBtn.addEventListener("click", () => {
      invoiceItems.push({ nama: "", qty: 1, harga: 0 });
      renderItemInputs();
      updatePreview();
    });
  }

  ["inpJenis", "inpNomor", "inpTanggal", "inpPihak", "inpMetode", "inpStatus", "inpJabatan", "inpNamaTtd", "inpCatatan"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("input", updatePreview);
    if (el) el.addEventListener("change", updatePreview);
  });

  const printBtn = document.getElementById("btnPrintInvoice");
  if (printBtn) {
    printBtn.addEventListener("click", () => window.print());
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initInvoice);
} else {
  initInvoice();
}
