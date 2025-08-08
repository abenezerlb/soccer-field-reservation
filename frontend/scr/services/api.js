import axios from 'axios';
const API = axios.create({ baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api' });

export const login = (data) => API.post('/auth/login', data);
export const register = (data) => API.post('/auth/register', data);

export const getFields = () => API.get('/admin/fields'); // public-ish
export const createBooking = (data, token) => API.post('/bookings', data, { headers: { Authorization: `Bearer ${token}` }});
export const createPayment = (data, token) => API.post('/payments/create', data, { headers: { Authorization: `Bearer ${token}` }});
export const confirmPayment = (data, token) => API.post('/payments/confirm', data, { headers: { Authorization: `Bearer ${token}` }});

export const adminLogin = (data) => API.post('/auth/login', data);
export const adminGetBookings = (token) => API.get('/admin/bookings', { headers: { Authorization: `Bearer ${token}` }});
export const adminUpdateBooking = (id, body, token) => API.put(`/admin/booking/${id}/status`, body, { headers: { Authorization: `Bearer ${token}` }});
