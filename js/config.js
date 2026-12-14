
const CONFIG = {
  apiUrl: "https://script.google.com/macros/s/AKfycbwxS9S9o4dstFmFJ4sdWBrhe3Y3J_JLPAQqMTScJAWJD5_fa8meRY1M0fE0_BQbnwQOug/exec",

  /* ---- Stok -------------------------------------------------------- */
  ukuran: ["M", "L", "XL", "XXL"],   // urutan kartu
  pollMs: 12000,                     // cek stok otomatis (milidetik)
  tampilSisa: false,                 // true = tampilkan "Sisa N" + bar | false = sembunyikan
  stokTipis: 3,                      // sisa <= angka ini: bar berwarna oranye
  stokMaksBar: 30,                   // stok yang dianggap "bar penuh" (tampilan saja)
  demoStok: { M: 20, L: 12, XL: 2, XXL: 0 },  // stok contoh untuk mode demo

  /* ---- Departemen (isi dropdown) ----------------------------------- */
  departemen: ["ITDS", "HRDGA", "WAREHOUSE", "SALES", "PRODUCT"],

  /* ---- Foto latar --------------------------------------------------
     file : lokasi lengkap foto (nama dan ekstensi harus persis sama)
     mode : "latar" = memenuhi container | "objek" = pojok kanan bawah
     opacity      : 0 = hilang, 1 = penuh (disarankan 0.12 - 0.25)
     opacityHover : saat kursor masuk / form terbuka                    */
  foto: {
    file: "assets/images/seragam.png",
    mode: "latar",
    opacity: 0.18,
    opacityHover: 0.28
  },

  /* ---- Teks -------------------------------------------------------- */
  teks: {
    judul:    "Penukaran Seragam Jeans MAP",
    subjudul: "Stok seragam sangat terbatas. Pilih ukuranmu sekarang.",

    // Setelah submit. {nama} dan {ukuran} diganti otomatis.
    judulSukses: "Submitted, {nama}!",
    isiSukses:   "Pengajuan anda telah tersubmit, informasi lebih lanjut akan di hubungi oleh Dept HRDGA untuk proses penukaran. Terima kasih",

    pilihDept:   "Pilih departemen",
    tombolKirim: "Kirim penukaran",
    mengirim:    "Mengirim...",

    tutup:      "Penukaran seragam sedang ditutup.",
    habisSemua: "Semua ukuran sudah habis.",
    lengkapi:   "Lengkapi semua kolom dulu.",
    emailSalah: "Format email belum benar.",
    gagal:      "Gagal mengirim. Coba lagi.",
    koneksi:    "Koneksi bermasalah. Coba kirim lagi.",
    memuat:     "Memuat...",

    // Layar tunggu (kura-kura)
    tunggu:       "Please wait",
    tungguSub:    "Sedang memuat",
    menyimpanSub: "Data kamu sedang disimpan",
    gagalMuat:  "Stok belum bisa dimuat, mencoba lagi..."
  }
};
