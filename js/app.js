/* =====================================================================
   app.js - titik mulai aplikasi (dimuat paling akhir)
   ===================================================================== */

el.btnBack.addEventListener("click", () => tampilkanLangkah("pilih"));
el.form.addEventListener("submit", onSubmit);

muatCache();
isiTeksAwal();
renderUkuran();
if (!state.siap) tampilLoading(CONFIG.teks.tungguSub);
ambilStok();
pasangFoto();
setInterval(ambilStok, CONFIG.pollMs);
