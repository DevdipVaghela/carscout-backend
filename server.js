import express from "express";
import cors from "cors";
import path from "path";
import mongoose from "mongoose";
import { fileURLToPath } from "url";
import dbConnection from "./src/config/Db.js";
import userRoutes from "./src/routes/UserRouter.js";
import carRoutes from "./src/routes/CarRouter.js";
import inspectionReportRoutes from "./src/routes/InspectionReportRoutes.js";
import testDriveRoutes from "./src/routes/TestDriveRoutes.js";
import offerRoutes from "./src/routes/OfferRoutes.js";
import offerMessageRoutes from "./src/routes/offerMessageRoutes.js";
const app = express();

// ✅ middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/uploads", express.static("uploads"));

mongoose 
  .connect("mongodb://127.0.0.1:27017/mydb")
  .then(() => console.log("✅ DB Connected"))
  .catch((err) => console.log("❌ DB Error:", err));
  
  app.get("/", (req, res) => {
  res.send("API running");
});

// ✅ MongoDB connection
// dbConnection();


app.use("/api/user", userRoutes);
app.use("/api/cars", carRoutes);
app.use("/api/inspection-reports", inspectionReportRoutes);
app.use("/api/testdrives", testDriveRoutes);
app.use("/api/reports", inspectionReportRoutes);
app.use("/api/offers", offerRoutes);
app.use("/api/offer-messages", offerMessageRoutes);
// ✅ server start
app.listen(5000, () => {
    console.log("Server running on port 5000");
});