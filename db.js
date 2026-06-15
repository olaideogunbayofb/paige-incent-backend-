const mongoose = require('mongoose');

// Direct connection string (bypasses DNS SRV which can be unreliable on some networks)
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://takeoff:rhemajatto12@ac-yztkteb-shard-00-00.zzsjiwz.mongodb.net:27017,ac-yztkteb-shard-00-01.zzsjiwz.mongodb.net:27017,ac-yztkteb-shard-00-02.zzsjiwz.mongodb.net:27017/student-support-fund?ssl=true&replicaSet=atlas-picf7p-shard-0&authSource=admin&retryWrites=true&w=majority&appName=Cluster0';

const connectDB = async (retries = 3) => {
  for (let i = 0; i < retries; i++) {
    try {
      const conn = await mongoose.connect(MONGODB_URI, {
        serverSelectionTimeoutMS: 10000,
      });
      console.log(`MongoDB Connected: ${conn.connection.host}`);
      return;
    } catch (error) {
      console.error(`MongoDB connection attempt ${i + 1}/${retries} failed:`, error.message);
      if (i < retries - 1) {
        console.log('Retrying in 3 seconds...');
        await new Promise(resolve => setTimeout(resolve, 3000));
      }
    }
  }
  console.warn('MongoDB connection failed after all retries. Server will run without database.');
};

module.exports = connectDB;