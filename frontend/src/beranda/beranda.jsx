import React from "react";
import {Link} from 'react-router-dom';
import "./beranda.css";
import {getBeranda} from '../Api.js';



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

const ArrowIcon = () => (
  <Icon>
    <path d="M5 12h14" />
    <path d="m12 5 7 7-7 7" />
  </Icon>
);

const ShieldIcon = () => (
  <Icon>
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
    <circle cx="12" cy="10" r="2" />
    <path d="M8.5 16a4 4 0 0 1 7 0" />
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

/* ===== Halaman Beranda ===== */
function Beranda() {
  return (
    <div className="page">
      <main className="portal">
        {/* NAVBAR */}
        <nav className="navbar">
          <Link to="/" className="brand">
            <div className="brand-icon">
              <CapIcon />
            </div>
            <div>
              <h2>Ruang TI C</h2>
              <p>Portal asal sekolah mahasiswa</p>
            </div>
          </Link>

          <div className="nav-menu">
            <Link to="/" className="active">
              Beranda
            </Link>
            <Link to="/data-mahasiswa">Data mahasiswa</Link>
            <Link to="/login-admin" className="nav-login">
              <LoginIcon />
              Login Admin
            </Link>
          </div>
        </nav>

        {/* HERO */}
        <section className="hero">
          <div className="hero-title">
            <h1>
              Kenali asal sekolah
              <br />
              mahasiswa TI C.
            </h1>
          </div>

          <div className="action-cards">
            <div className="action-card">
              <div className="card-icon">
                <ShieldIcon />
              </div>

              <div className="card-content">
                <h3>Untuk admin</h3>
                <p>Kelola, tambah, dan perbarui data mahasiswa.</p>
              </div>

              <Link to="/login-admin" className="button button-primary">
                <ArrowIcon />
                Login Admin
              </Link>
            </div>

            <div className="action-card">
              <div className="card-icon">
                <UsersIcon />
              </div>

              <div className="card-content">
                <h3>Untuk mahasiswa</h3>
                <p>Jelajahi data asal sekolah tanpa perlu login.</p>
              </div>

              <Link to="/data-mahasiswa" className="button button-outline">
                <ArrowIcon />
                Lihat Data Mahasiswa
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Beranda;