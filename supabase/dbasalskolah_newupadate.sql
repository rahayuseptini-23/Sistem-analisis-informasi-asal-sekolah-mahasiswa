--
-- PostgreSQL database dump (cleaned for restore)
--

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET transaction_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

SET default_tablespace = '';
SET default_table_access_method = heap;

--
-- Table: public.admin
--

CREATE TABLE IF NOT EXISTS public.admin (
    id SERIAL PRIMARY KEY,
    username character varying(50) NOT NULL UNIQUE,
    password character varying(255) NOT NULL
);

ALTER TABLE public.admin OWNER TO postgres;

--
-- Table: public.asal_sekolah
--

CREATE TABLE IF NOT EXISTS public.asal_sekolah (
    id SERIAL PRIMARY KEY,
    nama_sekolah character varying(150) NOT NULL,
    jenis_sekolah character varying(50),
    kabupaten character varying(100)
);

ALTER TABLE public.asal_sekolah OWNER TO postgres;

--
-- Table: public.mahasiswa
--

CREATE TABLE IF NOT EXISTS public.mahasiswa (
    id SERIAL PRIMARY KEY,
    nim character varying(20) NOT NULL UNIQUE,
    nama_mahasiswa character varying(100) NOT NULL,
    id_sekolah integer REFERENCES public.asal_sekolah(id) ON DELETE SET NULL
);

ALTER TABLE public.mahasiswa OWNER TO postgres;

--
-- Data for Name: admin
--

INSERT INTO public.admin (id, username, password) VALUES
(1, 'fakih', '123'),
(2, 'admin_ti', 'password123')
ON CONFLICT (id) DO NOTHING;

--
-- Data for Name: asal_sekolah
--

INSERT INTO public.asal_sekolah (id, nama_sekolah, jenis_sekolah, kabupaten) VALUES
(1, 'SMA Harapan Bangsa', 'SMA', 'Magelang'),
(2, 'SMK Teknologi Nusantara', 'SMK', 'Magelang'),
(3, 'SMA Harapan Bangsa', 'SMA', 'Magelang'),
(4, 'SMK Teknologi Nusantara', 'SMK', 'Magelang'),
(5, 'SMK Negeri 1 Grabag', 'SMK', 'Magelang'),
(8, 'SMA Negeri 3 Magelang', 'SMA', 'Magelang'),
(13, 'MA Negeri 3 Magelang', 'MA', 'jakarta'),
(15, 'SMA Negeri 1 Magelang', 'SMA', 'Magelang'),
(17, 'SMA Negeri 1 Magelang', 'SMA', 'Magelang')
ON CONFLICT (id) DO NOTHING;

--
-- Data for Name: mahasiswa
--

INSERT INTO public.mahasiswa (id, nim, nama_mahasiswa, id_sekolah) VALUES
(3, '2401003', 'Siti Rahma', 1),
(5, '2401004', 'Setya Adji', 5),
(4, '2411052', 'Dr.Gilang Setya Adji,S.kom,M.kom,S.H', 3),
(8, '2401005', 'Rizky Pratama Putra', 15)
ON CONFLICT (id) DO NOTHING;

--
-- Sequence resets
--

SELECT pg_catalog.setval('public.admin_id_seq', COALESCE((SELECT MAX(id) FROM public.admin), 1), true);
SELECT pg_catalog.setval('public.asal_sekolah_id_seq', COALESCE((SELECT MAX(id) FROM public.asal_sekolah), 1), true);
SELECT pg_catalog.setval('public.mahasiswa_id_seq', COALESCE((SELECT MAX(id) FROM public.mahasiswa), 1), true);