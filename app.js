/* ==========================================================================
   1. SVG AVATARS & POSTERS (OFFLINE-SAFE)
   ========================================================================== */
const makeSvgDataUri = (svg) => "data:image/svg+xml;utf8," + encodeURIComponent(svg.trim());

const PRESET_AVATARS = [
  makeSvgDataUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="50" fill="#bbf7d0"/><circle cx="50" cy="40" r="18" fill="#fde68a"/><path d="M22 88 C22 65, 78 65, 78 88" fill="#16a34a"/><circle cx="44" cy="38" r="2.5" fill="#1e293b"/><circle cx="56" cy="38" r="2.5" fill="#1e293b"/><path d="M44 45 Q50 51 56 45" stroke="#1e293b" stroke-width="2.5" fill="none" stroke-linecap="round"/></svg>`),
  makeSvgDataUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="50" fill="#fef08a"/><circle cx="30" cy="30" r="10" fill="#f59e0b"/><circle cx="70" cy="30" r="10" fill="#f59e0b"/><circle cx="50" cy="52" r="24" fill="#fbbf24"/><circle cx="42" cy="48" r="3" fill="#1e293b"/><circle cx="58" cy="48" r="3" fill="#1e293b"/><ellipse cx="50" cy="56" rx="5" ry="3.5" fill="#78350f"/></svg>`),
  makeSvgDataUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="50" fill="#bae6fd"/><ellipse cx="38" cy="24" rx="6" ry="16" fill="#ffffff"/><ellipse cx="62" cy="24" rx="6" ry="16" fill="#ffffff"/><circle cx="50" cy="55" r="22" fill="#ffffff"/><circle cx="43" cy="50" r="3" fill="#1e293b"/><circle cx="57" cy="50" r="3" fill="#1e293b"/><circle cx="50" cy="57" r="3" fill="#f43f5e"/></svg>`),
  makeSvgDataUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="50" fill="#a7f3d0"/><rect x="28" y="32" width="44" height="38" rx="12" fill="#10b981"/><circle cx="42" cy="48" r="4" fill="#fff"/><circle cx="58" cy="48" r="4" fill="#fff"/><rect x="38" y="58" width="24" height="4" rx="2" fill="#fff"/><line x1="50" y1="20" x2="50" y2="32" stroke="#047857" stroke-width="4"/><circle cx="50" cy="18" r="4" fill="#f59e0b"/></svg>`)
];

const DEFAULT_PPDB_POSTER = makeSvgDataUri(`
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 760">
    <defs>
      <linearGradient id="pg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#15803d"/>
        <stop offset="100%" stop-color="#16a34a"/>
      </linearGradient>
    </defs>
    <rect width="600" height="760" fill="url(#pg)"/>
    <rect x="28" y="28" width="544" height="704" rx="28" fill="#ffffff"/>
    <rect x="48" y="48" width="504" height="150" rx="20" fill="#dcfce7"/>
    <text x="300" y="102" font-family="sans-serif" font-size="18" font-weight="bold" fill="#15803d" text-anchor="middle">PENERIMAAN PESERTA DIDIK BARU</text>
    <text x="300" y="146" font-family="sans-serif" font-size="38" font-weight="bold" fill="#064e3b" text-anchor="middle">TK AL-FAUZAN</text>
    <text x="300" y="178" font-family="sans-serif" font-size="16" font-weight="bold" fill="#059669" text-anchor="middle">TAHUN AJARAN 2026 / 2027</text>
    <text x="300" y="290" font-size="84" text-anchor="middle">🌱📚🎨</text>
    <rect x="70" y="340" width="460" height="210" rx="18" fill="#f0fdf4" stroke="#86efac" stroke-width="2"/>
    <text x="300" y="382" font-family="sans-serif" font-size="20" font-weight="bold" fill="#065f46" text-anchor="middle">Keunggulan &amp; Program Kami</text>
    <text x="100" y="422" font-family="sans-serif" font-size="16" fill="#1e293b">✓ Kelas Kelompok A (4-5 Thn) &amp; Kelompok B (5-6 Thn)</text>
    <text x="100" y="456" font-family="sans-serif" font-size="16" fill="#1e293b">✓ Pembiasaan Doa Harian, Tahfidz &amp; Huruf Hijaiyah</text>
    <text x="100" y="490" font-family="sans-serif" font-size="16" fill="#1e293b">✓ Zona Game Edukasi Interaktif &amp; Seni Kreatif</text>
    <text x="100" y="524" font-family="sans-serif" font-size="16" fill="#1e293b">✓ Lingkungan Sekolah Hijau, Aman &amp; Ramah Anak</text>
    <rect x="90" y="585" width="420" height="64" rx="16" fill="#f59e0b"/>
    <text x="300" y="624" font-family="sans-serif" font-size="22" font-weight="bold" fill="#064e3b" text-anchor="middle">PENDAFTARAN DIBUKA SEKARANG!</text>
    <text x="300" y="692" font-family="sans-serif" font-size="15" font-weight="bold" fill="#15803d" text-anchor="middle">Info &amp; Konfirmasi: 0819-0000-8899</text>
  </svg>
`);

const DEFAULT_PROOF_SAMPLE = makeSvgDataUri(`
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 340">
    <rect width="520" height="340" rx="20" fill="#ecfdf5"/>
    <rect x="24" y="24" width="472" height="292" rx="16" fill="#ffffff" stroke="#86efac" stroke-width="2"/>
    <text x="260" y="72" font-family="sans-serif" font-size="18" font-weight="bold" fill="#065f46" text-anchor="middle">BUKTI TRANSFER PENDAFTARAN</text>
    <text x="260" y="102" font-family="sans-serif" font-size="13" fill="#059669" text-anchor="middle">TK AL-FAUZAN • STATUS: BERHASIL</text>
    <line x1="56" y1="124" x2="464" y2="124" stroke="#d1fae5" stroke-width="2"/>
    <text x="64" y="158" font-family="sans-serif" font-size="14" fill="#334155">Tujuan : Yayasan TK Al-Fauzan</text>
    <text x="64" y="188" font-family="sans-serif" font-size="14" fill="#334155">Calon Siswa : Muhammad Rizky</text>
    <text x="64" y="218" font-family="sans-serif" font-size="14" font-weight="bold" fill="#065f46">Nominal : Rp 250.000</text>
    <rect x="64" y="242" width="392" height="44" rx="10" fill="#dcfce7"/>
    <text x="260" y="269" font-family="sans-serif" font-size="13" font-weight="bold" fill="#14532d" text-anchor="middle">✓ Terlampir pada Riwayat Pendaftaran</text>
  </svg>
`);

const makePhotoCard = (emoji, label, c1, c2) => makeSvgDataUri(`
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 420">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${c1}"/>
        <stop offset="100%" stop-color="${c2}"/>
      </linearGradient>
    </defs>
    <rect width="640" height="420" fill="url(#g)"/>
    <text x="320" y="195" font-size="92" text-anchor="middle">${emoji}</text>
    <rect x="90" y="245" width="460" height="52" rx="14" fill="#ffffff" fill-opacity="0.92"/>
    <text x="320" y="278" font-family="sans-serif" font-size="20" font-weight="bold" fill="#065f46" text-anchor="middle">${label}</text>
  </svg>
`);

/* ==========================================================================
   2. INITIAL STATE, LOCALSTORAGE & MYSQL SERVER SYNC
   ========================================================================== */
const STORAGE_KEY = "tk_alfauzan_split_rev7_persistent_v1";
const API_URL = "api.php";
let serverSyncTimer = null;

const DEFAULT_DATA = {
  logo: {
    type: "emoji",
    emoji: "🌱",
    image: ""
  },
  theme: {
    mode: "preset",
    preset: "bg-theme-mint",
    customImage: ""
  },
  pageBackgrounds: {
    beranda: { type: "default", preset: "page-bg-beranda", customImage: "" },
    semester1: { type: "default", preset: "page-bg-semester1", customImage: "" },
    semester2: { type: "default", preset: "page-bg-semester2", customImage: "" },
    game: { type: "default", preset: "page-bg-game", customImage: "" },
    ppdb: { type: "default", preset: "page-bg-ppdb", customImage: "" },
    riwayat: { type: "default", preset: "page-bg-ppdb", customImage: "" },
    profil: { type: "default", preset: "page-bg-profil", customImage: "" },
    galeri: { type: "default", preset: "page-bg-galeri", customImage: "" },
    admin: { type: "default", preset: "page-bg-admin", customImage: "" }
  },
  account: {
    displayName: "Sahabat Al-Fauzan",
    avatar: PRESET_AVATARS[0],
    isAdmin: false,
    adminUsername: "admin",
    adminPassword: "admin123"
  },
  beranda: {
    badge: "Selamat Datang di Portal Edukasi",
    title: "Belajar Seru & Bermain Ceria di TK AL-FAUZAN",
    subtitle: "Membentuk generasi cerdas, kreatif, mandiri, dan berakhlak mulia melalui pembelajaran interaktif berbasis permainan.",
    heroBgImage: "",
    highlights: [
      { id: "h1", icon: "🎨", title: "Belajar Sambil Bermain", desc: "Metode pembelajaran aktif yang menumbuhkan rasa ingin tahu dan kreativitas anak." },
      { id: "h2", icon: "🕌", title: "Pendidikan Karakter & Islami", desc: "Pembiasaan doa harian, mengenal huruf hijaiyah, dan adab sopan santun sejak dini." },
      { id: "h3", icon: "💻", title: "Zona Game Interaktif", desc: "Media permainan digital edukatif untuk melatih logika berhitung, membaca, dan motorik." }
    ],
    announcements: [
      { id: "a1", date: "10 Desember 2026", title: "Penerimaan Peserta Didik Baru (PPDB) Dibuka!", desc: "Pendaftaran siswa baru tahun ajaran mendatang telah dibuka secara online beserta upload bukti pembayaran & riwayat." },
      { id: "a2", date: "15 Desember 2026", title: "Pentas Seni & Kreasi Anak Semester 1", desc: "Seluruh siswa menampilkan hafalan surat pendek, menyanyi, dan pameran karya mewarnai." }
    ]
  },
  semester1: [
    { id: "s1-1", week: "Tema 1", title: "Diriku & Keluargaku", desc: "Mengenal identitas diri, anggota tubuh, panca indera, serta menyayangi anggota keluarga.", activity: "Menyebutkan nama lengkap, menggambar wajah, dan bernyanyi lagu keluarga.", badge: "Karakter & Sosial" },
    { id: "s1-2", week: "Tema 2", title: "Lingkunganku & Sekolahku", desc: "Mengenal ruangan di TK AL-FAUZAN, guru, teman sebaya, dan aturan menjaga kebersihan.", activity: "Tur keliling kelas, membuang sampah pada tempatnya, dan mencuci tangan.", badge: "Kemandirian" },
    { id: "s1-3", week: "Tema 3", title: "Kebutuhanku (Makanan Sehat)", desc: "Mengenal makanan 4 sehat 5 sempurna, adab sebelum makan, dan pentingnya air putih.", activity: "Bekal sehat bersama dan mengelompokkan buah-buahan.", badge: "Kesehatan" },
    { id: "s1-4", week: "Tema 4", title: "Binatang Ciptaan Allah", desc: "Mengenal binatang peliharaan, binatang ternak, suara hewan, dan cara menyayanginya.", activity: "Bermain tebak gambar hewan dan menirukan gerakan binatang.", badge: "Kognitif & Alam" }
  ],
  semester2: [
    { id: "s2-1", week: "Tema 5", title: "Tanaman di Sekitarku", desc: "Mengenal bagian tanaman (akar, batang, daun, bunga, buah) dan cara merawat tanaman.", activity: "Menanam biji kacang hijau di gelas kapas dan menyiram taman sekolah.", badge: "Sains Anak" },
    { id: "s2-2", week: "Tema 6", title: "Kendaraan Darat, Laut & Udara", desc: "Mengenal jenis-jenis alat transportasi, profesi pengemudi, dan rambu lalu lintas dasar.", activity: "Bermain game Mobil Bergerak dan membuat kerajinan mobil dari kardus.", badge: "Motorik & Logika" },
    { id: "s2-3", week: "Tema 7", title: "Alam Semesta", desc: "Mengenal benda langit (matahari, bulan, bintang), siang dan malam, serta gejala cuaca.", activity: "Menggambar pemandangan siang dan malam serta eksperimen pelangi.", badge: "Eksplorasi" },
    { id: "s2-4", week: "Tema 8", title: "Negaraku Indonesia", desc: "Mengenal bendera Merah Putih, lambang Garuda Pancasila, lagu kebangsaan, dan budaya daerah.", activity: "Upacara bendera ceria dan memakai pakaian adat nusantara.", badge: "Nasionalisme" }
  ],
  ppdb: {
    academicYear: "Tahun Ajaran 2026 / 2027",
    status: "Pendaftaran Dibuka",
    quota: "40 Siswa (Kelompok A & Kelompok B)",
    ageReq: "Kelompok A (4–5 Tahun) & Kelompok B (5–6 Tahun)",
    schedule: "Gelombang 1: Desember 2026 – Maret 2027",
    posterImage: DEFAULT_PPDB_POSTER,
    requirements: [
      "Fotokopi Akta Kelahiran Anak (2 lembar)",
      "Fotokopi Kartu Keluarga / KK (2 lembar)",
      "Fotokopi KTP Orang Tua / Wali",
      "Pas Foto Anak ukuran 3x4 latar merah/hijau (4 lembar)"
    ],
    paymentMethods: [
      { id: "pm1", name: "Transfer Bank (BSI / BRI)", detail: "No. Rek: 7123-456-789 a.n. Yayasan TK Al-Fauzan", note: "Unggah bukti transfer saat mendaftar atau di menu Riwayat" },
      { id: "pm2", name: "QRIS Sekolah", detail: "Scan QRIS Resmi TK AL-FAUZAN saat registrasi", note: "Bisa dari semua Mobile Banking & E-Wallet" },
      { id: "pm3", name: "E-Wallet (DANA / OVO / GoPay)", detail: "0819-0000-8899 (a.n. Bendahara TK Al-Fauzan)", note: "Cantumkan nama calon siswa & unggah screenshot bayar" },
      { id: "pm4", name: "Pembayaran Tunai di Sekolah", detail: "Loket Administrasi Kantor TK AL-FAUZAN", note: "Senin–Sabtu pukul 07.30 – 12.00 WITA" }
    ],
    registrants: [
      {
        id: "reg-1",
        regCode: "PPDB-2026-001",
        submittedAt: "2026-12-08 09:15",
        childName: "Muhammad Rizky",
        birthDate: "2021-05-14",
        group: "Kelompok B (5-6 Thn)",
        parentName: "Bapak Ahmad",
        phone: "081234567890",
        address: "Desa Aik Dewa",
        paymentMethod: "Transfer Bank (BSI / BRI)",
        paymentAmount: "Rp 250.000",
        paymentNote: "Transfer a.n. Bapak Ahmad",
        proofImage: DEFAULT_PROOF_SAMPLE,
        status: "Diterima"
      }
    ]
  },
  profil: {
    schoolName: "TK AL-FAUZAN",
    npsn: "69901234",
    accreditation: "B (Baik)",
    address: "Jl. Pendidikan No. 12, Desa Aik Dewa, Kec. Pringgasela, Kab. Lombok Timur",
    phone: "0819-0000-8899",
    email: "info@tk-alfauzan.sch.id",
    maps: {
      locationLabel: "Lokasi TK AL-FAUZAN — Desa Aik Dewa, Pringgasela",
      lat: -8.5678,
      lng: 116.4625,
      zoom: 16,
      offsetX: 0,
      offsetY: 0
    },
    history: "TK AL-FAUZAN didirikan untuk menghadirkan pendidikan anak usia dini yang ramah anak, menyenangkan, serta memadukan pembelajaran bermain aktif dengan nilai-nilai keislaman dan kearifan lokal.",
    vision: "Terwujudnya anak usia dini yang cerdas, ceria, mandiri, kreatif, dan berakhlakul karimah.",
    missions: [
      "Menyelenggarakan pembelajaran aktif, kreatif, dan menyenangkan berbasis bermain.",
      "Menanamkan nilai-nilai keimanan, ketakwaan, dan pembiasaan ibadah sejak dini.",
      "Mengembangkan potensi motorik, kognitif, bahasa, dan sosial-emosional anak secara optimal.",
      "Membangun kemitraan harmonis antara sekolah, orang tua, dan masyarakat."
    ],
    photos: [
      { id: "pf1", caption: "Gedung & Halaman Hijau TK AL-FAUZAN", url: makePhotoCard("🏫", "Gedung & Halaman Hijau", "#dcfce7", "#86efac"), align: "top", posX: 0, posY: 0, zoom: 1 },
      { id: "pf2", caption: "Ruang Kelas Belajar & Bermain", url: makePhotoCard("🧸", "Ruang Kelas Ramah Anak", "#d1fae5", "#34d399"), align: "center", posX: 0, posY: 0, zoom: 1 },
      { id: "pf3", caption: "Taman Edukasi & Area Motorik", url: makePhotoCard("🌳", "Taman Bermain Edukatif", "#ecfdf5", "#6ee7b7"), align: "center", posX: 0, posY: 0, zoom: 1 }
    ],
    teachers: [
      { id: "t1", name: "Ustadzah Siti Aminah, S.Pd.", role: "Kepala Sekolah", avatar: PRESET_AVATARS[0] },
      { id: "t2", name: "Ibu Nurul Hidayah, S.Pd.AUD", role: "Guru Kelompok A", avatar: PRESET_AVATARS[2] },
      { id: "t3", name: "Ibu Rina Marlina, S.Pd.", role: "Guru Kelompok B", avatar: PRESET_AVATARS[1] }
    ]
  },
  galeri: [
    { id: "g1", title: "Senam Pagi Ceria Bersama", category: "Kegiatan Rutin", date: "2026-11-12", image: makePhotoCard("🤸", "Senam Pagi Ceria", "#dcfce7", "#86efac"), align: "top", posX: 0, posY: 0, zoom: 1 },
    { id: "g2", title: "Lomba Mewarnai & Menggambar", category: "Kreativitas", date: "2026-11-20", image: makePhotoCard("🎨", "Kreasi Mewarnai", "#fef9c3", "#fde047"), align: "center", posX: 0, posY: 0, zoom: 1 },
    { id: "g3", title: "Belajar Mengenal Huruf Hijaiyah", category: "Keagamaan", date: "2026-11-28", image: makePhotoCard("📖", "Belajar Mengaji", "#d1fae5", "#34d399"), align: "center", posX: 0, posY: 0, zoom: 1 },
    { id: "g4", title: "Bermain Edukasi Digital di Kelas", category: "Teknologi", date: "2026-12-03", image: makePhotoCard("🎮", "Zona Game Edukasi", "#e0f2fe", "#7dd3fc"), align: "center", posX: 0, posY: 0, zoom: 1 }
  ]
};

function deepMergeDefaults(saved) {
  const base = JSON.parse(JSON.stringify(DEFAULT_DATA));
  if (!saved || typeof saved !== "object") return base;
  return {
    ...base,
    ...saved,
    logo: { ...base.logo, ...(saved.logo || {}) },
    theme: { ...base.theme, ...(saved.theme || {}) },
    pageBackgrounds: { ...base.pageBackgrounds, ...(saved.pageBackgrounds || {}) },
    account: { ...base.account, ...(saved.account || {}) },
    beranda: { ...base.beranda, ...(saved.beranda || {}) },
    ppdb: { ...base.ppdb, ...(saved.ppdb || {}) },
    profil: {
      ...base.profil,
      ...(saved.profil || {}),
      maps: { ...base.profil.maps, ...((saved.profil && saved.profil.maps) || {}) }
    },
    galeri: Array.isArray(saved.galeri) ? saved.galeri : (Array.isArray(saved.gallery) ? saved.gallery : base.galeri)
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return deepMergeDefaults(JSON.parse(raw));
  } catch {}

  const legacyKeys = ["tk_alfauzan_split_rev6_adminpass_v1", "tk_alfauzan_split_rev5_maps_v1"];
  for (const k of legacyKeys) {
    try {
      const prev = localStorage.getItem(k);
      if (prev) {
        const merged = deepMergeDefaults(JSON.parse(prev));
        try { localStorage.setItem(STORAGE_KEY, JSON.stringify(merged)); } catch {}
        return merged;
      }
    } catch {}
  }
  return deepMergeDefaults(null);
}

let appState = loadState();
let currentPage = "beranda";
let activeGame = "tebak";
let ppdbDraftProof = "";

function syncStateToServer() {
  clearTimeout(serverSyncTimer);
  serverSyncTimer = setTimeout(async () => {
    try {
      const payload = JSON.parse(JSON.stringify(appState));
      if (payload.account) payload.account.isAdmin = false;
      payload.gallery = Array.isArray(payload.galeri) ? payload.galeri : [];

      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ state: payload })
      });
      const result = await res.json();
      if (!res.ok || !result.ok) {
        console.warn("Gagal sinkronisasi ke database:", result.message);
      }
    } catch (err) {
      console.warn("Server database tidak terjangkau, memakai penyimpanan lokal:", err.message);
    }
  }, 300);
}

async function hydrateStateFromServer() {
  try {
    const res = await fetch(`${API_URL}?t=${Date.now()}`, { cache: "no-store" });
    if (!res.ok) return;
    const data = await res.json();

    if (data && data.ok && data.state && Object.keys(data.state).length > 0) {
      const keepAdmin = !!appState.account.isAdmin;
      const keepName = appState.account.displayName;
      const keepAvatar = appState.account.avatar;

      appState = deepMergeDefaults(data.state);
      appState.account.isAdmin = keepAdmin;
      if (keepName && keepName !== "Sahabat Al-Fauzan") appState.account.displayName = keepName;
      if (keepAvatar && keepAvatar !== PRESET_AVATARS[0]) appState.account.avatar = keepAvatar;

      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
      } catch {}

      applyTheme();
      syncHeaderUI();
      renderPage();
    } else if (data && data.ok && data.source === "tables") {
      syncStateToServer();
    }
  } catch {
    // Tetap berjalan normal menggunakan localStorage jika dibuka tanpa server PHP
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
  } catch {
    showToast("Penyimpanan browser penuh! Gunakan Backup JSON atau kompres foto.", "⚠️");
  }
  applyTheme();
  syncHeaderUI();
  syncStateToServer();
}

function showToast(msg, icon = "✅") {
  const toast = document.getElementById("toast");
  document.getElementById("toast-msg").textContent = msg;
  document.getElementById("toast-icon").textContent = icon;
  toast.classList.remove("hidden", "translate-y-4", "opacity-0");
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => {
    toast.classList.add("translate-y-4", "opacity-0");
    setTimeout(() => toast.classList.add("hidden"), 300);
  }, 2800);
}

/* ==========================================================================
   3. THEME, PHOTO FRAMING, HEADER & NAVIGATION
   ========================================================================== */
const ALL_BG_CLASSES = [
  "page-bg-beranda", "page-bg-semester1", "page-bg-semester2", "page-bg-game",
  "page-bg-ppdb", "page-bg-profil", "page-bg-galeri", "page-bg-admin",
  "bg-theme-mint", "bg-theme-forest", "bg-theme-nature", "bg-theme-sunshine"
];

function applyTheme() {
  const body = document.getElementById("app-body");
  body.classList.remove(...ALL_BG_CLASSES);
  body.style.backgroundImage = "";
  body.style.backgroundSize = "";
  body.style.backgroundPosition = "";
  body.style.backgroundAttachment = "";

  const pageBg = (appState.pageBackgrounds && appState.pageBackgrounds[currentPage]) || {};

  if (pageBg.type === "custom" && pageBg.customImage) {
    body.style.backgroundImage = `linear-gradient(rgba(255, 255, 255, 0.76), rgba(240, 253, 244, 0.82)), url('${pageBg.customImage}')`;
    body.style.backgroundSize = "cover";
    body.style.backgroundPosition = "center";
    body.style.backgroundAttachment = "fixed";
    return;
  }

  if (pageBg.type === "preset" && pageBg.preset) {
    body.classList.add(pageBg.preset);
    return;
  }

  if (appState.theme.mode === "custom" && appState.theme.customImage) {
    body.style.backgroundImage = `linear-gradient(rgba(240, 253, 244, 0.75), rgba(220, 252, 231, 0.8)), url('${appState.theme.customImage}')`;
    body.style.backgroundSize = "cover";
    body.style.backgroundPosition = "center";
    body.style.backgroundAttachment = "fixed";
  } else {
    body.classList.add(pageBg.preset || `page-bg-${currentPage}`);
  }
}

function getPhotoTransformStyle(item) {
  const zoom = Math.max(0.5, Math.min(2.5, Number(item.zoom) || 1));
  const posX = Number(item.posX) || 0;
  const posY = Number(item.posY) || 0;
  const objPos = item.align === "top" ? "center top" : item.align === "bottom" ? "center bottom" : "center center";
  return `object-position: ${objPos}; transform: translate(${posX}px, ${posY}px) scale(${zoom});`;
}

function renderLogoBox() {
  const box = document.getElementById("nav-logo-container");
  if (appState.logo.type === "image" && appState.logo.image) {
    box.innerHTML = `<img src="${appState.logo.image}" alt="Logo" class="w-full h-full object-contain bg-white" />`;
  } else {
    box.innerHTML = `<span>${appState.logo.emoji || "🌱"}</span>`;
  }
}

function syncHeaderUI() {
  renderLogoBox();
  document.getElementById("nav-school-name").textContent = appState.profil.schoolName || "TK AL-FAUZAN";
  document.getElementById("footer-school-name").textContent = appState.profil.schoolName || "TK AL-FAUZAN";
  document.getElementById("header-avatar").src = appState.account.avatar || PRESET_AVATARS[0];
  document.getElementById("header-username").textContent = appState.account.displayName || "Sahabat Al-Fauzan";

  const isAdmin = !!appState.account.isAdmin;
  document.getElementById("header-role").textContent = isAdmin ? "Administrator" : "Siswa / Pengunjung";
  document.getElementById("quick-admin-chip").classList.toggle("hidden", !isAdmin);
  document.getElementById("nav-admin-btn").classList.toggle("hidden", !isAdmin);
  document.getElementById("mobile-admin-btn").classList.toggle("hidden", !isAdmin);

  document.querySelectorAll(".nav-btn").forEach(btn => {
    btn.classList.toggle("nav-active", btn.dataset.page === currentPage);
  });
}

function navigate(page) {
  if (page === "admin" && !appState.account.isAdmin) {
    showToast("Halaman ini khusus Admin! Silakan login terlebih dahulu.", "🔒");
    openAccountModal();
    return;
  }
  currentPage = page;
  applyTheme();
  syncHeaderUI();
  renderPage();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function toggleMobileMenu() {
  document.getElementById("mobile-nav").classList.toggle("hidden");
}

function openProofModal(regId) {
  const reg = appState.ppdb.registrants.find(r => r.id === regId);
  if (!reg) return;
  document.getElementById("proof-modal-title").textContent = `Bukti Pembayaran — ${reg.childName}`;
  document.getElementById("proof-modal-sub").textContent = `${reg.regCode || reg.id} • ${reg.paymentMethod || "-"} • ${reg.paymentAmount || "-"}`;
  document.getElementById("proof-modal-img").src = reg.proofImage || DEFAULT_PROOF_SAMPLE;
  document.getElementById("proof-modal").classList.remove("hidden");
}

/* ==========================================================================
   4. ACCOUNT & PROFILE AVATAR MODAL
   ========================================================================== */
function openAccountModal() {
  document.getElementById("account-modal").classList.remove("hidden");
  document.getElementById("modal-avatar-preview").src = appState.account.avatar;
  document.getElementById("account-display-name").value = appState.account.displayName;
  document.getElementById("admin-user-input").value = "";
  document.getElementById("admin-pass-input").value = "";

  document.getElementById("preset-avatars").innerHTML = PRESET_AVATARS.map((src, idx) => `
    <button type="button" onclick="selectPresetAvatar(${idx})" class="w-10 h-10 rounded-full overflow-hidden border-2 border-emerald-300 hover:border-emerald-600 transition">
      <img src="${src}" class="w-full h-full object-cover object-top" />
    </button>
  `).join("");

  const isAdmin = !!appState.account.isAdmin;
  document.getElementById("admin-logged-out-view").classList.toggle("hidden", isAdmin);
  document.getElementById("admin-logged-in-view").classList.toggle("hidden", !isAdmin);
}

function closeModal(id) {
  document.getElementById(id).classList.add("hidden");
}

function selectPresetAvatar(idx) {
  document.getElementById("modal-avatar-preview").src = PRESET_AVATARS[idx];
}

function handleAvatarUpload(event) {
  const file = event.target.files && event.target.files[0];
  if (!file) return;
  compressImageFile(file, 260, (dataUrl) => {
    document.getElementById("modal-avatar-preview").src = dataUrl;
  });
}

function saveAccountProfile() {
  const name = document.getElementById("account-display-name").value.trim();
  const avatar = document.getElementById("modal-avatar-preview").src;
  if (name) appState.account.displayName = name;
  if (avatar) appState.account.avatar = avatar;
  saveState();
  showToast("Foto profil & nama akun tersimpan!");
  closeModal("account-modal");
}

/* ==========================================================================
   5. UNIVERSAL IMAGE COMPRESSOR (HP, DESKTOP, TABLET)
   ========================================================================== */
function compressImageFile(file, maxWidth, callback) {
  if (!file || !file.type.startsWith("image/")) {
    showToast("Pilih file gambar (JPG, PNG, WebP) yang valid.", "⚠️");
    return;
  }
  const reader = new FileReader();
  reader.onerror = () => showToast("Gagal membaca file gambar.", "❌");
  reader.onload = (e) => {
    const img = new Image();
    img.onerror = () => {
      callback(e.target.result);
    };
    img.onload = () => {
      const canvas = document.createElement("canvas");
      let w = img.width || maxWidth;
      let h = img.height || maxWidth;
      if (w > maxWidth) {
        h = Math.max(1, Math.round((h * maxWidth) / w));
        w = maxWidth;
      }
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0, w, h);
      const mime = file.type === "image/png" ? "image/png" : "image/jpeg";
      const quality = mime === "image/jpeg" ? 0.82 : undefined;
      callback(canvas.toDataURL(mime, quality));
    };
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
}

/* ==========================================================================
   6. PAGE RENDERERS
   ========================================================================== */
function renderPage() {
  if (window.__carLoop) cancelAnimationFrame(window.__carLoop);
  applyTheme();
  const container = document.getElementById("main-container");
  const isAdmin = !!appState.account.isAdmin;

  if (currentPage === "beranda") container.innerHTML = renderBeranda(isAdmin);
  else if (currentPage === "semester1") container.innerHTML = renderSemester("semester1", "Semester 1 (Ganjil)", isAdmin);
  else if (currentPage === "semester2") container.innerHTML = renderSemester("semester2", "Semester 2 (Genap)", isAdmin);
  else if (currentPage === "game") {
    container.innerHTML = renderZonaGame();
    initActiveGame();
  }
  else if (currentPage === "ppdb") container.innerHTML = renderPPDB(isAdmin);
  else if (currentPage === "riwayat") container.innerHTML = renderRiwayatPage(isAdmin);
  else if (currentPage === "profil") container.innerHTML = renderProfil(isAdmin);
  else if (currentPage === "galeri") container.innerHTML = renderGaleri(isAdmin);
  else if (currentPage === "admin" && typeof renderAdminDashboard === "function") container.innerHTML = renderAdminDashboard();
}

/* --- PAGE 1: BERANDA --- */
function renderBeranda(isAdmin) {
  const b = appState.beranda;
const hasPhotoBg = Boolean(b.heroBgImage && String(b.heroBgImage).trim() !== "");
const heroStyle = hasPhotoBg
  ? `style="background-image: linear-gradient(120deg, rgba(220, 252, 231, 0.72), rgba(240, 253, 244, 0.62)), url('${b.heroBgImage}'); background-size: contain; background-repeat: no-repeat; background-position: center; background-color: #dcfce7;"`
  : `style="background: linear-gradient(135deg, rgba(236, 253, 245, 0.92) 0%, rgba(209, 250, 229, 0.92) 60%, rgba(254, 249, 195, 0.85) 100%);"`;

  return `
    <div class="space-y-10">
      <section ${heroStyle} class="rounded-3xl p-8 sm:p-14 shadow-md border border-emerald-200/90 relative overflow-hidden">
        ${isAdmin ? `
          <button onclick="openCrudModal({entity:'hero', mode:'edit'})" class="absolute top-4 right-4 z-10 bg-amber-400 hover:bg-amber-500 text-emerald-950 px-4 py-2 rounded-xl text-xs font-bold shadow flex items-center gap-1.5">
            ✏️ Edit Teks & Background Beranda
          </button>
        ` : ""}
        <div class="max-w-3xl space-y-5 relative z-10">
          <span class="inline-flex items-center gap-2 bg-white/90 text-emerald-900 border border-emerald-300 px-4 py-1.5 rounded-full text-xs font-bold shadow-sm">
            <span>🌱</span> ${b.badge}
          </span>
          <h1 class="font-display text-3xl sm:text-5xl font-bold leading-tight text-emerald-950">
            ${b.title}
          </h1>
          <p class="text-slate-800 text-base sm:text-lg leading-relaxed font-medium">
            ${b.subtitle}
          </p>
          <div class="flex flex-wrap gap-3 pt-2">
            <button onclick="navigate('game')" class="bg-amber-400 hover:bg-amber-500 text-emerald-950 font-bold px-6 py-3 rounded-2xl shadow-md transition flex items-center gap-2">
              <span>🎮</span> Mulai Zona Game
            </button>
            <button onclick="navigate('ppdb')" class="bg-emerald-700 hover:bg-emerald-800 text-white font-bold px-6 py-3 rounded-2xl shadow-sm transition flex items-center gap-2">
              <span>📝</span> Informasi & Daftar PPDB
            </button>
          </div>
        </div>
      </section>

      <section>
        <div class="flex flex-wrap items-center justify-between gap-2 mb-5">
          <div>
            <h2 class="font-display text-2xl sm:text-3xl font-bold text-emerald-950">Keunggulan Belajar di ${appState.profil.schoolName}</h2>
            <p class="text-sm text-emerald-900/80 font-medium">Program pembelajaran ramah anak & berkarakter</p>
          </div>
          ${isAdmin ? `<button onclick="openCrudModal({entity:'highlight', mode:'add'})" class="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-xl text-xs font-bold shadow">+ Tambah Keunggulan</button>` : ""}
        </div>
        <div class="grid md:grid-cols-3 gap-6">
          ${b.highlights.map(item => `
            <div class="glass-card rounded-3xl p-6 shadow-sm hover:shadow-md transition relative">
              ${isAdmin ? `
                <div class="absolute top-3 right-3 flex gap-1">
                  <button onclick="openCrudModal({entity:'highlight', mode:'edit', id:'${item.id}'})" class="p-1.5 bg-amber-100 hover:bg-amber-200 text-amber-900 rounded-lg text-xs font-bold">✏️</button>
                  <button onclick="deleteItem('highlight', '${item.id}')" class="p-1.5 bg-rose-100 hover:bg-rose-200 text-rose-700 rounded-lg text-xs font-bold">🗑️</button>
                </div>
              ` : ""}
              <div class="w-14 h-14 rounded-2xl bg-emerald-100 flex items-center justify-center text-3xl mb-4">${item.icon}</div>
              <h3 class="font-display text-xl font-bold text-emerald-950 mb-2">${item.title}</h3>
              <p class="text-sm text-slate-700 leading-relaxed">${item.desc}</p>
            </div>
          `).join("")}
        </div>
      </section>

      <section class="glass-card rounded-3xl p-6 sm:p-8 shadow-sm">
        <div class="flex items-center justify-between mb-4">
          <h2 class="font-display text-2xl font-bold text-emerald-950">📢 Papan Pengumuman</h2>
          ${isAdmin ? `<button onclick="openCrudModal({entity:'announcement', mode:'add'})" class="bg-emerald-600 hover:bg-emerald-700 text-white px-3.5 py-1.5 rounded-xl text-xs font-bold">+ Tambah Info</button>` : ""}
        </div>
        <div class="grid md:grid-cols-2 gap-4">
          ${b.announcements.map(ann => `
            <div class="bg-white/90 border border-emerald-200 rounded-2xl p-4 relative">
              ${isAdmin ? `
                <div class="absolute top-3 right-3 flex gap-1">
                  <button onclick="openCrudModal({entity:'announcement', mode:'edit', id:'${ann.id}'})" class="px-2 py-1 bg-amber-100 text-amber-900 rounded-lg text-xs font-bold">Ubah</button>
                  <button onclick="deleteItem('announcement', '${ann.id}')" class="px-2 py-1 bg-rose-100 text-rose-700 rounded-lg text-xs font-bold">Hapus</button>
                </div>
              ` : ""}
              <span class="text-[11px] font-bold text-emerald-800 bg-emerald-100 px-2.5 py-0.5 rounded-full">${ann.date}</span>
              <h4 class="font-bold text-emerald-950 text-base mt-2">${ann.title}</h4>
              <p class="text-sm text-slate-700 mt-1">${ann.desc}</p>
            </div>
          `).join("")}
        </div>
      </section>
    </div>
  `;
}

/* --- PAGE 2 & 3: SEMESTER 1 & SEMESTER 2 --- */
function renderSemester(key, label, isAdmin) {
  const items = appState[key] || [];
  return `
    <div class="space-y-6">
      <div class="glass-card rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
        <div>
          <span class="text-xs font-bold uppercase tracking-wider text-emerald-700">Kurikulum & Tema Belajar</span>
          <h1 class="font-display text-3xl font-bold text-emerald-950 mt-1">Materi Pembelajaran ${label}</h1>
          <p class="text-sm text-slate-700 mt-1">Daftar tema pembelajaran tematik anak usia dini di ${appState.profil.schoolName}.</p>
        </div>
        ${isAdmin ? `
          <button onclick="openCrudModal({entity:'${key}', mode:'add'})" class="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-5 py-3 rounded-2xl text-sm shadow flex items-center gap-2 self-start sm:self-auto">
            <span>➕</span> Tambah Materi
          </button>
        ` : ""}
      </div>

      <div class="grid md:grid-cols-2 gap-6">
        ${items.map((item, idx) => `
          <div class="glass-card rounded-3xl p-6 shadow-sm border-l-8 border-emerald-500 flex flex-col justify-between">
            <div>
              <div class="flex items-center justify-between gap-2 mb-3">
                <div class="flex items-center gap-2 flex-wrap">
                  <span class="bg-emerald-700 text-white text-xs font-bold px-3 py-1 rounded-full">${item.week}</span>
                  <span class="bg-emerald-100 text-emerald-900 text-xs font-semibold px-3 py-1 rounded-full">${item.badge}</span>
                </div>
                ${isAdmin ? `
                  <div class="flex gap-1">
                    <button onclick="openCrudModal({entity:'${key}', mode:'edit', id:'${item.id}'})" class="px-2.5 py-1 bg-amber-100 hover:bg-amber-200 text-amber-950 rounded-lg text-xs font-bold">✏️ Edit</button>
                    <button onclick="deleteItem('${key}', '${item.id}')" class="px-2.5 py-1 bg-rose-100 hover:bg-rose-200 text-rose-700 rounded-lg text-xs font-bold">🗑️ Hapus</button>
                  </div>
                ` : ""}
              </div>
              <h3 class="font-display text-2xl font-bold text-emerald-950 mb-2">${idx + 1}. ${item.title}</h3>
              <p class="text-sm text-slate-700 leading-relaxed mb-4">${item.desc}</p>
            </div>
            <div class="bg-emerald-50/90 rounded-2xl p-3.5 border border-emerald-200/80">
              <span class="text-xs font-bold text-emerald-900 block mb-1">🎯 Kegiatan Anak:</span>
              <p class="text-xs text-slate-700">${item.activity}</p>
            </div>
          </div>
        `).join("")}
      </div>
    </div>
  `;
}

/* --- PAGE 4: ZONA GAME (5 GAME, MASING-MASING 10 SOAL / LEVEL) --- */
function renderZonaGame() {
  const tabs = [
    { id: "tebak", icon: "🖼️", name: "1. Tebak Gambar (10 Soal)" },
    { id: "hitung", icon: "🔢", name: "2. Menghitung (10 Soal)" },
    { id: "hijaiyah", icon: "🕌", name: "3. Huruf Hijaiyah (10 Soal)" },
    { id: "mobil", icon: "🚗", name: "4. Mobil Bergerak (10 Level)" },
    { id: "membaca", icon: "📖", name: "5. Membaca (10 Soal)" }
  ];
  return `
    <div class="space-y-6">
      <div class="glass-card rounded-3xl p-6 text-center shadow-sm">
        <span class="bg-emerald-100 text-emerald-900 text-xs font-bold px-3.5 py-1 rounded-full">10 Tantangan Tiap Permainan</span>
        <h1 class="font-display text-3xl sm:text-4xl font-bold text-emerald-950 mt-2">🎮 Zona Game Edukasi TK AL-FAUZAN</h1>
        <div class="flex flex-wrap justify-center gap-2 mt-5">
          ${tabs.map(t => `
            <button onclick="activeGame='${t.id}'; renderPage();" class="px-4 py-2.5 rounded-2xl font-bold text-xs sm:text-sm transition ${activeGame === t.id ? "bg-emerald-600 text-white shadow-md" : "bg-emerald-50 text-emerald-950 hover:bg-emerald-100 border border-emerald-200"}">
              ${t.icon} ${t.name}
            </button>
          `).join("")}
        </div>
      </div>
      <div id="game-stage" class="glass-card rounded-3xl p-6 sm:p-8 shadow-md min-h-[430px]"></div>
    </div>
  `;
}

function initActiveGame() {
  if (activeGame === "tebak") startGameTebak();
  else if (activeGame === "hitung") startGameHitung();
  else if (activeGame === "hijaiyah") startGameHijaiyah();
  else if (activeGame === "mobil") startGameMobil();
  else if (activeGame === "membaca") startGameMembaca();
}

function speakText(text) {
  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "id-ID";
    u.rate = 0.92;
    window.speechSynthesis.speak(u);
  }
}

/* GAME 1: TEBAK GAMBAR (10 SOAL) */
const TEBAK_10 = [
  { emoji: "🐘", answer: "Gajah", options: ["Gajah", "Jerapah", "Singa", "Kelinci"] },
  { emoji: "🍉", answer: "Semangka", options: ["Apel", "Semangka", "Pisang", "Anggur"] },
  { emoji: "🚁", answer: "Helikopter", options: ["Kapal", "Sepeda", "Helikopter", "Kereta"] },
  { emoji: "🦒", answer: "Jerapah", options: ["Jerapah", "Kuda", "Kucing", "Rusa"] },
  { emoji: "🍓", answer: "Stroberi", options: ["Jeruk", "Mangga", "Stroberi", "Nanas"] },
  { emoji: "🐢", answer: "Kura-kura", options: ["Katak", "Kura-kura", "Ikan", "Kepiting"] },
  { emoji: "🦋", answer: "Kupu-kupu", options: ["Lebah", "Kupu-kupu", "Burung", "Semut"] },
  { emoji: "🌙", answer: "Bulan", options: ["Matahari", "Bintang", "Bulan", "Awan"] },
  { emoji: "🐟", answer: "Ikan", options: ["Ikan", "Bebek", "Ayam", "Kambing"] },
  { emoji: "🍦", answer: "Es Krim", options: ["Roti", "Es Krim", "Kue", "Susu"] }
];
let tebakIdx = 0, tebakScore = 0;

function startGameTebak() {
  const stage = document.getElementById("game-stage");
  if (tebakIdx >= TEBAK_10.length) {
    stage.innerHTML = renderGameFinish("Tebak Gambar", tebakScore, TEBAK_10.length * 10, "tebakIdx=0; tebakScore=0; startGameTebak();");
    return;
  }
  const q = TEBAK_10[tebakIdx];
  const opts = [...q.options].sort(() => Math.random() - 0.5);
  stage.innerHTML = `
    <div class="max-w-xl mx-auto text-center space-y-5">
      <div class="flex justify-between items-center bg-emerald-50 px-4 py-2.5 rounded-2xl border border-emerald-200 text-sm font-bold">
        <span class="text-emerald-950">Soal ${tebakIdx + 1} dari ${TEBAK_10.length}</span>
        <span class="text-emerald-800 font-display text-base">Skor: ${tebakScore} ⭐</span>
      </div>
      <div class="bg-emerald-50/70 border-4 border-emerald-200 rounded-3xl py-8">
        <div class="text-8xl">${q.emoji}</div>
        <p class="font-display text-xl font-bold text-emerald-950 mt-3">Gambar apakah ini?</p>
      </div>
      <div id="tebak-fb" class="h-6 font-bold text-sm"></div>
      <div class="grid grid-cols-2 gap-3">
        ${opts.map(o => `<button onclick="checkTebak('${o}','${q.answer}')" class="bg-white hover:bg-emerald-600 hover:text-white border-2 border-emerald-300 font-display text-lg font-bold py-3.5 rounded-2xl transition">${o}</button>`).join("")}
      </div>
    </div>
  `;
}

function checkTebak(sel, ans) {
  const fb = document.getElementById("tebak-fb");
  if (sel === ans) {
    tebakScore += 10;
    fb.innerHTML = `<span class="text-emerald-700">🎉 Benar! Ini ${ans}!</span>`;
    setTimeout(() => { tebakIdx++; startGameTebak(); }, 800);
  } else {
    fb.innerHTML = `<span class="text-rose-600">😅 Belum tepat, coba lagi!</span>`;
  }
}

/* GAME 2: MENGHITUNG (10 SOAL) */
const HITUNG_10 = [
  { icon: "🍎", count: 2 }, { icon: "🍌", count: 4 }, { icon: "⭐", count: 3 },
  { icon: "🎈", count: 5 }, { icon: "🐟", count: 6 }, { icon: "🍊", count: 7 },
  { icon: "🌼", count: 8 }, { icon: "🍓", count: 9 }, { icon: "🐣", count: 10 },
  { icon: "🧁", count: 5 }
];
let hitungIdx = 0, hitungScore = 0;

function startGameHitung() {
  const stage = document.getElementById("game-stage");
  if (hitungIdx >= HITUNG_10.length) {
    stage.innerHTML = renderGameFinish("Menghitung", hitungScore, HITUNG_10.length * 10, "hitungIdx=0; hitungScore=0; startGameHitung();");
    return;
  }
  const q = HITUNG_10[hitungIdx];
  const set = new Set([q.count]);
  while (set.size < 4) set.add(Math.floor(Math.random() * 10) + 1);
  const opts = [...set].sort(() => Math.random() - 0.5);

  stage.innerHTML = `
    <div class="max-w-xl mx-auto text-center space-y-5">
      <div class="flex justify-between items-center bg-emerald-50 px-4 py-2.5 rounded-2xl border border-emerald-200 text-sm font-bold">
        <span class="text-emerald-950">Soal ${hitungIdx + 1} dari ${HITUNG_10.length}</span>
        <span class="text-emerald-800 font-display text-base">Skor: ${hitungScore} ⭐</span>
      </div>
      <div class="bg-emerald-50/70 border-4 border-emerald-200 rounded-3xl p-6 min-h-[160px] flex flex-wrap items-center justify-center gap-3">
        ${Array(q.count).fill(`<span class="text-5xl">${q.icon}</span>`).join("")}
      </div>
      <p class="font-display text-xl font-bold text-emerald-950">Ada berapa jumlah ${q.icon}?</p>
      <div id="hitung-fb" class="h-6 font-bold text-sm"></div>
      <div class="grid grid-cols-4 gap-3">
        ${opts.map(n => `<button onclick="checkHitung(${n},${q.count})" class="bg-white hover:bg-emerald-600 hover:text-white border-2 border-emerald-300 font-display text-2xl font-bold py-4 rounded-2xl transition">${n}</button>`).join("")}
      </div>
    </div>
  `;
}

function checkHitung(sel, ans) {
  const fb = document.getElementById("hitung-fb");
  if (sel === ans) {
    hitungScore += 10;
    fb.innerHTML = `<span class="text-emerald-700">🌟 Hebat! Jumlahnya ${ans}!</span>`;
    setTimeout(() => { hitungIdx++; startGameHitung(); }, 800);
  } else {
    fb.innerHTML = `<span class="text-rose-600">🤔 Hitung lagi pelan-pelan ya!</span>`;
  }
}

/* GAME 3: HURUF HIJAIYAH (10 SOAL) */
const HIJAIYAH_10 = [
  { char: "ا", name: "Alif", opts: ["Alif", "Ba", "Ta", "Lam"] },
  { char: "ب", name: "Ba", opts: ["Ta", "Ba", "Tsa", "Nun"] },
  { char: "ت", name: "Ta", opts: ["Jim", "Ha", "Ta", "Kho"] },
  { char: "ث", name: "Tsa", opts: ["Tsa", "Sin", "Syin", "Dal"] },
  { char: "ج", name: "Jim", opts: ["Kho", "Ha", "Jim", "Ro"] },
  { char: "ح", name: "Ha", opts: ["Ha", "Ain", "Ghain", "Shod"] },
  { char: "خ", name: "Kho", opts: ["Dal", "Dzal", "Kho", "Qof"] },
  { char: "د", name: "Dal", opts: ["Ro", "Zai", "Dal", "Wawu"] },
  { char: "ر", name: "Ro", opts: ["Ro", "Lam", "Mim", "Kaf"] },
  { char: "م", name: "Mim", opts: ["Nun", "Mim", "Fa", "Ya"] }
];
let hijIdx = 0, hijScore = 0;

function startGameHijaiyah() {
  const stage = document.getElementById("game-stage");
  if (hijIdx >= HIJAIYAH_10.length) {
    stage.innerHTML = renderGameFinish("Huruf Hijaiyah", hijScore, HIJAIYAH_10.length * 10, "hijIdx=0; hijScore=0; startGameHijaiyah();");
    return;
  }
  const q = HIJAIYAH_10[hijIdx];
  const opts = [...q.opts].sort(() => Math.random() - 0.5);

  stage.innerHTML = `
    <div class="max-w-xl mx-auto text-center space-y-5">
      <div class="flex justify-between items-center bg-emerald-50 px-4 py-2.5 rounded-2xl border border-emerald-200 text-sm font-bold">
        <span class="text-emerald-950">Soal ${hijIdx + 1} dari ${HIJAIYAH_10.length}</span>
        <span class="text-emerald-800 font-display text-base">Skor: ${hijScore} ⭐</span>
      </div>
      <div class="bg-emerald-50 border-4 border-emerald-300 rounded-3xl py-7">
        <div class="font-arabic text-8xl text-emerald-900">${q.char}</div>
        <button onclick="speakText('${q.name}')" class="mt-2 inline-block bg-amber-300 hover:bg-amber-400 text-emerald-950 text-xs font-bold px-3.5 py-1 rounded-full">🔊 Dengar Suara</button>
        <p class="font-display text-lg font-bold text-emerald-950 mt-2">Apa nama huruf hijaiyah ini?</p>
      </div>
      <div id="hij-fb" class="h-6 font-bold text-sm"></div>
      <div class="grid grid-cols-2 gap-3">
        ${opts.map(o => `<button onclick="checkHij('${o}','${q.name}')" class="bg-white hover:bg-emerald-600 hover:text-white border-2 border-emerald-300 font-display text-lg font-bold py-3 rounded-2xl transition">${o}</button>`).join("")}
      </div>
    </div>
  `;
}

function checkHij(sel, ans) {
  const fb = document.getElementById("hij-fb");
  if (sel === ans) {
    hijScore += 10;
    speakText(ans);
    fb.innerHTML = `<span class="text-emerald-700">✨ MasyaAllah Pintar! Ini huruf ${ans}!</span>`;
    setTimeout(() => { hijIdx++; startGameHijaiyah(); }, 850);
  } else {
    fb.innerHTML = `<span class="text-rose-600">Coba perhatikan bentuk hurufnya ya!</span>`;
  }
}

/* GAME 4: MOBIL BERGERAK (10 LEVEL: AMBIL BINTANG ⭐ & HINDARI BATU 🪨) */
let carGame = { level: 1, starsCollected: 0, totalStars: 0, lane: 1, items: [], tick: 0, status: "running" };

function startGameMobil() {
  carGame = { level: 1, starsCollected: 0, totalStars: 0, lane: 1, items: [], tick: 0, status: "running" };
  renderMobilStage();
}

function renderMobilStage() {
  const stage = document.getElementById("game-stage");
  if (carGame.level > 10) {
    stage.innerHTML = renderGameFinish("Mobil Bergerak (10 Level)", carGame.starsCollected * 10, 100, "startGameMobil();");
    return;
  }

  const targetStars = 2 + Math.ceil(carGame.level / 2);
  carGame.totalStars = targetStars;
  carGame.starsCollected = 0;
  carGame.items = [];
  carGame.tick = 0;
  carGame.lane = 1;
  carGame.status = "running";

  stage.innerHTML = `
    <div class="max-w-lg mx-auto text-center space-y-4">
      <div class="flex flex-wrap justify-between items-center gap-2 bg-emerald-50 px-4 py-2.5 rounded-2xl border border-emerald-200 text-xs sm:text-sm font-bold">
        <span class="bg-emerald-700 text-white px-3 py-1 rounded-full">Level ${carGame.level} / 10</span>
        <span id="car-progress" class="text-emerald-950">Bintang: 0 / ${targetStars} ⭐</span>
        <span class="text-slate-700">Hindari Batu 🪨!</span>
      </div>

      <div class="relative flex justify-center">
        <canvas id="car-canvas" width="320" height="360" class="rounded-3xl border-4 border-emerald-600 shadow-lg bg-slate-700"></canvas>
        <div id="car-overlay" class="hidden absolute inset-0 m-auto w-72 h-fit bg-white/95 rounded-2xl p-5 shadow-2xl border-2 border-emerald-500 text-center space-y-3"></div>
      </div>

      <div class="flex justify-center gap-4">
        <button onclick="moveCarLane(-1)" class="bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white font-bold px-8 py-3 rounded-2xl text-base shadow">⬅️ Kiri</button>
        <button onclick="moveCarLane(1)" class="bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white font-bold px-8 py-3 rounded-2xl text-base shadow">Kanan ➡️</button>
      </div>
      <p class="text-xs text-slate-600">Kumpulkan bintang ⭐ dan hindari batu 🪨 menggunakan tombol Kiri/Kanan atau panah keyboard.</p>
    </div>
  `;

  const canvas = document.getElementById("car-canvas");
  const ctx = canvas.getContext("2d");
  const speed = 2.6 + carGame.level * 0.35;
  const spawnInterval = Math.max(32, 62 - carGame.level * 2);

  function loop() {
    if (activeGame !== "mobil" || !document.getElementById("car-canvas")) return;

    if (carGame.status === "running") {
      carGame.tick++;
      if (carGame.tick % spawnInterval === 0) {
        const lane = Math.floor(Math.random() * 3);
        const isStar = Math.random() < 0.65;
        carGame.items.push({ lane, y: -30, type: isStar ? "star" : "rock" });
      }
    }

    ctx.fillStyle = "#22c55e";
    ctx.fillRect(0, 0, 320, 360);
    ctx.fillStyle = "#334155";
    ctx.fillRect(40, 0, 240, 360);

    ctx.strokeStyle = "#f8fafc";
    ctx.lineWidth = 4;
    ctx.setLineDash([20, 20]);
    ctx.lineDashOffset = -(carGame.tick * (speed + 1));
    [120, 200].forEach(x => {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 360);
      ctx.stroke();
    });
    ctx.setLineDash([]);

    const laneCenters = [80, 160, 240];
    const carX = laneCenters[carGame.lane];
    const carY = 295;

    ctx.font = "30px sans-serif";
    ctx.textAlign = "center";

    for (let i = carGame.items.length - 1; i >= 0; i--) {
      const it = carGame.items[i];
      if (carGame.status === "running") it.y += speed;
      const ix = laneCenters[it.lane];
      ctx.fillText(it.type === "star" ? "⭐" : "🪨", ix, it.y);

      if (carGame.status === "running" && it.lane === carGame.lane && Math.abs(it.y - carY) < 34) {
        carGame.items.splice(i, 1);
        if (it.type === "star") {
          carGame.starsCollected++;
          const prog = document.getElementById("car-progress");
          if (prog) prog.textContent = `Bintang: ${carGame.starsCollected} / ${carGame.totalStars} ⭐`;

          if (carGame.starsCollected >= carGame.totalStars) {
            carGame.status = "won";
            const ov = document.getElementById("car-overlay");
            ov.classList.remove("hidden");
            ov.innerHTML = `
              <div class="text-4xl">🎉</div>
              <h4 class="font-display text-xl font-bold text-emerald-950">Level ${carGame.level} Selesai!</h4>
              <p class="text-xs text-slate-700">Semua ${carGame.totalStars} bintang berhasil dikumpulkan!</p>
              <button onclick="carGame.level++; renderMobilStage();" class="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-5 py-2 rounded-xl text-sm">Lanjut ke Level ${carGame.level + 1} →</button>
            `;
          }
        } else {
          carGame.status = "hit";
          const ov = document.getElementById("car-overlay");
          ov.classList.remove("hidden");
          ov.innerHTML = `
            <div class="text-4xl">🪨💥</div>
            <h4 class="font-display text-xl font-bold text-rose-600">Menabrak Batu!</h4>
            <p class="text-xs text-slate-700">Hati-hati ya, hindari batu di jalan!</p>
            <button onclick="renderMobilStage();" class="bg-amber-500 hover:bg-amber-600 text-white font-bold px-5 py-2 rounded-xl text-sm">Ulangi Level ${carGame.level}</button>
          `;
        }
        continue;
      }
      if (it.y > 390) carGame.items.splice(i, 1);
    }

    ctx.fillStyle = "#f59e0b";
    ctx.beginPath();
    ctx.roundRect(carX - 22, carY - 32, 44, 64, 12);
    ctx.fill();
    ctx.fillStyle = "#fef3c7";
    ctx.fillRect(carX - 16, carY - 20, 32, 16);
    ctx.fillStyle = "#1e293b";
    ctx.fillRect(carX - 25, carY - 22, 5, 14);
    ctx.fillRect(carX + 20, carY - 22, 5, 14);
    ctx.fillRect(carX - 25, carY + 10, 5, 14);
    ctx.fillRect(carX + 20, carY + 10, 5, 14);

    window.__carLoop = requestAnimationFrame(loop);
  }
  window.__carLoop = requestAnimationFrame(loop);
}

function moveCarLane(dir) {
  if (carGame.status !== "running") return;
  carGame.lane = Math.max(0, Math.min(2, carGame.lane + dir));
}

window.addEventListener("keydown", (e) => {
  if (activeGame === "mobil") {
    if (e.key === "ArrowLeft") moveCarLane(-1);
    if (e.key === "ArrowRight") moveCarLane(1);
  }
});

/* GAME 5: MEMBACA (10 SOAL) */
const BACA_10 = [
  { emoji: "📘", word: "BU-KU", plain: "BUKU", opts: ["BU-KU", "BO-LA", "BA-JU", "MA-TA"] },
  { emoji: "⚽", word: "BO-LA", plain: "BOLA", opts: ["KU-DA", "BO-LA", "RO-TI", "TO-PI"] },
  { emoji: "👒", word: "TO-PI", plain: "TOPI", opts: ["TO-PI", "SA-PI", "GI-GI", "JA-RI"] },
  { emoji: "🐄", word: "SA-PI", plain: "SAPI", opts: ["RU-SA", "SA-PI", "KU-KU", "PA-KU"] },
  { emoji: "🍞", word: "RO-TI", plain: "ROTI", opts: ["KO-PI", "RO-TI", "SU-SU", "NA-SI"] },
  { emoji: "🐴", word: "KU-DA", plain: "KUDA", opts: ["KU-DA", "ME-JA", "RA-JA", "GO-LA"] },
  { emoji: "🥛", word: "SU-SU", plain: "SUSU", opts: ["BU-LU", "SU-SU", "DU-KU", "GU-RU"] },
  { emoji: "🍚", word: "NA-SI", plain: "NASI", opts: ["DA-SI", "NA-SI", "KA-KI", "TA-LI"] },
  { emoji: "👕", word: "BA-JU", plain: "BAJU", opts: ["BA-JU", "KA-YU", "LA-JU", "MA-DU"] },
  { emoji: "👁️", word: "MA-TA", plain: "MATA", opts: ["BA-TA", "MA-TA", "PA-TA", "KA-TA"] }
];
let bacaIdx = 0, bacaScore = 0;

function startGameMembaca() {
  const stage = document.getElementById("game-stage");
  if (bacaIdx >= BACA_10.length) {
    stage.innerHTML = renderGameFinish("Membaca", bacaScore, BACA_10.length * 10, "bacaIdx=0; bacaScore=0; startGameMembaca();");
    return;
  }
  const item = BACA_10[bacaIdx];
  const opts = [...item.opts].sort(() => Math.random() - 0.5);

  stage.innerHTML = `
    <div class="max-w-xl mx-auto text-center space-y-5">
      <div class="flex justify-between items-center bg-emerald-50 px-4 py-2.5 rounded-2xl border border-emerald-200 text-sm font-bold">
        <span class="text-emerald-950">Soal ${bacaIdx + 1} dari ${BACA_10.length}</span>
        <span class="text-emerald-800 font-display text-base">Skor: ${bacaScore} ⭐</span>
      </div>
      <div class="bg-emerald-50/70 border-4 border-emerald-200 rounded-3xl p-6 space-y-2">
        <div class="text-7xl">${item.emoji}</div>
        <button onclick="speakText('${item.plain}')" class="inline-block bg-amber-300 hover:bg-amber-400 text-emerald-950 text-xs font-bold px-3.5 py-1 rounded-full">🔊 Dengarkan Kata</button>
        <p class="font-display text-lg font-bold text-emerald-950">Pilih suku kata yang sesuai:</p>
      </div>
      <div id="baca-fb" class="h-6 font-bold text-sm"></div>
      <div class="grid grid-cols-2 gap-3">
        ${opts.map(o => `<button onclick="checkBaca('${o}','${item.word}','${item.plain}')" class="bg-white hover:bg-emerald-600 hover:text-white border-2 border-emerald-300 font-display text-2xl tracking-wider font-bold py-3.5 rounded-2xl transition">${o}</button>`).join("")}
      </div>
    </div>
  `;
}

function checkBaca(sel, ans, plain) {
  const fb = document.getElementById("baca-fb");
  if (sel === ans) {
    bacaScore += 10;
    speakText(plain);
    fb.innerHTML = `<span class="text-emerald-700">🎉 Benar! Dibaca ${ans}!</span>`;
    setTimeout(() => { bacaIdx++; startGameMembaca(); }, 850);
  } else {
    fb.innerHTML = `<span class="text-rose-600">Ayo coba eja huruf depannya lagi!</span>`;
  }
}

function renderGameFinish(title, score, maxScore, resetAction) {
  return `
    <div class="max-w-md mx-auto text-center py-8 space-y-4">
      <div class="text-6xl">🏆</div>
      <h3 class="font-display text-3xl font-bold text-emerald-950">Hebat! Selesai Bermain ${title}</h3>
      <p class="text-emerald-800 font-bold text-lg">Total Skor Kamu: ${score} / ${maxScore} ⭐</p>
      <button onclick="${resetAction}" class="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-6 py-3 rounded-2xl text-sm shadow">🔄 Main Lagi dari Awal</button>
    </div>
  `;
}

/* --- PAGE 5: PPDB (FORMULIR + UPLOAD BUKTI PEMBAYARAN) --- */
function renderPPDB(isAdmin) {
  const p = appState.ppdb;
  return `
    <div class="space-y-8">
      <div class="glass-card rounded-3xl p-6 sm:p-8 shadow-sm relative">
        ${isAdmin ? `
          <button onclick="openCrudModal({entity:'ppdb_info', mode:'edit'})" class="absolute top-4 right-4 z-10 bg-amber-500 hover:bg-amber-600 text-white px-4 py-2 rounded-xl text-xs font-bold shadow">
            ✏️ Edit Info & Update Poster PPDB
          </button>
        ` : ""}

        <div class="grid lg:grid-cols-12 gap-8 items-start">
          <div class="lg:col-span-5">
            <div class="rounded-3xl overflow-hidden border-4 border-emerald-200 shadow-lg photo-frame-safe p-2">
              <img src="${p.posterImage || DEFAULT_PPDB_POSTER}" alt="Poster PPDB" class="rounded-2xl max-h-[520px]" />
            </div>
            <p class="text-[11px] text-center text-slate-600 mt-2">Poster resmi PPDB ${appState.profil.schoolName} (${p.academicYear})</p>
          </div>

          <div class="lg:col-span-7 space-y-5">
            <div>
              <span class="bg-emerald-100 text-emerald-900 text-xs font-bold px-3.5 py-1 rounded-full">${p.status}</span>
              <h1 class="font-display text-3xl font-bold text-emerald-950 mt-2">Penerimaan Peserta Didik Baru (PPDB)</h1>
              <p class="text-emerald-800 font-semibold text-sm">${appState.profil.schoolName} — ${p.academicYear}</p>
            </div>

            <div class="bg-emerald-50/80 rounded-2xl p-5 border border-emerald-200 space-y-2 text-sm text-slate-800">
              <h3 class="font-display text-lg font-bold text-emerald-950">📌 Informasi Pendaftaran</h3>
              <p><b>Jadwal:</b> ${p.schedule}</p>
              <p><b>Kuota:</b> ${p.quota}</p>
              <p><b>Ketentuan Usia:</b> ${p.ageReq}</p>
            </div>

            <div class="bg-emerald-50/80 rounded-2xl p-5 border border-emerald-200 text-sm">
              <h3 class="font-display text-lg font-bold text-emerald-950 mb-2">📋 Persyaratan Dokumen</h3>
              <ul class="list-disc pl-5 space-y-1 text-slate-700">
                ${p.requirements.map(r => `<li>${r}</li>`).join("")}
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div class="glass-card rounded-3xl p-6 sm:p-8 shadow-sm">
        <div class="flex items-center justify-between mb-4">
          <div>
            <h2 class="font-display text-2xl font-bold text-emerald-950">💳 Metode Pembayaran Pendaftaran</h2>
            <p class="text-xs text-slate-600">Pilih metode pembayaran yang paling memudahkan ayah & bunda</p>
          </div>
          ${isAdmin ? `<button onclick="openCrudModal({entity:'payment_method', mode:'add'})" class="bg-emerald-600 hover:bg-emerald-700 text-white px-3.5 py-2 rounded-xl text-xs font-bold">+ Tambah Metode</button>` : ""}
        </div>
        <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          ${p.paymentMethods.map(pm => `
            <div class="bg-emerald-50/70 border border-emerald-200 rounded-2xl p-4 relative flex flex-col justify-between">
              ${isAdmin ? `
                <div class="absolute top-2.5 right-2.5 flex gap-1">
                  <button onclick="openCrudModal({entity:'payment_method', mode:'edit', id:'${pm.id}'})" class="px-2 py-0.5 bg-amber-100 text-emerald-950 rounded text-[11px] font-bold">Edit</button>
                  <button onclick="deleteItem('payment_method', '${pm.id}')" class="px-2 py-0.5 bg-rose-100 text-rose-700 rounded text-[11px] font-bold">Hapus</button>
                </div>
              ` : ""}
              <div>
                <span class="inline-block bg-emerald-700 text-white text-[11px] font-bold px-2.5 py-0.5 rounded-full mb-2">Pembayaran</span>
                <h4 class="font-bold text-emerald-950 text-base">${pm.name}</h4>
                <p class="text-xs font-semibold text-emerald-800 mt-1">${pm.detail}</p>
              </div>
              <p class="text-[11px] text-slate-600 mt-3 pt-2 border-t border-emerald-200/70">${pm.note}</p>
            </div>
          `).join("")}
        </div>
      </div>

      <!-- FORMULIR PENDAFTARAN ONLINE + BUKTI PEMBAYARAN -->
      <div class="glass-card rounded-3xl p-6 sm:p-8 shadow-sm">
        <div class="flex flex-wrap items-center justify-between gap-2 mb-5">
          <div>
            <h2 class="font-display text-2xl font-bold text-emerald-950">📝 Formulir Pendaftaran Online & Bukti Pembayaran</h2>
            <p class="text-xs text-slate-600">Lengkapi data calon siswa dan lampirkan foto bukti pembayaran. Setelah dikirim, otomatis tercatat di halaman Riwayat.</p>
          </div>
          <button type="button" onclick="navigate('riwayat')" class="px-4 py-2 rounded-xl bg-emerald-100 hover:bg-emerald-200 text-emerald-950 text-xs font-bold border border-emerald-300">
            🧾 Lihat Riwayat (${p.registrants.length})
          </button>
        </div>

        <form onsubmit="submitPPDBForm(event)" class="grid sm:grid-cols-2 gap-4">
          <div>
            <label class="block text-xs font-bold text-emerald-950 mb-1">Nama Lengkap Calon Siswa *</label>
            <input name="childName" required type="text" placeholder="Contoh: Aisyah Putri" class="w-full px-4 py-2.5 rounded-xl border border-emerald-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500" />
          </div>
          <div>
            <label class="block text-xs font-bold text-emerald-950 mb-1">Tanggal Lahir Anak *</label>
            <input name="birthDate" required type="date" class="w-full px-4 py-2.5 rounded-xl border border-emerald-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500" />
          </div>
          <div>
            <label class="block text-xs font-bold text-emerald-950 mb-1">Pilihan Kelompok Belajar *</label>
            <select name="group" class="w-full px-4 py-2.5 rounded-xl border border-emerald-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500">
              <option value="Kelompok A (4-5 Thn)">Kelompok A (Usia 4–5 Tahun)</option>
              <option value="Kelompok B (5-6 Thn)">Kelompok B (Usia 5–6 Tahun)</option>
            </select>
          </div>
          <div>
            <label class="block text-xs font-bold text-emerald-950 mb-1">Metode Pembayaran *</label>
            <select name="paymentMethod" class="w-full px-4 py-2.5 rounded-xl border border-emerald-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500">
              ${p.paymentMethods.map(pm => `<option value="${pm.name}">${pm.name}</option>`).join("")}
            </select>
          </div>
          <div>
            <label class="block text-xs font-bold text-emerald-950 mb-1">Nominal / Keterangan Bayar</label>
            <input name="paymentAmount" type="text" placeholder="Contoh: Rp 250.000" class="w-full px-4 py-2.5 rounded-xl border border-emerald-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500" />
          </div>
          <div>
            <label class="block text-xs font-bold text-emerald-950 mb-1">Nama Pengirim / Catatan Pembayaran</label>
            <input name="paymentNote" type="text" placeholder="Contoh: Transfer a.n. Ibu Fatimah" class="w-full px-4 py-2.5 rounded-xl border border-emerald-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500" />
          </div>
          <div>
            <label class="block text-xs font-bold text-emerald-950 mb-1">Nama Orang Tua / Wali *</label>
            <input name="parentName" required type="text" placeholder="Nama Ayah / Ibu" class="w-full px-4 py-2.5 rounded-xl border border-emerald-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500" />
          </div>
          <div>
            <label class="block text-xs font-bold text-emerald-950 mb-1">Nomor WhatsApp Aktif *</label>
            <input name="phone" required type="tel" placeholder="08xxxxxxxxxx" class="w-full px-4 py-2.5 rounded-xl border border-emerald-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500" />
          </div>
          <div class="sm:col-span-2">
            <label class="block text-xs font-bold text-emerald-950 mb-1">Alamat Rumah *</label>
            <input name="address" required type="text" placeholder="Dusun / Desa / Jalan" class="w-full px-4 py-2.5 rounded-xl border border-emerald-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500" />
          </div>

          <!-- UPLOAD BUKTI PEMBAYARAN -->
          <div class="sm:col-span-2 bg-emerald-50/80 border border-emerald-200 rounded-2xl p-4 space-y-3">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <label class="text-xs font-bold text-emerald-950">📸 Upload Bukti Pembayaran (Struk Transfer / Screenshot QRIS / E-Wallet)</label>
              <span class="text-[11px] text-emerald-800 font-semibold">Format JPG/PNG/WebP • Bisa dari HP atau Desktop</span>
            </div>
            <input type="file" accept="image/*" onchange="handlePpdbProofUpload(event)" class="block w-full text-xs text-slate-700 file:mr-3 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-emerald-600 file:text-white hover:file:bg-emerald-700 cursor-pointer" />
            <div id="ppdb-proof-preview-box" class="hidden pt-2">
              <div class="rounded-2xl border-2 border-emerald-300 bg-white photo-frame-safe p-2 max-h-56">
                <img id="ppdb-proof-preview-img" src="" alt="Pratinjau Bukti" class="rounded-xl max-h-52" />
              </div>
              <button type="button" onclick="clearPpdbDraftProof()" class="mt-2 text-xs font-bold text-rose-600 hover:underline">✕ Hapus Bukti Terpilih</button>
            </div>
          </div>

          <div class="sm:col-span-2 pt-2 flex flex-wrap gap-3">
            <button type="submit" class="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-6 py-3 rounded-2xl text-sm shadow transition">
              ✅ Kirim Pendaftaran & Bukti Pembayaran
            </button>
          </div>
        </form>
      </div>
    </div>
  `;
}

function handlePpdbProofUpload(event) {
  const file = event.target.files && event.target.files[0];
  if (!file) return;
  compressImageFile(file, 900, (dataUrl) => {
    ppdbDraftProof = dataUrl;
    const box = document.getElementById("ppdb-proof-preview-box");
    const img = document.getElementById("ppdb-proof-preview-img");
    if (box && img) {
      img.src = dataUrl;
      box.classList.remove("hidden");
    }
    showToast("Bukti pembayaran siap dilampirkan!", "🧾");
  });
}

function clearPpdbDraftProof() {
  ppdbDraftProof = "";
  const box = document.getElementById("ppdb-proof-preview-box");
  const img = document.getElementById("ppdb-proof-preview-img");
  if (img) img.src = "";
  if (box) box.classList.add("hidden");
}

function submitPPDBForm(e) {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(e.target).entries());
  const now = new Date();
  const pad = (n) => String(n).padStart(2, "0");
  const stamp = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}`;
  const code = `PPDB-${now.getFullYear()}-${String(appState.ppdb.registrants.length + 1).padStart(3, "0")}`;

  appState.ppdb.registrants.unshift({
    id: "reg-" + Date.now(),
    regCode: code,
    submittedAt: stamp,
    ...data,
    paymentAmount: data.paymentAmount || "Sesuai Ketentuan",
    paymentNote: data.paymentNote || "-",
    proofImage: ppdbDraftProof || "",
    status: "Menunggu Verifikasi"
  });
  ppdbDraftProof = "";
  saveState();
  e.target.reset();
  showToast(`Pendaftaran ${code} berhasil dikirim & tersimpan!`, "🎉");
  navigate("riwayat");
}

/* --- PAGE 5B: RIWAYAT PENDAFTARAN & BUKTI PEMBAYARAN --- */
function getStatusBadgeClass(status) {
  if (status === "Diterima") return "bg-emerald-100 text-emerald-900 border border-emerald-300";
  if (status === "Ditolak") return "bg-rose-100 text-rose-800 border border-rose-300";
  return "bg-amber-100 text-amber-950 border border-amber-300";
}

function renderRiwayatPage(isAdmin) {
  const regs = appState.ppdb.registrants || [];
  const totalCount = regs.length;
  const acceptedCount = regs.filter(r => r.status === "Diterima").length;
  const pendingCount = regs.filter(r => r.status !== "Diterima" && r.status !== "Ditolak").length;

  return `
    <div class="space-y-6">
      <div class="glass-card rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
        <div>
          <span class="text-xs font-bold uppercase tracking-wider text-emerald-700">Catatan Pendaftaran & Pembayaran</span>
          <h1 class="font-display text-3xl font-bold text-emerald-950 mt-1">🧾 Riwayat Pendaftaran PPDB</h1>
          <p class="text-sm text-slate-700 mt-1">Pantau status pendaftaran, metode pembayaran, serta bukti transfer yang telah dikirim.</p>
        </div>
        <div class="flex flex-wrap gap-2">
          <button onclick="navigate('ppdb')" class="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-4 py-2.5 rounded-2xl text-xs shadow">
            + Formulir Daftar Baru
          </button>
          ${isAdmin ? `
            <button onclick="navigate('admin')" class="bg-amber-400 hover:bg-amber-500 text-emerald-950 font-bold px-4 py-2.5 rounded-2xl text-xs shadow">
              ⚙️ Kelola di Panel Admin
            </button>
          ` : ""}
        </div>
      </div>

      <div class="grid grid-cols-3 gap-4">
        <div class="glass-card rounded-2xl p-4 border border-emerald-200">
          <div class="text-xs font-bold text-emerald-800">Total Riwayat</div>
          <div class="font-display text-2xl sm:text-3xl font-bold text-emerald-950 mt-1">${totalCount}</div>
        </div>
        <div class="glass-card rounded-2xl p-4 border border-amber-200">
          <div class="text-xs font-bold text-amber-800">Menunggu Verifikasi</div>
          <div class="font-display text-2xl sm:text-3xl font-bold text-amber-900 mt-1">${pendingCount}</div>
        </div>
        <div class="glass-card rounded-2xl p-4 border border-emerald-200">
          <div class="text-xs font-bold text-emerald-800">Diterima</div>
          <div class="font-display text-2xl sm:text-3xl font-bold text-emerald-700 mt-1">${acceptedCount}</div>
        </div>
      </div>

      ${regs.length === 0 ? `
        <div class="glass-card rounded-3xl p-10 text-center space-y-3">
          <div class="text-5xl">📭</div>
          <h3 class="font-display text-xl font-bold text-emerald-950">Belum Ada Riwayat Pendaftaran</h3>
          <p class="text-sm text-slate-600">Silakan isi formulir pendaftaran PPDB beserta bukti pembayaran terlebih dahulu.</p>
          <button onclick="navigate('ppdb')" class="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-5 py-2.5 rounded-xl text-xs">Buka Formulir PPDB</button>
        </div>
      ` : `
        <div class="grid md:grid-cols-2 gap-6">
          ${regs.map(reg => `
            <div class="glass-card rounded-3xl p-5 sm:p-6 shadow-sm border border-emerald-200 space-y-4">
              <div class="flex flex-wrap items-start justify-between gap-2 border-b border-emerald-100 pb-3">
                <div>
                  <span class="text-[11px] font-bold text-emerald-800 bg-emerald-100 px-2.5 py-0.5 rounded-full">${reg.regCode || reg.id}</span>
                  <h3 class="font-display text-xl font-bold text-emerald-950 mt-1.5">${reg.childName}</h3>
                  <p class="text-xs text-slate-600">${reg.group} • Terdaftar: ${reg.submittedAt || "-"}</p>
                </div>
                <span class="px-3 py-1 rounded-full text-xs font-bold ${getStatusBadgeClass(reg.status)}">${reg.status}</span>
              </div>

              <div class="grid sm:grid-cols-2 gap-2 text-xs text-slate-700 bg-emerald-50/70 p-3.5 rounded-2xl border border-emerald-100">
                <div><b>Orang Tua:</b> ${reg.parentName}</div>
                <div><b>No. WA:</b> ${reg.phone}</div>
                <div><b>Metode Bayar:</b> ${reg.paymentMethod || "-"}</div>
                <div><b>Nominal:</b> ${reg.paymentAmount || "-"}</div>
                <div class="sm:col-span-2"><b>Catatan Bayar:</b> ${reg.paymentNote || "-"}</div>
                <div class="sm:col-span-2"><b>Alamat:</b> ${reg.address}</div>
              </div>

              <div class="space-y-2">
                <div class="flex items-center justify-between text-xs">
                  <span class="font-bold text-emerald-950">🧾 Bukti Pembayaran</span>
                  ${reg.proofImage ? `
                    <button type="button" onclick="openProofModal('${reg.id}')" class="text-emerald-700 hover:text-emerald-950 font-bold underline">
                      🔍 Perbesar Bukti
                    </button>
                  ` : `<span class="text-slate-500 italic">Belum ada lampiran bukti</span>`}
                </div>
                ${reg.proofImage ? `
                  <div onclick="openProofModal('${reg.id}')" class="cursor-pointer rounded-2xl border border-emerald-200 photo-frame-safe p-2 h-40">
                    <img src="${reg.proofImage}" alt="Bukti ${reg.childName}" class="rounded-xl max-h-36" />
                  </div>
                ` : `
                  <div class="rounded-2xl border border-dashed border-emerald-300 bg-emerald-50/40 p-4 text-center text-xs text-slate-600">
                    Tidak ada gambar bukti pembayaran terlampir.
                  </div>
                `}
              </div>

              ${isAdmin ? `
                <div class="flex flex-wrap gap-2 pt-2 border-t border-emerald-100">
                  <button onclick="setRegistrantStatus('${reg.id}', 'Diterima')" class="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold">✓ Terima</button>
                  <button onclick="setRegistrantStatus('${reg.id}', 'Ditolak')" class="px-3 py-1.5 rounded-xl bg-rose-500 hover:bg-rose-600 text-white text-xs font-bold">✕ Tolak</button>
                  <button onclick="openCrudModal({entity:'ppdb_reg', mode:'edit', id:'${reg.id}'})" class="px-3 py-1.5 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-950 text-xs font-bold">✏️ Edit</button>
                  <button onclick="deleteItem('ppdb_reg', '${reg.id}')" class="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-rose-100 text-rose-700 text-xs font-bold">🗑️ Hapus</button>
                </div>
              ` : ""}
            </div>
          `).join("")}
        </div>
      `}
    </div>
  `;
}

/* --- PAGE 6: PROFIL SEKOLAH + MAPS YANG BISA DIEDIT POSISINYA --- */
function getMapsEmbedUrl(maps) {
  const lat = Number(maps.lat) || -8.5678;
  const lng = Number(maps.lng) || 116.4625;
  const zoom = Math.max(10, Math.min(20, Number(maps.zoom) || 16));
  const delta = 0.015 / Math.pow(2, zoom - 15);
  const bbox = `${(lng - delta * 1.4).toFixed(6)},${(lat - delta).toFixed(6)},${(lng + delta * 1.4).toFixed(6)},${(lat + delta).toFixed(6)}`;
  return `https://www.openstreetmap.org/export/embed.html?bbox=${encodeURIComponent(bbox)}&layer=mapnik&marker=${lat.toFixed(6)}%2C${lng.toFixed(6)}`;
}

function nudgeMapPosition(dLat, dLng) {
  if (!appState.account.isAdmin) {
    showToast("Login sebagai Admin untuk menggeser posisi pin peta!", "🔒");
    return;
  }
  const m = appState.profil.maps;
  m.lat = Number((Number(m.lat) + dLat).toFixed(5));
  m.lng = Number((Number(m.lng) + dLng).toFixed(5));
  saveState();
  renderPage();
  showToast(`Posisi Maps diperbarui: (${m.lat}, ${m.lng})`, "📍");
}

function renderProfil(isAdmin) {
  const pr = appState.profil;
  const m = pr.maps || { locationLabel: pr.address, lat: -8.5678, lng: 116.4625, zoom: 16, offsetX: 0, offsetY: 0 };
  const mapSrc = getMapsEmbedUrl(m);
  const gmapsUrl = `https://www.google.com/maps?q=${m.lat},${m.lng}`;

  return `
    <div class="space-y-8">
      <div class="glass-card rounded-3xl p-6 sm:p-8 shadow-sm relative">
        ${isAdmin ? `<button onclick="openCrudModal({entity:'profil_info', mode:'edit'})" class="absolute top-4 right-4 bg-amber-500 hover:bg-amber-600 text-white px-4 py-2 rounded-xl text-xs font-bold shadow">✏️ Edit Profil, Visi & Misi</button>` : ""}
        <span class="bg-emerald-100 text-emerald-900 text-xs font-bold px-3.5 py-1 rounded-full">Identitas Lembaga</span>
        <h1 class="font-display text-3xl sm:text-4xl font-bold text-emerald-950 mt-2">${pr.schoolName}</h1>
        <p class="text-slate-700 text-sm sm:text-base mt-2 leading-relaxed max-w-4xl">${pr.history}</p>

        <div class="grid grid-cols-2 lg:grid-cols-4 gap-3 mt-6 text-xs">
          <div class="bg-emerald-50 p-3.5 rounded-2xl border border-emerald-200">
            <span class="text-emerald-800 font-bold block">NPSN</span>
            <span class="text-sm font-bold text-emerald-950">${pr.npsn}</span>
          </div>
          <div class="bg-emerald-50 p-3.5 rounded-2xl border border-emerald-200">
            <span class="text-emerald-800 font-bold block">Akreditasi</span>
            <span class="text-sm font-bold text-emerald-950">${pr.accreditation}</span>
          </div>
          <div class="bg-emerald-50 p-3.5 rounded-2xl border border-emerald-200">
            <span class="text-emerald-800 font-bold block">Telepon / WA</span>
            <span class="text-sm font-bold text-emerald-950">${pr.phone}</span>
          </div>
          <div class="bg-emerald-50 p-3.5 rounded-2xl border border-emerald-200">
            <span class="text-emerald-800 font-bold block">Email</span>
            <span class="text-sm font-bold text-emerald-950">${pr.email}</span>
          </div>
        </div>
        <div class="mt-3 bg-emerald-50/80 px-4 py-2.5 rounded-xl text-xs text-emerald-950 border border-emerald-200">
          📍 <b>Alamat:</b> ${pr.address}
        </div>
      </div>

      <!-- PETA LOKASI / MAPS YANG BISA DIEDIT POSISINYA -->
      <div class="glass-card rounded-3xl p-6 sm:p-8 shadow-sm space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 class="font-display text-2xl font-bold text-emerald-950">🗺️ Peta Lokasi Sekolah (Maps)</h2>
            <p class="text-xs text-slate-700 mt-0.5">${m.locationLabel} • Koordinat: <b>${m.lat}, ${m.lng}</b> (Zoom: ${m.zoom})</p>
          </div>
          <div class="flex flex-wrap items-center gap-2">
            <a href="${gmapsUrl}" target="_blank" rel="noopener noreferrer" class="bg-emerald-100 hover:bg-emerald-200 text-emerald-950 px-3.5 py-2 rounded-xl text-xs font-bold border border-emerald-300">
              ↗ Buka di Google Maps
            </a>
            ${isAdmin ? `
              <button onclick="openCrudModal({entity:'profil_maps', mode:'edit'})" class="bg-amber-500 hover:bg-amber-600 text-white px-4 py-2 rounded-xl text-xs font-bold shadow">
                📍 Atur Posisi & Koordinat Maps
              </button>
            ` : ""}
          </div>
        </div>

        <div class="relative rounded-3xl overflow-hidden border-4 border-emerald-200 shadow bg-emerald-50 h-80 sm:h-96">
          <iframe
            title="Peta Lokasi TK AL-FAUZAN"
            src="${mapSrc}"
            class="w-full h-full border-0"
            style="transform: translate(${Number(m.offsetX) || 0}px, ${Number(m.offsetY) || 0}px);"
            loading="lazy"
          ></iframe>
        </div>

        ${isAdmin ? `
          <div class="flex flex-wrap items-center justify-between gap-3 bg-emerald-50/80 p-3.5 rounded-2xl border border-emerald-200 text-xs">
            <span class="font-bold text-emerald-950">Geser posisi koordinat pin secara presisi:</span>
            <div class="flex flex-wrap gap-1.5">
              <button onclick="nudgeMapPosition(0.0005, 0)" class="px-3 py-1.5 rounded-lg bg-white hover:bg-emerald-100 border border-emerald-300 font-bold">⬆️ Utara (+Lat)</button>
              <button onclick="nudgeMapPosition(-0.0005, 0)" class="px-3 py-1.5 rounded-lg bg-white hover:bg-emerald-100 border border-emerald-300 font-bold">⬇️ Selatan (-Lat)</button>
              <button onclick="nudgeMapPosition(0, -0.0005)" class="px-3 py-1.5 rounded-lg bg-white hover:bg-emerald-100 border border-emerald-300 font-bold">⬅️ Barat (-Lng)</button>
              <button onclick="nudgeMapPosition(0, 0.0005)" class="px-3 py-1.5 rounded-lg bg-white hover:bg-emerald-100 border border-emerald-300 font-bold">➡️ Timur (+Lng)</button>
            </div>
          </div>
        ` : ""}
      </div>

      <div class="grid md:grid-cols-12 gap-6">
        <div class="md:col-span-5 rounded-3xl p-7 bg-gradient-to-br from-emerald-700 to-green-900 text-white shadow-md flex flex-col justify-center">
          <span class="inline-block w-fit bg-white/20 text-white text-xs font-bold px-3 py-1 rounded-full mb-3">Arah & Cita-Cita</span>
          <h2 class="font-display text-2xl font-bold mb-3">🌟 Visi Sekolah</h2>
          <p class="text-emerald-50 text-base leading-relaxed font-medium">"${pr.vision}"</p>
        </div>

        <div class="md:col-span-7 glass-card rounded-3xl p-7 shadow-sm">
          <span class="inline-block bg-emerald-100 text-emerald-900 text-xs font-bold px-3 py-1 rounded-full mb-2">Langkah Strategis</span>
          <h2 class="font-display text-2xl font-bold text-emerald-950 mb-4">🎯 Misi Sekolah</h2>
          <div class="space-y-3">
            ${pr.missions.map((mItem, i) => `
              <div class="flex items-start gap-3 bg-emerald-50/80 p-3.5 rounded-2xl border border-emerald-200/80">
                <span class="w-7 h-7 rounded-full bg-emerald-700 text-white font-display font-bold text-sm flex items-center justify-center shrink-0">${i + 1}</span>
                <p class="text-sm text-slate-700 leading-relaxed pt-0.5">${mItem}</p>
              </div>
            `).join("")}
          </div>
        </div>
      </div>

      <div class="glass-card rounded-3xl p-6 sm:p-8 shadow-sm">
        <div class="flex flex-wrap items-center justify-between gap-3 mb-5">
          <div>
            <h2 class="font-display text-2xl font-bold text-emerald-950">🏫 Foto Fasilitas & Lingkungan Sekolah</h2>
            <p class="text-xs text-slate-600">Bingkai aman tanpa terpotong + posisi & zoom dapat diatur</p>
          </div>
          ${isAdmin ? `
            <button onclick="openCrudModal({entity:'profil_photo', mode:'add'})" class="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-4 py-2.5 rounded-xl text-xs shadow flex items-center gap-1.5">
              <span>📷</span> + Tambah Foto Sekolah
            </button>
          ` : ""}
        </div>
        <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          ${pr.photos.map(ph => `
            <div class="bg-white rounded-2xl overflow-hidden border border-emerald-200 shadow-sm relative">
              ${isAdmin ? `
                <div class="absolute top-2.5 right-2.5 flex gap-1 z-10">
                  <button onclick="openCrudModal({entity:'profil_photo', mode:'edit', id:'${ph.id}'})" class="px-2 py-1 bg-amber-400 text-emerald-950 rounded-lg text-xs font-bold shadow">✏️ Posisi/Edit</button>
                  <button onclick="deleteItem('profil_photo', '${ph.id}')" class="px-2 py-1 bg-rose-500 text-white rounded-lg text-xs font-bold shadow">🗑️</button>
                </div>
              ` : ""}
              <div class="aspect-video w-full photo-frame-safe p-2">
                <img src="${ph.url}" alt="${ph.caption}" class="rounded-xl" style="${getPhotoTransformStyle(ph)}" />
              </div>
              <div class="p-3.5 border-t border-emerald-100">
                <p class="font-bold text-sm text-emerald-950">${ph.caption}</p>
              </div>
            </div>
          `).join("")}
        </div>
      </div>

      <div class="glass-card rounded-3xl p-6 sm:p-8 shadow-sm">
        <div class="flex items-center justify-between mb-5">
          <div>
            <h2 class="font-display text-2xl font-bold text-emerald-950">👩‍🏫 Tenaga Pendidik</h2>
            <p class="text-xs text-slate-600">Guru & pengelola ${pr.schoolName}</p>
          </div>
          ${isAdmin ? `<button onclick="openCrudModal({entity:'teacher', mode:'add'})" class="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-4 py-2 rounded-xl text-xs shadow">+ Tambah Guru</button>` : ""}
        </div>
        <div class="grid sm:grid-cols-3 gap-5">
          ${pr.teachers.map(t => `
            <div class="bg-emerald-50/70 rounded-2xl p-5 border border-emerald-200 text-center relative">
              ${isAdmin ? `
                <div class="absolute top-2.5 right-2.5 flex gap-1">
                  <button onclick="openCrudModal({entity:'teacher', mode:'edit', id:'${t.id}'})" class="p-1.5 bg-amber-100 text-amber-900 rounded-lg text-xs font-bold">✏️</button>
                  <button onclick="deleteItem('teacher', '${t.id}')" class="p-1.5 bg-rose-100 text-rose-700 rounded-lg text-xs font-bold">🗑️</button>
                </div>
              ` : ""}
              <img src="${t.avatar}" alt="${t.name}" class="w-20 h-20 rounded-full mx-auto object-cover object-top border-4 border-emerald-500 bg-white shadow mb-3" />
              <h4 class="font-bold text-emerald-950 text-base">${t.name}</h4>
              <span class="inline-block mt-1 bg-white text-emerald-800 text-xs font-semibold px-3 py-0.5 rounded-full border border-emerald-200">${t.role}</span>
            </div>
          `).join("")}
        </div>
      </div>
    </div>
  `;
}

/* --- PAGE 7: GALERI --- */
function renderGaleri(isAdmin) {
  return `
    <div class="space-y-6">
      <div class="glass-card rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
        <div>
          <span class="text-xs font-bold uppercase tracking-wider text-emerald-700">Dokumentasi Kegiatan</span>
          <h1 class="font-display text-3xl font-bold text-emerald-950 mt-1">📸 Galeri Foto ${appState.profil.schoolName}</h1>
          <p class="text-sm text-slate-700 mt-1">Bingkai foto penuh tanpa terpotong dengan pengaturan posisi & zoom.</p>
        </div>
        ${isAdmin ? `
          <button onclick="openCrudModal({entity:'galeri', mode:'add'})" class="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-5 py-3 rounded-2xl text-sm shadow flex items-center gap-2 self-start sm:self-auto">
            <span>➕</span> Tambah Foto Galeri
          </button>
        ` : ""}
      </div>

      <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        ${appState.galeri.map(g => `
          <div class="glass-card rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition flex flex-col justify-between relative">
            ${isAdmin ? `
              <div class="absolute top-3 right-3 flex gap-1 z-10">
                <button onclick="openCrudModal({entity:'galeri', mode:'edit', id:'${g.id}'})" class="px-2.5 py-1 bg-amber-400 text-emerald-950 rounded-lg text-xs font-bold shadow">✏️ Posisi/Edit</button>
                <button onclick="deleteItem('galeri', '${g.id}')" class="px-2.5 py-1 bg-rose-500 text-white rounded-lg text-xs font-bold shadow">🗑️</button>
              </div>
            ` : ""}
            <div class="aspect-video w-full photo-frame-safe p-2">
              <img src="${g.image}" alt="${g.title}" class="rounded-2xl" style="${getPhotoTransformStyle(g)}" />
            </div>
            <div class="p-4 border-t border-emerald-100">
              <div class="flex items-center justify-between text-[11px] font-bold text-emerald-800 mb-1">
                <span class="bg-emerald-100 px-2.5 py-0.5 rounded-full">${g.category}</span>
                <span>${g.date}</span>
              </div>
              <h3 class="font-display text-lg font-bold text-emerald-950 mt-1">${g.title}</h3>
            </div>
          </div>
        `).join("")}
      </div>
    </div>
  `;
}

/* ==========================================================================
   7. INITIALIZE
   ========================================================================== */
applyTheme();
syncHeaderUI();
renderPage();
hydrateStateFromServer();