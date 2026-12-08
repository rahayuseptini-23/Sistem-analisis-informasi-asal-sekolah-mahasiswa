
---
title: Database Design
---

# Database Design

## 1. Deskripsi

Database Design merupakan rancangan penyimpanan data yang digunakan pada Sistem Informasi Data Asal Sekolah Mahasiswa.

Database ini digunakan untuk menyimpan informasi admin, data asal sekolah, dan data mahasiswa agar dapat dikelola secara terstruktur.

## 2. Rancangan Tabel Database

### A. Tabel USER ADMIN

Tabel USER ADMIN digunakan untuk menyimpan informasi akun admin yang digunakan untuk login ke sistem.

| Field | Keterangan |
|---|---|
| id | Identitas admin |
| username | Nama pengguna admin |
| password | Kata sandi admin |

### B. Tabel ASAL_SEKOLAH

Tabel ASAL_SEKOLAH digunakan untuk menyimpan informasi sekolah asal mahasiswa.

| Field | Keterangan |
|---|---|
| id | Identitas sekolah |
| nama_sekolah | Nama sekolah |
| jenis_sekolah | Jenis sekolah |
| kabupaten | Kabupaten asal sekolah |

### C. Tabel MAHASISWA

Tabel MAHASISWA digunakan untuk menyimpan informasi mahasiswa.

| Field | Keterangan |
|---|---|
| id | Identitas mahasiswa |
| nim | Nomor Induk Mahasiswa |
| nama_mahasiswa | Nama mahasiswa |
| id_sekolah | Identitas sekolah asal mahasiswa |

## 3. Relasi Antar Tabel

Tabel MAHASISWA memiliki field id_sekolah yang digunakan untuk menghubungkan data mahasiswa dengan tabel ASAL_SEKOLAH.

Dengan adanya relasi tersebut, informasi mahasiswa dapat ditampilkan bersama informasi sekolah asalnya.

## 4. Kesimpulan

Rancangan database terdiri dari tiga tabel utama, yaitu USER ADMIN, ASAL_SEKOLAH, dan MAHASISWA. Ketiga tabel tersebut digunakan untuk mendukung proses login admin serta pengelolaan dan penyajian data asal sekolah mahasiswa.
