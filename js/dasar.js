
const $ = (id) => document.getElementById(id);

const el = {
  stage:       $("stage"),
  loading:     $("loading"),
  loadingJudul:$("loadingJudul"),
  loadingSub:  $("loadingSub"),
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
  siap: false,      // true setelah stok diketahui (dari server atau cache)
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

// Cache di browser: stok terakhir langsung tampil saat halaman dibuka lagi
const CACHE_KEY = "seragam_stok_v1";

function muatCache() {
  if (modeDemo) return;
  try {
    const c = JSON.parse(localStorage.getItem(CACHE_KEY));
    if (c && c.stok) {
      state.stok = c.stok;
      state.buka = c.buka;
      state.siap = true;
    }
  } catch (err) { /* abaikan */ }
}

function simpanCache() {
  if (modeDemo) return;
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify({ stok: state.stok, buka: state.buka }));
  } catch (err) { /* abaikan */ }
}

function terapkanStok(data) {
  state.stok = data.stok;
  state.buka = data.buka;
  state.siap = true;
  simpanCache();
}
