const express = require('express');
const router = express.Router();
const Booking = require('../models/Booking');
const Field = require('../models/Field');
const User = require('../models/User');
const { authMiddleware, adminMiddleware } = require('../middleware/auth');

// get all bookings
router.get('/bookings', authMiddleware, adminMiddleware, async (req, res) => {
  const bookings = await Booking.find().populate('user').populate('field').sort({ createdAt: -1 });
  res.json({ bookings });
});

// update booking status (admin)
router.put('/booking/:id/status', authMiddleware, adminMiddleware, async (req, res) => {
  const { id } = req.params;
  const { paymentStatus } = req.body;
  const booking = await Booking.findById(id);
  if (!booking) return res.status(404).json({ msg: 'Not found' });
  booking.paymentStatus = paymentStatus;
  await booking.save();
  res.json({ booking });
});

// fields CRUD
router.get('/fields', authMiddleware, adminMiddleware, async (req, res) => {
  const fields = await Field.find();
  res.json({ fields });
});

router.post('/fields', authMiddleware, adminMiddleware, async (req, res) => {
  const f = await Field.create(req.body);
  res.json({ field: f });
});

// simple admin auth seed route (optional)
router.post('/seed-admin', async (req, res) => {
  // use environment ADMIN_ vars to create admin user
  const adminEmail = process.env.ADMIN_EMAIL;
  const adminPassword = process.env.ADMIN_PASSWORD;
  const User = require('../models/User');
  const bcrypt = require('bcryptjs');
  const existing = await User.findOne({ email: adminEmail });
  if (existing) return res.json({ msg: 'admin exists' });
  const hash = bcrypt.hashSync(adminPassword, 10);
  const admin = await User.create({ name: 'Admin', email: adminEmail, passwordHash: hash, isAdmin: true });
  res.json({ admin });
});

module.exports = router;
