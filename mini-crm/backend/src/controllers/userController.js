const User = require('../models/User');

// GET /api/users  (admin)
exports.list = async (req, res, next) => {
  try {
    const users = await User.find().sort({ createdAt: -1 });
    res.json({ data: users });
  } catch (err) {
    next(err);
  }
};

// POST /api/users (admin)
exports.create = async (req, res, next) => {
  try {
    const { fullName, username, email, password, role } = req.body;
    if (!fullName || !username || !password) {
      return res.status(400).json({ message: 'Thiếu thông tin bắt buộc' });
    }
    const exists = await User.findOne({ username: username.toLowerCase() });
    if (exists) return res.status(400).json({ message: 'Username đã tồn tại' });
    const user = await User.create({ fullName, username, email, password, role });
    res.status(201).json({ data: user });
  } catch (err) {
    next(err);
  }
};

// PUT /api/users/:id  (admin)
exports.update = async (req, res, next) => {
  try {
    const { fullName, email, role, isActive, password } = req.body;
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: 'Không tìm thấy user' });
    if (fullName !== undefined) user.fullName = fullName;
    if (email !== undefined) user.email = email;
    if (role !== undefined) user.role = role;
    if (isActive !== undefined) user.isActive = isActive;
    if (password) user.password = password;
    await user.save();
    res.json({ data: user });
  } catch (err) {
    next(err);
  }
};

// DELETE /api/users/:id  (admin)
exports.remove = async (req, res, next) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) return res.status(404).json({ message: 'Không tìm thấy user' });
    res.json({ message: 'Đã xóa user' });
  } catch (err) {
    next(err);
  }
};
