import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import Booking from './pages/Booking';
import Payment from './pages/Payment';
import Confirm from './pages/Confirm';
import Admin from './pages/Admin';

export default function App() {
  return (
    <>
      <nav className="nav">
        <div className="brand">SoccerReserve</div>
        <div>
          <Link to="/" style={{ color:'white', marginRight:12 }}>Home</Link>
          <Link to="/booking" style={{ color:'white', marginRight:12 }}>Book</Link>
          <Link to="/admin" style={{ color:'white' }}>Admin</Link>
        </div>
      </nav>

      <div className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/booking" element={<Booking />} />
          <Route path="/payment" element={<Payment />} />
          <Route path="/confirm" element={<Confirm />} />
          <Route path="/admin" element={<Admin />} />
        </Routes>
      </div>
    </>
  );
}
