const mongoose = require("mongoose");

async function connectDB(uri) {
  const mongoUri = uri || process.env.MONGO_URI || "mongodb://127.0.0.1:27017/studentDB";
  await mongoose.connect(mongoUri);
  console.log("MongoDB connected:", mongoUri);
}

module.exports = { connectDB };
