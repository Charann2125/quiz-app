const mongoose = require("mongoose");
const dotenv = require("dotenv");

dotenv.config();

const DBConnection = {
  dbConnect: async () => {
    try {
      await mongoose.connect(process.env.DB_URI, {
        useNewUrlParser: true,
        useUnifiedTopology: true,
      });
      console.log("✅ Connected to MongoDB database.");
    } catch (err) {
      console.error("❌ Failed to connect to database:", err.message);
      process.exit(1); // Optional: stop the server if DB fails
    }
  },
};

module.exports = DBConnection;
