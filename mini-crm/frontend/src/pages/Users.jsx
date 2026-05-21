import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { userApi } from '../api/services';
import { formatDate } from '../utils/helpers';

const Users = () => {
  const [users, setUsers] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({
    fullName: '', username: '', email: '', password: '', role: 'staff',
  });

  const load = async () => {
    const res = await userApi.list();
    setUsers(res.data.data);
  };

  useEffect(() => { load(); }, []);

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editing) {
        const data = { ...form };
        if (!data.password) delete data.password;
        await userApi.update(editing._id, data);
        toast.success('Đã cập nhật');
      } else {
        await userApi.create(form);
        toast.success('Đã thêm user');
      }
      setShowForm(false);
      setEditing(null);
      setForm({ fullName: '', username: '', email: '', password: '', role: 'staff' });
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Lỗi');
    }
  };

  const handleEdit = (u) => {
    setEditing(u);
    setForm({
      fullName: u.fullName, username: u.username, email: u.email || '',
      password: '', role: u.role,
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!confirm('Xóa user này?')) return;
    await userApi.remove(id);
    toast.success('Đã xóa');
    load();
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h4 className="mb-0"><i className="bi bi-person-gear me-2"></i>Quản lý người dùng</h4>
        <button className="btn btn-primary" onClick={() => {
          setEditing(null);
          setForm({ fullName: '', username: '', email: '', password: '', role: 'staff' });
          setShowForm(true);
        }}>
          <i className="bi bi-plus-lg me-1"></i>Thêm user
        </button>
      </div>

      <div className="card-panel">
        <div className="table-responsive">
          <table className="table table-hover align-middle">
            <thead>
              <tr>
                <th>Họ tên</th><th>Username</th><th>Email</th>
                <th>Vai trò</th><th>Trạng thái</th><th>Tạo lúc</th><th></th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u._id}>
                  <td>{u.fullName}</td>
                  <td><code>{u.username}</code></td>
                  <td>{u.email || '-'}</td>
                  <td>
                    <span className={`badge ${u.role === 'admin' ? 'bg-danger' : 'bg-primary'}`}>
                      {u.role === 'admin' ? 'Admin' : 'Staff'}
                    </span>
                  </td>
                  <td>
                    <span className={`badge ${u.isActive ? 'bg-success' : 'bg-secondary'}`}>
                      {u.isActive ? 'Hoạt động' : 'Khóa'}
                    </span>
                  </td>
                  <td>{formatDate(u.createdAt)}</td>
                  <td className="text-end">
                    <button className="btn btn-sm btn-outline-primary me-1" onClick={() => handleEdit(u)}>
                      <i className="bi bi-pencil"></i>
                    </button>
                    <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(u._id)}>
                      <i className="bi bi-trash"></i>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showForm && (
        <div className="modal d-block" style={{ background: 'rgba(0,0,0,0.5)' }} onClick={() => setShowForm(false)}>
          <div className="modal-dialog modal-dialog-centered" onClick={(e) => e.stopPropagation()}>
            <form className="modal-content" onSubmit={onSubmit}>
              <div className="modal-header">
                <h5 className="modal-title">{editing ? 'Sửa user' : 'Thêm user'}</h5>
                <button type="button" className="btn-close" onClick={() => setShowForm(false)}></button>
              </div>
              <div className="modal-body">
                <div className="mb-2">
                  <label className="form-label">Họ tên *</label>
                  <input className="form-control" required value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })} />
                </div>
                <div className="mb-2">
                  <label className="form-label">Username *</label>
                  <input className="form-control" required value={form.username}
                    disabled={!!editing}
                    onChange={(e) => setForm({ ...form, username: e.target.value })} />
                </div>
                <div className="mb-2">
                  <label className="form-label">Email</label>
                  <input type="email" className="form-control" value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })} />
                </div>
                <div className="mb-2">
                  <label className="form-label">
                    Mật khẩu {editing ? '(để trống nếu không đổi)' : '*'}
                  </label>
                  <input type="password" className="form-control" required={!editing}
                    minLength={6} value={form.password}
                    onChange={(e) => setForm({ ...form, password: e.target.value })} />
                </div>
                <div className="mb-2">
                  <label className="form-label">Vai trò</label>
                  <select className="form-select" value={form.role}
                    onChange={(e) => setForm({ ...form, role: e.target.value })}>
                    <option value="staff">Staff</option>
                    <option value="admin">Admin</option>
                  </select>
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-light" onClick={() => setShowForm(false)}>Hủy</button>
                <button type="submit" className="btn btn-primary">{editing ? 'Cập nhật' : 'Thêm'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Users;
