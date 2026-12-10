import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  getAsalSekolah,
  getDetailMahasiswa,
  tambahAsalSekolah,
  updateMahasiswa,
} from "../Api.js";
import "../daftarmahasiswa/daftarmahasiswa.css";
import "../tambah/tambah.css";
import "./edit.css";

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

/* ===== Halaman Edit Mahasiswa ===== */
function Edit() {
  const { nim: paramIdOrNim } = useParams();
  const navigate = useNavigate();

  const [daftarSekolah, setDaftarSekolah] = useState([]);
  const [idMahasiswa, setIdMahasiswa] = useState(null);
  const [form, setForm] = useState({
    nim: "",
    nama: "",
    nama_sekolah: "",
    jenis_sekolah: "SMA",
    kabupaten: "",
  });

  const [errors, setErrors] = useState({});
  const [memuat, setMemuat] = useState(true);
  const [galat, setGalat] = useState("");
  const [menyimpan, setMenyimpan] = useState(false);

  useEffect(() => {
    let batal = false;

    async function muat() {
      try {
        setMemuat(true);
        setGalat("");

        const [detail, sekolahList] = await Promise.all([
          getDetailMahasiswa(paramIdOrNim),
          getAsalSekolah().catch(() => []),
        ]);

        if (batal) return;

        if (Array.isArray(sekolahList)) {
          setDaftarSekolah(sekolahList);
        }

        const jenisAwal = (detail.jenis_sekolah || "SMA").trim().toUpperCase();

        setIdMahasiswa(detail.id);
        setForm({
          nim: String(detail.nim ?? ""),
          nama: detail.nama_mahasiswa ?? detail.nama ?? "",
          nama_sekolah: detail.nama_sekolah ?? "",
          jenis_sekolah: ["SMA", "SMK", "MA"].includes(jenisAwal)
            ? jenisAwal
            : "SMA",
          kabupaten: detail.kabupaten ?? "",
        });
      } catch (err) {
        console.error("Error memuat detail mahasiswa:", err);
        if (!batal) {
          setGalat("Data mahasiswa tidak ditemukan atau gagal dimuat.");
        }
      } finally {
        if (!batal) {
          setMemuat(false);
        }
      }
    }

    muat();
    return () => {
      batal = true;
    };
  }, [paramIdOrNim]);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((lama) => ({ ...lama, [name]: value }));
    setErrors((lama) => ({ ...lama, [name]: "" }));
    setGalat("");
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const pesanError = {};
    if (!form.nama.trim()) {
      pesanError.nama = "Nama lengkap harus diisi.";
    }
    if (!form.nama_sekolah.trim()) {
      pesanError.nama_sekolah = "Asal sekolah harus diisi.";
    }
    if (!form.jenis_sekolah) {
      pesanError.jenis_sekolah = "Jenis sekolah harus dipilih.";
    }
    if (!form.kabupaten.trim()) {
      pesanError.kabupaten = "Kabupaten/kota asal sekolah harus diisi.";
    }

    setErrors(pesanError);
    if (Object.keys(pesanError).length > 0) return;

    try {
      setMenyimpan(true);
      setGalat("");

      const namaSekolahInput = form.nama_sekolah.trim();
      const jenisSekolahInput = form.jenis_sekolah.trim();
      const kabupatenInput = form.kabupaten.trim();

      // Cek apakah kombinasi nama + jenis + kabupaten sudah ada di tabel asal_sekolah
      const sekolahCocok = daftarSekolah.find(
        (s) =>
          (s.nama_sekolah || "").trim().toLowerCase() ===
            namaSekolahInput.toLowerCase() &&
          (s.jenis_sekolah || "").trim().toLowerCase() ===
            jenisSekolahInput.toLowerCase() &&
          (s.kabupaten || "").trim().toLowerCase() ===
            kabupatenInput.toLowerCase()
      );

      let idSekolahFinal = sekolahCocok?.id;

      // Jika belum ada (misal jenis sekolah atau nama sekolah diubah), buat data sekolah baru
      if (!idSekolahFinal) {
        const hasilSekolah = await tambahAsalSekolah({
          nama_sekolah: namaSekolahInput,
          jenis_sekolah: jenisSekolahInput,
          kabupaten: kabupatenInput,
        });

        if (!hasilSekolah?.data?.id) {
          throw new Error("Gagal menyimpan perubahan data asal sekolah.");
        }
        idSekolahFinal = hasilSekolah.data.id;
      }

      await updateMahasiswa(idMahasiswa, {
        nim: form.nim.trim(),
        nama_mahasiswa: form.nama.trim(),
        id_sekolah: Number(idSekolahFinal),
      });

      navigate("/daftar-mahasiswa");
    } catch (err) {
      console.error("Error menyimpan perubahan:", err);
      setGalat(err.message || "Perubahan gagal disimpan. Coba lagi.");
    } finally {
      setMenyimpan(false);
    }
  }

  // Daftar nama sekolah unik untuk saran autocomplete
  const namaSekolahUnik = Array.from(
    new Set(
      daftarSekolah
        .map((s) => (s.nama_sekolah || "").trim())
        .filter(Boolean)
    )
  );

  if (memuat) {
    return (
      <KerangkaAdmin>
        <h1>Edit Mahasiswa</h1>
        <p className="subtitle">Memuat data...</p>
      </KerangkaAdmin>
    );
  }

  if (galat && !idMahasiswa) {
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
        {galat && (
          <p className="tambah-error" style={{ marginBottom: 16 }}>
            {galat}
          </p>
        )}

        <form onSubmit={handleSubmit} noValidate>
          <div className="tambah-field">
            <label htmlFor="nim">NIM</label>
            <input
              id="nim"
              type="text"
              className="tambah-input edit-readonly"
              value={form.nim}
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
            <label htmlFor="nama_sekolah">
              Asal sekolah <span>*</span>
            </label>
            <input
              id="nama_sekolah"
              name="nama_sekolah"
              type="text"
              list="opsi-nama-sekolah"
              placeholder="Contoh: SMA Harapan Bangsa"
              className={`tambah-input ${
                errors.nama_sekolah ? "invalid" : ""
              }`}
              value={form.nama_sekolah}
              onChange={handleChange}
              autoComplete="off"
            />
            <datalist id="opsi-nama-sekolah">
              {namaSekolahUnik.map((nama) => (
                <option key={nama} value={nama} />
              ))}
            </datalist>
            {errors.nama_sekolah && (
              <p className="tambah-error">{errors.nama_sekolah}</p>
            )}
          </div>

          <div className="tambah-field">
            <label htmlFor="jenis_sekolah">
              Jenis sekolah <span>*</span>
            </label>
            <select
              id="jenis_sekolah"
              name="jenis_sekolah"
              className={`tambah-input ${
                errors.jenis_sekolah ? "invalid" : ""
              }`}
              value={form.jenis_sekolah}
              onChange={handleChange}
            >
              <option value="SMA">SMA</option>
              <option value="SMK">SMK</option>
              <option value="MA">MA</option>
            </select>
            {errors.jenis_sekolah && (
              <p className="tambah-error">{errors.jenis_sekolah}</p>
            )}
          </div>

          <div className="tambah-field">
            <label htmlFor="kabupaten">
              Kabupaten / Kota <span>*</span>
            </label>
            <input
              id="kabupaten"
              name="kabupaten"
              type="text"
              placeholder="Contoh: Magelang"
              className={`tambah-input ${errors.kabupaten ? "invalid" : ""}`}
              value={form.kabupaten}
              onChange={handleChange}
              autoComplete="off"
            />
            {errors.kabupaten && (
              <p className="tambah-error">{errors.kabupaten}</p>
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
