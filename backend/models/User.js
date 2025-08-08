const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const UserSchema = new Schema({
  name: String,
  email: { type: String, unique: true, required: true },
  passwordHash: String,
  isAdmin: { type: Boolean, default: false },
  phone: String
}, { timestamps: true });

module.exports = mongoose.model('User', UserSchema);
