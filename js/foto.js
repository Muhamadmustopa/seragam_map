<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Penukaran Seragam</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<!-- Font dimuat tanpa memblokir tampilan (pakai font sistem dulu, lalu berganti) -->
<link rel="stylesheet" media="print" onload="this.media='all'" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@600;800&family=Instrument+Sans:wght@400;500;600&display=swap">
<noscript><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@600;800&family=Instrument+Sans:wght@400;500;600&display=swap"></noscript>
<link rel="stylesheet" href="style.css">
</head>
<body>

<main class="stage" id="stage" data-step="pilih">
  <div class="tape" aria-hidden="true"></div>

  <!-- Foto latar. Foto diatur di js/config.js. Kaos SVG ini hanya cadangan kalau foto tidak ditemukan. -->
  <div class="ghost" id="ghost" aria-hidden="true">
    <svg viewBox="0 0 200 200">
      <path fill="currentColor" d="M70 20 40 35 8 72l28 20 19-15v103h90V77l19 15 28-20-32-37-30-15q-30 26-60 0z"/>
      <path fill="none" stroke="#fff" stroke-width="3" d="M70 20q30 30 60 0M100 42v34"/>
    </svg>
  </div>

  <!-- Layar tunggu (kura-kura berjalan). Teksnya diatur di js/config.js -->
  <div class="loading" id="loading" role="status" aria-live="polite" hidden>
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
    <p class="loading-judul"><span id="loadingJudul"></span><span class="titik" aria-hidden="true"><i>.</i><i>.</i><i>.</i></span></p>
    <p class="loading-sub" id="loadingSub"></p>
  </div>

  <!-- Langkah 1: pilih ukuran -->
  <section class="step" id="stepPilih">
    <h1 id="judul">Penukaran Seragam Jeans MAP - Denim</h1>
    <p class="lead" id="subjudul"></p>
    <div class="sizes" id="sizes" role="list"></div>
    <p class="notice" id="notice" hidden></p>
  </section>

  <!-- Langkah 2: isi data -->
  <section class="step" id="stepForm" hidden>
    <button type="button" class="back" id="btnBack">Ganti ukuran</button>
    <h2>Ukuran <span class="chip" id="chipUkuran"></span>, tinggal isi data</h2>
    <form id="form" novalidate>
      <label>Nama lengkap
        <input type="text" id="nama" autocomplete="name" required>
      </label>
      <label>Email
        <input type="email" id="email" autocomplete="email" placeholder="nama@perusahaan.com" required>
      </label>
      <label>Departemen
        <select id="dept" required></select>
      </label>
      <label>Alasan penukaran
        <textarea id="alasan" rows="3" required></textarea>
      </label>
      <p class="error" id="error" role="alert" hidden></p>
      <button type="submit" class="cta" id="btnKirim"></button>
    </form>
  </section>

  <!-- Langkah 3: selesai -->
  <section class="step" id="stepSukses" hidden>
    <div class="done-mark" aria-hidden="true">&#10003;</div>
    <h2 id="suksesJudul"></h2>
    <p class="lead" id="suksesTeks"></p>
  </section>
</main>

<!-- Urutan file JS jangan diubah -->
<script src="js/config.js"></script>
<script src="js/dasar.js"></script>
<script src="js/foto.js"></script>
<script src="js/tampilan.js"></script>
<script src="js/server.js"></script>
<script src="js/form.js"></script>
<script src="js/app.js"></script>
</body>
</html>
