---
title: API Overview
---

# API Overview

## 1. Pengertian API

API (Application Programming Interface) digunakan sebagai penghubung antara frontend dan backend pada Sistem Informasi Data Asal Sekolah Mahasiswa.

API membantu frontend mengirim permintaan dan menerima data dari backend.

## 2. Daftar Endpoint API

Berikut merupakan rancangan endpoint API yang digunakan dalam sistem.

| Method | Endpoint | Fungsi |
|---|---|---|
| POST | /api/auth/login | Login admin |
| GET | /api/list/ | Melihat daftar data |
| GET | /api/list/id | Melihat detail data |

## 3. Penjelasan Endpoint

### A. Login Admin

- Method: POST
- Endpoint: `/api/auth/login`
- Fungsi: Digunakan admin untuk masuk ke dalam sistem.

### B. Melihat Daftar Data

- Method: GET
- Endpoint: `/api/list/`
- Fungsi: Menampilkan daftar data mahasiswa dan asal sekolah.

### C. Melihat Detail Data

- Method: GET
- Endpoint: `/api/list/id`
- Fungsi: Menampilkan detail data berdasarkan ID.

## 4. Kesimpulan

API digunakan untuk menghubungkan frontend dengan backend sehingga proses login admin dan penampilan data mahasiswa dapat berjalan sesuai kebutuhan sistem.
