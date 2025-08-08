const express = require('express');
const router = express.Router();
const Booking = require('../models/Booking');
const { v4: uuidv4 } = require('uuid');
const { authMiddleware } = require('../middleware/auth');

/*
  NOTE: This file contains mock endpoints.
  Replace these endpoints with real Telebirr/CBE/bank integration.
  - For Telebirr/CBE you will implement a server-to-server call and webhook to mark booking paid.
  - Here we simulate immediate success.
*/

// create payment intent (mock)
router.post('/create', authMiddleware, async (req, res) => {
  const { bookingId } = req.body;
  const booking = await Booking.findById(bookingId).populate('field');
  if (!booking) return res.status(404).json({ msg: 'Booking not found' });

  // If you integrate Telebirr/CBE: generate a payment session here and return redirect info.
  // For now return mock payment info:
  const mockPayment = {
    paymentUrl: `${process.env.FRONTEND_URL || 'http://localhost:5173'}/payment?bookingId=${bookingId}`,
    paymentRef: uuidv4()
  };
  // store paymentRef temporarily
  booking.paymentRef = mockPayment.paymentRef;
  await booking.save();

  res.json({ mockPayment });
});

// confirm payment (mock callback)
router.post('/confirm', authMiddleware, async (req, res) => {
  const { bookingId, paymentRef, status } = req.body;
  // For real payments: implement webhook verification & mark as paid
  const booking = await Booking.findById(bookingId);
  if (!booking) return res.status(404).json({ msg: 'Booking not found' });

  if (status === 'success' && booking.paymentRef === paymentRef) {
    booking.paymentStatus = 'paid';
    await booking.save();
    return res.json({ msg: 'Payment confirmed', booking });
  } else {
    booking.paymentStatus = 'failed';
    await booking.save();
    return res.status(400).json({ msg: 'Payment failed', booking });
  }
});

module.exports = router;
