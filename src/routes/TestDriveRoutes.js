import express from "express";
import {
  createTestDrive,
  getSellerTestDrives,
  updateTestDriveStatus,
  getUserTestDrives,
  getSingleTestDrive,
} from "../controller/TestDriveController.js";

const router = express.Router();

router.post("/create", createTestDrive);
router.get("/seller/:sellerId", getSellerTestDrives);
router.get("/user/:userId", getUserTestDrives);
router.put("/update/:id", updateTestDriveStatus);
router.get("/:id", getSingleTestDrive);
router.get("/:id", async (req, res) => {
  try {
    const testDrive = await TestDrive.findById(req.params.id)
      .populate("userId", "name email")
      .populate("carId");
    p
    if (!testDrive) {
      return res.status(404).json({ message: "Not found" });
    }

    res.status(200).json({
      data: testDrive,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error fetching test drive",
      error: error.message,
    });
  }
});

export default router;