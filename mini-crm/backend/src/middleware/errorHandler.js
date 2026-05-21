// Centralized error handler
exports.notFound = (req, res, next) => {
  res.status(404).json({ message: `Không tìm thấy route ${req.originalUrl}` });
};

exports.errorHandler = (err, req, res, next) => {
  console.error('Error:', err);

  // Mongoose validation
  if (err.name === 'ValidationError') {
    const messages = Object.values(err.errors).map((e) => e.message);
    return res.status(400).json({ message: messages.join(', ') });
  }
  // Duplicate key
  if (err.code === 11000) {
    const field = Object.keys(err.keyPattern || {})[0] || 'field';
    return res.status(400).json({ message: `${field} đã tồn tại` });
  }
  // CastError
  if (err.name === 'CastError') {
    return res.status(400).json({ message: 'ID không hợp lệ' });
  }

  res.status(err.statusCode || 500).json({
    message: err.message || 'Lỗi máy chủ',
  });
};
