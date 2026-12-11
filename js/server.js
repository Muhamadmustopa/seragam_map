/* =====================================================================
   server.js - komunikasi dengan Google Apps Script
   ===================================================================== */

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
