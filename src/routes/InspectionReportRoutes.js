import express from "express";
import { 
  createInspectionReport,
  getAllInspectionReports,
  getInspectionReportByCarId,
  getInspectionReportById,
  updateInspectionReport,
  deleteInspectionReport,
 downloadStyledReport,
} from "../controller/InspectionReportController.js";

const router = express.Router();

// Create report
router.post("/", createInspectionReport);

// Get all reports
router.get("/", getAllInspectionReports);

// Get report by carId
router.get("/car/:carId", getInspectionReportByCarId);

// Get report by report id
router.get("/:id", getInspectionReportById);

// Update report
router.put("/:id", updateInspectionReport);



// Delete report
router.delete("/:id", deleteInspectionReport);

router.get("/styled-download/:id",  downloadStyledReport);
export default router;