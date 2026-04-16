import TestDrive from "../models/TestDrive.js";
import Car from "../models/Car.js";
import User from "../models/User.js";

// CREATE TEST DRIVE REQUEST
export const createTestDrive = async (req, res) => {
  try {
    const { userId, carId, date, time, location, contactNumber, note } = req.body;

     console.log("REQ BODY:", req.body);
    console.log("CAR ID:", carId);

    const car = await Car.findById(carId);
     console.log("FOUND CAR:", car);

    if (!car) {
      return res.status(404).json({
        message: "Car not found",
      });
    }

    if (!car.sellerId) {
      return res.status(400).json({
        message: "Seller not found for this car",
      });
    }

    const newTestDrive = new TestDrive({
      userId,
      sellerId: car.sellerId,
      carId,
      date,
      time,
      location,
      contactNumber,
      note,
    });

    await newTestDrive.save();

    res.status(201).json({
      message: "Test drive request created successfully",
      data: newTestDrive,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error creating test drive request",
      error: error.message,
    });
  }
};

// GET ALL TEST DRIVES FOR SELLER
export const getSellerTestDrives = async (req, res) => {
  try {
    const { sellerId } = req.params;
    console.log("SELLER ID PARAM:", sellerId);

    const testDrives = await TestDrive.find({ sellerId })
      .populate("userId", "name email")
      .populate("sellerId", "name email")
      .populate("carId")
      .sort({ createdAt: -1 });

      console.log("FOUND TEST DRIVES:", testDrives);

    res.status(200).json({
      message: "Seller test drives fetched successfully",
      data: testDrives,
    });
  } catch (error) {
    console.error("Error fetching seller test drives:", error);
    res.status(500).json({
      message: "Error fetching seller test drives",
      error: error.message,
    });
  }
};

export const getSingleTestDrive = async (req, res) => {
  try {
    const { id } = req.params;

    const testDrive = await TestDrive.findById(id)
      .populate("userId", "name email")
      .populate("sellerId", "name email")
      .populate("carId");

    if (!testDrive) {
      return res.status(404).json({
        message: "Test drive not found",
      });
    }

    res.status(200).json({
      message: "Test drive fetched successfully",
      data: testDrive,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error fetching test drive",
      error: error.message,
    });
  }
};

// UPDATE TEST DRIVE STATUS
export const updateTestDriveStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, sellerResponse, date, time } = req.body;

    const updatedTestDrive = await TestDrive.findByIdAndUpdate(
      id,
      {
        status,
        sellerResponse,
        ...(date && { date }),
        ...(time && { time }),
      },
      { new: true }
    );

    if (!updatedTestDrive) {
      return res.status(404).json({
        message: "Test drive request not found",
      });
    }

    res.status(200).json({
      message: "Test drive request updated successfully",
      data: updatedTestDrive,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error updating test drive request",
      error: error.message,
    });
  }
};

// GET TEST DRIVES FOR BUYER
export const getUserTestDrives = async (req, res) => {
  try {
    const { userId } = req.params;

    const testDrives = await TestDrive.find({ userId })
      .populate("carId")
      .populate("sellerId", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      message: "User test drives fetched successfully",
      data: testDrives,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error fetching user test drives",
      error: error.message,
    });
  }
};