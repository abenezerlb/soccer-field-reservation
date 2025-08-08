import React, { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import CalendarComponent from '../components/CalendarComponent';
import { createBooking } from '../services/api';

export default function Booking(){
  const [searchParams] = useSearchParams();
  const defaultFieldId = searchParams.get('fieldId') || '1';
  const [field, setField] = useState({ _id: defaultFieldId, name: 'Futsal A', pricePerHour: 2500 });
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(()=> {
    const t = localStorage.getItem('token');
    if (t) setUser({ token: t });
    // in production fetch field details from API by id
  },[]);

  const handleCreateBooking = async (payload) => {
    try {
      if (!user) {
        // for demo: create guest token by registering or prompt login
        alert('Please login (or register) first. For demo use register/login routes.');
        return;
      }
      // booking payload: fieldId, date, startTime, endTime, durationHours, totalAmount, paymentMethod
      const res = await createBooking(payload, user.token);
      // create payment intent next
      const bookingId = res.data.booking._id;
      // redirect to payment page
      navigate(`/payment?bookingId=${bookingId}`);
    } catch (err) {
      alert(err.response?.data?.msg || err.message);
    }
  };

  return (
    <>
      <div className="header">
        <h2>Booking — {field.name}</h2>
        <p className="small">Max booking time: 3 hours</p>
      </div>

      <div className="card">
        <CalendarComponent fieldId={field._id} onBook={handleCreateBooking} />
      </div>
    </>
  );
}
