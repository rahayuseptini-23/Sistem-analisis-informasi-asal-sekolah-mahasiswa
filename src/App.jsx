import { BrowserRouter, Routes, Route } from "react-router-dom";

import Beranda from "./beranda/beranda";
import DaftarMahasiswa from "./daftarmahasiswa/daftarmahasiswa";
import DataMahasiswa from "./datamahasiswa/datamahasiswa";
import Edit from "./edit/edit";
import Login from "./login/login";
import Tambah from "./tambah/tambah";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Beranda />} />

        <Route path="/daftar-mahasiswa" element={<DaftarMahasiswa />} />
        <Route path="/data-mahasiswa" element={<DataMahasiswa />} />

        <Route path="/edit-mahasiswa/:nim" element={<Edit />} />

        <Route path="/login-admin" element={<Login />} />

        <Route path="/tambah-mahasiswa" element={<Tambah />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;