const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const FieldSchema = new Schema({
  name: String,
  location: String,
  pricePerHour: Number,
  images: [String],
  description: String
});

module.exports = mongoose.model('Field', FieldSchema);
