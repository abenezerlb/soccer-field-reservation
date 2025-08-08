// run with node utils/seedFields.js after setting MONGO_URI
const mongoose = require('mongoose');
require('dotenv').config();
const Field = require('../models/Field');

mongoose.connect(process.env.MONGO_URI).then(async () => {
  await Field.deleteMany({});
  const fields = [
    { name: 'Futsal A', location: 'Addis Ababa - Bole', pricePerHour: 2500, images: ['/assets/field1.jpg'], description: 'Indoor futsal with artificial turf.' },
    { name: 'Futsal B', location: 'Addis Ababa - Kazanchis', pricePerHour: 2000, images: ['/assets/field2.jpg'], description: 'Outdoor synthetic field.' }
  ];
  await Field.insertMany(fields);
  console.log('seeded fields');
  process.exit();
});
