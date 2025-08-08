const express = require('express');
const router = express.Router();
const Booking = require('../models/Booking');
const Field = require('../models/Field');
const { authMiddleware } = require('../middleware/auth');

// create booking (initially paymentStatus = pending)
router.post('/', authMiddleware, async (req, res) => {
  try {
    const {
      fieldId, date, startTime, endTime, durationHours, totalAmount, paymentMethod
    } = req.body;

    // check conflict: simple query - block overlapping bookings
    const conflict = await Booking.findOne({
      field: fieldId,
      date,
      $or: [
        { startTime: { $lt: endTime }, endTime: { $gt: startTime } }
      ],
      paymentStatus: { $in: ['pending','paid'] }
    });
    if (conflict) return res.status(400).json({ msg: 'Slot unavailable' });

    const booking = await Booking.create({
      user: req.user._id,
      field: fieldId,
      date, startTime, endTime, durationHours, totalAmount,
      paymentMethod,
      paymentStatus: 'pending'   // will be updated after payment success
    });
    res.json({ booking });
  } catch (err) { res.status(500).json({ err: err.message }); }
});

// get bookings for user
router.get('/me', authMiddleware, async (req, res) => {
  const bookings = await Booking.find({ user: req.user._id }).populate('field');
  res.json({ bookings });
});

// get availability for a field on a date
router.get('/availability/:fieldId/:date', async (req, res) => {
  const { fieldId, date } = req.params;
  const bookings = await Booking.find({ field: fieldId, date, paymentStatus: { $in: ['pending','paid'] }});
  res.json({ bookings });
});

module.exports = router;
