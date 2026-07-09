/* =========================================================
   EchoWave Playlist Manager - script.js
   Logika CRUD (Create, Read, Update, Delete) menggunakan
   LocalStorage sebagai media penyimpanan data.
   Ditulis dengan JavaScript ES6, tanpa framework/library.
   ========================================================= */

/* ---------- Konstanta ---------- */
const STORAGE_KEY = "echowave_playlist_data";

/* ---------- Referensi Elemen DOM ---------- */
const loadingScreen = document.getElementById("loadingScreen");

// Form
const songForm = document.getElementById("songForm");
const songIdInput = document.getElementById("songId");
const titleInput = document.getElementById("title");
const artistInput = document.getElementById("artist");
const genreInput = document.getElementById("genre");
const albumInput = document.getElementById("album");
const durationInput = document.getElementById("duration");

const formTitle = document.getElementById("formTitle");
const submitBtn = document.getElementById("submitBtn");
const cancelEditBtn = document.getElementById("cancelEditBtn");

// Tabel & Search
const playlistTableBody = document.getElementById("playlistTableBody");
const emptyState = document.getElementById("emptyState");
const searchInput = document.getElementById("searchInput");

// Statistik
const statTotalSongs = document.getElementById("statTotalSongs");
const statTotalArtists = document.getElementById("statTotalArtists");
const statTotalGenres = document.getElementById("statTotalGenres");
const statTotalAlbums = document.getElementById("statTotalAlbums");

// Modal Hapus
const deleteModalOverlay = document.getElementById("deleteModalOverlay");
const deleteSongName = document.getElementById("deleteSongName");
const confirmDeleteBtn = document.getElementById("confirmDeleteBtn");
const cancelDeleteBtn = document.getElementById("cancelDeleteBtn");

// Toast
const toastContainer = document.getElementById("toastContainer");

/* ---------- State Aplikasi ---------- */
let playlistData = [];      // Seluruh data lagu (hasil dari LocalStorage)
let currentSearchTerm = ""; // Kata kunci pencarian saat ini
let songIdToDelete = null;  // ID lagu yang akan dihapus (menunggu konfirmasi)

/* =========================================================
   FUNGSI LOCAL STORAGE
   ========================================================= */

/**
 * Mengambil seluruh data lagu dari LocalStorage.
 * Jika belum ada data, kembalikan array kosong.
 */
function getSongsFromStorage() {
  const rawData = localStorage.getItem(STORAGE_KEY);
  return rawData ? JSON.parse(rawData) : [];
}

/**
 * Menyimpan array data lagu ke LocalStorage.
 */
function saveSongsToStorage(songs) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(songs));
}

/**
 * Membuat ID unik sederhana berdasarkan timestamp + random string.
 */
function generateId() {
  return `song_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

/* =========================================================
   FUNGSI RENDER TAMPILAN
   ========================================================= */

/**
 * Merender seluruh baris tabel playlist berdasarkan data
 * dan kata kunci pencarian yang aktif.
 */
function renderPlaylist() {
  const filteredSongs = filterSongs(playlistData, currentSearchTerm);

  playlistTableBody.innerHTML = "";

  if (filteredSongs.length === 0) {
    emptyState.hidden = false;
    // Sesuaikan pesan empty state tergantung apakah karena search atau memang kosong
    if (playlistData.length === 0) {
      emptyState.querySelector("h3").textContent = "Playlist masih kosong";
      emptyState.querySelector("p").textContent =
        "Belum ada lagu yang ditambahkan. Yuk tambahkan lagu favoritmu sekarang!";
      emptyState.querySelector(".btn").hidden = false;
    } else {
      emptyState.querySelector("h3").textContent = "Lagu tidak ditemukan";
      emptyState.querySelector("p").textContent =
        `Tidak ada lagu yang cocok dengan pencarian "${currentSearchTerm}".`;
      emptyState.querySelector(".btn").hidden = true;
    }
    document.querySelector(".playlist-table").hidden = true;
  } else {
    emptyState.hidden = true;
    document.querySelector(".playlist-table").hidden = false;

    filteredSongs.forEach((song, index) => {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${index + 1}</td>
        <td class="song-title-cell">${escapeHtml(song.title)}</td>
        <td>${escapeHtml(song.artist)}</td>
        <td><span class="badge">${escapeHtml(song.genre)}</span></td>
        <td>${escapeHtml(song.album)}</td>
        <td>${escapeHtml(song.duration)}</td>
        <td class="action-cell">
          <button class="btn btn-ghost btn-icon" data-action="edit" data-id="${song.id}">✏️ Edit</button>
          <button class="btn btn-danger btn-icon" data-action="delete" data-id="${song.id}">🗑️ Hapus</button>
        </td>
      `;
      playlistTableBody.appendChild(row);
    });
  }

  renderStatistics();
}

/**
 * Menghitung dan menampilkan statistik dashboard:
 * Total Lagu, Total Artist Unik, Total Genre Unik, Total Album/Playlist Unik.
 */
function renderStatistics() {
  const totalSongs = playlistData.length;
  const uniqueArtists = new Set(playlistData.map((s) => s.artist.trim().toLowerCase()));
  const uniqueGenres = new Set(playlistData.map((s) => s.genre.trim().toLowerCase()));
  const uniqueAlbums = new Set(playlistData.map((s) => s.album.trim().toLowerCase()));

  statTotalSongs.textContent = totalSongs;
  statTotalArtists.textContent = uniqueArtists.size;
  statTotalGenres.textContent = uniqueGenres.size;
  statTotalAlbums.textContent = uniqueAlbums.size;
}

/**
 * Menyaring data lagu berdasarkan kata kunci pencarian
 * (mencocokkan judul lagu atau nama artist).
 */
function filterSongs(songs, term) {
  if (!term) return songs;
  const lowerTerm = term.toLowerCase();
  return songs.filter(
    (song) =>
      song.title.toLowerCase().includes(lowerTerm) ||
      song.artist.toLowerCase().includes(lowerTerm)
  );
}

/**
 * Mencegah XSS sederhana dengan meng-escape karakter HTML.
 */
function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

/* =========================================================
   FUNGSI TOAST NOTIFICATION
   ========================================================= */

/**
 * Menampilkan toast notification sementara di pojok layar.
 * type: "success" | "error" | "info"
 */
function showToast(message, type = "success") {
  const icons = { success: "✅", error: "⛔", info: "ℹ️" };

  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  toast.innerHTML = `<span>${icons[type] || "ℹ️"}</span><span>${escapeHtml(message)}</span>`;

  toastContainer.appendChild(toast);

  // Hapus toast otomatis setelah animasi selesai (3 detik)
  setTimeout(() => {
    toast.remove();
  }, 3000);
}

/* =========================================================
   FUNGSI VALIDASI FORM (CREATE & UPDATE)
   ========================================================= */

/**
 * Memvalidasi seluruh input form.
 * Mengembalikan true jika valid, false jika ada error.
 */
function validateForm() {
  let isValid = true;

  const fields = [
    { input: titleInput, errorId: "err-title", label: "Judul lagu" },
    { input: artistInput, errorId: "err-artist", label: "Nama artist" },
    { input: genreInput, errorId: "err-genre", label: "Genre" },
    { input: albumInput, errorId: "err-album", label: "Album" },
    { input: durationInput, errorId: "err-duration", label: "Durasi" },
  ];

  fields.forEach(({ input, errorId, label }) => {
    const errorEl = document.getElementById(errorId);
    const value = input.value.trim();

    if (value === "") {
      input.classList.add("input-error");
      errorEl.textContent = `${label} wajib diisi.`;
      isValid = false;
    } else if (input === durationInput && !isValidDuration(value)) {
      input.classList.add("input-error");
      errorEl.textContent = "Format durasi harus mm:ss, contoh 03:45.";
      isValid = false;
    } else {
      input.classList.remove("input-error");
      errorEl.textContent = "";
    }
  });

  return isValid;
}

/**
 * Memvalidasi format durasi mm:ss (misal 03:45).
 */
function isValidDuration(value) {
  return /^[0-9]{1,2}:[0-5][0-9]$/.test(value);
}

/**
 * Membersihkan seluruh pesan error dan style error pada form.
 */
function clearFormErrors() {
  document.querySelectorAll(".error-msg").forEach((el) => (el.textContent = ""));
  document.querySelectorAll(".form-group input").forEach((el) => el.classList.remove("input-error"));
}

/* =========================================================
   FUNGSI CRUD
   ========================================================= */

/**
 * CREATE - Menambahkan lagu baru ke data & LocalStorage.
 */
function createSong(songData) {
  const newSong = { id: generateId(), ...songData };
  playlistData.push(newSong);
  saveSongsToStorage(playlistData);
  showToast(`Lagu "${newSong.title}" berhasil ditambahkan!`, "success");
}

/**
 * UPDATE - Memperbarui data lagu yang sudah ada berdasarkan ID.
 */
function updateSong(id, songData) {
  const index = playlistData.findIndex((song) => song.id === id);
  if (index === -1) return;

  playlistData[index] = { id, ...songData };
  saveSongsToStorage(playlistData);
  showToast(`Lagu "${songData.title}" berhasil diperbarui!`, "success");
}

/**
 * DELETE - Menghapus lagu berdasarkan ID.
 */
function deleteSong(id) {
  const song = playlistData.find((s) => s.id === id);
  playlistData = playlistData.filter((s) => s.id !== id);
  saveSongsToStorage(playlistData);
  showToast(`Lagu "${song ? song.title : ""}" berhasil dihapus.`, "success");
}

/* =========================================================
   FUNGSI MODE FORM (Tambah vs Edit)
   ========================================================= */

/**
 * Mengaktifkan mode edit: mengisi form dengan data lagu terpilih.
 */
function enterEditMode(id) {
  const song = playlistData.find((s) => s.id === id);
  if (!song) return;

  songIdInput.value = song.id;
  titleInput.value = song.title;
  artistInput.value = song.artist;
  genreInput.value = song.genre;
  albumInput.value = song.album;
  durationInput.value = song.duration;

  formTitle.textContent = "Edit Lagu";
  submitBtn.textContent = "💾 Simpan Perubahan";
  cancelEditBtn.hidden = false;

  clearFormErrors();

  // Scroll ke form agar pengguna langsung melihat form terisi
  document.getElementById("form-section").scrollIntoView({ behavior: "smooth", block: "start" });
}

/**
 * Mengembalikan form ke mode "Tambah Lagu" (default).
 */
function exitEditMode() {
  songForm.reset();
  songIdInput.value = "";
  formTitle.textContent = "Tambah Lagu Baru";
  submitBtn.textContent = "+ Tambah Lagu";
  cancelEditBtn.hidden = true;
  clearFormErrors();
}

/* =========================================================
   FUNGSI MODAL KONFIRMASI HAPUS
   ========================================================= */

function openDeleteModal(id) {
  const song = playlistData.find((s) => s.id === id);
  if (!song) return;

  songIdToDelete = id;
  deleteSongName.textContent = `"${song.title}"`;
  deleteModalOverlay.hidden = false;
}

function closeDeleteModal() {
  songIdToDelete = null;
  deleteModalOverlay.hidden = true;
}

/* =========================================================
   EVENT LISTENERS
   ========================================================= */

// Submit form (Create / Update)
songForm.addEventListener("submit", (e) => {
  e.preventDefault();

  if (!validateForm()) {
    showToast("Mohon lengkapi semua field yang wajib diisi.", "error");
    return;
  }

  const songData = {
    title: titleInput.value.trim(),
    artist: artistInput.value.trim(),
    genre: genreInput.value.trim(),
    album: albumInput.value.trim(),
    duration: durationInput.value.trim(),
  };

  const editingId = songIdInput.value;

  if (editingId) {
    updateSong(editingId, songData);
  } else {
    createSong(songData);
  }

  exitEditMode();
  currentSearchTerm = "";
  searchInput.value = "";
  renderPlaylist();
});

// Batal edit
cancelEditBtn.addEventListener("click", () => {
  exitEditMode();
});

// Delegasi event untuk tombol Edit & Hapus di tabel
playlistTableBody.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-action]");
  if (!btn) return;

  const { action, id } = btn.dataset;

  if (action === "edit") {
    enterEditMode(id);
  } else if (action === "delete") {
    openDeleteModal(id);
  }
});

// Konfirmasi hapus
confirmDeleteBtn.addEventListener("click", () => {
  if (songIdToDelete) {
    deleteSong(songIdToDelete);
    closeDeleteModal();
    renderPlaylist();
  }
});

// Batal hapus
cancelDeleteBtn.addEventListener("click", closeDeleteModal);

// Tutup modal jika klik area luar modal box
deleteModalOverlay.addEventListener("click", (e) => {
  if (e.target === deleteModalOverlay) {
    closeDeleteModal();
  }
});

// Realtime search
searchInput.addEventListener("input", (e) => {
  currentSearchTerm = e.target.value.trim();
  renderPlaylist();
});

// Hapus pesan error saat pengguna mulai mengetik ulang
[titleInput, artistInput, genreInput, albumInput, durationInput].forEach((input) => {
  input.addEventListener("input", () => {
    input.classList.remove("input-error");
    const errorEl = document.getElementById(`err-${input.id}`);
    if (errorEl) errorEl.textContent = "";
  });
});

/* =========================================================
   INISIALISASI APLIKASI
   ========================================================= */

function initApp() {
  playlistData = getSongsFromStorage();
  renderPlaylist();

  // Sembunyikan loading screen setelah data siap dirender
  setTimeout(() => {
    loadingScreen.classList.add("hide");
  }, 600);
}

document.addEventListener("DOMContentLoaded", initApp);
