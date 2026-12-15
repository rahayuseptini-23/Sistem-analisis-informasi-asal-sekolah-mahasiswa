import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getDaftarMahasiswa } from "../Api.js";
import "./datamahasiswa.css";

const PER_HALAMAN = 8;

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

const LoginIcon = () => (
  <Icon>
    <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
    <path d="m10 17 5-5-5-5" />
    <path d="M15 12H3" />
  </Icon>
);

const InfoIcon = () => (
  <Icon>
    <circle cx="12" cy="12" r="10" />
    <path d="M12 16v-4" />
    <path d="M12 8h.01" />
  </Icon>
);

const ChevronLeftIcon = () => (
  <Icon>
    <path d="m15 18-6-6 6-6" />
  </Icon>
);

const ChevronRightIcon = () => (
  <Icon>
    <path d="m9 18 6-6-6-6" />
  </Icon>
);

/* ===== Merapikan data mahasiswa dari backend ===== */
function rapikan(hasil) {
  const mentah = Array.isArray(hasil)
    ? hasil
    : hasil?.data?.data ?? hasil?.data ?? [];

  if (!Array.isArray(mentah)) return [];

  return mentah.map((m) => ({
    id: m.id,
    nim: String(m.nim ?? m.NIM ?? ""),
    nama: m.nama_mahasiswa ?? m.nama ?? m.name ?? "",
    sekolah:
      (m.asal_sekolah?.nama_sekolah ??
        m.sekolah?.nama_sekolah ??
        m.nama_sekolah ??
        m.asal_sekolah ??
        m.sekolah) ||
      "-",
    kabupaten:
      (m.asal_sekolah?.kabupaten ??
        m.sekolah?.kabupaten ??
        m.kabupaten) ||
      "-",
  }));
}

/* ===== Halaman Daftar Mahasiswa Publik ===== */
function DataMahasiswa() {
  const [mahasiswa, setMahasiswa] = useState([]);
  const [memuat, setMemuat] = useState(true);
  const [galat, setGalat] = useState("");
  const [halaman, setHalaman] = useState(1);
  const [hitungMuat, setHitungMuat] = useState(0);

  useEffect(() => {
    let batal = false;

    async function muat() {
      try {
        setMemuat(true);
        setGalat("");

        const hasil = await getDaftarMahasiswa();
        if (!batal) {
          setMahasiswa(rapikan(hasil));
          setHalaman(1);
        }
      } catch (err) {
        console.error("Error memuat data mahasiswa publik:", err);
        if (!batal) {
          setGalat("Data mahasiswa gagal dimuat: " + err.message);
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
  }, [hitungMuat]);

  const totalData = mahasiswa.length;
  const totalHalaman = Math.max(1, Math.ceil(totalData / PER_HALAMAN));
  const halamanAktif = Math.min(halaman, totalHalaman);
  const indeksAwal = (halamanAktif - 1) * PER_HALAMAN;
  const dataTampil = mahasiswa.slice(indeksAwal, indeksAwal + PER_HALAMAN);

  const nomorAwal = totalData === 0 ? 0 : indeksAwal + 1;
  const nomorAkhir = Math.min(indeksAwal + PER_HALAMAN, totalData);

  return (
    <div className="publik-page">
      {/* NAVBAR */}
      <nav className="publik-navbar">
        <Link to="/" className="publik-brand">
          <div className="publik-brand-icon">
            <CapIcon />
          </div>
          <div>
            <h2>Ruang TI C</h2>
            <p>Portal asal sekolah mahasiswa</p>
          </div>
        </Link>

        <div className="publik-nav-menu">
          <Link to="/" className="publik-nav-link">
            Beranda
          </Link>
          <Link to="/data-mahasiswa" className="publik-nav-link active">
            Data mahasiswa
          </Link>
          <Link to="/login-admin" className="publik-nav-login">
            <LoginIcon />
            Login Admin
          </Link>
        </div>
      </nav>

      {/* KONTEN UTAMA */}
      <main className="publik-content">
        <div className="publik-header">
          <h1>Asal Sekolah Mahasiswa</h1>
          <p className="publik-subtitle">
            Daftar asal sekolah mahasiswa kelas TI C.
          </p>
        </div>

        {/* BANNER INFO TANPA LOGIN */}
        <div className="publik-banner">
          <div className="publik-banner-left">
            <InfoIcon />
            <span>
              Data dapat dilihat tanpa login. Pengubahan data hanya dilakukan
              oleh admin kelas.
            </span>
          </div>
          <span className="publik-banner-tag">TI C · Angkatan 2024</span>
        </div>

        {/* KARTU TABEL */}
        <div className="publik-card">
          <div className="publik-table-scroll">
            <table className="publik-table">
              <thead>
                <tr>
                  <th>No.</th>
                  <th>NIM</th>
                  <th>Nama</th>
                  <th>Asal Sekolah</th>
                  <th>Kabupaten</th>
                </tr>
              </thead>

              <tbody>
                {!memuat &&
                  !galat &&
                  dataTampil.map((m, i) => (
                    <tr key={m.id ?? m.nim}>
                      <td className="publik-muted">
                        {String(indeksAwal + i + 1).padStart(2, "0")}
                      </td>
                      <td className="publik-muted">{m.nim}</td>
                      <td className="publik-nama">{m.nama}</td>
                      <td className="publik-sekolah">{m.sekolah}</td>
                      <td className="publik-sekolah">{m.kabupaten}</td>
                    </tr>
                  ))}

                {memuat && (
                  <tr>
                    <td colSpan="5" className="publik-kosong">
                      Memuat data...
                    </td>
                  </tr>
                )}

                {!memuat && galat && (
                  <tr>
                    <td colSpan="5" className="publik-kosong">
                      <span>{galat}</span>
                      <button
                        type="button"
                        className="publik-retry-btn"
                        onClick={() => setHitungMuat((n) => n + 1)}
                      >
                        Coba lagi
                      </button>
                    </td>
                  </tr>
                )}

                {!memuat && !galat && totalData === 0 && (
                  <tr>
                    <td colSpan="5" className="publik-kosong">
                      Belum ada data mahasiswa yang ditampilkan.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* FOOTER PAGINASI */}
          <div className="publik-footer">
            <span className="publik-info-jumlah">
              {totalData > 0
                ? `Menampilkan ${nomorAwal}–${nomorAkhir} dari ${totalData} mahasiswa`
                : "Menampilkan 0 mahasiswa"}
            </span>

            <div className="publik-pagination">
              <button
                type="button"
                className="publik-page-btn"
                onClick={() => setHalaman((p) => Math.max(1, p - 1))}
                disabled={halamanAktif <= 1}
                aria-label="Halaman sebelumnya"
              >
                <ChevronLeftIcon />
              </button>

              {Array.from({ length: totalHalaman }, (_, idx) => idx + 1).map(
                (noHal) => (
                  <button
                    key={noHal}
                    type="button"
                    className={`publik-page-btn ${
                      noHal === halamanAktif ? "active" : ""
                    }`}
                    onClick={() => setHalaman(noHal)}
                  >
                    {noHal}
                  </button>
                )
              )}

              <button
                type="button"
                className="publik-page-btn"
                onClick={() =>
                  setHalaman((p) => Math.min(totalHalaman, p + 1))
                }
                disabled={halamanAktif >= totalHalaman}
                aria-label="Halaman berikutnya"
              >
                <ChevronRightIcon />
              </button>
            </div>
          </div>
        </div>

        <div className="publik-divider" />
      </main>
    </div>
  );
}

export default DataMahasiswa;
