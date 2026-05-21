import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { customerApi } from '../api/services';
import {
  customerTypeLabel, customerTypeBadge, statusLabel, genderLabel,
  formatDate, getAvatarUrl,
} from '../utils/helpers';
import { useAuth } from '../context/AuthContext';

const CustomerList = () => {
  const { isAdmin } = useAuth();
  const navigate = useNavigate();
  const [items, setItems] = useState([]);
  const [pagination, setPagination] = useState({ total: 0, page: 1, limit: 10, totalPages: 1 });
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    search: '', gender: '', customerType: '', status: '',
    sortField: 'createdAt', sortOrder: 'desc',
  });
  const [confirm, setConfirm] = useState(null);

  const load = async (page = 1) => {
    setLoading(true);
    try {
      const res = await customerApi.list({ ...filters, page, limit: pagination.limit });
      setItems(res.data.data);
      setPagination(res.data.pagination);
    } catch (err) {
      toast.error('Không tải được danh sách');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(1); /* eslint-disable-next-line */ }, []);

  const handleSearch = (e) => { e.preventDefault(); load(1); };

  const handleDelete = async () => {
    try {
      await customerApi.softDelete(confirm._id);
      toast.success('Đã chuyển vào thùng rác');
      setConfirm(null);
      load(pagination.page);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Lỗi xóa');
    }
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h4 className="mb-0">Danh sách khách hàng</h4>
        <Link to="/customers/new" className="btn btn-primary">
          <i className="bi bi-plus-lg me-1"></i> Thêm khách hàng
        </Link>
      </div>

      <div className="card-panel mb-3">
        <form onSubmit={handleSearch} className="row g-2">
          <div className="col-md-4">
            <input className="form-control" placeholder="Tìm theo tên / SĐT / email / mã KH"
              value={filters.search}
              onChange={(e) => setFilters({ ...filters, search: e.target.value })} />
          </div>
          <div className="col-md-2">
            <select className="form-select" value={filters.gender}
              onChange={(e) => setFilters({ ...filters, gender: e.target.value })}>
              <option value="">Giới tính</option>
              <option value="male">Nam</option>
              <option value="female">Nữ</option>
              <option value="other">Khác</option>
            </select>
          </div>
          <div className="col-md-2">
            <select className="form-select" value={filters.customerType}
              onChange={(e) => setFilters({ ...filters, customerType: e.target.value })}>
              <option value="">Loại KH</option>
              <option value="vip">VIP</option>
              <option value="regular">Thường xuyên</option>
              <option value="new">Mới</option>
              <option value="potential">Tiềm năng</option>
            </select>
          </div>
          <div className="col-md-2">
            <select className="form-select" value={filters.status}
              onChange={(e) => setFilters({ ...filters, status: e.target.value })}>
              <option value="">Trạng thái</option>
              <option value="active">Hoạt động</option>
              <option value="inactive">Không hoạt động</option>
              <option value="blocked">Đã khóa</option>
            </select>
          </div>
          <div className="col-md-2 d-flex gap-1">
            <button type="submit" className="btn btn-primary flex-fill">
              <i className="bi bi-search"></i> Lọc
            </button>
          </div>
          <div className="col-md-3">
            <select className="form-select form-select-sm"
              value={`${filters.sortField}_${filters.sortOrder}`}
              onChange={(e) => {
                const [sortField, sortOrder] = e.target.value.split('_');
                setFilters({ ...filters, sortField, sortOrder });
              }}>
              <option value="createdAt_desc">Mới nhất</option>
              <option value="createdAt_asc">Cũ nhất</option>
              <option value="fullName_asc">Tên A-Z</option>
              <option value="fullName_desc">Tên Z-A</option>
              <option value="updatedAt_desc">Cập nhật gần đây</option>
            </select>
          </div>
        </form>
      </div>

      <div className="card-panel">
        {loading ? (
          <div className="text-center p-5"><div className="spinner-border text-primary"></div></div>
        ) : items.length === 0 ? (
          <div className="empty-state">
            <i className="bi bi-inbox"></i>
            <p>Chưa có khách hàng nào</p>
          </div>
        ) : (
          <>
            <div className="table-responsive">
              <table className="table table-hover align-middle">
                <thead>
                  <tr>
                    <th>Mã KH</th>
                    <th>Khách hàng</th>
                    <th>Liên hệ</th>
                    <th>Loại</th>
                    <th>Trạng thái</th>
                    <th>Ngày tạo</th>
                    <th className="text-end">Hành động</th>
                  </tr>
                </thead>
                <tbody>
                  {items.map((c) => (
                    <tr key={c._id}>
                      <td><code>{c.customerCode}</code></td>
                      <td>
                        <div className="d-flex align-items-center gap-2">
                          {c.avatar ? (
                            <img src={getAvatarUrl(c.avatar)} className="avatar-sm" alt="" />
                          ) : (
                            <div className="avatar-sm d-flex align-items-center justify-content-center bg-secondary text-white">
                              {c.fullName.charAt(0).toUpperCase()}
                            </div>
                          )}
                          <div>
                            <div className="fw-semibold">{c.fullName}</div>
                            <small className="text-muted">{genderLabel(c.gender)}</small>
                          </div>
                        </div>
                      </td>
                      <td>
                        <div>{c.phone}</div>
                        <small className="text-muted">{c.email}</small>
                      </td>
                      <td>
                        <span className={`badge ${customerTypeBadge(c.customerType)}`}>
                          {customerTypeLabel(c.customerType)}
                        </span>
                      </td>
                      <td>
                        <span className={`badge ${c.status === 'active' ? 'bg-success' : c.status === 'blocked' ? 'bg-danger' : 'bg-secondary'}`}>
                          {statusLabel(c.status)}
                        </span>
                      </td>
                      <td>{formatDate(c.createdAt)}</td>
                      <td className="text-end">
                        <div className="btn-group btn-group-sm">
                          <button className="btn btn-outline-info" onClick={() => navigate(`/customers/${c._id}`)} title="Chi tiết">
                            <i className="bi bi-eye"></i>
                          </button>
                          <button className="btn btn-outline-primary" onClick={() => navigate(`/customers/${c._id}/edit`)} title="Sửa">
                            <i className="bi bi-pencil"></i>
                          </button>
                          <button className="btn btn-outline-danger" onClick={() => setConfirm(c)} title="Xóa">
                            <i className="bi bi-trash"></i>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="d-flex justify-content-between align-items-center mt-3">
              <small className="text-muted">
                Hiển thị {items.length} / {pagination.total} khách hàng
              </small>
              <nav>
                <ul className="pagination pagination-sm mb-0">
                  <li className={`page-item ${pagination.page === 1 ? 'disabled' : ''}`}>
                    <button className="page-link" onClick={() => load(pagination.page - 1)}>«</button>
                  </li>
                  {Array.from({ length: pagination.totalPages }).slice(0, 7).map((_, i) => (
                    <li key={i} className={`page-item ${pagination.page === i + 1 ? 'active' : ''}`}>
                      <button className="page-link" onClick={() => load(i + 1)}>{i + 1}</button>
                    </li>
                  ))}
                  <li className={`page-item ${pagination.page >= pagination.totalPages ? 'disabled' : ''}`}>
                    <button className="page-link" onClick={() => load(pagination.page + 1)}>»</button>
                  </li>
                </ul>
              </nav>
            </div>
          </>
        )}
      </div>

      {/* Confirm modal */}
      {confirm && (
        <div className="modal d-block" style={{ background: 'rgba(0,0,0,0.5)' }} onClick={() => setConfirm(null)}>
          <div className="modal-dialog modal-dialog-centered" onClick={(e) => e.stopPropagation()}>
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Xác nhận xóa</h5>
                <button className="btn-close" onClick={() => setConfirm(null)}></button>
              </div>
              <div className="modal-body">
                Bạn có chắc muốn chuyển khách hàng <strong>{confirm.fullName}</strong> vào thùng rác?
              </div>
              <div className="modal-footer">
                <button className="btn btn-secondary" onClick={() => setConfirm(null)}>Hủy</button>
                <button className="btn btn-danger" onClick={handleDelete}>Xóa</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CustomerList;
