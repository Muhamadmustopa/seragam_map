/* =====================================================================
   form.js - pilih ukuran, isi form, submit
   ===================================================================== */

function pilihUkuran(ukuran) {
  state.dipilih = ukuran;
  el.chipUkuran.textContent = ukuran;
  el.error.hidden = true;
  tampilkanLangkah("form");
  setTimeout(() => el.nama.focus(), 50);
}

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
  if (sedangKirim) tampilLoading(CONFIG.teks.menyimpanSub);
  else sembunyiLoading();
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
