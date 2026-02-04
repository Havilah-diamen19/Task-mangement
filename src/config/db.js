import mongoose from "mongoose";
import logger from "../utils/logger.js";

// 🔔 Connection event listeners (ADD THEM HERE)
mongoose.connection.on("error", (err) => {
  logger.error(`MongoDB runtime error: ${err.message}`);
});

mongoose.connection.once("open", () => {
  logger.info("MongoDB connection open");
});

export const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    logger.info("MongoDB connected successfully");
  } catch (err) {
    logger.error(`MongoDB connection error: ${err.message}`);
    process.exit(1);
  }
};
