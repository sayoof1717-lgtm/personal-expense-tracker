const mongoose = require('mongoose');

const connectDB = async () => {
  const mongoUrl = process.env.MONGODB_URL || 'mongodb://127.0.0.1:27017/expense-tracker';
  await mongoose.connect(mongoUrl);
  console.log('Connected to MongoDB');
};

module.exports = connectDB;
