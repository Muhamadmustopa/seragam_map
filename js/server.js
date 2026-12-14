/* =====================================================================
   server.js - komunikasi dengan Google Apps Script
   ===================================================================== */

async function ambilStok() {
  if (modeDemo) {
    terapkanStok({ stok: CONFIG.demoStok, buka: true });
    renderBilaDiLayarPilih();
    return sembunyiLoading();
  }
  try {
    const res = await fetch(CONFIG.apiUrl);
    terapkanStok(await res.json());
    renderBilaDiLayarPilih();
    sembunyiLoading();
  } catch (err) {
    if (!state.siap) {
      tampilLoading(CONFIG.teks.gagalMuat);
      setTimeout(ambilStok, 3000);
    }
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
