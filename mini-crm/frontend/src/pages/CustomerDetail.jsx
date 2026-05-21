import { useEffect, useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { customerApi, interactionApi } from '../api/services';
import {
  formatDate, formatDateTime, customerTypeLabel, customerTypeBadge,
  statusLabel, genderLabel, getAvatarUrl,
  interactionTypeLabel, interactionTypeIcon,
} from '../utils/helpers';

const CustomerDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [customer, setCustomer] = useState(null);
  const [interactions, setInteractions] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [iForm, setIForm] = useState({
    type: 'call', content: '', result: '', nextFollowUpDate: '',
  });

  const load = async () => {
    const [cRes, iRes] = await Promise.all([
      customerApi.detail(id),
      interactionApi.listByCustomer(id),
    ]);
    setCustomer(cRes.data.data);
    setInteractions(iRes.data.data);
  };

  useEffect(() => { load(); /* eslint-disable-next-line */ }, [id]);

  const submitInteraction = async (e) => {
    e.preventDefault();
    try {
      if (editing) {
        await interactionApi.update(editing, iForm);
        toast.success('Đã cập nhật');
      } else {
        await interactionApi.create({ ...iForm, customerId: id });
        toast.success('Đã thêm bản ghi');
      }
      setShowForm(false);
      setEditing(null);
      setIForm({ type: 'call', content: '', result: '', nextFollowUpDate: '' });
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Lỗi');
    }
  };

  const handleEditInteraction = (it) => {
    setEditing(it._id);
    setIForm({
      type: it.type,
      content: it.content,
      result: it.result || '',
      nextFollowUpDate: it.nextFollowUpDate ? it.nextFollowUpDate.slice(0, 10) : '',
    });
    setShowForm(true);
  };

  const removeInteraction = async (iid) => {
    if (!confirm('Xóa bản ghi này?')) return;
    await interactionApi.remove(iid);
    toast.success('Đã xóa');
    load();
  };

  if (!customer) {
    return <div className="text-center p-5"><div className="spinner-border text-primary"></div></div>;
  }

  return (
    <div>
      <div className="d-flex align-items-center gap-2 mb-3">
        <Link to="/customers" className="btn btn-light btn-sm">
          <i className="bi bi-arrow-left"></i>
        </Link>
        <h4 className="mb-0">Chi tiết khách hàng</h4>
        <Link to={`/customers/${id}/edit`} className="btn btn-primary btn-sm ms-auto">
          <i className="bi bi-pencil me-1"></i> Sửa
        </Link>
      </div>

      <div className="row g-3">
        <div className="col-lg-4">
          <div className="card-panel text-center">
            {customer.avatar ? (
              <img src={getAvatarUrl(customer.avatar)} className="avatar-lg mb-3" alt="" />
            ) : (
              <div className="avatar-lg d-flex align-items-center justify-content-center bg-primary text-white mx-auto mb-3" style={{ fontSize: '3rem' }}>
                {customer.fullName.charAt(0).toUpperCase()}
              </div>
            )}
            <h5>{customer.fullName}</h5>
            <code>{customer.customerCode}</code>
            <div className="mt-2">
              <span className={`badge ${customerTypeBadge(customer.customerType)} me-1`}>
                {customerTypeLabel(customer.customerType)}
              </span>
              <span className={`badge ${customer.status === 'active' ? 'bg-success' : 'bg-secondary'}`}>
                {statusLabel(customer.status)}
              </span>
            </div>
            <hr />
            <div className="text-start small">
              <p><i className="bi bi-telephone me-2"></i>{customer.phone}</p>
              <p><i className="bi bi-envelope me-2"></i>{customer.email || '-'}</p>
              <p><i className="bi bi-gender-ambiguous me-2"></i>{genderLabel(customer.gender)}</p>
              <p><i className="bi bi-calendar me-2"></i>{formatDate(customer.dateOfBirth)}</p>
              <p><i className="bi bi-geo-alt me-2"></i>{customer.address || '-'}</p>
              <p><i className="bi bi-person-badge me-2"></i>Phụ trách: {customer.assignedTo?.fullName || '-'}</p>
            </div>
            {customer.note && (
              <>
                <hr />
                <div className="text-start small">
                  <strong>Ghi chú:</strong>
                  <p className="text-muted">{customer.note}</p>
                </div>
              </>
            )}
          </div>
        </div>

        <div className="col-lg-8">
          <div className="card-panel">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h6 className="mb-0">Lịch sử chăm sóc ({interactions.length})</h6>
              <button className="btn btn-primary btn-sm" onClick={() => {
                setEditing(null);
                setIForm({ type: 'call', content: '', result: '', nextFollowUpDate: '' });
                setShowForm(true);
              }}>
                <i className="bi bi-plus-lg me-1"></i> Thêm bản ghi
              </button>
            </div>

            {showForm && (
              <form onSubmit={submitInteraction} className="border rounded p-3 mb-3 bg-light">
                <div className="row g-2">
                  <div className="col-md-4">
                    <select className="form-select form-select-sm" value={iForm.type}
                      onChange={(e) => setIForm({ ...iForm, type: e.target.value })}>
                      <option value="call">Gọi điện</option>
                      <option value="email">Email</option>
                      <option value="meeting">Gặp mặt</option>
                      <option value="chat">Chat</option>
                    </select>
                  </div>
                  <div className="col-md-8">
                    <input type="date" className="form-control form-control-sm"
                      placeholder="Hẹn liên hệ tiếp"
                      value={iForm.nextFollowUpDate}
                      onChange={(e) => setIForm({ ...iForm, nextFollowUpDate: e.target.value })} />
                  </div>
                  <div className="col-12">
                    <textarea className="form-control form-control-sm" rows={2}
                      placeholder="Nội dung *" required
                      value={iForm.content}
                      onChange={(e) => setIForm({ ...iForm, content: e.target.value })} />
                  </div>
                  <div className="col-12">
                    <input className="form-control form-control-sm" placeholder="Kết quả"
                      value={iForm.result}
                      onChange={(e) => setIForm({ ...iForm, result: e.target.value })} />
                  </div>
                  <div className="col-12 d-flex gap-2">
                    <button type="submit" className="btn btn-primary btn-sm">
                      {editing ? 'Cập nhật' : 'Thêm'}
                    </button>
                    <button type="button" className="btn btn-light btn-sm"
                      onClick={() => { setShowForm(false); setEditing(null); }}>Hủy</button>
                  </div>
                </div>
              </form>
            )}

            {interactions.length === 0 ? (
              <div className="empty-state">
                <i className="bi bi-chat-dots"></i>
                <p>Chưa có lịch sử chăm sóc</p>
              </div>
            ) : (
              <div className="mt-3">
                {interactions.map((it) => (
                  <div className="timeline-item" key={it._id}>
                    <div className="d-flex justify-content-between">
                      <div>
                        <i className={`bi ${interactionTypeIcon(it.type)} me-2 text-primary`}></i>
                        <strong>{interactionTypeLabel(it.type)}</strong>
                        <small className="text-muted ms-2">
                          {formatDateTime(it.createdAt)} · {it.staffId?.fullName}
                        </small>
                      </div>
                      <div>
                        <button className="btn btn-sm btn-link text-secondary p-0 me-2"
                          onClick={() => handleEditInteraction(it)}>
                          <i className="bi bi-pencil"></i>
                        </button>
                        <button className="btn btn-sm btn-link text-danger p-0"
                          onClick={() => removeInteraction(it._id)}>
                          <i className="bi bi-trash"></i>
                        </button>
                      </div>
                    </div>
                    <p className="mb-1 mt-2">{it.content}</p>
                    {it.result && <p className="text-success small mb-1"><i className="bi bi-check-circle me-1"></i>{it.result}</p>}
                    {it.nextFollowUpDate && (
                      <p className="text-info small mb-0">
                        <i className="bi bi-calendar-event me-1"></i>
                        Hẹn lại: {formatDate(it.nextFollowUpDate)}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerDetail;
