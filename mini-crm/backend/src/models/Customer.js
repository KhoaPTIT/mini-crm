const mongoose = require('mongoose');

const customerSchema = new mongoose.Schema(
  {
    customerCode: { type: String, unique: true, index: true },
    fullName: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true, unique: true },
    email: {
      type: String,
      trim: true,
      lowercase: true,
      sparse: true,
      validate: {
        validator: (v) => !v || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v),
        message: 'Email không hợp lệ',
      },
    },
    gender: { type: String, enum: ['male', 'female', 'other'], default: 'other' },
    dateOfBirth: { type: Date },
    address: { type: String, trim: true },
    customerType: {
      type: String,
      enum: ['potential', 'new', 'regular', 'vip'],
      default: 'new',
    },
    status: {
      type: String,
      enum: ['active', 'inactive', 'blocked'],
      default: 'active',
    },
    avatar: { type: String, default: '' },
    note: { type: String, default: '' },
    assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    isDeleted: { type: Boolean, default: false, index: true },
    deletedAt: { type: Date },
  },
  { timestamps: true }
);

// Auto-generate customerCode KH0001, KH0002...
customerSchema.pre('save', async function (next) {
  if (this.customerCode) return next();
  const Counter = mongoose.model('Customer');
  const count = await Counter.countDocuments({});
  this.customerCode = 'KH' + String(count + 1).padStart(4, '0');
  next();
});

module.exports = mongoose.model('Customer', customerSchema);
