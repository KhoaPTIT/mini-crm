import { useEffect, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { customerApi, userApi } from '../api/services';
import { getAvatarUrl } from '../utils/helpers';
import { useAuth } from '../context/AuthContext';

const CustomerForm = () => {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const { isAdmin } = useAuth();

  const [form, setForm] = useState({
    fullName: '', phone: '', email: '', gender: 'other',
    dateOfBirth: '', address: '', customerType: 'new',
    status: 'active', note: '', assignedTo: '',
  });
  const [avatar, setAvatar] = useState(null);
  const [preview, setPreview] = useState(null);
  const [staffList, setStaffList] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isAdmin) {
      userApi.list().then((res) => setStaffList(res.data.data)).catch(() => {});
    }
    if (isEdit) {
      customerApi.detail(id).then((res) => {
        const c = res.data.data;
        setForm({
          fullName: c.fullName || '',
          phone: c.phone || '',
          email: c.email || '',
          gender: c.gender || 'other',
          dateOfBirth: c.dateOfBirth ? c.dateOfBirth.slice(0, 10) : '',
          address: c.address || '',
          customerType: c.customerType || 'new',
          status: c.status || 'active',
          note: c.note || '',
          assignedTo: c.assignedTo?._id || '',
        });
        if (c.avatar) setPreview(getAvatarUrl(c.avatar));
      });
    }
  }, [id, isEdit, isAdmin]);

  const handleFile = (e) => {
    const file = e.target.files[0];
    if (file) {
      setAvatar(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!form.fullName || !form.phone) {
      toast.error('Họ tên và SĐT là bắt buộc');
      return;
    }
    setLoading(true);
    try {
      const data = new FormData();
      Object.entries(form).forEach(([k, v]) => {
        if (v !== '' && v !== null && v !== undefined) data.append(k, v);
      });
      if (avatar) data.append('avatar', avatar);

      if (isEdit) {
        await customerApi.update(id, data);
        toast.success('Đã cập nhật khách hàng');
      } else {
        await customerApi.create(data);
        toast.success('Đã thêm khách hàng');
      }
      navigate('/customers');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Có lỗi xảy ra');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="d-flex align-items-center gap-2 mb-3">
        <Link to="/customers" className="btn btn-light btn-sm">
          <i className="bi bi-arrow-left"></i>
        </Link>
        <h4 className="mb-0">{isEdit ? 'Sửa khách hàng' : 'Thêm khách hàng'}</h4>
      </div>

      <form onSubmit={onSubmit}>
        <div className="row g-3">
          <div className="col-md-4">
            <div className="card-panel text-center">
              <div className="mb-3">
                {preview ? (
                  <img src={preview} className="avatar-lg" alt="" />
                ) : (
                  <div className="avatar-lg d-flex align-items-center justify-content-center bg-secondary text-white mx-auto" style={{ fontSize: '3rem' }}>
                    <i className="bi bi-person"></i>
                  </div>
                )}
              </div>
              <label className="btn btn-outline-primary btn-sm">
                <i className="bi bi-camera me-1"></i> Chọn ảnh
                <input type="file" accept="image/*" onChange={handleFile} hidden />
              </label>
            </div>
          </div>

          <div className="col-md-8">
            <div className="card-panel">
              <h6 className="mb-3">Thông tin cơ bản</h6>
              <div className="row g-3">
                <div className="col-md-6">
                  <label className="form-label">Họ tên *</label>
                  <input className="form-control" required
                    value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} />
                </div>
                <div className="col-md-6">
                  <label className="form-label">Số điện thoại *</label>
                  <input className="form-control" required
                    value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                </div>
                <div className="col-md-6">
                  <label className="form-label">Email</label>
                  <input type="email" className="form-control"
                    value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                </div>
                <div className="col-md-3">
                  <label className="form-label">Giới tính</label>
                  <select className="form-select" value={form.gender}
                    onChange={(e) => setForm({ ...form, gender: e.target.value })}>
                    <option value="male">Nam</option>
                    <option value="female">Nữ</option>
                    <option value="other">Khác</option>
                  </select>
                </div>
                <div className="col-md-3">
                  <label className="form-label">Ngày sinh</label>
                  <input type="date" className="form-control" value={form.dateOfBirth}
                    onChange={(e) => setForm({ ...form, dateOfBirth: e.target.value })} />
                </div>
                <div className="col-12">
                  <label className="form-label">Địa chỉ</label>
                  <input className="form-control" value={form.address}
                    onChange={(e) => setForm({ ...form, address: e.target.value })} />
                </div>
              </div>
            </div>

            <div className="card-panel mt-3">
              <h6 className="mb-3">Phân loại</h6>
              <div className="row g-3">
                <div className="col-md-4">
                  <label className="form-label">Loại khách hàng</label>
                  <select className="form-select" value={form.customerType}
                    onChange={(e) => setForm({ ...form, customerType: e.target.value })}>
                    <option value="potential">Tiềm năng</option>
                    <option value="new">Mới</option>
                    <option value="regular">Thường xuyên</option>
                    <option value="vip">VIP</option>
                  </select>
                </div>
                <div className="col-md-4">
                  <label className="form-label">Trạng thái</label>
                  <select className="form-select" value={form.status}
                    onChange={(e) => setForm({ ...form, status: e.target.value })}>
                    <option value="active">Hoạt động</option>
                    <option value="inactive">Không hoạt động</option>
                    <option value="blocked">Đã khóa</option>
                  </select>
                </div>
                {isAdmin && (
                  <div className="col-md-4">
                    <label className="form-label">Phụ trách</label>
                    <select className="form-select" value={form.assignedTo}
                      onChange={(e) => setForm({ ...form, assignedTo: e.target.value })}>
                      <option value="">-- Chưa phân công --</option>
                      {staffList.map((u) => (
                        <option key={u._id} value={u._id}>{u.fullName}</option>
                      ))}
                    </select>
                  </div>
                )}
                <div className="col-12">
                  <label className="form-label">Ghi chú</label>
                  <textarea className="form-control" rows={3} value={form.note}
                    onChange={(e) => setForm({ ...form, note: e.target.value })} />
                </div>
              </div>
            </div>

            <div className="d-flex gap-2 mt-3">
              <button type="submit" className="btn btn-primary" disabled={loading}>
                {loading && <span className="spinner-border spinner-border-sm me-2" />}
                <i className="bi bi-check-lg me-1"></i>
                {isEdit ? 'Cập nhật' : 'Thêm mới'}
              </button>
              <Link to="/customers" className="btn btn-light">Hủy</Link>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default CustomerForm;
