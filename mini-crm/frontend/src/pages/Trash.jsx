import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { customerApi } from '../api/services';
import { formatDate, customerTypeLabel } from '../utils/helpers';

const Trash = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [confirm, setConfirm] = useState(null);

  const load = async () => {
    setLoading(true);
    try {
      const res = await customerApi.trash({ page: 1, limit: 50 });
      setItems(res.data.data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const handleRestore = async (id) => {
    await customerApi.restore(id);
    toast.success('Đã khôi phục');
    load();
  };

  const handleHardDelete = async () => {
    try {
      await customerApi.hardDelete(confirm._id);
      toast.success('Đã xóa vĩnh viễn');
      setConfirm(null);
      load();
    } catch (err) {
      toast.error(err.response?.data?.message);
    }
  };

  return (
    <div>
      <h4 className="mb-3"><i className="bi bi-trash me-2"></i>Thùng rác</h4>

      <div className="card-panel">
        {loading ? (
          <div className="text-center p-5"><div className="spinner-border text-primary"></div></div>
        ) : items.length === 0 ? (
          <div className="empty-state">
            <i className="bi bi-trash"></i>
            <p>Thùng rác trống</p>
          </div>
        ) : (
          <div className="table-responsive">
            <table className="table table-hover align-middle">
              <thead>
                <tr>
                  <th>Mã KH</th><th>Họ tên</th><th>SĐT</th><th>Loại</th>
                  <th>Ngày xóa</th><th className="text-end">Hành động</th>
                </tr>
              </thead>
              <tbody>
                {items.map((c) => (
                  <tr key={c._id}>
                    <td><code>{c.customerCode}</code></td>
                    <td>{c.fullName}</td>
                    <td>{c.phone}</td>
                    <td>{customerTypeLabel(c.customerType)}</td>
                    <td>{formatDate(c.deletedAt)}</td>
                    <td className="text-end">
                      <button className="btn btn-sm btn-success me-2"
                        onClick={() => handleRestore(c._id)}>
                        <i className="bi bi-arrow-counterclockwise me-1"></i>Khôi phục
                      </button>
                      <button className="btn btn-sm btn-danger"
                        onClick={() => setConfirm(c)}>
                        <i className="bi bi-x-lg me-1"></i>Xóa hẳn
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {confirm && (
        <div className="modal d-block" style={{ background: 'rgba(0,0,0,0.5)' }} onClick={() => setConfirm(null)}>
          <div className="modal-dialog modal-dialog-centered" onClick={(e) => e.stopPropagation()}>
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title text-danger">Xóa vĩnh viễn</h5>
                <button className="btn-close" onClick={() => setConfirm(null)}></button>
              </div>
              <div className="modal-body">
                Hành động này KHÔNG THỂ hoàn tác. Toàn bộ lịch sử chăm sóc của khách hàng <strong>{confirm.fullName}</strong> cũng sẽ bị xóa.
              </div>
              <div className="modal-footer">
                <button className="btn btn-secondary" onClick={() => setConfirm(null)}>Hủy</button>
                <button className="btn btn-danger" onClick={handleHardDelete}>Xóa vĩnh viễn</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Trash;
