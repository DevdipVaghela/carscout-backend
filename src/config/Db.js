import mongoose from "mongoose";

const dbConnection = async () => {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/mydb");
    console.log("✅ DB Connected");
  } catch (err) {
    console.log("❌ DB Error:", err);
  }
};

export default dbConnection;