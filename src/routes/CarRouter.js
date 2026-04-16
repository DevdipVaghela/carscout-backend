import express from "express";
import multer from "multer";
import Car from "../models/Car.js";
import { getAllCars,getCarsByIds } from "../controller/CarController.js";
import { getCarById } from "../controller/CarController.js";
import { deleteCar } from "../controller/CarController.js";

const router = express.Router();
router.get("/all", getAllCars);
router.delete("/:id", deleteCar);

router.get("/:id", getCarById);
router.post("/compare", getCarsByIds);

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage });

router.post("/add", upload.array("images", 10), async (req, res) => {
  try {
    const imagePaths = req.files ? req.files.map((file) => file.path) : [];

    const car = await Car.create({
      ...req.body,
      images: imagePaths,
    });
     res.status(201).json({
      message: "Car added successfully",
      data: car,
       });

  } catch (error) {
    console.log("Route Error:", error);
    res.status(500).json({ message: error.message });
  }
});
router.get("/", async (req, res) => {
  try {
    const cars = await Car.find().sort({ createdAt: -1 });

    res.status(200).json({
      message: "Cars fetched successfully",
      data: cars,
    });
  } catch (error) {
    console.log("Get Cars Error:", error);
    res.status(500).json({ message: error.message });
  }
});
router.get("/seller/:sellerId", async (req, res) => {
  try {
    const { sellerId } = req.params;

    const cars = await Car.find({ sellerId }).sort({ createdAt: -1 });

    res.status(200).json({
      message: "Seller cars fetched successfully",
      data: cars,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error fetching seller cars",
      error: error.message,
    });
  }
});

// Get single car by id
router.get("/:id", async (req, res) => {
  try {
    const car = await Car.findById(req.params.id);

    if (!car) {
      return res.status(404).json({ message: "Car not found" });
    }

    res.status(200).json({
      message: "Car fetched successfully",
      data: car,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error fetching car",
      error: error.message,
    });
  }
});
router.put("/update/:id", upload.array("images", 10), async (req, res) => {
  try {
    const { id } = req.params;

    let updatedData = { ...req.body };

    if (req.files && req.files.length > 0) {
      updatedData.images = req.files.map((file) => file.path);
    }

    const updatedCar = await Car.findByIdAndUpdate(id, updatedData, {
      new: true,
    });

    if (!updatedCar) {
      return res.status(404).json({ message: "Car not found" });
    }

    res.status(200).json({
      message: "Car updated successfully",
      data: updatedCar,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error updating car",
      error: error.message,
    });
  }
});

// Delete car
router.delete("/delete/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const deletedCar = await Car.findByIdAndDelete(id);

    if (!deletedCar) {
      return res.status(404).json({ message: "Car not found" });
    }

    res.status(200).json({
      message: "Car deleted successfully",
      data: deletedCar,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error deleting car",
      error: error.message,
    });
  }
});


export default router;