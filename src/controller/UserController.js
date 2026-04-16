import User from "../models/User.js";


// REGISTER
export const registerUser = async (req, res) => {
  try {
    const user = new User(req.body);
    await user.save();
    res.send({ message: "User Registered ✅" });
  } catch (err) {
    res.status(500).send({ message: "Error ❌" });
  }
};

// LOGIN
export const loginUser = async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email, password });

  if (user) {
    res.send({ message: "Login Success ✅", user });
  } else {
    res.status(401).send({ message: "Invalid Credentials ❌" });
  }
};

// ✅ FORGOT PASSWORD
export const forgotPassword = async (req, res) => {
  const { email } = req.body;

  try {
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).send({ message: "User not found ❌" });
    }

    res.send({ message: "User found ✅", email });

  } catch (err) {
    res.status(500).send({ message: "Error ❌" });
  }
};

// ✅ RESET PASSWORD
export const resetPassword = async (req, res) => {
  const { email, password } = req.body;
  
  try {
    await User.findOneAndUpdate(
      { email },
      { password }
    );

    res.send({ message: "Password Updated ✅" });

  } catch (err) {
    res.status(500).send({ message: "Error ❌" });
  }
};
// GET ALL USERS
export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().sort({ createdAt: -1 });

    res.status(200).json({
      message: "Users fetched successfully",
      data: users,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error fetching users",
      error: error.message,
    });
  }
};

// DELETE USER
export const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedUser = await User.findByIdAndDelete(id);

    if (!deletedUser) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    res.status(200).json({
      message: "User deleted successfully",
      data: deletedUser,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error deleting user",
      error: error.message,
    });
  }
};