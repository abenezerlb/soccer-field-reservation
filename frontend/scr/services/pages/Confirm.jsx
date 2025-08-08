import React, { useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';

export default function Confirm(){
  const [q] = useSearchParams();
  const id = q.get('bookingId');
  useEffect(()=> {}, [id]);
  return (
    <div className="card">
      <h2>Booking Confirmed</h2>
      <p>Your booking (id: {id}) has been confirmed and registered. Check admin dashboard for details.</p>
      <Link to="/booking"><button className="btn">Back to Booking</button></Link>
    </div>
  );
}
