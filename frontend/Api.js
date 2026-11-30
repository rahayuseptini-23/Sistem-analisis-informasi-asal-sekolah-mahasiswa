
const API_URL = "https://monoxide-festival-pastor.ngrok-free.dev";

// 1. Beranda
export const getBeranda = async () => {
  const response = await fetch(`${API_URL}/beranda`);
  if (!response.ok) throw new Error("Gagal mengambil data beranda");
  return await response.text();
};

// 2. Login Admin
export const getLoginAdmin = async (username, password) => {
  const response = await fetch(`${API_URL}/login-admin`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ username, password }),
  });

  if (!response.ok) throw new Error("Login admin gagal");
  return await response.json();
};

// 3. Daftar Mahasiswa
export const getDaftarMahasiswa = async () => {
  const response = await fetch(`${API_URL}/daftar-mahasiswa`);
  if (!response.ok) throw new Error("Gagal mengambil daftar mahasiswa");
  return await response.text();
};


// 4. 
export const getSport = async () => {
  const response = await fetch(`${API_URL}/katalog/sport`);
  if (!response.ok) throw new Error("Gagal mengambil katalog sport");
  return await response.text();
};

// 5. 
export const getDetailCasual = async (id) => {
  const response = await fetch(`${API_URL}/katalog/casual/detail/${id}`);
  if (!response.ok) throw new Error("Gagal mengambil detail casual");
  return await response.text();
};

// 6. 
export const getDetailSport = async (id) => {
  const response = await fetch(`${API_URL}/katalog/sport/detail/${id}`);
  if (!response.ok) throw new Error("Gagal mengambil detail sport");
  return await response.text();
};

// 7. 
export const getTentangKami = async () => {
  const response = await fetch(`${API_URL}/tentang-kami`);
  if (!response.ok) throw new Error("Gagal mengambil data tentang kami");
  return await response.text();
};

// 8.
export const getKontak = async () => {
  const response = await fetch(`${API_URL}/kontak`);
  if (!response.ok) throw new Error("Gagal mengambil ");
  return await response.text();
};
