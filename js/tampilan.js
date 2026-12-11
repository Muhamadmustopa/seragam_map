/* =====================================================================
   tampilan.js - menggambar kartu ukuran, pesan, dan pindah layar
   ===================================================================== */

function isiTeksAwal() {
  el.judul.textContent = CONFIG.teks.judul;
  el.subjudul.textContent = CONFIG.teks.subjudul;
  el.btnKirim.textContent = CONFIG.teks.tombolKirim;

  const placeholder = buatElemen("option", "", CONFIG.teks.pilihDept);
  placeholder.value = "";
  placeholder.disabled = true;
  placeholder.selected = true;

  const opsi = CONFIG.departemen.map((d) => buatElemen("option", "", d));
  el.dept.replaceChildren(placeholder, ...opsi);
}

function tampilkanLangkah(nama) {
  el.stage.dataset.step = nama;
  el.stepPilih.hidden  = nama !== "pilih";
  el.stepForm.hidden   = nama !== "form";
  el.stepSukses.hidden = nama !== "sukses";
}

function tampilNotice(teks) {
  el.notice.textContent = teks;
  el.notice.hidden = false;
}

function tampilError(teks) {
  el.error.textContent = teks;
  el.error.hidden = false;
}

function buatKartuUkuran(ukuran) {
  const sisa = sisaStok(ukuran);
  const tipis = sisa > 0 && sisa <= CONFIG.stokTipis;

  const tombol = buatElemen("button", "size" + (tipis ? " tipis" : ""));
  tombol.type = "button";
  tombol.disabled = sisa <= 0 || !state.buka;
  tombol.setAttribute("role", "listitem");

  const huruf = buatElemen("span", "huruf", ukuran);
  const info  = buatElemen("span", "sisa", sisa <= 0 ? "Habis" : "Sisa " + sisa);

  const bar = buatElemen("span", "bar");
  const isi = buatElemen("i");
  isi.style.width = Math.min(100, (sisa / CONFIG.stokMaksBar) * 100) + "%";
  bar.appendChild(isi);

  tombol.append(huruf, info, bar);
  tombol.addEventListener("click", () => pilihUkuran(ukuran));
  return tombol;
}

function renderUkuran() {
  el.sizes.replaceChildren(...CONFIG.ukuran.map(buatKartuUkuran));

  if (!state.buka)        tampilNotice(CONFIG.teks.tutup);
  else if (semuaHabis())  tampilNotice(CONFIG.teks.habisSemua);
  else                    el.notice.hidden = true;
}

// Render ulang kartu hanya saat user masih di layar pilih ukuran
function renderBilaDiLayarPilih() {
  if (el.stage.dataset.step === "pilih") renderUkuran();
}
