/* =====================================================================
   PENUKARAN SERAGAM - script.js
   ===================================================================== */

/* ---------------------------------------------------------------------
   1. PENGATURAN (bagian yang boleh kamu ubah)
   --------------------------------------------------------------------- */
const CONFIG = {
  // URL Apps Script (berakhiran /exec). Kosong = mode demo.
  apiUrl: "",

  // Cek stok otomatis (milidetik)
  pollMs: 12000,

  // Daftar ukuran, urutannya sama dengan urutan kartu
  ukuran: ["M", "L", "XL", "XXL"],

  // Stok dianggap "tipis" (bar berubah oranye) kalau sisa <= angka ini
  stokTipis: 3,

  // Panjang bar penuh (hanya untuk tampilan)
  stokMaksBar: 30,

  // Foto latar: simpan sebagai seragam.png / .jpg / .jpeg / .webp
  foto: {
    mode: "latar",     // "latar" = memenuhi container | "objek" = pojok kanan bawah
    opacity: 0.18,     // 0 = hilang, 1 = penuh (disarankan 0.12 - 0.25)
    opacityHover: 0.28 // saat kursor masuk / form terbuka
  },

  // Teks setelah submit. {nama} dan {ukuran} diganti otomatis.
  teks: {
    judulSukses: "Beres, {nama}!",
    isiSukses: "Penukaran seragam ukuran {ukuran} sudah tercatat. Silakan ambil di ruang HRD, Senin-Jumat 09.00-16.00.",
    tutup: "Penukaran seragam sedang ditutup.",
    habisSemua: "Semua ukuran sudah habis.",
    lengkapi: "Lengkapi semua kolom dulu.",
    emailSalah: "Format email belum benar.",
    gagal: "Gagal mengirim. Coba lagi.",
    koneksi: "Koneksi bermasalah. Coba kirim lagi.",
    mengirim: "Mengirim...",
    tombolKirim: "Kirim penukaran"
  },

  // Data contoh untuk mode demo
  demoStok: { M: 20, L: 12, XL: 2, XXL: 0 }
};

/* ---------------------------------------------------------------------
   2. ELEMEN & STATE
   --------------------------------------------------------------------- */
const $ = (id) => document.getElementById(id);

const el = {
  stage:        $("stage"),
  ghost:        $("ghost"),
  stepPilih:    $("stepPilih"),
  stepForm:     $("stepForm"),
  stepSukses:   $("stepSukses"),
  sizes:        $("sizes"),
  notice:       $("notice"),
  chipUkuran:   $("chipUkuran"),
  form:         $("form"),
  nama:         $("nama"),
  email:        $("email"),
  dept:         $("dept"),
  alasan:       $("alasan"),
  error:        $("error"),
  btnBack:      $("btnBack"),
  btnKirim:     $("btnKirim"),
  suksesJudul:  $("suksesJudul"),
  suksesTeks:   $("suksesTeks")
};

const state = {
  stok: { M: 0, L: 0, XL: 0, XXL: 0 },
  buka: true,
  dipilih: null,
  sedangKirim: false
};

const modeDemo = !CONFIG.apiUrl;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/* ---------------------------------------------------------------------
   3. FUNGSI BANTU
   --------------------------------------------------------------------- */
function buatElemen(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

// Ganti {nama} dan {ukuran} pada teks
function isiTemplate(template, data) {
  return template
    .replaceAll("{nama}", data.nama.split(" ")[0])
    .replaceAll("{ukuran}", data.ukuran);
}

function sisaStok(ukuran) {
  return state.stok[ukuran] ?? 0;
}

function semuaHabis() {
  return CONFIG.ukuran.every((u) => sisaStok(u) <= 0);
}

function terapkanStok(data) {
  state.stok = data.stok;
  state.buka = data.buka;
}

/* ---------------------------------------------------------------------
   4. FOTO LATAR
   --------------------------------------------------------------------- */
function pasangFoto() {
  const daftarFile = ["seragam.png", "seragam.jpg", "seragam.jpeg", "seragam.webp"];

  el.ghost.style.setProperty("--foto-op", CONFIG.foto.opacity);
  el.ghost.style.setProperty("--foto-hover", CONFIG.foto.opacityHover);

  function coba(i) {
    if (i >= daftarFile.length) return; // tidak ada foto -> pakai placeholder
    const img = new Image();
    img.alt = "";
    img.onload = () => {
      el.ghost.replaceChildren(img);
      el.ghost.classList.add(CONFIG.foto.mode);
    };
    img.onerror = () => coba(i + 1);
    img.src = daftarFile[i];
  }
  coba(0);
}

/* ---------------------------------------------------------------------
   5. TAMPILAN
   --------------------------------------------------------------------- */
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

  const bar  = buatElemen("span", "bar");
  const isi  = buatElemen("i");
  isi.style.width = Math.min(100, (sisa / CONFIG.stokMaksBar) * 100) + "%";
  bar.appendChild(isi);

  tombol.append(huruf, info, bar);
  tombol.addEventListener("click", () => pilihUkuran(ukuran));
  return tombol;
}

function renderUkuran() {
  el.sizes.replaceChildren(...CONFIG.ukuran.map(buatKartuUkuran));

  if (!state.buka)          tampilNotice(CONFIG.teks.tutup);
  else if (semuaHabis())    tampilNotice(CONFIG.teks.habisSemua);
  else                      el.notice.hidden = true;
}

// Render ulang kartu hanya saat user masih di layar pilih ukuran
function renderBilaDiLayarPilih() {
  if (el.stage.dataset.step === "pilih") renderUkuran();
}

/* ---------------------------------------------------------------------
   6. ALUR PILIH UKURAN
   --------------------------------------------------------------------- */
function pilihUkuran(ukuran) {
  state.dipilih = ukuran;
  el.chipUkuran.textContent = ukuran;
  el.error.hidden = true;
  tampilkanLangkah("form");
  setTimeout(() => el.nama.focus(), 50);
}

/* ---------------------------------------------------------------------
   7. KOMUNIKASI DENGAN SERVER
   --------------------------------------------------------------------- */
async function ambilStok() {
  if (modeDemo) {
    terapkanStok({ stok: CONFIG.demoStok, buka: true });
    return renderBilaDiLayarPilih();
  }
  try {
    const res = await fetch(CONFIG.apiUrl);
    terapkanStok(await res.json());
    renderBilaDiLayarPilih();
  } catch (err) {
    // diabaikan, dicoba lagi di siklus berikutnya
  }
}

async function kirimData(data) {
  if (modeDemo) {
    await new Promise((resolve) => setTimeout(resolve, 700));
    return { ok: true };
  }
  const res = await fetch(CONFIG.apiUrl, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" }, // hindari preflight CORS
    body: JSON.stringify(data)
  });
  return res.json();
}

/* ---------------------------------------------------------------------
   8. SUBMIT FORM
   --------------------------------------------------------------------- */
function bacaForm() {
  return {
    nama:       el.nama.value.trim(),
    email:      el.email.value.trim(),
    departemen: el.dept.value,
    alasan:     el.alasan.value.trim(),
    ukuran:     state.dipilih
  };
}

function validasi(data) {
  if (!data.nama || !data.email || !data.departemen || !data.alasan) return CONFIG.teks.lengkapi;
  if (!EMAIL_REGEX.test(data.email)) return CONFIG.teks.emailSalah;
  return null;
}

function aturTombolKirim(sedangKirim) {
  state.sedangKirim = sedangKirim;
  el.btnKirim.disabled = sedangKirim;
  el.btnKirim.textContent = sedangKirim ? CONFIG.teks.mengirim : CONFIG.teks.tombolKirim;
}

function tampilkanSukses(data) {
  el.suksesJudul.textContent = isiTemplate(CONFIG.teks.judulSukses, data);
  el.suksesTeks.textContent  = isiTemplate(CONFIG.teks.isiSukses, data);
  tampilkanLangkah("sukses");
}

function tanganiGagal(hasil) {
  tampilError(hasil.message || CONFIG.teks.gagal);
  if (!hasil.state) return;

  terapkanStok(hasil.state);

  // Ukuran yang dipilih ternyata sudah habis -> kembali ke pilihan ukuran
  if (sisaStok(state.dipilih) <= 0) {
    tampilkanLangkah("pilih");
    renderUkuran();
    tampilNotice(hasil.message);
  }
}

async function onSubmit(ev) {
  ev.preventDefault();
  if (state.sedangKirim) return;

  const data = bacaForm();
  const pesanError = validasi(data);
  if (pesanError) return tampilError(pesanError);

  aturTombolKirim(true);
  el.error.hidden = true;

  try {
    const hasil = await kirimData(data);
    if (hasil.ok) tampilkanSukses(data);
    else          tanganiGagal(hasil);
  } catch (err) {
    tampilError(CONFIG.teks.koneksi);
  } finally {
    aturTombolKirim(false);
  }
}

/* ---------------------------------------------------------------------
   9. MULAI
   --------------------------------------------------------------------- */
el.btnBack.addEventListener("click", () => tampilkanLangkah("pilih"));
el.form.addEventListener("submit", onSubmit);

pasangFoto();
renderUkuran();
ambilStok();
setInterval(ambilStok, CONFIG.pollMs);
