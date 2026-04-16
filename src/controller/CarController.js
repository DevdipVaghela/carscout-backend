import Car from "../models/Car.js";


// add car
export const addCar = async (req, res) => {
  try {
    const newCar = new Car(req.body);
    await newCar.save();

    res.status(201).json({
      message: "Car added successfully",
      data: newCar,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error adding car",
      error: error.message,
    });
  }
};

// get all cars
export const getAllCars = async (req, res) => {
  try {
    const cars = await Car.find().sort({ createdAt: -1 });

    res.status(200).json({
      message: "Cars fetched successfully",
      data: cars,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error fetching cars",
      error: error.message,
    });
  }
};

export const deleteCar = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedCar = await Car.findByIdAndDelete(id);

    if (!deletedCar) {
      return res.status(404).json({
        message: "Car not found",
      });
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
};
export const getCarsByIds = async (req, res) => {
  try {
    const { ids } = req.body;

    const cars = await Car.find({
      _id: { $in: ids },
    });

    res.status(200).json({
      success: true,
      data: cars,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Compare cars fetch karva ma error",
      error: error.message,
    });
  }
};

// get single car by id
export const getCarById = async (req, res) => {
  try {
    const car = await Car.findById(req.params.id);

    if (!car) {
      return res.status(404).json({
        success: false,
        message: "Car not found",
      });
    }

    res.status(200).json({
      success: true,
      data: car,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching car",
      error: error.message,
    });
  }
};