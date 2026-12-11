/* =====================================================================
   foto.js - memasang foto latar transparan
   Pengaturan foto ada di config.js (bagian "foto")
   ===================================================================== */

function pasangFoto() {
  el.ghost.style.setProperty("--foto-op", CONFIG.foto.opacity);
  el.ghost.style.setProperty("--foto-hover", CONFIG.foto.opacityHover);

  const img = new Image();
  img.alt = "";
  img.onload = () => {
    el.ghost.replaceChildren(img);
    el.ghost.classList.add(CONFIG.foto.mode);
  };
  img.onerror = () => {
    console.warn("Foto tidak ditemukan: " + CONFIG.foto.file +
      " (cek nama file, huruf besar/kecil, dan lokasi foldernya)");
  };
  img.src = CONFIG.foto.file;
}
