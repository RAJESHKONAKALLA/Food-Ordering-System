import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    // Replace with your actual MongoDB connection string or use env variable
    const MONGO_URI = "mongodb://localhost:27017/goodfood";

    await mongoose.connect(MONGO_URI);

    console.log("Database connected successfully!");
  } catch (error) {
    console.error("Database connection failed:", error.message);
    process.exit(1); // Exit the process if the connection fails
  }
};
export default connectDB;