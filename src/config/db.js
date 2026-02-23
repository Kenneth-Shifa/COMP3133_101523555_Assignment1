const mongoose = require('mongoose');

const DB_NAME = process.env.DB_NAME || 'comp3133_101523555_Assigment1';

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI || `mongodb://localhost:27017/${DB_NAME}`);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error('MongoDB connection error:', error.message);
    process.exit(1);
  }
};

module.exports = connectDB;
