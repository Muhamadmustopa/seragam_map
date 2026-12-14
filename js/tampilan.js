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

// ---- Layar tunggu (kura-kura) ----
// Elemennya dibuat otomatis oleh JS, jadi index.html tidak perlu diubah.
const HTML_LOADING = `
  <svg class="kura" viewBox="0 0 120 70" aria-hidden="true">
    <rect class="kaki b" x="34" y="46" width="10" height="15" rx="5"/>
    <rect class="kaki a" x="76" y="46" width="10" height="15" rx="5"/>
    <path class="ekor" d="M30 42 L16 47 L31 49 Z"/>
    <path class="leher" d="M90 40 L103 33 L106 46 L92 49 Z"/>
    <circle class="kepala" cx="106" cy="38" r="10"/>
    <circle class="mata" cx="109" cy="35" r="2.6"/>
    <circle class="pupil" cx="109.8" cy="35" r="1.2"/>
    <path class="badan" d="M26 44 H94 Q94 52 86 52 H34 Q26 52 26 44Z"/>
    <path class="cangkang" d="M24 45 Q24 12 60 12 Q96 12 96 45 Z"/>
    <path class="corak" d="M44 45 L49 25 M76 45 L71 25 M49 25 Q60 17 71 25 M60 17 V13"/>
    <rect class="kaki a" x="34" y="46" width="10" height="15" rx="5"/>
    <rect class="kaki b" x="76" y="46" width="10" height="15" rx="5"/>
  </svg>
  <div class="tanah" aria-hidden="true"></div>
  <p class="loading-judul"><span class="lj"></span><span class="titik" aria-hidden="true"><i>.</i><i>.</i><i>.</i></span></p>
  <p class="loading-sub"></p>`;

let timerLoading = null;

function pastikanLoading() {
  if (el.loading && el.loadingJudul && el.loadingSub) return;

  let box = document.getElementById("loading");
  if (!box) {
    box = document.createElement("div");
    box.id = "loading";
    box.className = "loading";
    box.setAttribute("role", "status");
    box.setAttribute("aria-live", "polite");
    box.hidden = true;
    box.innerHTML = HTML_LOADING;
    el.stage.appendChild(box);
  }
  el.loading = box;
  el.loadingJudul = box.querySelector("#loadingJudul, .lj");
  el.loadingSub = box.querySelector("#loadingSub, .loading-sub");
}

function tampilLoading(sub) {
  pastikanLoading();
  clearTimeout(timerLoading);
  el.loadingJudul.textContent = CONFIG.teks.tunggu;
  el.loadingSub.textContent = sub || "";
  el.loading.classList.remove("keluar");
  el.loading.hidden = false;
}

function sembunyiLoading() {
  if (!el.loading || el.loading.hidden) return;
  el.loading.classList.add("keluar");
  timerLoading = setTimeout(() => {
    el.loading.hidden = true;
    el.loading.classList.remove("keluar");
  }, 250);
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

  const tombol = buatElemen("button", "size" + (CONFIG.tampilSisa && tipis ? " tipis" : ""));
  tombol.type = "button";
  tombol.disabled = sisa <= 0 || !state.buka;
  tombol.setAttribute("role", "listitem");
  tombol.append(buatElemen("span", "huruf", ukuran));

  if (CONFIG.tampilSisa) {
    // Mode lengkap: sisa stok + bar
    tombol.append(buatElemen("span", "sisa", sisa <= 0 ? "Habis" : "Sisa " + sisa));
    const bar = buatElemen("span", "bar");
    const isi = buatElemen("i");
    isi.style.width = Math.min(100, (sisa / CONFIG.stokMaksBar) * 100) + "%";
    bar.appendChild(isi);
    tombol.append(bar);
  } else {
    // Mode sembunyi: jumlah tidak terlihat, hanya "Habis" kalau kosong
    tombol.classList.add("ringkas");
    if (sisa <= 0) tombol.append(buatElemen("span", "sisa", "Habis"));
  }

  tombol.addEventListener("click", () => pilihUkuran(ukuran));
  return tombol;
}

// Kartu sementara selagi stok belum diketahui
function buatKartuMemuat(ukuran) {
  const tombol = buatElemen("button", "size memuat" + (CONFIG.tampilSisa ? "" : " ringkas"));
  tombol.type = "button";
  tombol.disabled = true;
  tombol.setAttribute("role", "listitem");
  tombol.append(buatElemen("span", "huruf", ukuran));
  if (CONFIG.tampilSisa) {
    tombol.append(buatElemen("span", "sisa", CONFIG.teks.memuat), buatElemen("span", "bar"));
  }
  return tombol;
}

function renderUkuran() {
  if (!state.siap) {
    el.sizes.replaceChildren(...CONFIG.ukuran.map(buatKartuMemuat));
    el.notice.hidden = true;
    return;
  }
  el.sizes.replaceChildren(...CONFIG.ukuran.map(buatKartuUkuran));

  if (!state.buka)        tampilNotice(CONFIG.teks.tutup);
  else if (semuaHabis())  tampilNotice(CONFIG.teks.habisSemua);
  else                    el.notice.hidden = true;
}

// Render ulang kartu hanya saat user masih di layar pilih ukuran
function renderBilaDiLayarPilih() {
  if (el.stage.dataset.step === "pilih") renderUkuran();
}
