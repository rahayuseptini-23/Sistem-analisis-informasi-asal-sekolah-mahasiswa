
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./daftarmahasiswa.css";

// URL Backend
const API_URL = "https://monoxide-festival-pastor.ngrok-free.dev";

// ===== Ikon SVG =====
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

const PencilIcon = () => (
  <Icon>
    <path d="M12 20h9" />
    <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
  </Icon>
);

const TrashIcon = () => (
  <Icon>
    <path d="M3 6h18" />
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
    <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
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

// ===== Halaman Daftar Mahasiswa =====
function DaftarMahasiswa() {
  const [mahasiswa, setMahasiswa] = useState([]);
  const [memuat, setMemuat] = useState(true);
  const [galat, setGalat] = useState("");
  const [target, setTarget] = useState(null);

  // ===== Mengambil data mahasiswa dari backend =====
  useEffect(() => {
    let batal = false;

    async function muat() {
      try {
        setMemuat(true);
        setGalat("");

        const respons = await fetch(`${API_URL}/api/mahasiswa`, {
          headers: {
            "ngrok-skip-browser-warning": "true",
          },
        });

        const hasil = await respons.json();

        if (!respons.ok) {
          throw new Error(
            hasil.message ||
            hasil.error ||
            "Gagal mengambil data mahasiswa."
          );
        }

        console.log("Data mahasiswa dari backend:", hasil);

        if (!Array.isArray(hasil)) {
          throw new Error("Format data mahasiswa tidak sesuai.");
        }

        if (!batal) {
          const dataMahasiswa = hasil.map((m) => ({
            id: m.id,
            nim: String(m.nim ?? ""),
            nama: m.nama_mahasiswa ?? "",
            id_sekolah: m.id_sekolah,
            sekolah: m.nama_sekolah ?? "-",
            jenis_sekolah: m.jenis_sekolah ?? "",
            kabupaten: m.kabupaten ?? "",
          }));

          setMahasiswa(dataMahasiswa);
        }
      } catch (err) {
        console.error("Error mengambil mahasiswa:", err);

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
  }, []);

  // ===== Menghapus mahasiswa =====
  const hapus = async () => {
    if (!target) return;

    try {
      const respons = await fetch(
        `${API_URL}/api/mahasiswa/${target.id}`,
        {
          method: "DELETE",
          headers: {
            "ngrok-skip-browser-warning": "true",
          },
        }
      );

      const hasil = await respons.json().catch(() => ({}));

      if (!respons.ok) {
        throw new Error(
          hasil.message ||
          hasil.error ||
          "Gagal menghapus mahasiswa."
        );
      }

      setMahasiswa((daftar) =>
        daftar.filter((m) => m.id !== target.id)
      );

      setGalat("");
      setTarget(null);
    } catch (err) {
      console.error("Error menghapus mahasiswa:", err);
      setGalat(err.message);
      setTarget(null);
    }
  };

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

          <Link
            to="/daftar-mahasiswa"
            className="side-link active"
          >
            <UsersIcon />
            Daftar Mahasiswa
          </Link>

          <Link
            to="/tambah-mahasiswa"
            className="side-link"
          >
            <UserPlusIcon />
            Tambah Mahasiswa
          </Link>

          <Link
            to="/"
            className="side-link side-logout"
          >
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
            <strong>Daftar mahasiswa</strong>
          </div>

          <div className="topbar-info">
            <span className="badge">Kelas TI C</span>
            <span className="year">
              Tahun akademik 2026/2027
            </span>
          </div>

        </header>

        <main className="content">

          <h1>Daftar Mahasiswa</h1>

          <p className="subtitle">
            Kelola data asal sekolah mahasiswa kelas TI C.
          </p>

          <div className="table-wrap">

            <table className="table">

              <thead>
                <tr>
                  <th>No.</th>
                  <th>NIM</th>
                  <th>Nama</th>
                  <th>Asal Sekolah</th>
                  <th>Aksi</th>
                </tr>
              </thead>

              <tbody>

                {mahasiswa.map((m, i) => (
                  <tr key={m.id}>
                    <td className="muted">
                      {String(i + 1).padStart(2, "0")}
                    </td>

                    <td className="muted">
                      {m.nim}
                    </td>

                    <td className="nama">
                      {m.nama}
                    </td>

                    <td className="sekolah">
                      {m.sekolah}
                    </td>

                    <td>
                      <div className="aksi">

                        <Link
                          to={`/edit-mahasiswa/${m.id}`}
                          className="aksi-btn aksi-edit"
                        >
                          <PencilIcon />
                          Edit
                        </Link>

                        <button
                          type="button"
                          className="aksi-btn aksi-hapus"
                          onClick={() => setTarget(m)}
                        >
                          <TrashIcon />
                          Hapus
                        </button>

                      </div>
                    </td>
                  </tr>
                ))}

                {memuat && (
                  <tr>
                    <td colSpan="5" className="kosong">
                      Memuat data...
                    </td>
                  </tr>
                )}

                {!memuat && galat && (
                  <tr>
                    <td colSpan="5" className="kosong">
                      {galat}
                    </td>
                  </tr>
                )}

                {!memuat && !galat && mahasiswa.length === 0 && (
                  <tr>
                    <td colSpan="5" className="kosong">
                      Belum ada data mahasiswa. Tambahkan lewat menu Tambah Mahasiswa.
                    </td>
                  </tr>
                )}

              </tbody>
            </table>

          </div>
        </main>
      </div>

      {/* ===== DIALOG KONFIRMASI HAPUS ===== */}
      {target && (
        <div
          className="overlay"
          onClick={() => setTarget(null)}
          role="presentation"
        >
          <div
            className="dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="judul-hapus"
            onClick={(e) => e.stopPropagation()}
          >

            <h2 id="judul-hapus">
              Hapus mahasiswa?
            </h2>

            <p>
              Data <strong>{target.nama}</strong> ({target.nim}) akan dihapus
              dari daftar.
            </p>

            <div className="dialog-actions">

              <button
                type="button"
                className="btn btn-outline"
                onClick={() => setTarget(null)}
              >
                Batal
              </button>

              <button
                type="button"
                className="btn btn-danger"
                onClick={hapus}
              >
                Hapus
              </button>

            </div>
          </div>
        </div>
      )}

    </div>
  );
}

export default DaftarMahasiswa;
