import { BrowserRouter, Routes, Route } from "react-router-dom";

import Beranda from "./beranda/beranda";
import Login from "./login/login";
import DaftarMahasiswa from "./daftarmahasiswa/daftarmahasiswa";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Beranda />} />
        <Route path="/login-admin" element={<Login />} />
        <Route path="/daftar-mahasiswa" element={<DaftarMahasiswa />} />
        <Route path="/data-mahasiswa" element={<DaftarMahasiswa />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;