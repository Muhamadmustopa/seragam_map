/* =====================================================================
   app.js - titik mulai aplikasi (dimuat paling akhir)
   ===================================================================== */

el.btnBack.addEventListener("click", () => tampilkanLangkah("pilih"));
el.form.addEventListener("submit", onSubmit);

isiTeksAwal();
pasangFoto();
renderUkuran();
ambilStok();
setInterval(ambilStok, CONFIG.pollMs);
