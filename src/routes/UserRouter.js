import express from "express";
import {getAllUsers, deleteUser } from "../controller/UserController.js";

const router = express.Router();

import { registerUser, loginUser } from "../controller/UserController.js";  

import { forgotPassword, resetPassword } from "../controller/UserController.js";


// ✅ REGISTER
router.post("/register", registerUser);

// ✅ LOGIN
router.post("/login", loginUser);

router.post("/forgotpassword", forgotPassword);
router.post("/resetpassword", resetPassword);

router.get("/all", getAllUsers);
router.delete("/:id", deleteUser);

export default router;  