
import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import './index.css';

function Home() {
  return (
    <Layout
      title="Beranda"
      description="Sistem Informasi Asal Sekolah Mahasiswa"
    >
      <main>
        <section className="pink-hero">
          <div className="pink-content">
            <span className="pink-label">
              DOKUMENTASI PROYEK KELOMPOK
            </span>

            <h1>
              Sistem Informasi
              <br />
              Asal Sekolah Mahasiswa
            </h1>

            <p>
              Platform dokumentasi untuk mengenal,
              mengelola, dan menyajikan informasi
              asal sekolah mahasiswa secara terstruktur.
            </p>

            <Link
              className="pink-button"
              to="/docs/intro"
            >
              Mulai Dokumentasi →
            </Link>
          </div>
        </section>

        <section className="pink-info">
          <div className="pink-heading">
            <h2>Selamat Datang!</h2>
            <p>
              Temukan informasi dan dokumentasi
              mengenai sistem yang kami kembangkan.
            </p>
          </div>

          <div className="pink-cards">
            <div className="pink-card">
              <div className="pink-icon">📖</div>
              <h3>Pendahuluan</h3>
              <p>
                Mengenal latar belakang dan gambaran
                umum sistem informasi.
              </p>
              <Link to="/docs/intro">
                Baca selengkapnya →
              </Link>
            </div>

            <div className="pink-card">
              <div className="pink-icon">🎯</div>
              <h3>Tujuan Sistem</h3>
              <p>
                Mengetahui tujuan dan manfaat
                pengembangan sistem.
              </p>
              <Link to="/docs/intro">
                Pelajari lebih lanjut →
              </Link>
            </div>

            <div className="pink-card">
              <div className="pink-icon">💻</div>
              <h3>Dokumentasi</h3>
              <p>
                Melihat informasi proses dan
                pengembangan proyek.
              </p>
              <Link to="/docs/intro">
                Lihat dokumentasi →
              </Link>
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}

export default Home;
