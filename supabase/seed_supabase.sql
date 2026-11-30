-- Seed data dari Supabase (backendProject)

INSERT INTO public.asal_sekolah (id, nama_sekolah, jenis_sekolah, kabupaten)
VALUES
  (1, 'SMA Harapan Bangsa', 'SMA', 'Magelang'),
  (2, 'SMK Teknologi Nusantara', 'SMK', 'Magelang'),
  (3, 'SMA Harapan Bangsa', 'SMA', 'Magelang'),
  (4, 'SMK Teknologi Nusantara', 'SMK', 'Magelang'),
  (5, 'SMK Negeri 1 Grabag', 'SMK', 'Magelang'),
  (8, 'SMA Negeri 3 Magelang', 'SMA', 'Magelang'),
  (13, 'MA Negeri 3 Magelang', 'MA', 'jakarta'),
  (15, 'SMA Negeri 1 Magelang', 'SMA', 'Magelang'),
  (17, 'SMA Negeri 1 Magelang', 'SMA', 'Magelang')
ON CONFLICT (id) DO UPDATE
SET
  nama_sekolah = EXCLUDED.nama_sekolah,
  jenis_sekolah = EXCLUDED.jenis_sekolah,
  kabupaten = EXCLUDED.kabupaten;

INSERT INTO public.mahasiswa (id, nim, nama_mahasiswa, id_sekolah)
VALUES
  (3, '2401003', 'Siti Rahma', 1),
  (5, '2401004', 'Setya Adji', 5),
  (4, '2411052', 'Dr.Gilang Setya Adji,S.kom,M.kom,S.H', 3),
  (8, '2401005', 'Rizky Pratama Putra', 15)
ON CONFLICT (id) DO UPDATE
SET
  nim = EXCLUDED.nim,
  nama_mahasiswa = EXCLUDED.nama_mahasiswa,
  id_sekolah = EXCLUDED.id_sekolah;