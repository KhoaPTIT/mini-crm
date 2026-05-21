import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import { useAuth } from '../context/AuthContext';

const MainLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user } = useAuth();

  return (
    <div>
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="main-content">
        <div className="topbar">
          <button
            className="btn btn-light d-md-none"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            <i className="bi bi-list"></i>
          </button>
          <h5 className="mb-0">Hệ thống quản lý khách hàng</h5>
          <div className="d-none d-md-flex align-items-center gap-2">
            <i className="bi bi-person-circle fs-4 text-secondary"></i>
            <span className="fw-semibold">{user?.fullName}</span>
          </div>
        </div>
        <Outlet />
      </div>
    </div>
  );
};

export default MainLayout;
