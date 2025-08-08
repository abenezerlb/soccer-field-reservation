const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const BookingSchema = new Schema({
  user: { type: Schema.Types.ObjectId, ref: 'User' },
  field: { type: Schema.Types.ObjectId, ref: 'Field' },
  date: String,        // ISO date
  startTime: String,   // e.g. "18:00"
  endTime: String,
  durationHours: Number,
  totalAmount: Number,
  paymentMethod: String, // Telebirr | CBE | Bank
  paymentStatus: { type: String, enum: ['pending','paid','failed'], default: 'pending' },
  paymentRef: String
}, { timestamps: true });

module.exports = mongoose.model('Booking', BookingSchema);
