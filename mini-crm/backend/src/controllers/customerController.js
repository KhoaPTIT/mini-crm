const Customer = require('../models/Customer');
const Interaction = require('../models/Interaction');

const buildQuery = (q, isDeleted = false) => {
  const filter = { isDeleted };
  if (q.search) {
    const re = new RegExp(q.search, 'i');
    filter.$or = [
      { fullName: re },
      { phone: re },
      { email: re },
      { customerCode: re },
    ];
  }
  if (q.gender) filter.gender = q.gender;
  if (q.customerType) filter.customerType = q.customerType;
  if (q.status) filter.status = q.status;
  return filter;
};

// GET /api/customers
exports.list = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const sortField = req.query.sortField || 'createdAt';
    const sortOrder = req.query.sortOrder === 'asc' ? 1 : -1;

    const filter = buildQuery(req.query, false);
    const total = await Customer.countDocuments(filter);
    const items = await Customer.find(filter)
      .populate('assignedTo', 'fullName username')
      .populate('createdBy', 'fullName username')
      .sort({ [sortField]: sortOrder })
      .skip((page - 1) * limit)
      .limit(limit);

    res.json({
      data: items,
      pagination: { total, page, limit, totalPages: Math.ceil(total / limit) },
    });
  } catch (err) {
    next(err);
  }
};

// GET /api/customers/trash
exports.trash = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const filter = buildQuery(req.query, true);
    const total = await Customer.countDocuments(filter);
    const items = await Customer.find(filter)
      .populate('assignedTo', 'fullName')
      .sort({ deletedAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit);

    res.json({
      data: items,
      pagination: { total, page, limit, totalPages: Math.ceil(total / limit) },
    });
  } catch (err) {
    next(err);
  }
};

// GET /api/customers/:id
exports.detail = async (req, res, next) => {
  try {
    const customer = await Customer.findById(req.params.id)
      .populate('assignedTo', 'fullName username')
      .populate('createdBy', 'fullName username');
    if (!customer) return res.status(404).json({ message: 'Không tìm thấy khách hàng' });
    res.json({ data: customer });
  } catch (err) {
    next(err);
  }
};

// POST /api/customers
exports.create = async (req, res, next) => {
  try {
    const data = { ...req.body, createdBy: req.user._id };
    if (req.file) data.avatar = `/uploads/${req.file.filename}`;
    if (!data.fullName || !data.phone) {
      return res.status(400).json({ message: 'Họ tên và SĐT là bắt buộc' });
    }
    const customer = await Customer.create(data);
    res.status(201).json({ data: customer });
  } catch (err) {
    next(err);
  }
};

// PUT /api/customers/:id
exports.update = async (req, res, next) => {
  try {
    const customer = await Customer.findById(req.params.id);
    if (!customer) return res.status(404).json({ message: 'Không tìm thấy khách hàng' });

    const fields = [
      'fullName', 'phone', 'email', 'gender', 'dateOfBirth',
      'address', 'customerType', 'status', 'note', 'assignedTo',
    ];
    fields.forEach((f) => {
      if (req.body[f] !== undefined) customer[f] = req.body[f];
    });
    if (req.file) customer.avatar = `/uploads/${req.file.filename}`;

    await customer.save();
    res.json({ data: customer });
  } catch (err) {
    next(err);
  }
};

// DELETE /api/customers/:id  (soft delete)
exports.softDelete = async (req, res, next) => {
  try {
    const customer = await Customer.findById(req.params.id);
    if (!customer) return res.status(404).json({ message: 'Không tìm thấy khách hàng' });
    customer.isDeleted = true;
    customer.deletedAt = new Date();
    await customer.save();
    res.json({ message: 'Đã chuyển vào thùng rác' });
  } catch (err) {
    next(err);
  }
};

// PATCH /api/customers/:id/restore
exports.restore = async (req, res, next) => {
  try {
    const customer = await Customer.findById(req.params.id);
    if (!customer) return res.status(404).json({ message: 'Không tìm thấy khách hàng' });
    customer.isDeleted = false;
    customer.deletedAt = null;
    await customer.save();
    res.json({ message: 'Đã khôi phục khách hàng' });
  } catch (err) {
    next(err);
  }
};

// DELETE /api/customers/:id/permanent  (admin only - hard delete)
exports.hardDelete = async (req, res, next) => {
  try {
    const customer = await Customer.findByIdAndDelete(req.params.id);
    if (!customer) return res.status(404).json({ message: 'Không tìm thấy khách hàng' });
    await Interaction.deleteMany({ customerId: customer._id });
    res.json({ message: 'Đã xóa vĩnh viễn' });
  } catch (err) {
    next(err);
  }
};
