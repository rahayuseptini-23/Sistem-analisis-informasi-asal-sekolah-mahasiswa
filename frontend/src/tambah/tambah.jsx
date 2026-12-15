import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  getAsalSekolah,
  tambahAsalSekolah,
  tambahMahasiswa,
} from "../Api.js";
import "../daftarmahasiswa/daftarmahasiswa.css";
import "./tambah.css";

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
    <path d="M20 6 9 17l-5-5" />
  </Icon>
);

/* ===== Halaman Tambah Mahasiswa ===== */
function Tambah() {
  const [daftarSekolah, setDaftarSekolah] = useState([]);
  const [memuatSekolah, setMemuatSekolah] = useState(true);

  const [form, setForm] = useState({
    nim: "",
    nama: "",
    id_sekolah: "",
    nama_sekolah_baru: "",
    jenis_sekolah_baru: "SMA",
    kabupaten_baru: "",
  });

  const [errors, setErrors] = useState({});
  const [galat, setGalat] = useState("");
  const [sukses, setSukses] = useState("");
  const [menyimpan, setMenyimpan] = useState(false);

  // Mengambil daftar asal sekolah untuk dropdown
  useEffect(() => {
    let batal = false;

    async function muatSekolah() {
      try {
        setMemuatSekolah(true);
        const hasil = await getAsalSekolah();

        if (!batal && Array.isArray(hasil)) {
          // Saring duplikat nama + jenis + kabupaten agar dropdown rapi
          const unik = [];
          const kunciTerpakai = new Set();
          for (const s of hasil) {
            const kunci = `${(s.nama_sekolah || "").trim().toLowerCase()}|${(s.jenis_sekolah || "").trim().toLowerCase()}|${(s.kabupaten || "").trim().toLowerCase()}`;
            if (!kunciTerpakai.has(kunci)) {
              kunciTerpakai.add(kunci);
              unik.push(s);
            }
          }
          setDaftarSekolah(unik);
        }
      } catch (err) {
        console.error("Gagal memuat daftar sekolah:", err);
      } finally {
        if (!batal) {
          setMemuatSekolah(false);
        }
      }
    }

    muatSekolah();
    return () => {
      batal = true;
    };
  }, []);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((lama) => ({ ...lama, [name]: value }));
    setErrors((lama) => ({ ...lama, [name]: "" }));
    setGalat("");
    setSukses("");
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const pesanError = {};
    if (!form.nim.trim()) {
      pesanError.nim = "NIM harus diisi.";
    }
    if (!form.nama.trim()) {
      pesanError.nama = "Nama lengkap harus diisi.";
    }
    if (!form.id_sekolah) {
      pesanError.id_sekolah = "Pilih asal sekolah terlebih dahulu.";
    } else if (form.id_sekolah === "__baru__") {
      if (!form.nama_sekolah_baru.trim()) {
        pesanError.nama_sekolah_baru = "Nama sekolah baru harus diisi.";
      }
      if (!form.kabupaten_baru.trim()) {
        pesanError.kabupaten_baru = "Kabupaten/kota asal sekolah harus diisi.";
      }
    }

    setErrors(pesanError);
    if (Object.keys(pesanError).length > 0) return;

    try {
      setMenyimpan(true);
      setGalat("");
      setSukses("");

      let idSekolahFinal = form.id_sekolah;

      // Jika admin memilih tambah sekolah baru, simpan dulu ke /api/asal-sekolah
      if (form.id_sekolah === "__baru__") {
        const hasilSekolah = await tambahAsalSekolah({
          nama_sekolah: form.nama_sekolah_baru.trim(),
          jenis_sekolah: form.jenis_sekolah_baru,
          kabupaten: form.kabupaten_baru.trim(),
        });

        if (!hasilSekolah?.data?.id) {
          throw new Error("Gagal menyimpan data asal sekolah baru.");
        }

        idSekolahFinal = hasilSekolah.data.id;
        setDaftarSekolah((lama) => [...lama, hasilSekolah.data]);
      }

      // Simpan data mahasiswa ke /api/mahasiswa
      await tambahMahasiswa({
        nim: form.nim.trim(),
        nama_mahasiswa: form.nama.trim(),
        id_sekolah: Number(idSekolahFinal),
      });

      setSukses(`Data mahasiswa ${form.nama.trim()} berhasil ditambahkan.`);
      setForm({
        nim: "",
        nama: "",
        id_sekolah: "",
        nama_sekolah_baru: "",
        jenis_sekolah_baru: "SMA",
        kabupaten_baru: "",
      });
    } catch (err) {
      console.error("Error menambah mahasiswa:", err);
      setGalat(err.message || "Data mahasiswa gagal disimpan.");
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
            Tambahkan data asal sekolah mahasiswa baru kelas TI C.
          </p>

          <div className="tambah-card">
            {sukses && (
              <div className="tambah-success" role="status">
                <CheckIcon />
                <span>{sukses}</span>
              </div>
            )}

            {galat && (
              <p className="tambah-error" style={{ marginBottom: 16 }}>
                {galat}
              </p>
            )}

            <form onSubmit={handleSubmit} noValidate>
              <div className="tambah-field">
                <label htmlFor="nim">
                  NIM <span>*</span>
                </label>
                <input
                  id="nim"
                  name="nim"
                  type="text"
                  placeholder="Contoh: 2401010"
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
                <label htmlFor="id_sekolah">
                  Asal sekolah <span>*</span>
                </label>
                <select
                  id="id_sekolah"
                  name="id_sekolah"
                  className={`tambah-input ${errors.id_sekolah ? "invalid" : ""}`}
                  value={form.id_sekolah}
                  onChange={handleChange}
                >
                  <option value="">
                    {memuatSekolah
                      ? "Memuat daftar sekolah..."
                      : "-- Pilih asal sekolah --"}
                  </option>
                  {daftarSekolah.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.nama_sekolah}
                      {s.kabupaten ? ` (${s.kabupaten})` : ""}
                    </option>
                  ))}
                  <option value="__baru__">+ Tambah sekolah baru...</option>
                </select>
                {errors.id_sekolah && (
                  <p className="tambah-error">{errors.id_sekolah}</p>
                )}
              </div>

              {form.id_sekolah === "__baru__" && (
                <>
                  <div className="tambah-field">
                    <label htmlFor="nama_sekolah_baru">
                      Nama sekolah baru <span>*</span>
                    </label>
                    <input
                      id="nama_sekolah_baru"
                      name="nama_sekolah_baru"
                      type="text"
                      placeholder="Contoh: SMA Negeri 1 Magelang"
                      className={`tambah-input ${
                        errors.nama_sekolah_baru ? "invalid" : ""
                      }`}
                      value={form.nama_sekolah_baru}
                      onChange={handleChange}
                      autoComplete="off"
                    />
                    {errors.nama_sekolah_baru && (
                      <p className="tambah-error">{errors.nama_sekolah_baru}</p>
                    )}
                  </div>

                  <div className="tambah-field">
                    <label htmlFor="jenis_sekolah_baru">
                      Jenis sekolah <span>*</span>
                    </label>
                    <select
                      id="jenis_sekolah_baru"
                      name="jenis_sekolah_baru"
                      className="tambah-input"
                      value={form.jenis_sekolah_baru}
                      onChange={handleChange}
                    >
                      <option value="SMA">SMA</option>
                      <option value="SMK">SMK</option>
                      <option value="MA">MA</option>
                    </select>
                  </div>

                  <div className="tambah-field">
                    <label htmlFor="kabupaten_baru">
                      Kabupaten / Kota <span>*</span>
                    </label>
                    <input
                      id="kabupaten_baru"
                      name="kabupaten_baru"
                      type="text"
                      placeholder="Contoh: Magelang"
                      className={`tambah-input ${
                        errors.kabupaten_baru ? "invalid" : ""
                      }`}
                      value={form.kabupaten_baru}
                      onChange={handleChange}
                      autoComplete="off"
                    />
                    {errors.kabupaten_baru && (
                      <p className="tambah-error">{errors.kabupaten_baru}</p>
                    )}
                  </div>
                </>
              )}

              <div className="tambah-actions">
                <button
                  type="submit"
                  className="tambah-btn tambah-btn-primary"
                  disabled={menyimpan}
                >
                  <UserPlusIcon />
                  {menyimpan ? "Menyimpan..." : "Simpan Mahasiswa"}
                </button>

                <Link
                  to="/daftar-mahasiswa"
                  className="tambah-btn tambah-btn-outline"
                >
                  Kembali ke Daftar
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
