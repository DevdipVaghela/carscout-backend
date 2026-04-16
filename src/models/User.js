import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
   role: {
    type: String,
    enum: ["buyer", "seller"],
    required: true
  },
});

export default mongoose.model("User", UserSchema);