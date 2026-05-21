import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Sidebar = ({ open, onClose }) => {
  const { user, isAdmin, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const links = [
    { to: '/customers', icon: 'bi-people', label: 'Khách hàng' },
    { to: '/customers/new', icon: 'bi-person-plus', label: 'Thêm khách hàng' },
    { to: '/trash', icon: 'bi-trash', label: 'Thùng rác', adminOnly: true },
    { to: '/users', icon: 'bi-person-gear', label: 'Quản lý user', adminOnly: true },
  ];

  return (
    <aside className={`sidebar ${open ? 'open' : ''}`}>
      <div className="brand">
        <i className="bi bi-bank2 me-2"></i>Mini CRM
      </div>
      <nav>
        {links
          .filter((l) => !l.adminOnly || isAdmin)
          .map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === '/'}
              className="nav-link"
              onClick={onClose}
            >
              <i className={`bi ${l.icon}`}></i>
              {l.label}
            </NavLink>
          ))}
      </nav>
      <div className="mt-auto pt-4 border-top mt-4" style={{ borderColor: '#334155' }}>
        <div className="px-3 py-2 small text-light">
          <div className="fw-semibold">{user?.fullName}</div>
          <div className="text-muted small">{user?.role === 'admin' ? 'Quản trị viên' : 'Nhân viên'}</div>
        </div>
        <button className="btn btn-sm btn-outline-light w-100 mt-2" onClick={handleLogout}>
          <i className="bi bi-box-arrow-right me-1"></i> Đăng xuất
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
