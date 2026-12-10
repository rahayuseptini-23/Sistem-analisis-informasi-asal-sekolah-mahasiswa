import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
// Namespace import: aplikasi tidak crash walau nama fungsi belum cocok
import * as Api from "../Api.js";
import "../daftarmahasiswa/daftarmahasiswa.css";
import "../tambah/tambah.css";
import "./edit.css";

/* =====================================================
   SESUAIKAN dua nama fungsi ini dengan yang ada di Api.js
   - AMBIL_DETAIL : mengambil satu mahasiswa berdasarkan NIM
   - KIRIM_UBAH   : menyimpan perubahan mahasiswa
===================================================== */
const AMBIL_DETAIL = Api.getDetailMahasiswa;
const KIRIM_UBAH = Api.updateMahasiswa;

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

const PencilIcon = () => (
  <Icon>
    <path d="M12 20h9" />
    <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
  </Icon>
);

/* ===== Kerangka halaman admin (sidebar + topbar) ===== */
function KerangkaAdmin({ children }) {
  return (
    <div className="admin">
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
          <Link to="/daftar-mahasiswa" className="side-link active">
            <UsersIcon />
            Daftar Mahasiswa
          </Link>
          <Link to="/tambah-mahasiswa" className="side-link">
            <UserPlusIcon />
            Tambah Mahasiswa
          </Link>
          <Link to="/" className="side-link side-logout">
            <LogoutIcon />
            Logout
          </Link>
        </nav>
      </aside>

      <div className="main">
        <header className="topbar">
          <div className="breadcrumb">
            <HomeIcon />
            <span>Ruang admin</span>
            <span className="crumb-sep">›</span>
            <Link to="/daftar-mahasiswa" className="crumb-link">
              Daftar mahasiswa
            </Link>
            <span className="crumb-sep">›</span>
            <strong>Edit</strong>
          </div>

          <div className="topbar-info">
            <span className="badge">Kelas TI C</span>
            <span className="year">Tahun akademik 2026/2027</span>
          </div>
        </header>

        <main className="content">{children}</main>
      </div>
    </div>
  );
}

/* Menyamakan bentuk data dari backend */
function rapikan(hasil) {
  const m = hasil?.data?.data ?? hasil?.data ?? hasil ?? {};
  const satu = Array.isArray(m) ? m[0] : m;
  return {
    nama: satu?.nama ?? satu?.name ?? "",
    sekolah: satu?.sekolah ?? satu?.asal_sekolah ?? satu?.asalSekolah ?? "",
  };
}

/* ===== Halaman Edit Mahasiswa ===== */
function Edit() {
  const { nim } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({ nama: "", sekolah: "" });
  const [errors, setErrors] = useState({});
  const [memuat, setMemuat] = useState(true);
  const [galat, setGalat] = useState("");
  const [menyimpan, setMenyimpan] = useState(false);

  useEffect(() => {
    let batal = false;

    async function muat() {
      if (typeof AMBIL_DETAIL !== "function") {
        setGalat(
          "Fungsi untuk mengambil detail mahasiswa belum cocok dengan Api.js. Sesuaikan AMBIL_DETAIL di bagian atas edit.jsx."
        );
        setMemuat(false);
        return;
      }

      try {
        const hasil = await AMBIL_DETAIL(nim);
        console.log("Respons detail mahasiswa:", hasil);
        if (!batal) setForm(rapikan(hasil));
      } catch (err) {
        console.error(err);
        if (!batal) setGalat("Data mahasiswa tidak ditemukan atau gagal dimuat.");
      } finally {
        if (!batal) setMemuat(false);
      }
    }

    muat();
    return () => {
      batal = true;
    };
  }, [nim]);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((lama) => ({ ...lama, [name]: value }));
    setErrors((lama) => ({ ...lama, [name]: "" }));
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const hasil = {};
    if (!form.nama.trim()) hasil.nama = "Nama lengkap harus diisi.";
    if (!form.sekolah.trim()) hasil.sekolah = "Asal sekolah harus diisi.";

    setErrors(hasil);
    if (Object.keys(hasil).length > 0) return;

    if (typeof KIRIM_UBAH !== "function") {
      setGalat(
        "Fungsi untuk menyimpan perubahan belum cocok dengan Api.js. Sesuaikan KIRIM_UBAH di bagian atas edit.jsx."
      );
      return;
    }

    try {
      setMenyimpan(true);
      await KIRIM_UBAH(nim, {
        nama: form.nama.trim(),
        sekolah: form.sekolah.trim(),
      });
      navigate("/daftar-mahasiswa");
    } catch (err) {
      console.error(err);
      setGalat("Perubahan gagal disimpan. Coba lagi.");
    } finally {
      setMenyimpan(false);
    }
  }

  if (memuat) {
    return (
      <KerangkaAdmin>
        <h1>Edit Mahasiswa</h1>
        <p className="subtitle">Memuat data...</p>
      </KerangkaAdmin>
    );
  }

  if (galat && !form.nama && !form.sekolah) {
    return (
      <KerangkaAdmin>
        <h1>Edit Mahasiswa</h1>
        <div className="edit-notfound">
          <p>{galat}</p>
          <Link
            to="/daftar-mahasiswa"
            className="tambah-btn tambah-btn-outline"
          >
            Kembali ke daftar
          </Link>
        </div>
      </KerangkaAdmin>
    );
  }

  return (
    <KerangkaAdmin>
      <h1>Edit Mahasiswa</h1>
      <p className="subtitle">
        Perbarui data asal sekolah mahasiswa kelas TI C.
      </p>

      <div className="tambah-card edit-form">
        {galat && <p className="tambah-error" style={{ marginBottom: 16 }}>{galat}</p>}

        <form onSubmit={handleSubmit} noValidate>
          <div className="tambah-field">
            <label htmlFor="nim">NIM</label>
            <input
              id="nim"
              type="text"
              className="tambah-input edit-readonly"
              value={nim}
              readOnly
              aria-describedby="nim-catatan"
            />
            <p id="nim-catatan" className="edit-note">
              NIM tidak bisa diubah. Hapus lalu tambahkan ulang jika NIM salah.
            </p>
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
              className="tambah-btn edit-btn-save"
              disabled={menyimpan}
            >
              <PencilIcon />
              {menyimpan ? "Menyimpan..." : "Simpan Perubahan"}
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
    </KerangkaAdmin>
  );
}

export default Edit;