const API_URL = "https://monoxide-festival-pastor.ngrok-free.dev";

const ngrokHeaders = {
  "ngrok-skip-browser-warning": "true",
};

const tunggu = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Helper fetch dengan:
 * 1. Proxy lokal Vite (/api/...) saat mode dev agar bebas kendala CORS preflight,
 *    pemblokiran domain ngrok di browser, maupun ekstensi AdBlock/SafeBrowsing.
 * 2. Fallback otomatis ke URL ngrok langsung + retry bila koneksi sempat putus.
 */
async function apiFetch(path, options = {}) {
  const kandidatUrl = import.meta.env?.DEV
    ? [path, `${API_URL}${path}`]
    : [`${API_URL}${path}`];

  let errorTerakhir = null;

  for (const url of kandidatUrl) {
    for (let percobaan = 0; percobaan < 2; percobaan++) {
      try {
        const response = await fetch(url, {
          ...options,
          headers: {
            ...ngrokHeaders,
            ...(options.headers || {}),
          },
        });

        // Jika proxy Vite belum aktif dan mengembalikan HTML SPA (index.html), lanjut ke URL langsung
        const contentType = response.headers.get("content-type") || "";
        if (url.startsWith("/") && contentType.includes("text/html")) {
          break;
        }

        return response;
      } catch (err) {
        errorTerakhir = err;
        if (percobaan === 0) {
          await tunggu(500);
        }
      }
    }
  }

  throw (
    errorTerakhir ||
    new Error("Tidak dapat terhubung ke server backend. Pastikan server aktif.")
  );
}

// 1. Beranda
export const getBeranda = async () => {
  const response = await fetch(`${API_URL}/`, {
    headers: ngrokHeaders,
  });
  if (!response.ok) throw new Error("Gagal mengambil data beranda");
  return await response.json();
};

// 2. Login Admin
export const getLoginAdmin = async (username, password) => {
  const response = await apiFetch("/api/auth/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ username, password }),
  });

  const result = await response.json();
  if (!response.ok) {
    throw new Error(result.message || result.error || "Login admin gagal");
  }
  return result;
};

// 3. Daftar Mahasiswa
export const getDaftarMahasiswa = async () => {
  const response = await apiFetch("/api/mahasiswa");
  const result = await response.json();
  if (!response.ok) {
    throw new Error(
      result.message || result.error || "Gagal mengambil daftar mahasiswa"
    );
  }
  return result;
};

// 4. Detail Mahasiswa (mendukung parameter ID maupun NIM)
export const getDetailMahasiswa = async (idOrNim) => {
  const response = await apiFetch(`/api/mahasiswa/${idOrNim}`);

  if (response.ok) {
    return await response.json();
  }

  // Fallback jika parameter di URL berupa NIM (bukan ID database)
  const daftar = await getDaftarMahasiswa();
  if (Array.isArray(daftar)) {
    const ketemu = daftar.find(
      (m) =>
        String(m.id) === String(idOrNim) || String(m.nim) === String(idOrNim)
    );
    if (ketemu) return ketemu;
  }

  throw new Error("Data mahasiswa tidak ditemukan");
};

// 5. Tambah Mahasiswa
export const tambahMahasiswa = async ({ nim, nama_mahasiswa, id_sekolah }) => {
  const response = await apiFetch("/api/mahasiswa", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ nim, nama_mahasiswa, id_sekolah }),
  });

  const result = await response.json();
  if (!response.ok) {
    throw new Error(
      result.error || result.message || "Gagal menambahkan data mahasiswa"
    );
  }
  return result;
};

// 6. Update / Edit Mahasiswa
export const updateMahasiswa = async (
  id,
  { nim, nama_mahasiswa, id_sekolah }
) => {
  const response = await apiFetch(`/api/mahasiswa/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ nim, nama_mahasiswa, id_sekolah }),
  });

  const result = await response.json();
  if (!response.ok) {
    throw new Error(
      result.error || result.message || "Gagal memperbarui data mahasiswa"
    );
  }
  return result;
};

// 7. Hapus Mahasiswa (mendukung ID maupun NIM)
export const hapusMahasiswa = async (idOrNim) => {
  const targetId = idOrNim;

  const response = await apiFetch(`/api/mahasiswa/${targetId}`, {
    method: "DELETE",
  });

  if (response.ok) {
    return await response.json();
  }

  if (response.status === 404) {
    const detail = await getDetailMahasiswa(idOrNim);
    if (detail?.id && String(detail.id) !== String(targetId)) {
      const retry = await apiFetch(`/api/mahasiswa/${detail.id}`, {
        method: "DELETE",
      });
      const retryResult = await retry.json().catch(() => ({}));
      if (!retry.ok) {
        throw new Error(
          retryResult.error || retryResult.message || "Gagal menghapus mahasiswa"
        );
      }
      return retryResult;
    }
  }

  const result = await response.json().catch(() => ({}));
  throw new Error(
    result.error || result.message || "Gagal menghapus mahasiswa"
  );
};

// 8. Daftar Asal Sekolah
export const getAsalSekolah = async () => {
  const response = await apiFetch("/api/asal-sekolah");
  const result = await response.json();
  if (!response.ok) {
    throw new Error(
      result.error || result.message || "Gagal mengambil daftar asal sekolah"
    );
  }
  return result;
};

// 9. Tambah Asal Sekolah Baru
export const tambahAsalSekolah = async ({
  nama_sekolah,
  jenis_sekolah,
  kabupaten,
}) => {
  const response = await apiFetch("/api/asal-sekolah", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ nama_sekolah, jenis_sekolah, kabupaten }),
  });

  const result = await response.json();
  if (!response.ok) {
    throw new Error(
      result.error || result.message || "Gagal menyimpan data asal sekolah"
    );
  }
  return result;
};
