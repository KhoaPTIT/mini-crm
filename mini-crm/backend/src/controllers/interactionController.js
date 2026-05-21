const Interaction = require('../models/Interaction');

// GET /api/interactions/customer/:customerId
exports.listByCustomer = async (req, res, next) => {
  try {
    const items = await Interaction.find({ customerId: req.params.customerId })
      .populate('staffId', 'fullName username')
      .sort({ createdAt: -1 });
    res.json({ data: items });
  } catch (err) {
    next(err);
  }
};

// POST /api/interactions
exports.create = async (req, res, next) => {
  try {
    const { customerId, type, content, result, nextFollowUpDate } = req.body;
    if (!customerId || !content) {
      return res.status(400).json({ message: 'Thiếu thông tin bắt buộc' });
    }
    const item = await Interaction.create({
      customerId,
      type,
      content,
      result,
      nextFollowUpDate,
      staffId: req.user._id,
    });
    const populated = await item.populate('staffId', 'fullName username');
    res.status(201).json({ data: populated });
  } catch (err) {
    next(err);
  }
};

// PUT /api/interactions/:id
exports.update = async (req, res, next) => {
  try {
    const item = await Interaction.findById(req.params.id);
    if (!item) return res.status(404).json({ message: 'Không tìm thấy bản ghi' });
    ['type', 'content', 'result', 'nextFollowUpDate'].forEach((f) => {
      if (req.body[f] !== undefined) item[f] = req.body[f];
    });
    await item.save();
    res.json({ data: item });
  } catch (err) {
    next(err);
  }
};

// DELETE /api/interactions/:id
exports.remove = async (req, res, next) => {
  try {
    const item = await Interaction.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ message: 'Không tìm thấy bản ghi' });
    res.json({ message: 'Đã xóa' });
  } catch (err) {
    next(err);
  }
};
