/* =====================================================================
   dasar.js - elemen halaman, state, dan fungsi bantu
   (Biasanya tidak perlu diubah)
   ===================================================================== */

const $ = (id) => document.getElementById(id);

const el = {
  stage:       $("stage"),
  ghost:       $("ghost"),
  judul:       $("judul"),
  subjudul:    $("subjudul"),
  stepPilih:   $("stepPilih"),
  stepForm:    $("stepForm"),
  stepSukses:  $("stepSukses"),
  sizes:       $("sizes"),
  notice:      $("notice"),
  chipUkuran:  $("chipUkuran"),
  form:        $("form"),
  nama:        $("nama"),
  email:       $("email"),
  dept:        $("dept"),
  alasan:      $("alasan"),
  error:       $("error"),
  btnBack:     $("btnBack"),
  btnKirim:    $("btnKirim"),
  suksesJudul: $("suksesJudul"),
  suksesTeks:  $("suksesTeks")
};

const state = {
  stok: { M: 0, L: 0, XL: 0, XXL: 0 },
  buka: true,
  dipilih: null,
  sedangKirim: false
};

const modeDemo = !CONFIG.apiUrl;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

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
