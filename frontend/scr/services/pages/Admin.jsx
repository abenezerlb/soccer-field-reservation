import React, { useEffect, useState } from 'react';
import { adminLogin, adminGetBookings, adminUpdateBooking } from '../services/api';

export default function Admin() {
  const [email, setEmail] = useState('');
  const [pass, setPass] = useState('');
  const [token, setToken] = useState(localStorage.getItem('admin_token'));
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    if (token) loadBookings();
  }, [token]);

  const handleLogin = async () => {
    try {
      const res = await adminLogin({ email, password: pass });
      const t = res.data.token;
      localStorage.setItem('admin_token', t);
      setToken(t);
    } catch (err) {
      alert(err.response?.data?.msg || err.message);
    }
  };

  const loadBookings = async () => {
    try {
      const res = await adminGetBookings(token);
      setBookings(res.data.bookings);
    } catch (err) {
      console.error(err);
      alert('Failed to fetch bookings (check token)');
    }
  };

  const changeStatus = async (id, status) => {
    try {
      await adminUpdateBooking(id, { paymentStatus: status }, token);
      loadBookings();
    } catch (err) { alert('failed'); }
  };

  if (!token) {
    return (
      <div className="card">
        <h3>Admin Login</h3>
        <input placeholder="email" value={email} onChange={e => setEmail(e.target.value)} /><br />
        <input placeholder="password" type="password" value={pass} onChange={e => setPass(e.target.value)} /><br />
        <button className="btn" onClick={handleLogin}>Login</button>
      </div>
    );
  }

  return (
    <div>
      <h2>Admin Dashboard</h2>
      <div className="card">
        <table className="admin-table">
          <thead>
            <tr><th>#</th><th>User</th><th>Field</th><th>Date</th><th>Time</th><th>Amount</th><th>Payment</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {bookings.map((b, i) => (
              <tr key={b._id}>
                <td>{i + 1}</td>
                <td>{b.user?.email || b.user}</td>
                <td>{b.field?.name}</td>
                <td>{b.date}</td>
                <td>{b.startTime} - {b.endTime}</td>
                <td>{b.totalAmount}</td>
                <td>{b.paymentStatus}</td>
                <td>
                  <button className="btn" onClick={() => changeStatus(b._id, 'paid')}>Mark Paid</button>
                  <button style={{ marginLeft: 6 }} onClick={() => changeStatus(b._id, 'failed')}>Mark Failed</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
