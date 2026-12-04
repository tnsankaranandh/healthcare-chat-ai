const mongoose = require("mongoose");

// Reuse one connection across requests (Vercel keeps the function warm between calls).
let connectionPromise = null;

const connectDB = () => {
  if (mongoose.connection.readyState === 1) return Promise.resolve(mongoose.connection);
  if (!connectionPromise) {
    connectionPromise = mongoose
      .connect(process.env.MONGO_URI)
      .then((m) => {
        console.log("MongoDB connected");
        return m.connection;
      })
      .catch((err) => {
        console.error("MongoDB connection failed", err);
        connectionPromise = null;
        throw err;
      });
  }
  return connectionPromise;
};

module.exports = connectDB;
