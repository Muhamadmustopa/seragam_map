// ================= PENGATURAN =================
const API_URL = "";   // tempel URL Apps Script (berakhiran /exec). Kosong = mode demo.
const POLL_MS = 12000; // cek stok otomatis tiap 12 detik
const UKURAN  = ["M", "L", "XL", "XXL"];
const STOK_MAKS_BAR = 30; // panjang bar penuh (hanya tampilan)

// Teks akhir setelah submit. {nama} dan {ukuran} diganti otomatis.
const JUDUL_SUKSES = "Beres, {nama}!";
const TEKS_SUKSES  = "Penukaran seragam ukuran {ukuran} sudah tercatat. Silakan ambil di ruang HRD, Senin-Jumat 09.00-16.00.";
// ==============================================

const $ = (id) => document.getElementById(id);
const stage = $("stage");
let state = { stok: { M: 0, L: 0, XL: 0, XXL: 0 }, buka: true };
let dipilih = null;
let sedangKirim = false;

// Pakai foto seragam asli kalau ada (seragam.png)
(function () {
  const img = new Image();
  img.onload = () => { $("ghost").replaceChildren(img); };
  img.alt = "";
  img.src = "seragam.png";
})();

function tampilkanLangkah(nama) {
  stage.dataset.step = nama;
  $("stepPilih").hidden  = nama !== "pilih";
  $("stepForm").hidden   = nama !== "form";
  $("stepSukses").hidden = nama !== "sukses";
}

function renderUkuran() {
  const wadah = $("sizes");
  wadah.replaceChildren();
  UKURAN.forEach((u) => {
    const sisa = state.stok[u] ?? 0;
    const habis = sisa <= 0 || !state.buka;
    const b = document.createElement("button");
    b.type = "button";
    b.className = "size" + (sisa > 0 && sisa <= 3 ? " tipis" : "");
    b.disabled = habis;
    b.setAttribute("role", "listitem");

    const h = document.createElement("span"); h.className = "huruf"; h.textContent = u;
    const s = document.createElement("span"); s.className = "sisa";
    s.textContent = sisa <= 0 ? "Habis" : "Sisa " + sisa;
    const bar = document.createElement("span"); bar.className = "bar";
    const isi = document.createElement("i");
    isi.style.width = Math.min(100, (sisa / STOK_MAKS_BAR) * 100) + "%";
    bar.appendChild(isi);

    b.append(h, s, bar);
    b.addEventListener("click", () => pilihUkuran(u));
    wadah.appendChild(b);
  });

  const n = $("notice");
  if (!state.buka) { n.textContent = "Penukaran seragam sedang ditutup."; n.hidden = false; }
  else if (UKURAN.every((u) => (state.stok[u] ?? 0) <= 0)) { n.textContent = "Semua ukuran sudah habis."; n.hidden = false; }
  else n.hidden = true;
}

function pilihUkuran(u) {
  dipilih = u;
  $("chipUkuran").textContent = u;
  $("error").hidden = true;
  tampilkanLangkah("form");
  setTimeout(() => $("nama").focus(), 50);
}

$("btnBack").addEventListener("click", () => tampilkanLangkah("pilih"));

async function ambilStok() {
  if (!API_URL) { // mode demo supaya tampilan bisa dicoba
    if (!ambilStok.demo) ambilStok.demo = { stok: { M: 20, L: 12, XL: 2, XXL: 0 }, buka: true };
    state = ambilStok.demo; return renderBilaPilih();
  }
  try {
    const r = await fetch(API_URL);
    const d = await r.json();
    state = { stok: d.stok, buka: d.buka };
    renderBilaPilih();
  } catch (e) { /* abaikan, coba lagi di siklus berikutnya */ }
}

function renderBilaPilih() {
  if (stage.dataset.step === "pilih") renderUkuran();
}

function tampilError(teks) {
  const e = $("error"); e.textContent = teks; e.hidden = false;
}

$("form").addEventListener("submit", async (ev) => {
  ev.preventDefault();
  if (sedangKirim) return;
  const data = {
    nama: $("nama").value.trim(),
    email: $("email").value.trim(),
    departemen: $("dept").value,
    alasan: $("alasan").value.trim(),
    ukuran: dipilih,
  };
  if (!data.nama || !data.email || !data.departemen || !data.alasan)
    return tampilError("Lengkapi semua kolom dulu.");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))
    return tampilError("Format email belum benar.");

  sedangKirim = true;
  const btn = $("btnKirim"); btn.disabled = true; btn.textContent = "Mengirim...";
  $("error").hidden = true;

  try {
    let hasil;
    if (!API_URL) { // demo
      await new Promise((r) => setTimeout(r, 700));
      hasil = { ok: true };
    } else {
      const r = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" }, // hindari preflight CORS
        body: JSON.stringify(data),
      });
      hasil = await r.json();
    }

    if (hasil.ok) {
      const isi = (t) => t.replace("{nama}", data.nama.split(" ")[0]).replace("{ukuran}", data.ukuran);
      $("suksesJudul").textContent = isi(JUDUL_SUKSES);
      $("suksesTeks").textContent  = isi(TEKS_SUKSES);
      tampilkanLangkah("sukses");
    } else {
      tampilError(hasil.message || "Gagal mengirim. Coba lagi.");
      if (hasil.state) {
        state = { stok: hasil.state.stok, buka: hasil.state.buka };
        if ((state.stok[dipilih] ?? 0) <= 0) { tampilkanLangkah("pilih"); renderUkuran();
          const n = $("notice"); n.textContent = hasil.message; n.hidden = false; }
      }
    }
  } catch (e) {
    tampilError("Koneksi bermasalah. Coba kirim lagi.");
  } finally {
    sedangKirim = false; btn.disabled = false; btn.textContent = "Kirim penukaran";
  }
});

renderUkuran();
ambilStok();
setInterval(ambilStok, POLL_MS);
