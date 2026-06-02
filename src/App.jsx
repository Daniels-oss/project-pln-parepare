import { useState } from "react";

const pageInfo = {
  dashboard: ["Dashboard Logistik", "Ringkasan aktivitas logistik dan stok barang PLN"],
  barang: ["Data Barang", "Kelola data barang seperti kabel, trafo, meteran, dan alat kerja"],
  stok: ["Stok Gudang", "Pantau jumlah stok dan kondisi ketersediaan barang"],
  masuk: ["Barang Masuk", "Catat penerimaan barang dari supplier atau pusat distribusi"],
  keluar: ["Barang Keluar", "Catat penggunaan barang untuk teknisi, proyek, atau unit kerja"],
  permintaan: ["Permintaan Barang", "Kelola pengajuan barang dari teknisi atau unit kerja"],
  pengiriman: ["Pengiriman", "Pantau status distribusi barang ke lokasi tujuan"],
  laporan: ["Laporan", "Cetak dan ekspor laporan logistik berdasarkan periode"],
  user: ["Manajemen User", "Atur akun pengguna dan hak akses sistem"],
  pengaturan: ["Pengaturan", "Konfigurasi dasar website logistik"],
};

const menuUtama = [
  ["dashboard", "bi-grid-1x2-fill", "Dashboard"],
  ["barang", "bi-box-seam-fill", "Data Barang"],
  ["stok", "bi-archive-fill", "Stok Gudang"],
  ["masuk", "bi-arrow-down-circle-fill", "Barang Masuk"],
  ["keluar", "bi-arrow-up-circle-fill", "Barang Keluar"],
  ["permintaan", "bi-clipboard-check-fill", "Permintaan Barang"],
  ["pengiriman", "bi-truck", "Pengiriman"],
];

const menuAdmin = [
  ["laporan", "bi-file-earmark-bar-graph-fill", "Laporan"],
  ["user", "bi-people-fill", "Manajemen User"],
  ["pengaturan", "bi-gear-fill", "Pengaturan"],
];

function App() {
  const [activePage, setActivePage] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const pindahHalaman = (page) => {
    setActivePage(page);
    setSidebarOpen(false);
  };

  return (
    <div className="layout">
      <aside className={`sidebar ${sidebarOpen ? "show" : ""}`}>
        <div className="brand">
          <div className="brand-logo">
            <i className="bi bi-lightning-charge-fill"></i>
          </div>
          <div>
            <h1>PLN Logistik</h1>
            <span>Sistem Manajemen Gudang</span>
          </div>
        </div>

        <div className="menu-title">Menu Utama</div>
        {menuUtama.map(([page, icon, label]) => (
          <button
            key={page}
            className={`nav-link-custom ${activePage === page ? "active" : ""}`}
            onClick={() => pindahHalaman(page)}
          >
            <i className={`bi ${icon}`}></i>
            {label}
          </button>
        ))}

        <div className="menu-title">Administrasi</div>
        {menuAdmin.map(([page, icon, label]) => (
          <button
            key={page}
            className={`nav-link-custom ${activePage === page ? "active" : ""}`}
            onClick={() => pindahHalaman(page)}
          >
            <i className={`bi ${icon}`}></i>
            {label}
          </button>
        ))}
      </aside>

      <main className="main">
        <div className="topbar">
          <div className="d-flex gap-3 align-items-center">
            <button className="mobile-toggle" onClick={() => setSidebarOpen(!sidebarOpen)}>
              <i className="bi bi-list"></i>
            </button>

            <div>
              <h2>{pageInfo[activePage][0]}</h2>
              <p>{pageInfo[activePage][1]}</p>
            </div>
          </div>

          <div className="user-box">
            <div className="info text-end">
              <strong>Admin Gudang</strong>
              <br />
              <small className="text-muted">admin.pln@gudang.co.id</small>
            </div>
            <div className="avatar">A</div>
          </div>
        </div>

        {activePage === "dashboard" && <Dashboard />}
        {activePage === "barang" && <DataBarang />}
        {activePage === "stok" && <StokGudang />}
        {activePage === "masuk" && <BarangMasuk />}
        {activePage === "keluar" && <BarangKeluar />}
        {activePage === "permintaan" && <PermintaanBarang />}
        {activePage === "pengiriman" && <Pengiriman />}
        {activePage === "laporan" && <Laporan />}
        {activePage === "user" && <ManajemenUser />}
        {activePage === "pengaturan" && <Pengaturan />}
      </main>
    </div>
  );
}

function Dashboard() {
  return (
    <>
      <div className="row g-3 mb-4">
        <StatCard title="Total Barang" value="1.248" icon="bi-box-seam" color="bg-blue" desc="+12 barang bulan ini" />
        <StatCard title="Barang Masuk" value="326" icon="bi-arrow-down" color="bg-green" desc="Periode Juni 2026" />
        <StatCard title="Barang Keluar" value="219" icon="bi-arrow-up" color="bg-orange" desc="Untuk teknisi & proyek" />
        <StatCard title="Stok Menipis" value="18" icon="bi-exclamation-triangle" color="bg-red" desc="Butuh restock" danger />
      </div>

      <div className="row g-4">
        <div className="col-lg-8">
          <div className="section-card">
            <div className="section-heading">
              <h3>Grafik Aktivitas Logistik</h3>
              <button className="btn btn-sm btn-outline-primary rounded-pill">Lihat Detail</button>
            </div>

            <div className="chart-placeholder">
              {[55, 75, 48, 86, 62, 92, 70].map((height, index) => (
                <div key={index} className="bar" style={{ height: `${height}%` }}></div>
              ))}
            </div>
          </div>
        </div>

        <div className="col-lg-4">
          <div className="section-card">
            <div className="section-heading">
              <h3>Aktivitas Terbaru</h3>
            </div>

            <ul className="timeline">
              <li><span className="dot"></span><div><strong>Kabel NYY 4x16 masuk</strong><br /><small className="text-muted">Gudang Utama - 10 menit lalu</small></div></li>
              <li><span className="dot bg-warning"></span><div><strong>Permintaan trafo disetujui</strong><br /><small className="text-muted">Unit Rayon Makassar</small></div></li>
              <li><span className="dot bg-success"></span><div><strong>Pengiriman diterima</strong><br /><small className="text-muted">Proyek Perluasan Jaringan</small></div></li>
              <li><span className="dot bg-danger"></span><div><strong>Stok MCB 1 Phase menipis</strong><br /><small className="text-muted">Sisa 8 unit</small></div></li>
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}

function StatCard({ title, value, icon, color, desc, danger }) {
  return (
    <div className="col-md-3">
      <div className="card stat-card p-3">
        <div className="d-flex justify-content-between">
          <div>
            <small className="text-muted">{title}</small>
            <h3 className="fw-bold mt-1">{value}</h3>
          </div>
          <div className={`stat-icon ${color}`}>
            <i className={`bi ${icon}`}></i>
          </div>
        </div>
        <small className={danger ? "text-danger fw-semibold" : "text-muted"}>{desc}</small>
      </div>
    </div>
  );
}

function DataBarang() {
  return (
    <div className="section-card">
      <div className="section-heading">
        <h3>Data Barang Logistik</h3>
        <button className="btn-pln"><i className="bi bi-plus-circle me-1"></i> Tambah Barang</button>
      </div>

      <div className="d-flex justify-content-between flex-wrap gap-2 mb-3">
        <input className="form-control search-box" placeholder="Cari nama/kode barang..." />
        <select className="form-select search-box">
          <option>Semua Kategori</option>
          <option>Kabel</option>
          <option>Trafo</option>
          <option>Meteran</option>
          <option>Alat Kerja</option>
        </select>
      </div>

      <div className="table-responsive">
        <table className="table table-hover">
          <thead>
            <tr>
              <th>Kode</th>
              <th>Nama Barang</th>
              <th>Kategori</th>
              <th>Satuan</th>
              <th>Lokasi</th>
              <th>Status</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>BRG-001</td><td>Kabel NYY 4x16</td><td>Kabel</td><td>Meter</td><td>Gudang A</td><td><span className="badge-soft soft-success">Aktif</span></td><td><button className="btn btn-sm btn-outline-primary">Edit</button></td></tr>
            <tr><td>BRG-002</td><td>Trafo Distribusi 100 KVA</td><td>Trafo</td><td>Unit</td><td>Gudang B</td><td><span className="badge-soft soft-success">Aktif</span></td><td><button className="btn btn-sm btn-outline-primary">Edit</button></td></tr>
            <tr><td>BRG-003</td><td>Meteran Listrik Prabayar</td><td>Meteran</td><td>Unit</td><td>Gudang A</td><td><span className="badge-soft soft-warning">Terbatas</span></td><td><button className="btn btn-sm btn-outline-primary">Edit</button></td></tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

function StokGudang() {
  return (
    <div className="section-card">
      <div className="section-heading">
        <h3>Monitoring Stok Gudang</h3>
        <button className="btn-yellow"><i className="bi bi-bell me-1"></i> Cek Stok Minimum</button>
      </div>

      <div className="table-responsive">
        <table className="table table-hover">
          <thead>
            <tr><th>Barang</th><th>Stok Saat Ini</th><th>Stok Minimum</th><th>Gudang</th><th>Kondisi</th></tr>
          </thead>
          <tbody>
            <tr><td>Kabel NYY 4x16</td><td>850 meter</td><td>200 meter</td><td>Gudang A</td><td><span className="badge-soft soft-success">Aman</span></td></tr>
            <tr><td>MCB 1 Phase</td><td>8 unit</td><td>25 unit</td><td>Gudang A</td><td><span className="badge-soft soft-danger">Stok Menipis</span></td></tr>
            <tr><td>Trafo 100 KVA</td><td>12 unit</td><td>5 unit</td><td>Gudang B</td><td><span className="badge-soft soft-success">Aman</span></td></tr>
            <tr><td>Isolator Keramik</td><td>19 unit</td><td>30 unit</td><td>Gudang C</td><td><span className="badge-soft soft-warning">Perlu Dipantau</span></td></tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

function BarangMasuk() {
  return (
    <FormSection title="Input Barang Masuk" button="Simpan Barang Masuk">
      <div className="col-md-4"><label className="form-label">Nama Barang</label><select className="form-select"><option>Kabel NYY 4x16</option><option>Trafo 100 KVA</option><option>Meteran Prabayar</option></select></div>
      <div className="col-md-4"><label className="form-label">Jumlah</label><input type="number" className="form-control" placeholder="Masukkan jumlah" /></div>
      <div className="col-md-4"><label className="form-label">Supplier</label><input className="form-control" placeholder="Nama supplier" /></div>
      <div className="col-md-4"><label className="form-label">Tanggal Masuk</label><input type="date" className="form-control" /></div>
      <div className="col-md-4"><label className="form-label">Gudang Tujuan</label><select className="form-select"><option>Gudang A</option><option>Gudang B</option><option>Gudang C</option></select></div>
      <div className="col-md-4"><label className="form-label">Bukti Dokumen</label><input type="file" className="form-control" /></div>
    </FormSection>
  );
}

function BarangKeluar() {
  return (
    <FormSection title="Input Barang Keluar" button="Simpan Barang Keluar">
      <div className="col-md-4"><label className="form-label">Nama Barang</label><select className="form-select"><option>MCB 1 Phase</option><option>Kabel NYY 4x16</option><option>Isolator Keramik</option></select></div>
      <div className="col-md-4"><label className="form-label">Jumlah Keluar</label><input type="number" className="form-control" placeholder="Masukkan jumlah" /></div>
      <div className="col-md-4"><label className="form-label">Tujuan</label><input className="form-control" placeholder="Unit/Proyek/Teknisi" /></div>
      <div className="col-md-4"><label className="form-label">Tanggal Keluar</label><input type="date" className="form-control" /></div>
      <div className="col-md-4"><label className="form-label">Petugas</label><input className="form-control" placeholder="Nama petugas" /></div>
      <div className="col-md-4"><label className="form-label">Keterangan</label><input className="form-control" placeholder="Keperluan barang" /></div>
    </FormSection>
  );
}

function FormSection({ title, button, children }) {
  return (
    <div className="section-card">
      <div className="section-heading">
        <h3>{title}</h3>
      </div>
      <div className="row g-3">
        {children}
        <div className="col-12">
          <button className="btn-pln mt-2">{button}</button>
        </div>
      </div>
    </div>
  );
}

function PermintaanBarang() {
  return <SimplePage title="Daftar Permintaan Barang" button="Buat Permintaan" />;
}

function Pengiriman() {
  return <SimplePage title="Tracking Pengiriman" />;
}

function Laporan() {
  return (
    <div className="section-card">
      <div className="section-heading">
        <h3>Laporan Logistik</h3>
        <div>
          <button className="btn btn-outline-success rounded-pill me-2"><i className="bi bi-file-earmark-excel"></i> Excel</button>
          <button className="btn btn-outline-danger rounded-pill"><i className="bi bi-file-earmark-pdf"></i> PDF</button>
        </div>
      </div>

      <div className="row g-3 mb-4">
        <div className="col-md-3"><label className="form-label">Tanggal Awal</label><input type="date" className="form-control" /></div>
        <div className="col-md-3"><label className="form-label">Tanggal Akhir</label><input type="date" className="form-control" /></div>
        <div className="col-md-3"><label className="form-label">Jenis Laporan</label><select className="form-select"><option>Stok Barang</option><option>Barang Masuk</option><option>Barang Keluar</option><option>Permintaan</option></select></div>
        <div className="col-md-3 d-flex align-items-end"><button className="btn-pln w-100">Tampilkan</button></div>
      </div>

      <div className="alert alert-info rounded-4 mb-0">
        Pilih periode dan jenis laporan untuk menampilkan data logistik PLN.
      </div>
    </div>
  );
}

function ManajemenUser() {
  return <SimplePage title="Manajemen User" button="Tambah User" />;
}

function Pengaturan() {
  return (
    <FormSection title="Pengaturan Sistem" button="Simpan Pengaturan">
      <div className="col-md-6"><label className="form-label">Nama Website</label><input className="form-control" defaultValue="PLN Logistik" /></div>
      <div className="col-md-6"><label className="form-label">Nama Gudang Utama</label><input className="form-control" defaultValue="Gudang Utama PLN" /></div>
      <div className="col-md-6"><label className="form-label">Notifikasi Stok Minimum</label><select className="form-select"><option>Aktif</option><option>Nonaktif</option></select></div>
      <div className="col-md-6"><label className="form-label">Backup Database</label><select className="form-select"><option>Otomatis Harian</option><option>Otomatis Mingguan</option><option>Manual</option></select></div>
    </FormSection>
  );
}

function SimplePage({ title, button }) {
  return (
    <div className="section-card">
      <div className="section-heading">
        <h3>{title}</h3>
        {button && <button className="btn-pln">{button}</button>}
      </div>

      <div className="alert alert-info rounded-4 mb-0">
        Halaman ini sudah disiapkan. Nanti kita isi tabel dan fitur CRUD-nya setelah layout utama selesai.
      </div>
    </div>
  );
}

export default App;