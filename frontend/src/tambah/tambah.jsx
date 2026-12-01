import React, { useState } from "react";
import { Link } from "react-router-dom";
// Namespace import: aplikasi tidak crash walau nama fungsi belum cocok
import * as Api from "../Api.js";
// Layout sidebar, topbar, dan variabel warna dipakai bersama halaman Daftar Mahasiswa
import "../daftarmahasiswa/daftarmahasiswa.css";
import "./tambah.css";

/* =====================================================
   SESUAIKAN nama fungsi ini dengan yang ada di Api.js
   - KIRIM_TAMBAH : menyimpan mahasiswa baru ke backend
===================================================== */
const KIRIM_TAMBAH = Api.tambahMahasiswa;

/* ===== Ikon SVG ===== */
const Icon = ({ children }) => (
  <svg
    viewBox="0 0 24 24"
    width="1em"
    height="1em"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {children}
  </svg>
);

const CapIcon = () => (
  <Icon>
    <path d="M22 10 12 5 2 10l10 5 10-5Z" />
    <path d="M6 12v5c3 3 9 3 12 0v-5" />
  </Icon>
);

const UsersIcon = () => (
  <Icon>
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </Icon>
);

const UserPlusIcon = () => (
  <Icon>
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M19 8v6" />
    <path d="M22 11h-6" />
  </Icon>
);

const LogoutIcon = () => (
  <Icon>
    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
    <path d="m16 17 5-5-5-5" />
    <path d="M21 12H9" />
  </Icon>
);

const HomeIcon = () => (
  <Icon>
    <rect x="3" y="3" width="7" height="7" rx="1" />
    <rect x="14" y="3" width="7" height="7" rx="1" />
    <rect x="3" y="14" width="7" height="7" rx="1" />
    <rect x="14" y="14" width="7" height="7" rx="1" />
  </Icon>
);

const CheckIcon = () => (
  <Icon>
    <circle cx="12" cy="12" r="10" />
    <path d="m8 12 3 3 5-6" />
  </Icon>
);

/* ===== Halaman Tambah Mahasiswa ===== */
const FORM_KOSONG = { nim: "", nama: "", sekolah: "" };

function Tambah() {
  const [form, setForm] = useState(FORM_KOSONG);
  const [errors, setErrors] = useState({});
  const [sukses, setSukses] = useState("");
  const [galat, setGalat] = useState("");
  const [menyimpan, setMenyimpan] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((lama) => ({ ...lama, [name]: value }));
    setErrors((lama) => ({ ...lama, [name]: "" }));
    setSukses("");
    setGalat("");
  }

  function validasi() {
    const hasil = {};
    const nim = form.nim.trim();

    if (!nim) {
      hasil.nim = "NIM harus diisi.";
    } else if (!/^\d{7,10}$/.test(nim)) {
      hasil.nim = "NIM harus berupa angka, 7 sampai 10 digit.";
    }

    if (!form.nama.trim()) hasil.nama = "Nama lengkap harus diisi.";
    if (!form.sekolah.trim()) hasil.sekolah = "Asal sekolah harus diisi.";

    return hasil;
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const hasil = validasi();
    setErrors(hasil);
    setSukses("");
    setGalat("");

    if (Object.keys(hasil).length > 0) return;

    if (typeof KIRIM_TAMBAH !== "function") {
      setGalat(
        "Fungsi untuk menambah mahasiswa belum cocok dengan Api.js. Sesuaikan KIRIM_TAMBAH di bagian atas tambah.jsx."
      );
      return;
    }

    // Jika backend memakai nama kolom lain (misalnya asal_sekolah), ubah di sini
    const data = {
      nim: form.nim.trim(),
      nama: form.nama.trim(),
      sekolah: form.sekolah.trim(),
    };

    try {
      setMenyimpan(true);
      const respons = await KIRIM_TAMBAH(data);
      console.log("Respons tambah mahasiswa:", respons);
      setSukses(`${data.nama} berhasil ditambahkan ke daftar mahasiswa.`);
      setForm(FORM_KOSONG);
    } catch (err) {
      console.error(err);
      setGalat("Data gagal disimpan. Pastikan backend berjalan dan NIM belum terdaftar.");
    } finally {
      setMenyimpan(false);
    }
  }

  return (
    <div className="admin">
      {/* ===== SIDEBAR ===== */}
      <aside className="sidebar">
        <Link to="/" className="brand">
          <div className="brand-icon">
            <CapIcon />
          </div>
          <div>
            <h2>Ruang TI C</h2>
            <p>Portal asal sekolah mahasiswa</p>
          </div>
        </Link>

        <p className="sidebar-label">Ruang admin</p>

        <nav className="sidebar-nav">
          <Link to="/daftar-mahasiswa" className="side-link">
            <UsersIcon />
            Daftar Mahasiswa
          </Link>
          <Link to="/tambah-mahasiswa" className="side-link active">
            <UserPlusIcon />
            Tambah Mahasiswa
          </Link>
          <Link to="/" className="side-link side-logout">
            <LogoutIcon />
            Logout
          </Link>
        </nav>
      </aside>

      {/* ===== KONTEN ===== */}
      <div className="main">
        <header className="topbar">
          <div className="breadcrumb">
            <HomeIcon />
            <span>Ruang admin</span>
            <span className="crumb-sep">›</span>
            <strong>Tambah mahasiswa</strong>
          </div>

          <div className="topbar-info">
            <span className="badge">Kelas TI C</span>
            <span className="year">Tahun akademik 2026/2027</span>
          </div>
        </header>

        <main className="content">
          <h1>Tambah Mahasiswa</h1>
          <p className="subtitle">
            Isi data mahasiswa kelas TI C beserta asal sekolahnya.
          </p>

          <div className="tambah-card">
            {sukses && (
              <div className="tambah-success" role="status">
                <CheckIcon />
                <span>{sukses}</span>
              </div>
            )}

            {galat && <p className="tambah-error" style={{ marginBottom: 16 }}>{galat}</p>}

            <form onSubmit={handleSubmit} noValidate>
              <div className="tambah-field">
                <label htmlFor="nim">
                  NIM <span>*</span>
                </label>
                <input
                  id="nim"
                  name="nim"
                  type="text"
                  inputMode="numeric"
                  placeholder="Contoh: 2401009"
                  className={`tambah-input ${errors.nim ? "invalid" : ""}`}
                  value={form.nim}
                  onChange={handleChange}
                  autoComplete="off"
                />
                {errors.nim && <p className="tambah-error">{errors.nim}</p>}
              </div>

              <div className="tambah-field">
                <label htmlFor="nama">
                  Nama lengkap <span>*</span>
                </label>
                <input
                  id="nama"
                  name="nama"
                  type="text"
                  placeholder="Masukkan nama lengkap"
                  className={`tambah-input ${errors.nama ? "invalid" : ""}`}
                  value={form.nama}
                  onChange={handleChange}
                  autoComplete="off"
                />
                {errors.nama && <p className="tambah-error">{errors.nama}</p>}
              </div>

              <div className="tambah-field">
                <label htmlFor="sekolah">
                  Asal sekolah <span>*</span>
                </label>
                <input
                  id="sekolah"
                  name="sekolah"
                  type="text"
                  placeholder="Contoh: SMA Harapan Bangsa"
                  className={`tambah-input ${errors.sekolah ? "invalid" : ""}`}
                  value={form.sekolah}
                  onChange={handleChange}
                  autoComplete="off"
                />
                {errors.sekolah && (
                  <p className="tambah-error">{errors.sekolah}</p>
                )}
              </div>

              <div className="tambah-actions">
                <button
                  type="submit"
                  className="tambah-btn tambah-btn-primary"
                  disabled={menyimpan}
                >
                  <UserPlusIcon />
                  {menyimpan ? "Menyimpan..." : "Tambah Mahasiswa"}
                </button>
                <Link
                  to="/daftar-mahasiswa"
                  className="tambah-btn tambah-btn-outline"
                >
                  Batal
                </Link>
              </div>
            </form>
          </div>
        </main>
      </div>
    </div>
  );
}

export default Tambah;