/* ==========================================================================
   1. ADMIN AUTHENTICATION, GANTI PASSWORD & UNIVERSAL CRUD EDITOR
   ========================================================================== */
let currentCrudContext = null;
let adminQuickSem = "semester1";
let adminBgPageTarget = "beranda";
let adminHistoryFilter = "Semua";

function loginAdmin() {
  const user = document.getElementById("admin-user-input").value.trim();
  const pass = document.getElementById("admin-pass-input").value;
  const expectedUser = appState.account.adminUsername || "admin";
  const expectedPass = appState.account.adminPassword || "admin123";

  if (user === expectedUser && pass === expectedPass) {
    appState.account.isAdmin = true;
    if (appState.account.displayName === "Sahabat Al-Fauzan") {
      appState.account.displayName = "Ustadzah Admin Utama";
    }
    saveState();
    closeModal("account-modal");
    showToast("Berhasil masuk sebagai Admin!", "🛡️");
    renderPage();
  } else {
    showToast("Username atau password admin salah!", "❌");
  }
}

function logoutAdmin() {
  appState.account.isAdmin = false;
  saveState();
  closeModal("account-modal");
  if (currentPage === "admin") currentPage = "beranda";
  syncHeaderUI();
  renderPage();
  showToast("Anda telah keluar dari mode Admin.", "👋");
}

function handleChangeAdminPassword(event) {
  event.preventDefault();
  if (!appState.account.isAdmin) {
    showToast("Hanya Admin yang dapat mengganti password!", "🔒");
    return;
  }

  const oldPass = document.getElementById("admin-old-pass").value;
  const newPass = document.getElementById("admin-new-pass").value;
  const confirmPass = document.getElementById("admin-confirm-pass").value;
  const currentPass = appState.account.adminPassword || "admin123";

  if (oldPass !== currentPass) {
    showToast("Password lama tidak sesuai!", "❌");
    return;
  }
  if (newPass.length < 4) {
    showToast("Password baru minimal 4 karakter!", "⚠️");
    return;
  }
  if (newPass !== confirmPass) {
    showToast("Konfirmasi password baru tidak sama!", "❌");
    return;
  }

  appState.account.adminPassword = newPass;
  saveState();
  event.target.reset();
  showToast("Password admin berhasil diperbarui & tersimpan!", "🔐");
}

function setRegistrantStatus(regId, newStatus) {
  if (!appState.account.isAdmin) return;
  const reg = appState.ppdb.registrants.find(r => r.id === regId);
  if (!reg) return;
  reg.status = newStatus;
  saveState();
  renderPage();
  showToast(`Status ${reg.childName} diubah menjadi "${newStatus}".`);
}

function updateLivePhotoPreview(fieldName) {
  const imgEl = document.getElementById(`crud-img-prev-${fieldName}`);
  if (!imgEl) return;
  const form = document.getElementById("crud-form");
  const fd = new FormData(form);
  const align = fd.get("align") || "center";
  const posX = Number(fd.get("posX")) || 0;
  const posY = Number(fd.get("posY")) || 0;
  const zoom = Number(fd.get("zoom")) || 1;
  imgEl.style.objectPosition = align === "top" ? "center top" : align === "bottom" ? "center bottom" : "center center";
  imgEl.style.transform = `translate(${posX}px, ${posY}px) scale(${zoom})`;
}

function openCrudModal(context) {
  if (!appState.account.isAdmin) {
    showToast("Hanya Admin yang dapat mengedit konten!", "🔒");
    return;
  }
  currentCrudContext = context;
  const titleEl = document.getElementById("crud-modal-title");
  const fieldsEl = document.getElementById("crud-fields");
  fieldsEl.innerHTML = "";

  const addInput = (name, label, type = "text", value = "", placeholder = "", fallbackImg = DEFAULT_PPDB_POSTER) => {
    const safeVal = String(value ?? "").replace(/"/g, "&quot;");
    if (type === "textarea") {
      fieldsEl.innerHTML += `
        <div>
          <label class="block text-xs font-bold text-emerald-950 mb-1">${label}</label>
          <textarea name="${name}" rows="3" placeholder="${placeholder}" class="w-full px-3.5 py-2 rounded-xl border border-emerald-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500">${value ?? ""}</textarea>
        </div>`;
    } else if (type === "image") {
      fieldsEl.innerHTML += `
        <div class="bg-emerald-50/70 p-3 rounded-2xl border border-emerald-200">
          <label class="block text-xs font-bold text-emerald-950 mb-1">${label}</label>
          <input type="hidden" name="${name}" id="crud-img-val-${name}" value="${safeVal}" />
          <div class="w-full h-44 rounded-xl mb-2 border border-emerald-200 photo-frame-safe p-1">
            <img id="crud-img-prev-${name}" src="${safeVal || fallbackImg}" class="rounded-lg" />
          </div>
          <input type="file" accept="image/*" onchange="handleCrudImageUpload(event, '${name}')" class="block w-full text-xs text-slate-600 file:mr-3 file:py-1.5 file:px-3 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-emerald-600 file:text-white cursor-pointer" />
        </div>`;
    } else if (type === "photo_framing") {
      const fr = value || { align: "center", posX: 0, posY: 0, zoom: 1 };
      fieldsEl.innerHTML += `
        <div class="bg-emerald-50/80 p-3.5 rounded-2xl border border-emerald-200 space-y-3">
          <div class="text-xs font-bold text-emerald-950">🎚️ Atur Posisi & Zoom Foto di Dalam Bingkai</div>
          <div class="grid grid-cols-2 gap-2.5">
            <div>
              <label class="block text-[11px] font-bold text-emerald-900 mb-1">Fokus Vertikal</label>
              <select name="align" onchange="updateLivePhotoPreview('url'); updateLivePhotoPreview('image');" class="w-full px-2.5 py-1.5 rounded-xl border border-emerald-300 text-xs bg-white font-semibold">
                <option value="top" ${fr.align === "top" ? "selected" : ""}>Atas (Kepala/Wajah)</option>
                <option value="center" ${(!fr.align || fr.align === "center") ? "selected" : ""}>Tengah</option>
                <option value="bottom" ${fr.align === "bottom" ? "selected" : ""}>Bawah</option>
              </select>
            </div>
            <div>
              <label class="block text-[11px] font-bold text-emerald-900 mb-1">Zoom / Skala (0.7 - 2.0)</label>
              <input type="number" step="0.05" min="0.7" max="2.0" name="zoom" value="${fr.zoom ?? 1}" oninput="updateLivePhotoPreview('url'); updateLivePhotoPreview('image');" class="w-full px-2.5 py-1.5 rounded-xl border border-emerald-300 text-xs bg-white" />
            </div>
            <div>
              <label class="block text-[11px] font-bold text-emerald-900 mb-1">Geser Kiri/Kanan (px)</label>
              <input type="number" step="2" name="posX" value="${fr.posX ?? 0}" oninput="updateLivePhotoPreview('url'); updateLivePhotoPreview('image');" class="w-full px-2.5 py-1.5 rounded-xl border border-emerald-300 text-xs bg-white" />
            </div>
            <div>
              <label class="block text-[11px] font-bold text-emerald-900 mb-1">Geser Atas/Bawah (px)</label>
              <input type="number" step="2" name="posY" value="${fr.posY ?? 0}" oninput="updateLivePhotoPreview('url'); updateLivePhotoPreview('image');" class="w-full px-2.5 py-1.5 rounded-xl border border-emerald-300 text-xs bg-white" />
            </div>
          </div>
        </div>`;
    } else {
      fieldsEl.innerHTML += `
        <div>
          <label class="block text-xs font-bold text-emerald-950 mb-1">${label}</label>
          <input type="${type}" name="${name}" value="${safeVal}" placeholder="${placeholder}" class="w-full px-3.5 py-2 rounded-xl border border-emerald-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500" />
        </div>`;
    }
  };

  const { entity, mode, id } = context;

  if (entity === "hero") {
    titleEl.textContent = "Edit Teks & Background Beranda";
    addInput("badge", "Teks Lencana Atas", "text", appState.beranda.badge);
    addInput("title", "Judul Utama", "text", appState.beranda.title);
    addInput("subtitle", "Deskripsi Singkat", "textarea", appState.beranda.subtitle);
    addInput("heroBgImage", "Background Beranda (Kosongkan untuk pakai gradasi lembut)", "image", appState.beranda.heroBgImage);
  } else if (entity === "highlight") {
    const item = mode === "edit" ? appState.beranda.highlights.find(x => x.id === id) || {} : {};
    titleEl.textContent = mode === "edit" ? "Ubah Keunggulan" : "Tambah Keunggulan";
    addInput("icon", "Ikon Emoji", "text", item.icon || "🌟");
    addInput("title", "Judul", "text", item.title);
    addInput("desc", "Deskripsi", "textarea", item.desc);
  } else if (entity === "announcement") {
    const item = mode === "edit" ? appState.beranda.announcements.find(x => x.id === id) || {} : {};
    titleEl.textContent = mode === "edit" ? "Ubah Pengumuman" : "Tambah Pengumuman";
    addInput("date", "Tanggal", "text", item.date || "10 Desember 2026");
    addInput("title", "Judul", "text", item.title);
    addInput("desc", "Isi Pengumuman", "textarea", item.desc);
  } else if (entity === "semester1" || entity === "semester2") {
    const list = appState[entity];
    const item = mode === "edit" ? list.find(x => x.id === id) || {} : {};
    titleEl.textContent = (mode === "edit" ? "Ubah Materi " : "Tambah Materi ") + (entity === "semester1" ? "Semester 1" : "Semester 2");
    addInput("week", "Tema / Minggu", "text", item.week || "Tema Baru");
    addInput("badge", "Kategori / Aspek", "text", item.badge || "Kognitif & Motorik");
    addInput("title", "Judul Materi", "text", item.title);
    addInput("desc", "Deskripsi Materi", "textarea", item.desc);
    addInput("activity", "Kegiatan Anak", "textarea", item.activity);
  } else if (entity === "ppdb_info") {
    titleEl.textContent = "Edit Informasi & Poster PPDB";
    addInput("academicYear", "Tahun Ajaran", "text", appState.ppdb.academicYear);
    addInput("status", "Status Pendaftaran", "text", appState.ppdb.status);
    addInput("quota", "Kuota Siswa", "text", appState.ppdb.quota);
    addInput("ageReq", "Ketentuan Usia", "text", appState.ppdb.ageReq);
    addInput("schedule", "Jadwal Pendaftaran", "text", appState.ppdb.schedule);
    addInput("posterImage", "Update Poster PPDB", "image", appState.ppdb.posterImage);
    addInput("requirements", "Syarat Dokumen (1 baris = 1 syarat)", "textarea", appState.ppdb.requirements.join("\n"));
  } else if (entity === "payment_method") {
    const item = mode === "edit" ? appState.ppdb.paymentMethods.find(x => x.id === id) || {} : {};
    titleEl.textContent = mode === "edit" ? "Ubah Metode Pembayaran" : "Tambah Metode Pembayaran";
    addInput("name", "Nama Metode Pembayaran", "text", item.name, "Contoh: Transfer Bank Mandiri");
    addInput("detail", "No. Rekening / Info Pembayaran", "text", item.detail);
    addInput("note", "Catatan Konfirmasi", "text", item.note);
  } else if (entity === "ppdb_reg") {
    const item = appState.ppdb.registrants.find(x => x.id === id) || {};
    titleEl.textContent = "Ubah Data Pendaftar & Bukti Pembayaran";
    addInput("childName", "Nama Anak", "text", item.childName);
    addInput("group", "Kelompok", "text", item.group);
    addInput("parentName", "Orang Tua", "text", item.parentName);
    addInput("phone", "No. WA", "text", item.phone);
    addInput("address", "Alamat", "text", item.address);
    addInput("paymentMethod", "Metode Pembayaran", "text", item.paymentMethod);
    addInput("paymentAmount", "Nominal Bayar", "text", item.paymentAmount);
    addInput("paymentNote", "Catatan Bayar", "text", item.paymentNote);
    addInput("status", "Status (Menunggu Verifikasi / Diterima / Ditolak)", "text", item.status);
    addInput("proofImage", "Bukti Pembayaran", "image", item.proofImage || DEFAULT_PROOF_SAMPLE, "", DEFAULT_PROOF_SAMPLE);
  } else if (entity === "profil_info") {
    titleEl.textContent = "Edit Profil, Visi & Misi Sekolah";
    addInput("schoolName", "Nama Sekolah", "text", appState.profil.schoolName);
    addInput("npsn", "NPSN", "text", appState.profil.npsn);
    addInput("accreditation", "Akreditasi", "text", appState.profil.accreditation);
    addInput("address", "Alamat", "text", appState.profil.address);
    addInput("phone", "Telepon / WA", "text", appState.profil.phone);
    addInput("email", "Email", "text", appState.profil.email);
    addInput("history", "Sejarah Singkat", "textarea", appState.profil.history);
    addInput("vision", "Visi Sekolah", "textarea", appState.profil.vision);
    addInput("missions", "Misi Sekolah (1 baris = 1 misi)", "textarea", appState.profil.missions.join("\n"));
  } else if (entity === "profil_maps") {
    const m = appState.profil.maps || {};
    titleEl.textContent = "Atur Posisi & Koordinat Maps";
    addInput("locationLabel", "Label Lokasi di Peta", "text", m.locationLabel || appState.profil.address);
    addInput("lat", "Latitude (Lintang, contoh: -8.5678)", "number", m.lat ?? -8.5678);
    addInput("lng", "Longitude (Bujur, contoh: 116.4625)", "number", m.lng ?? 116.4625);
    addInput("zoom", "Tingkat Zoom (12 - 19)", "number", m.zoom ?? 16);
    addInput("offsetX", "Geser Posisi Horizontal (px, contoh: 0)", "number", m.offsetX ?? 0);
    addInput("offsetY", "Geser Posisi Vertikal (px, contoh: 0)", "number", m.offsetY ?? 0);
  } else if (entity === "profil_photo") {
    const item = mode === "edit" ? appState.profil.photos.find(x => x.id === id) || {} : {};
    const defaultSchoolPhoto = makePhotoCard("🏫", "Foto Sekolah", "#dcfce7", "#86efac");
    titleEl.textContent = mode === "edit" ? "Ubah Foto & Posisi Profil Sekolah" : "Tambah Foto Profil Sekolah";
    addInput("caption", "Keterangan Foto", "text", item.caption || "Kegiatan & Fasilitas Sekolah");
    addInput("url", "Pilih Foto dari Perangkat (HP / Desktop)", "image", item.url || "", "", defaultSchoolPhoto);
    addInput("framing", "", "photo_framing", item);
  } else if (entity === "teacher") {
    const item = mode === "edit" ? appState.profil.teachers.find(x => x.id === id) || {} : {};
    titleEl.textContent = mode === "edit" ? "Ubah Guru" : "Tambah Guru";
    addInput("name", "Nama Lengkap", "text", item.name);
    addInput("role", "Jabatan / Kelas", "text", item.role);
    addInput("avatar", "Foto Guru", "image", item.avatar || PRESET_AVATARS[0], "", PRESET_AVATARS[0]);
  } else if (entity === "galeri") {
    const item = mode === "edit" ? appState.galeri.find(x => x.id === id) || {} : {};
    const defaultGalleryPhoto = makePhotoCard("📸", "Galeri Kegiatan", "#dcfce7", "#86efac");
    titleEl.textContent = mode === "edit" ? "Ubah Foto & Posisi Galeri" : "Tambah Foto Galeri";
    addInput("title", "Judul Kegiatan", "text", item.title);
    addInput("category", "Kategori", "text", item.category || "Kegiatan Belajar");
    addInput("date", "Tanggal", "date", item.date || "2026-12-10");
    addInput("image", "Foto Kegiatan (HP / Desktop)", "image", item.image || "", "", defaultGalleryPhoto);
    addInput("framing", "", "photo_framing", item);
  }

  document.getElementById("crud-modal").classList.remove("hidden");
  if (entity === "profil_photo") updateLivePhotoPreview("url");
  if (entity === "galeri") updateLivePhotoPreview("image");
}

function handleCrudImageUpload(event, fieldName) {
  const file = event.target.files && event.target.files[0];
  if (!file) return;
  compressImageFile(file, 900, (dataUrl) => {
    document.getElementById(`crud-img-val-${fieldName}`).value = dataUrl;
    document.getElementById(`crud-img-prev-${fieldName}`).src = dataUrl;
    updateLivePhotoPreview(fieldName);
    showToast("Foto berhasil dimuat dari perangkat!", "📷");
  });
}

function handleCrudSubmit(event) {
  event.preventDefault();
  if (!appState.account.isAdmin || !currentCrudContext) return;
  const data = Object.fromEntries(new FormData(event.target).entries());
  const { entity, mode, id } = currentCrudContext;
  const uid = () => "id-" + Date.now() + "-" + Math.random().toString(36).slice(2, 5);

  if (entity === "hero") {
    appState.beranda.badge = data.badge;
    appState.beranda.title = data.title;
    appState.beranda.subtitle = data.subtitle;
    appState.beranda.heroBgImage = data.heroBgImage || "";
  } else if (entity === "highlight") {
    if (mode === "edit") {
      const target = appState.beranda.highlights.find(x => x.id === id);
      if (target) Object.assign(target, data);
    } else appState.beranda.highlights.push({ id: uid(), ...data });
  } else if (entity === "announcement") {
    if (mode === "edit") {
      const target = appState.beranda.announcements.find(x => x.id === id);
      if (target) Object.assign(target, data);
    } else appState.beranda.announcements.unshift({ id: uid(), ...data });
  } else if (entity === "semester1" || entity === "semester2") {
    if (mode === "edit") {
      const target = appState[entity].find(x => x.id === id);
      if (target) Object.assign(target, data);
    } else appState[entity].push({ id: uid(), ...data });
  } else if (entity === "ppdb_info") {
    appState.ppdb.academicYear = data.academicYear;
    appState.ppdb.status = data.status;
    appState.ppdb.quota = data.quota;
    appState.ppdb.ageReq = data.ageReq;
    appState.ppdb.schedule = data.schedule;
    if (data.posterImage) appState.ppdb.posterImage = data.posterImage;
    appState.ppdb.requirements = data.requirements.split("\n").map(s => s.trim()).filter(Boolean);
  } else if (entity === "payment_method") {
    if (mode === "edit") {
      const target = appState.ppdb.paymentMethods.find(x => x.id === id);
      if (target) Object.assign(target, data);
    } else appState.ppdb.paymentMethods.push({ id: uid(), ...data });
  } else if (entity === "ppdb_reg") {
    const idx = appState.ppdb.registrants.findIndex(x => x.id === id);
    if (idx > -1) appState.ppdb.registrants[idx] = { ...appState.ppdb.registrants[idx], ...data };
  } else if (entity === "profil_info") {
    appState.profil.schoolName = data.schoolName;
    appState.profil.npsn = data.npsn;
    appState.profil.accreditation = data.accreditation;
    appState.profil.address = data.address;
    appState.profil.phone = data.phone;
    appState.profil.email = data.email;
    appState.profil.history = data.history;
    appState.profil.vision = data.vision;
    appState.profil.missions = data.missions.split("\n").map(s => s.trim()).filter(Boolean);
  } else if (entity === "profil_maps") {
    appState.profil.maps = {
      locationLabel: data.locationLabel || appState.profil.address,
      lat: parseFloat(data.lat) || -8.5678,
      lng: parseFloat(data.lng) || 116.4625,
      zoom: parseInt(data.zoom, 10) || 16,
      offsetX: parseInt(data.offsetX, 10) || 0,
      offsetY: parseInt(data.offsetY, 10) || 0
    };
  } else if (entity === "profil_photo") {
    const payload = {
      caption: data.caption || "Foto Sekolah",
      url: data.url || makePhotoCard("🏫", "Foto Sekolah", "#dcfce7", "#86efac"),
      align: data.align || "center",
      posX: parseFloat(data.posX) || 0,
      posY: parseFloat(data.posY) || 0,
      zoom: parseFloat(data.zoom) || 1
    };
    if (mode === "edit") {
      const target = appState.profil.photos.find(x => x.id === id);
      if (target) Object.assign(target, payload);
    } else appState.profil.photos.push({ id: uid(), ...payload });
  } else if (entity === "teacher") {
    if (mode === "edit") {
      const target = appState.profil.teachers.find(x => x.id === id);
      if (target) Object.assign(target, data);
    } else appState.profil.teachers.push({ id: uid(), ...data });
  } else if (entity === "galeri") {
    const payload = {
      title: data.title,
      category: data.category,
      date: data.date,
      image: data.image || makePhotoCard("📸", "Galeri Kegiatan", "#dcfce7", "#86efac"),
      align: data.align || "center",
      posX: parseFloat(data.posX) || 0,
      posY: parseFloat(data.posY) || 0,
      zoom: parseFloat(data.zoom) || 1
    };
    if (mode === "edit") {
      const target = appState.galeri.find(x => x.id === id);
      if (target) Object.assign(target, payload);
    } else appState.galeri.unshift({ id: uid(), ...payload });
  }

  saveState();
  closeModal("crud-modal");
  renderPage();
  showToast("Perubahan berhasil disimpan & tidak akan hilang!");
}

function deleteItem(entity, id) {
  if (!appState.account.isAdmin) return;
  if (!confirm("Yakin ingin menghapus item ini?")) return;

  if (entity === "highlight") appState.beranda.highlights = appState.beranda.highlights.filter(x => x.id !== id);
  if (entity === "announcement") appState.beranda.announcements = appState.beranda.announcements.filter(x => x.id !== id);
  if (entity === "semester1") appState.semester1 = appState.semester1.filter(x => x.id !== id);
  if (entity === "semester2") appState.semester2 = appState.semester2.filter(x => x.id !== id);
  if (entity === "payment_method") appState.ppdb.paymentMethods = appState.ppdb.paymentMethods.filter(x => x.id !== id);
  if (entity === "ppdb_reg") appState.ppdb.registrants = appState.ppdb.registrants.filter(x => x.id !== id);
  if (entity === "profil_photo") appState.profil.photos = appState.profil.photos.filter(x => x.id !== id);
  if (entity === "teacher") appState.profil.teachers = appState.profil.teachers.filter(x => x.id !== id);
  if (entity === "galeri") appState.galeri = appState.galeri.filter(x => x.id !== id);

  saveState();
  renderPage();
  showToast("Item berhasil dihapus.", "🗑️");
}

/* ==========================================================================
   2. ADMIN DASHBOARD RENDERER (RIWAYAT, GANTI PASSWORD, MATERI, MAPS & BG)
   ========================================================================== */
function renderAdminDashboard() {
  if (!appState.account.isAdmin) {
    return `
      <div class="glass-card rounded-3xl p-8 text-center max-w-md mx-auto space-y-4">
        <div class="text-5xl">🔒</div>
        <h2 class="font-display text-2xl font-bold text-emerald-950">Akses Khusus Admin</h2>
        <p class="text-sm text-slate-600">Silakan login terlebih dahulu untuk membuka Panel Admin.</p>
        <button onclick="openAccountModal()" class="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-5 py-2.5 rounded-xl text-sm">Login Admin</button>
      </div>
    `;
  }

  const pageOptions = [
    { id: "beranda", label: "Beranda" },
    { id: "semester1", label: "Semester 1" },
    { id: "semester2", label: "Semester 2" },
    { id: "game", label: "Zona Game" },
    { id: "ppdb", label: "PPDB" },
    { id: "riwayat", label: "Riwayat" },
    { id: "profil", label: "Profil Sekolah" },
    { id: "galeri", label: "Galeri" },
    { id: "admin", label: "Panel Admin" }
  ];

  const presets = [
    { id: "bg-theme-mint", name: "Hijau Mint Lembut", preview: "from-emerald-50 to-emerald-200" },
    { id: "bg-theme-forest", name: "Hijau Daun Segar", preview: "from-green-100 to-emerald-300" },
    { id: "bg-theme-nature", name: "Motif Bintik Alam", preview: "from-emerald-100 to-lime-100" },
    { id: "bg-theme-sunshine", name: "Hijau & Kuning Cerah", preview: "from-emerald-100 via-amber-100 to-green-200" }
  ];

  const quickList = appState[adminQuickSem] || [];
  const activeBgCfg = appState.pageBackgrounds[adminBgPageTarget] || { type: "default", preset: `page-bg-${adminBgPageTarget}`, customImage: "" };

  const allRegs = appState.ppdb.registrants || [];
  const filteredRegs = adminHistoryFilter === "Semua"
    ? allRegs
    : allRegs.filter(r => r.status === adminHistoryFilter);

  const now = new Date();
  const monthNames = ["January","February","March","April","May","June","July","August","September","October","November","December"];
  const currentMonthLabel = `${monthNames[now.getMonth()]} ${now.getFullYear()}`;
  const daysInMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
  const firstDayOffset = new Date(now.getFullYear(), now.getMonth(), 1).getDay();
  const todayDate = now.getDate();

  return `
    <div class="grid lg:grid-cols-12 gap-6 items-start">
      <!-- LEFT SIDEBAR -->
      <aside class="lg:col-span-3 glass-card rounded-3xl p-5 shadow-sm space-y-5">
        <div class="text-center pb-4 border-b border-emerald-100">
          <img src="${appState.account.avatar}" alt="Admin" class="w-20 h-20 rounded-full mx-auto object-cover object-top border-4 border-emerald-500 bg-white shadow mb-2.5" />
          <h3 class="font-display text-lg font-bold text-emerald-950">${appState.account.displayName}</h3>
          <p class="text-xs text-slate-600">Administrator / Guru</p>
        </div>

        <div>
          <span class="text-[11px] font-bold uppercase tracking-wider text-slate-500 px-2">Menu Utama</span>
          <div class="mt-2 space-y-1 text-sm">
            <button onclick="navigate('admin')" class="w-full text-left px-3.5 py-2.5 rounded-xl bg-emerald-600 text-white font-bold flex items-center gap-2 shadow-sm">
              <span>📊</span> Dashboard
            </button>
            <button onclick="navigate('riwayat')" class="w-full text-left px-3.5 py-2 rounded-xl text-slate-800 hover:bg-emerald-50 font-semibold flex items-center gap-2">
              <span>🧾</span> Riwayat PPDB (${allRegs.length})
            </button>
            <button onclick="navigate('profil')" class="w-full text-left px-3.5 py-2 rounded-xl text-slate-800 hover:bg-emerald-50 font-semibold flex items-center gap-2">
              <span>🏫</span> Profil & Maps
            </button>
            <button onclick="navigate('semester1')" class="w-full text-left px-3.5 py-2 rounded-xl text-slate-800 hover:bg-emerald-50 font-semibold flex items-center gap-2">
              <span>📘</span> Materi Sem 1 (${appState.semester1.length})
            </button>
            <button onclick="navigate('semester2')" class="w-full text-left px-3.5 py-2 rounded-xl text-slate-800 hover:bg-emerald-50 font-semibold flex items-center gap-2">
              <span>📗</span> Materi Sem 2 (${appState.semester2.length})
            </button>
            <button onclick="navigate('ppdb')" class="w-full text-left px-3.5 py-2 rounded-xl text-slate-800 hover:bg-emerald-50 font-semibold flex items-center gap-2">
              <span>📝</span> PPDB & Pembayaran
            </button>
            <button onclick="navigate('game')" class="w-full text-left px-3.5 py-2 rounded-xl text-slate-800 hover:bg-emerald-50 font-semibold flex items-center gap-2">
              <span>🎮</span> Zona Game
            </button>
            <button onclick="openAccountModal()" class="w-full text-left px-3.5 py-2 rounded-xl text-slate-800 hover:bg-emerald-50 font-semibold flex items-center gap-2">
              <span>⚙️</span> Pengaturan Akun
            </button>
          </div>
        </div>
      </aside>

      <!-- CENTER MAIN DASHBOARD -->
      <div class="lg:col-span-6 space-y-6">
        <div class="glass-card rounded-3xl p-6 shadow-sm">
          <div class="flex items-center justify-between gap-2 mb-4">
            <div>
              <h1 class="font-display text-2xl sm:text-3xl font-bold text-emerald-950">Dashboard Admin</h1>
              <p class="text-xs text-slate-600">Kelola riwayat & bukti bayar, password admin, materi, maps, serta background.</p>
            </div>
            <span class="bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-bold px-3 py-1.5 rounded-xl">
              📅 ${todayDate} ${monthNames[now.getMonth()].slice(0,3)} ${now.getFullYear()}
            </span>
          </div>

          <div class="rounded-2xl p-6 bg-gradient-to-r from-emerald-800 to-green-700 text-white flex items-center justify-between gap-4 shadow">
            <div>
              <h2 class="font-display text-xl sm:text-2xl font-bold">Halo, ${appState.account.displayName}!</h2>
              <p class="text-emerald-50 text-xs sm:text-sm mt-1 leading-relaxed">
                Semua perubahan otomatis tersimpan di browser perangkat ini, dan dapat di-backup/dipindahkan ke HP atau desktop lain lewat JSON.
              </p>
            </div>
            <div class="text-5xl hidden sm:block">🎓</div>
          </div>
        </div>

        <!-- GANTI PASSWORD KHUSUS ADMIN -->
        <div class="glass-card rounded-3xl p-6 shadow-sm space-y-4 border border-amber-200/90">
          <div class="flex items-center justify-between gap-2">
            <div>
              <h3 class="font-display text-xl font-bold text-emerald-950">🔐 Ganti Password Admin</h3>
              <p class="text-xs text-slate-600">Hanya admin yang sedang login yang bisa mengubah password ini. Password tidak ditampilkan di layar.</p>
            </div>
            <span class="bg-amber-100 text-amber-950 text-[11px] font-bold px-2.5 py-1 rounded-full">Rahasia Admin</span>
          </div>

          <form onsubmit="handleChangeAdminPassword(event)" class="grid sm:grid-cols-3 gap-3">
            <div>
              <label class="block text-xs font-bold text-emerald-950 mb-1">Password Lama *</label>
              <input id="admin-old-pass" type="password" required placeholder="Password saat ini" class="w-full px-3.5 py-2 rounded-xl border border-emerald-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500" />
            </div>
            <div>
              <label class="block text-xs font-bold text-emerald-950 mb-1">Password Baru *</label>
              <input id="admin-new-pass" type="password" required minlength="4" placeholder="Min. 4 karakter" class="w-full px-3.5 py-2 rounded-xl border border-emerald-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500" />
            </div>
            <div>
              <label class="block text-xs font-bold text-emerald-950 mb-1">Ulangi Password Baru *</label>
              <input id="admin-confirm-pass" type="password" required minlength="4" placeholder="Ketik ulang" class="w-full px-3.5 py-2 rounded-xl border border-emerald-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500" />
            </div>
            <div class="sm:col-span-3 flex justify-end pt-1">
              <button type="submit" class="bg-amber-500 hover:bg-amber-600 text-white font-bold px-5 py-2.5 rounded-xl text-xs shadow transition">
                🔑 Simpan Password Baru
              </button>
            </div>
          </form>
        </div>

        <!-- RIWAYAT PENDAFTARAN & BUKTI PEMBAYARAN DI PANEL ADMIN -->
        <div class="glass-card rounded-3xl p-6 shadow-sm space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 class="font-display text-xl font-bold text-emerald-950">🧾 Riwayat Pendaftaran & Bukti Pembayaran</h3>
              <p class="text-xs text-slate-600">Total ${allRegs.length} pendaftar tercatat</p>
            </div>
            <button onclick="navigate('riwayat')" class="px-3 py-1.5 rounded-xl bg-emerald-100 hover:bg-emerald-200 text-emerald-950 text-xs font-bold">
              Buka Halaman Riwayat →
            </button>
          </div>

          <div class="flex flex-wrap gap-1.5">
            ${["Semua", "Menunggu Verifikasi", "Diterima", "Ditolak"].map(st => `
              <button onclick="adminHistoryFilter='${st}'; renderPage();" class="px-3 py-1 rounded-xl text-xs font-bold transition ${adminHistoryFilter === st ? "bg-emerald-600 text-white" : "bg-emerald-50 text-emerald-950 hover:bg-emerald-100"}">
                ${st}
              </button>
            `).join("")}
          </div>

          <div class="space-y-3 max-h-[460px] overflow-y-auto pr-1">
            ${filteredRegs.length === 0 ? `
              <div class="bg-emerald-50/70 rounded-2xl p-5 text-center text-xs text-slate-600">Tidak ada data riwayat untuk filter "${adminHistoryFilter}".</div>
            ` : filteredRegs.map(reg => `
              <div class="bg-white border border-emerald-200 rounded-2xl p-4 space-y-2.5">
                <div class="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <span class="text-[11px] font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-full">${reg.regCode || reg.id}</span>
                    <span class="text-[11px] text-slate-500 ml-1">${reg.submittedAt || "-"}</span>
                    <h4 class="font-bold text-sm text-emerald-950 mt-1">${reg.childName} <span class="font-normal text-xs text-slate-600">(${reg.group})</span></h4>
                  </div>
                  <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold ${getStatusBadgeClass(reg.status)}">${reg.status}</span>
                </div>

                <div class="text-xs text-slate-700 grid sm:grid-cols-2 gap-1 bg-emerald-50/60 p-2.5 rounded-xl">
                  <div><b>Ortu:</b> ${reg.parentName} (${reg.phone})</div>
                  <div><b>Bayar:</b> ${reg.paymentMethod || "-"} • ${reg.paymentAmount || "-"}</div>
                </div>

                <div class="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <div class="flex items-center gap-2">
                    ${reg.proofImage ? `
                      <button type="button" onclick="openProofModal('${reg.id}')" class="px-3 py-1 rounded-lg bg-emerald-100 hover:bg-emerald-200 text-emerald-950 text-xs font-bold">
                        🧾 Lihat Bukti Bayar
                      </button>
                    ` : `<span class="text-[11px] text-slate-400">Tanpa bukti</span>`}
                  </div>
                  <div class="flex flex-wrap gap-1">
                    <button onclick="setRegistrantStatus('${reg.id}', 'Diterima')" class="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold">Terima</button>
                    <button onclick="setRegistrantStatus('${reg.id}', 'Ditolak')" class="px-2.5 py-1 rounded-lg bg-rose-500 hover:bg-rose-600 text-white text-xs font-bold">Tolak</button>
                    <button onclick="openCrudModal({entity:'ppdb_reg', mode:'edit', id:'${reg.id}'})" class="px-2.5 py-1 rounded-lg bg-amber-100 hover:bg-amber-200 text-amber-950 text-xs font-bold">Edit</button>
                    <button onclick="deleteItem('ppdb_reg', '${reg.id}')" class="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-rose-100 text-rose-700 text-xs font-bold">Hapus</button>
                  </div>
                </div>
              </div>
            `).join("")}
          </div>
        </div>

        <!-- KELOLA MATERI PEMBELAJARAN -->
        <div class="glass-card rounded-3xl p-6 shadow-sm space-y-4">
          <div class="flex items-center justify-between">
            <h3 class="font-display text-xl font-bold text-emerald-950">📚 Kelola Materi Pembelajaran</h3>
            <button onclick="openCrudModal({entity: adminQuickSem, mode: 'add'})" class="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-4 py-2 rounded-xl text-xs shadow">
              + Tambah Materi
            </button>
          </div>

          <div class="flex gap-2">
            <button onclick="adminQuickSem='semester1'; renderPage();" class="px-3.5 py-1.5 rounded-xl text-xs font-bold ${adminQuickSem==='semester1' ? 'bg-emerald-600 text-white' : 'bg-emerald-50 text-emerald-950'}">Semester 1</button>
            <button onclick="adminQuickSem='semester2'; renderPage();" class="px-3.5 py-1.5 rounded-xl text-xs font-bold ${adminQuickSem==='semester2' ? 'bg-emerald-600 text-white' : 'bg-emerald-50 text-emerald-950'}">Semester 2</button>
          </div>

          <div class="overflow-x-auto">
            <table class="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr class="border-b border-slate-200 text-slate-600">
                  <th class="py-2 pr-2">Tema</th>
                  <th class="py-2 px-2">Judul</th>
                  <th class="py-2 px-2">Kategori</th>
                  <th class="py-2 pl-2 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100">
                ${quickList.map(m => `
                  <tr>
                    <td class="py-2.5 pr-2 font-bold text-emerald-800 whitespace-nowrap">${m.week}</td>
                    <td class="py-2.5 px-2 font-semibold text-slate-800">${m.title}</td>
                    <td class="py-2.5 px-2 text-slate-600">${m.badge}</td>
                    <td class="py-2.5 pl-2 text-right whitespace-nowrap space-x-1">
                      <button onclick="openCrudModal({entity:'${adminQuickSem}', mode:'edit', id:'${m.id}'})" class="px-2.5 py-1 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold">Edit</button>
                      <button onclick="deleteItem('${adminQuickSem}', '${m.id}')" class="px-2.5 py-1 rounded-lg bg-rose-500 hover:bg-rose-600 text-white text-xs font-bold">Hapus</button>
                    </td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        </div>

        <!-- PENGATURAN LOGO, MAPS, BACKGROUND & BACKUP/RESTORE -->
        <div class="glass-card rounded-3xl p-6 shadow-sm space-y-5">
          <h3 class="font-display text-xl font-bold text-emerald-950">🎨 Logo, Maps, Background & Cadangan Data</h3>

          <div class="bg-emerald-50/70 p-4 rounded-2xl border border-emerald-200 space-y-3">
            <div class="font-bold text-xs text-emerald-950">Edit Logo Sekolah (Emoji atau Gambar dari HP/Desktop)</div>
            <div class="flex flex-wrap items-center gap-3">
              <input id="logo-emoji-input" type="text" value="${appState.logo.emoji || "🌱"}" class="w-20 px-3 py-1.5 rounded-xl border border-emerald-300 text-center text-lg bg-white" />
              <button onclick="saveEmojiLogo()" class="bg-emerald-600 hover:bg-emerald-700 text-white px-3.5 py-1.5 rounded-xl text-xs font-bold">Pakai Emoji Logo</button>
              <label class="bg-amber-400 hover:bg-amber-500 text-emerald-950 px-3.5 py-1.5 rounded-xl text-xs font-bold cursor-pointer">
                Upload Gambar Logo
                <input type="file" accept="image/*" onchange="handleLogoImageUpload(event)" class="hidden" />
              </label>
            </div>
          </div>

          <div class="bg-emerald-50/70 p-4 rounded-2xl border border-emerald-200 flex flex-wrap items-center justify-between gap-2">
            <div>
              <div class="font-bold text-xs text-emerald-950">Posisi & Koordinat Maps</div>
              <div class="text-[11px] text-slate-600">${appState.profil.maps.lat}, ${appState.profil.maps.lng} (Zoom ${appState.profil.maps.zoom})</div>
            </div>
            <button onclick="openCrudModal({entity:'profil_maps', mode:'edit'})" class="bg-emerald-600 hover:bg-emerald-700 text-white px-3.5 py-2 rounded-xl text-xs font-bold shadow">
              📍 Atur Posisi Maps
            </button>
          </div>

          <div class="space-y-3">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <label class="text-xs font-bold text-emerald-950">Pilih Halaman untuk Atur Background:</label>
              <select onchange="adminBgPageTarget=this.value; renderPage();" class="px-3 py-1.5 rounded-xl border border-emerald-300 text-xs font-bold bg-white text-emerald-950">
                ${pageOptions.map(po => `<option value="${po.id}" ${adminBgPageTarget === po.id ? "selected" : ""}>${po.label}</option>`).join("")}
              </select>
            </div>

            <div class="grid grid-cols-2 gap-3">
              ${presets.map(pr => `
                <button onclick="setPageBackgroundPreset('${adminBgPageTarget}', '${pr.id}')" class="p-3 rounded-2xl border-2 text-left transition ${activeBgCfg.type === "preset" && activeBgCfg.preset === pr.id ? "border-emerald-600 bg-emerald-50" : "border-slate-200 bg-white"}">
                  <div class="h-10 rounded-xl bg-gradient-to-r ${pr.preview} border border-emerald-200 mb-1.5"></div>
                  <div class="font-bold text-xs text-emerald-950">${pr.name}</div>
                </button>
              `).join("")}
            </div>

            <div class="flex flex-wrap items-center justify-between gap-2 pt-1">
              <label class="text-xs font-bold text-emerald-950">Upload Background Kustom Halaman (${adminBgPageTarget}):
                <input type="file" accept="image/*" onchange="handlePageCustomBgUpload(event, '${adminBgPageTarget}')" class="block mt-1 text-xs text-slate-600" />
              </label>
              <button onclick="resetPageBackgroundDefault('${adminBgPageTarget}')" class="px-3 py-1.5 rounded-xl bg-emerald-100 hover:bg-emerald-200 text-emerald-950 text-xs font-bold">
                Bawaan Halaman Ini
              </button>
            </div>
          </div>

          <div class="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-emerald-100">
            <label class="px-3 py-1.5 rounded-xl bg-sky-100 hover:bg-sky-200 text-sky-950 text-xs font-bold cursor-pointer">
              ⬆️ Pulihkan / Import JSON
              <input type="file" accept=".json,application/json" onchange="importBackupJson(event)" class="hidden" />
            </label>
            <div class="flex flex-wrap gap-2">
              <button onclick="exportBackupJson()" class="px-3 py-1.5 rounded-xl bg-emerald-100 hover:bg-emerald-200 text-emerald-950 text-xs font-bold">⬇️ Backup JSON</button>
              <button onclick="resetAllData()" class="px-3 py-1.5 rounded-xl bg-rose-100 hover:bg-rose-200 text-rose-800 text-xs font-bold">🔄 Reset Awal</button>
            </div>
          </div>
        </div>
      </div>

      <!-- RIGHT WIDGETS -->
      <aside class="lg:col-span-3 space-y-6">
        <div class="glass-card rounded-3xl p-5 shadow-sm">
          <div class="flex items-center justify-between mb-3">
            <h4 class="font-bold text-sm text-emerald-950">${currentMonthLabel}</h4>
            <span class="text-xs text-emerald-700 font-bold">Kalender</span>
          </div>
          <div class="grid grid-cols-7 gap-1 text-center text-[11px] font-bold text-slate-500 mb-1">
            <span>Su</span><span>Mo</span><span>Tu</span><span>We</span><span>Th</span><span>Fr</span><span>Sa</span>
          </div>
          <div class="grid grid-cols-7 gap-1 text-center text-xs">
            ${Array.from({ length: firstDayOffset }, () => `<span></span>`).join("")}
            ${Array.from({ length: daysInMonth }, (_, i) => i + 1).map(d => `
              <div class="py-1.5 rounded-full font-semibold ${d === todayDate ? "bg-emerald-600 text-white font-bold" : "text-slate-700 hover:bg-emerald-50"}">${d}</div>
            `).join("")}
          </div>
        </div>

        <div class="glass-card rounded-3xl p-5 shadow-sm space-y-3">
          <h4 class="font-bold text-xs uppercase tracking-wider text-slate-600">Ringkasan Data</h4>
          <div class="p-3 rounded-2xl bg-emerald-50/80 border border-emerald-100">
            <div class="font-bold text-xs text-emerald-950">📘 Materi Semester 1 & 2</div>
            <div class="text-[11px] text-slate-600 mt-0.5">${appState.semester1.length + appState.semester2.length} Tema Aktif</div>
          </div>
          <div class="p-3 rounded-2xl bg-amber-50/80 border border-amber-100">
            <div class="font-bold text-xs text-amber-950">🧾 Riwayat Pendaftar PPDB</div>
            <div class="text-[11px] text-slate-600 mt-0.5">${allRegs.length} Pendaftar Tercatat</div>
          </div>
          <div class="p-3 rounded-2xl bg-emerald-50/80 border border-emerald-100">
            <div class="font-bold text-xs text-emerald-950">🎮 Zona Game Edukasi</div>
            <div class="text-[11px] text-slate-600 mt-0.5">5 Game × 10 Tantangan Siap Main</div>
          </div>
        </div>
      </aside>
    </div>
  `;
}

function saveEmojiLogo() {
  const em = document.getElementById("logo-emoji-input").value.trim() || "🌱";
  appState.logo = { type: "emoji", emoji: em, image: "" };
  saveState();
  renderPage();
  showToast("Logo emoji berhasil diperbarui & tersimpan!");
}

function handleLogoImageUpload(e) {
  const file = e.target.files && e.target.files[0];
  if (!file) return;
  compressImageFile(file, 220, (dataUrl) => {
    appState.logo = { type: "image", emoji: appState.logo.emoji, image: dataUrl };
    saveState();
    renderPage();
    showToast("Gambar logo berhasil diunggah & tersimpan!");
  });
}

function setPageBackgroundPreset(pageKey, presetId) {
  appState.pageBackgrounds[pageKey] = { type: "preset", preset: presetId, customImage: "" };
  saveState();
  renderPage();
  showToast(`Background halaman ${pageKey} diubah & tersimpan!`, "🎨");
}

function handlePageCustomBgUpload(event, pageKey) {
  const file = event.target.files && event.target.files[0];
  if (!file) return;
  compressImageFile(file, 1000, (dataUrl) => {
    appState.pageBackgrounds[pageKey] = { type: "custom", preset: `page-bg-${pageKey}`, customImage: dataUrl };
    saveState();
    renderPage();
    showToast(`Background kustom halaman ${pageKey} tersimpan!`, "🖼️");
  });
}

function resetPageBackgroundDefault(pageKey) {
  appState.pageBackgrounds[pageKey] = { type: "default", preset: `page-bg-${pageKey}`, customImage: "" };
  saveState();
  renderPage();
  showToast(`Background halaman ${pageKey} kembali ke bawaan.`, "🔄");
}

function exportBackupJson() {
  const blob = new Blob([JSON.stringify(appState, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "backup-tk-alfauzan.json";
  a.click();
  URL.revokeObjectURL(url);
  showToast("File backup JSON diunduh!");
}

function importBackupJson(event) {
  const file = event.target.files && event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const parsed = JSON.parse(e.target.result);
      appState = deepMergeDefaults(parsed);
      appState.account.isAdmin = true;
      saveState();
      renderPage();
      showToast("Data backup JSON berhasil dipulihkan & disimpan!", "✅");
    } catch {
      showToast("File JSON tidak valid atau rusak!", "❌");
    }
  };
  reader.readAsText(file);
}

function resetAllData() {
  if (!confirm("Kembalikan seluruh konten website ke pengaturan awal?")) return;
  const savedPass = appState.account.adminPassword || "admin123";
  localStorage.removeItem(STORAGE_KEY);
  appState = deepMergeDefaults(null);
  appState.account.isAdmin = true;
  appState.account.adminPassword = savedPass;
  saveState();
  renderPage();
  showToast("Data direset ke pengaturan awal (password admin tetap terjaga).", "🔄");
}