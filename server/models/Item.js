const mongoose = require('mongoose');

const itemSchema = new mongoose.Schema({
  title: { type: String, required: true },
  type: { type: String, required: true },
  subject: String,
  dueDate: Date,
  status: { type: String, default: 'Pending' },
  curriculum: [{
    topic: String,
    completed: { type: Boolean, default: false }
  }]
}, { timestamps: true });

module.exports = mongoose.model('Item', itemSchema);