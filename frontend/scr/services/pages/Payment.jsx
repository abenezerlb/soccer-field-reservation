import React, { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { createPayment, confirmPayment } from '../services/api';

export default function Payment(){
  const [searchParams] = useSearchParams();
  const bookingId = searchParams.get('bookingId');
  const [method, setMethod] = useState('Telebirr');
  const navigate = useNavigate();

  useEffect(()=> {
    if (!bookingId) navigate('/booking');
  },[]);

  const handlePay = async () => {
    try {
      const token = localStorage.getItem('token');
      // request server to create payment session (mock)
      const { data } = await createPayment({ bookingId }, token);
      // data.mockPayment has paymentRef, paymentUrl
      // For demo we just immediately confirm payment success
      // In real life: redirect to paymentUrl and confirm via webhook
      const paymentRef = data.mockPayment.paymentRef;
      const confirm = await confirmPayment({ bookingId, paymentRef, status: 'success' }, token);
      if (confirm.data.booking.paymentStatus === 'paid') {
        navigate(`/confirm?bookingId=${bookingId}`);
      } else {
        alert('Payment failed');
      }
    } catch (err) {
      alert(err.response?.data?.msg || err.message);
    }
  };

  return (
    <div className="card">
      <h3>Payment</h3>
      <div style={{marginTop:8}}>
        <label><input type="radio" name="p" checked={method==='Telebirr'} onChange={()=>setMethod('Telebirr')} /> Telebirr</label><br/>
        <label><input type="radio" name="p" checked={method==='CBE'} onChange={()=>setMethod('CBE')} /> CBE Birr</label><br/>
        <label><input type="radio" name="p" checked={method==='Bank'} onChange={()=>setMethod('Bank')} /> Bank Transfer</label>
      </div>

      <div style={{marginTop:12}}>
        <button className="btn" onClick={handlePay}>Pay Now (demo)</button>
      </div>
    </div>
  );
}
