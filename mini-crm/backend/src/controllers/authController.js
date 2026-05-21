const jwt = require('jsonwebtoken');
const User = require('../models/User');

const signToken = (user) =>
  jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  });

// POST /api/auth/login
exports.login = async (req, res, next) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) {
      return res.status(400).json({ message: 'Vui lòng nhập username và mật khẩu' });
    }
    const user = await User.findOne({
      $or: [{ username: username.toLowerCase() }, { email: username.toLowerCase() }],
    });
    if (!user) return res.status(400).json({ message: 'Sai tài khoản hoặc mật khẩu' });
    if (!user.isActive) return res.status(403).json({ message: 'Tài khoản bị khóa' });

    const ok = await user.comparePassword(password);
    if (!ok) return res.status(400).json({ message: 'Sai tài khoản hoặc mật khẩu' });

    const token = signToken(user);
    res.json({ token, user });
  } catch (err) {
    next(err);
  }
};

// GET /api/auth/me
exports.me = async (req, res) => {
  res.json({ user: req.user });
};
