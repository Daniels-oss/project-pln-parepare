import { LayoutDashboard, Package, ArrowDownCircle, ArrowUpCircle, FileText } from "lucide-react";

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <h2>PLN Logistik</h2>
        <p>Monitoring System</p>
      </div>

      <nav className="sidebar-menu">
        <a href="#" className="active">
          <LayoutDashboard size={20} />
          <span>Dashboard</span>
        </a>

        <a href="#">
          <Package size={20} />
          <span>Data Barang</span>
        </a>

        <a href="#">
          <ArrowDownCircle size={20} />
          <span>Barang Masuk</span>
        </a>

        <a href="#">
          <ArrowUpCircle size={20} />
          <span>Barang Keluar</span>
        </a>

        <a href="#">
          <FileText size={20} />
          <span>Laporan</span>
        </a>
      </nav>
    </aside>
  );
}

export default Sidebar;