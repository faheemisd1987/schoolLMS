import mongoose from "mongoose";

const connectDB = async () => {
  try {
    const uri = process.env.MONGO_URL || "mongodb://localhost:27017/db_name";
    await mongoose.connect(uri);
    console.log("Database Connected Successfully ...");
  } catch (error) {
    console.log("Database connection error", error.message);

    process.exit(1);
  }
};

export default connectDB;
