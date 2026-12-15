const fs = require('fs');
const path = require('path');
const express = require('express');
const cors = require('cors');
require('dotenv').config({ path: path.resolve(__dirname, '.env') });
require('dotenv').config({ path: path.resolve(__dirname, '../.env') });
const supabase = require('./db');

const app = express();
const port = process.env.PORT || 3000;
const frontendDistDir = path.resolve(__dirname, '../frontend/dist');
const rootDistDir = path.resolve(__dirname, '../dist');
const distDir = fs.existsSync(path.join(frontendDistDir, 'index.html')) ? frontendDistDir : rootDistDir;
const distIndex = path.join(distDir, 'index.html');

// Middleware
app.use(cors());
app.use(express.json());

// Helper untuk merapikan hasil JOIN agar struktur field tetap sama
function formatMahasiswa(row) {
  const sekolah = row.asal_sekolah || {};
  return {
    id: row.id,
    nim: row.nim,
    nama_mahasiswa: row.nama_mahasiswa,
    id_sekolah: sekolah.id ?? row.id_sekolah ?? null,
    nama_sekolah: sekolah.nama_sekolah ?? null,
    jenis_sekolah: sekolah.jenis_sekolah ?? null,
    kabupaten: sekolah.kabupaten ?? null,
  };
}

// Helper cek apakah id_sekolah valid di tabel `asal_sekolah`
async function isValidSekolahId(idSekolah) {
  if (idSekolah === null || idSekolah === undefined || idSekolah === '') {
    return true;
  }
  const { data, error } = await supabase
    .from('asal_sekolah')
    .select('id')
    .eq('id', idSekolah)
    .maybeSingle();

  if (error) throw error;
  return Boolean(data);
}

// 1. Beranda Portal TI C (Status Endpoint)
app.get('/api', (req, res) => {
  res.json({ message: 'API Backend Ruang TI C - Asal Sekolah Mahasiswa is running successfully!' });
});

app.get('/', (req, res, next) => {
  if (fs.existsSync(distIndex)) {
    return next();
  }
  return res.json({ message: 'API Backend Ruang TI C - Asal Sekolah Mahasiswa is running successfully!' });
});

// 2. Login Admin (Mengambil data langsung dari tabel `admin` di database)
app.post('/api/auth/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    const { data, error } = await supabase
      .from('admin')
      .select('*')
      .eq('username', username)
      .eq('password', password);

    if (error) {
      console.error(error.message);
      return res.status(500).json({ error: 'Server Error' });
    }

    if (!data || data.length === 0) {
      return res.status(401).json({ success: false, message: 'Username atau password salah' });
    }

    res.json({ success: true, message: 'Login admin berhasil', token: 'fake-jwt-token-ti-c' });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: 'Server Error' });
  }
});

// 3. GET: Daftar Mahasiswa (Menggunakan JOIN ke tabel `asal_sekolah`)
app.get('/api/mahasiswa', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('mahasiswa')
      .select(`
        id,
        nim,
        nama_mahasiswa,
        id_sekolah,
        asal_sekolah:id_sekolah (
          id,
          nama_sekolah,
          jenis_sekolah,
          kabupaten
        )
      `)
      .order('id', { ascending: true });

    if (error) {
      console.error(error.message);
      return res.status(500).json({ error: 'Server Error' });
    }

    res.json((data || []).map(formatMahasiswa));
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: 'Server Error' });
  }
});

// 4. GET: Detail Mahasiswa by ID (Menggunakan JOIN)
app.get('/api/mahasiswa/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { data, error } = await supabase
      .from('mahasiswa')
      .select(`
        id,
        nim,
        nama_mahasiswa,
        id_sekolah,
        asal_sekolah:id_sekolah (
          id,
          nama_sekolah,
          jenis_sekolah,
          kabupaten
        )
      `)
      .eq('id', id)
      .maybeSingle();

    if (error) {
      console.error(error.message);
      return res.status(500).json({ error: 'Server Error' });
    }

    if (!data) {
      return res.status(404).json({ error: 'Data mahasiswa tidak ditemukan' });
    }

    res.json(formatMahasiswa(data));
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: 'Server Error' });
  }
});

// 5. POST: Tambah Mahasiswa Baru (Menggunakan id_sekolah)
app.post('/api/mahasiswa', async (req, res) => {
  try {
    const { nim, nama_mahasiswa, id_sekolah } = req.body;

    if (!(await isValidSekolahId(id_sekolah))) {
      return res.status(400).json({ error: 'id_sekolah tidak ditemukan di tabel asal_sekolah' });
    }

    const { data, error } = await supabase
      .from('mahasiswa')
      .insert([{ nim, nama_mahasiswa, id_sekolah: id_sekolah || null }])
      .select()
      .single();

    if (error) {
      console.error(error.message);
      return res.status(500).json({ error: 'Server Error / Gagal menyimpan data' });
    }

    res.status(201).json({
      message: 'Data mahasiswa berhasil disimpan',
      data,
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: 'Server Error / Gagal menyimpan data' });
  }
});

// 6. PUT: Update / Edit Data Mahasiswa
app.put('/api/mahasiswa/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { nim, nama_mahasiswa, id_sekolah } = req.body;

    if (!(await isValidSekolahId(id_sekolah))) {
      return res.status(400).json({ error: 'id_sekolah tidak ditemukan di tabel asal_sekolah' });
    }

    const { data, error } = await supabase
      .from('mahasiswa')
      .update({ nim, nama_mahasiswa, id_sekolah: id_sekolah || null })
      .eq('id', id)
      .select();

    if (error) {
      console.error(error.message);
      return res.status(500).json({ error: 'Server Error' });
    }

    if (!data || data.length === 0) {
      return res.status(404).json({ error: 'Data mahasiswa tidak ditemukan' });
    }

    res.json({
      message: 'Perubahan tersimpan / Data mahasiswa berhasil diperbarui',
      data: data[0],
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: 'Server Error' });
  }
});

// 7. DELETE: Hapus Mahasiswa
app.delete('/api/mahasiswa/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { data, error } = await supabase
      .from('mahasiswa')
      .delete()
      .eq('id', id)
      .select();

    if (error) {
      console.error(error.message);
      return res.status(500).json({ error: 'Server Error' });
    }

    if (!data || data.length === 0) {
      return res.status(404).json({ error: 'Data mahasiswa tidak ditemukan' });
    }

    res.json({ message: 'Data mahasiswa berhasil dihapus' });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: 'Server Error' });
  }
});

// 8. GET: Daftar Asal Sekolah (Tambahan agar frontend bisa load data sekolah)
app.get('/api/asal-sekolah', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('asal_sekolah')
      .select('*')
      .order('id', { ascending: true });

    if (error) {
      console.error(error.message);
      return res.status(500).json({ error: 'Server Error' });
    }

    res.json(data || []);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: 'Server Error' });
  }
});

// 9. POST: Tambah Data Asal Sekolah Baru (Tambahan agar Thunder Client & frontend tidak 404)
app.post('/api/asal-sekolah', async (req, res) => {
  try {
    const { nama_sekolah, jenis_sekolah, kabupaten } = req.body;
    const { data, error } = await supabase
      .from('asal_sekolah')
      .insert([{ nama_sekolah, jenis_sekolah, kabupaten }])
      .select()
      .single();

    if (error) {
      console.error(error.message);
      return res.status(500).json({ error: 'Server Error / Gagal menyimpan data sekolah' });
    }

    res.status(201).json({
      message: 'Data asal sekolah berhasil disimpan',
      data,
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: 'Server Error / Gagal menyimpan data sekolah' });
  }
});

// Sajikan Frontend build (dist/) jika tersedia agar frontend & backend jalan dari satu server
if (fs.existsSync(distIndex)) {
  app.use(express.static(distDir));
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api')) {
      return next();
    }
    return res.sendFile(distIndex);
  });
}

// Jalankan Server saat dijalankan langsung (bukan sebagai serverless module)
if (require.main === module) {
  (async () => {
    const { error } = await supabase.from('mahasiswa').select('id').limit(1);
    if (error) {
      console.error('Error connecting to Supabase database:', error.message);
    } else {
      console.log('Successfully connected to Supabase database!');
    }
  })();

  app.listen(port, () => {
    console.log(`Server Ruang TI C is running on http://localhost:${port}`);
  });
}

module.exports = app;