export const formatDate = (date) => {
  if (!date) return '-';
  return new Date(date).toLocaleDateString('vi-VN');
};

export const formatDateTime = (date) => {
  if (!date) return '-';
  return new Date(date).toLocaleString('vi-VN');
};

export const customerTypeLabel = (t) =>
  ({ vip: 'VIP', regular: 'Thường xuyên', new: 'Mới', potential: 'Tiềm năng' }[t] || t);

export const customerTypeBadge = (t) =>
  ({ vip: 'badge-type-vip', regular: 'badge-type-regular', new: 'badge-type-new', potential: 'badge-type-potential' }[t] || 'bg-secondary');

export const statusLabel = (s) =>
  ({ active: 'Hoạt động', inactive: 'Không hoạt động', blocked: 'Đã khóa' }[s] || s);

export const genderLabel = (g) =>
  ({ male: 'Nam', female: 'Nữ', other: 'Khác' }[g] || g);

export const interactionTypeLabel = (t) =>
  ({ call: 'Gọi điện', email: 'Email', meeting: 'Gặp mặt', chat: 'Chat' }[t] || t);

export const interactionTypeIcon = (t) =>
  ({ call: 'bi-telephone', email: 'bi-envelope', meeting: 'bi-people', chat: 'bi-chat-dots' }[t] || 'bi-circle');

export const getAvatarUrl = (avatar) => {
  if (!avatar) return null;
  if (avatar.startsWith('http')) return avatar;
  return `${(import.meta.env.VITE_API_URL || 'http://localhost:5000/api').replace('/api', '')}${avatar}`;
};

export const downloadBlob = (data, filename) => {
  const url = window.URL.createObjectURL(new Blob([data]));
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.URL.revokeObjectURL(url);
};
