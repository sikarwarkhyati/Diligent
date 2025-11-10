const mongoose = require('mongoose');

const cartItemSchema = new mongoose.Schema(
  {
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product',
      required: true
    },
    title: { type: String, required: true },
    priceAtPurchase: { type: Number, required: true, min: 0 },
    qty: { type: Number, required: true, min: 1 },
    variant: {
      type: Map,
      of: String,
      default: undefined
    }
  },
  { _id: false }
);

const cartSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    sessionId: {
      type: String,
      index: true
    },
    items: {
      type: [cartItemSchema],
      default: []
    }
  },
  {
    timestamps: true
  }
);

cartSchema.index({ user: 1, sessionId: 1 });

module.exports = mongoose.model('Cart', cartSchema);
