---
title: Diagram Use Case
---

# Diagram Use Case

## Deskripsi

Diagram Use Case menggambarkan hubungan antara pengguna dengan fitur yang tersedia pada Sistem Informasi Data Asal Sekolah Mahasiswa.

Sistem ini memiliki dua aktor, yaitu Admin dan Mahasiswa. Masing-masing memiliki hak akses yang berbeda.

## 1. Admin

Admin merupakan pengguna yang bertugas mengelola data dalam sistem.

Hak akses Admin meliputi:

- Login ke sistem.
- Melihat dashboard.
- Melihat data mahasiswa.
- Menambahkan data mahasiswa.
- Mengubah data mahasiswa.
- Menghapus data mahasiswa.
- Mengelola data asal sekolah.
- Logout dari sistem.

## 2. Mahasiswa

Mahasiswa merupakan pengguna yang dapat melihat informasi yang tersedia dalam sistem.

Hak akses Mahasiswa meliputi:

- Membuka dashboard.
- Melihat daftar data mahasiswa.
- Melihat informasi data dirinya.
- Melihat informasi asal sekolah.
- Logout dari sistem.

## 3. Tabel Hak Akses Pengguna

| Fitur | Admin | Mahasiswa |
|---|---|---|
| Login | Ya | Tidak |
| Dashboard | Ya | Ya |
| Melihat data mahasiswa | Ya | Ya |
| Menambah data | Ya | Tidak |
| Mengubah data | Ya | Tidak |
| Menghapus data | Ya | Tidak |
| Mengelola data sekolah | Ya | Tidak |
| Logout | Ya | Ya |

## 4. Alur Use Case Admin

1. Admin membuka sistem.
2. Admin melakukan login.
3. Sistem menampilkan dashboard.
4. Admin memilih menu pengelolaan data mahasiswa.
5. Admin dapat menambah, mengubah, atau menghapus data.
6. Data disimpan ke database.
7. Admin melakukan logout.

## 5. Alur Use Case Mahasiswa

1. Mahasiswa membuka sistem.
2. Sistem menampilkan dashboard.
3. Mahasiswa memilih menu daftar data mahasiswa.
4. Sistem menampilkan informasi mahasiswa dan asal sekolah.
5. Mahasiswa dapat melihat informasi yang tersedia.
6. Mahasiswa keluar dari sistem.

## 6. Kesimpulan

Sistem Informasi Data Asal Sekolah Mahasiswa memiliki dua jenis pengguna dengan hak akses yang berbeda. Admin bertugas mengelola data, sedangkan mahasiswa hanya dapat melihat informasi yang tersedia dalam sistem.
