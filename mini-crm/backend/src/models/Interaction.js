const mongoose = require('mongoose');

const interactionSchema = new mongoose.Schema(
  {
    customerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Customer',
      required: true,
      index: true,
    },
    staffId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    type: {
      type: String,
      enum: ['call', 'email', 'meeting', 'chat'],
      default: 'call',
    },
    content: { type: String, required: true },
    result: { type: String, default: '' },
    nextFollowUpDate: { type: Date },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Interaction', interactionSchema);
