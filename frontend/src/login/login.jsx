import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./login.css";
import { getDaftarMahasiswa } from "../Api.js";

// SEMENTARA: akun uji coba tanpa backend.
// Ganti dengan autentikasi ke backend sebelum dipakai sungguhan.
const AKUN_ADMIN = { username: "admin_tic", password: "admin12345" };

function Login() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  function handleLogin(e) {
    e.preventDefault();

    if (!username.trim() || !password) {
      setError("Username dan password harus diisi.");
      return;
    }

    if (
      username.trim() !== AKUN_ADMIN.username ||
      password !== AKUN_ADMIN.password
    ) {
      setError("Username atau password salah.");
      return;
    }

    setError("");
    navigate("/daftar-mahasiswa");
  }

  return (
    <main className="login-page">
      <Link to="/" className="login-back">
        ← Kembali ke beranda
      </Link>

      <section className="login-container">
        <div className="login-icon">
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="5" y="10" width="14" height="11" rx="2" />
            <path d="M8 10V7a4 4 0 0 1 8 0v3" />
            <path d="M12 14v3" />
          </svg>
        </div>

        <h1>Selamat datang, Admin.</h1>
        <p className="login-description">
          Masuk untuk mengelola data asal sekolah mahasiswa kelas TI C.
        </p>

        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label htmlFor="username">
              Username <span>*</span>
            </label>

            <div className="input-wrapper">
              <input
                id="username"
                type="text"
                placeholder="Masukkan username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                autoComplete="username"
                required
              />

              <span className="input-icon" aria-hidden="true">
                ♙
              </span>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="password">
              Password <span>*</span>
            </label>

            <div className="input-wrapper">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="Masukkan password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                required
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={
                  showPassword ? "Sembunyikan password" : "Lihat password"
                }
              >
                {showPassword ? "◉" : "◉̸"}
              </button>
            </div>
          </div>

          {error && <p className="login-error">{error}</p>}

          <button type="submit" className="login-button">
            <span>→</span> Masuk sebagai Admin
          </button>
        </form>

        <div className="login-footer">
          <p>Bukan admin?</p>
          <Link to="/data-mahasiswa">
            Lihat data mahasiswa tanpa login →
          </Link>
        </div>
      </section>
    </main>
  );
}

export default Login;