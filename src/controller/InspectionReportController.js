import PDFDocument from "pdfkit";
import path from "path";
import { fileURLToPath } from "url";
import InspectionReport from "../models/InspectionReportModel.js";
import Car from "../models/Car.js";



const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
// Create report
export const createInspectionReport = async (req, res) => {
  try {
    const {
      carId,
      inspectorName,
      inspectionDate,
      status,
      overallRating,
      engineCondition,
      brakeCondition,
      tyreCondition,
      batteryStatus,
      accidentHistory,
      odometerVerified,
      serviceHistory,
      comments,
      reportPdf,
    } = req.body;

    // Check if car exists
    const carExists = await Car.findById(carId);
    if (!carExists) {
      return res.status(404).json({
        success: false,
        message: "Car not found",
      });
    }

    // Optional: one report per car
    const existingReport = await InspectionReport.findOne({ carId });
    if (existingReport) {
      return res.status(400).json({
        success: false,
        message: "Inspection report already exists for this car",
      });
    }

    const report = new InspectionReport({
      carId,
      inspectorName,
      inspectionDate,
      status,
      overallRating,
      engineCondition,
      brakeCondition,
      tyreCondition,
      batteryStatus,
      accidentHistory,
      odometerVerified,
      serviceHistory,
      comments,
      reportPdf,
    });

    const savedReport = await report.save();

    res.status(201).json({
      success: true,
      message: "Inspection report created successfully",
      data: savedReport,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error creating inspection report",
      error: error.message,
    });
  }
};

// Get all reports
export const getAllInspectionReports = async (req, res) => {
  try {
    const reports = await InspectionReport.find().populate("carId");

    res.status(200).json({
      success: true,
      count: reports.length,
      data: reports,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching inspection reports",
      error: error.message,
    });
  }
};

// Get report by carId
export const getInspectionReportByCarId = async (req, res) => {
  try {
    const { carId } = req.params;

    const report = await InspectionReport.findOne({ carId }).populate("carId");

    if (!report) {
      return res.status(404).json({
        success: false,
        message: "No inspection report found for this car",
      });
    }

    res.status(200).json({
      success: true,
      data: report,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching inspection report",
      error: error.message,
    });
  }
};

// Get report by report id
export const getInspectionReportById = async (req, res) => {
  try {
    const { id } = req.params;

    const report = await InspectionReport.findById(id).populate("carId");

    if (!report) {
      return res.status(404).json({
        success: false,
        message: "Inspection report not found",
      });
    }

    res.status(200).json({
      success: true,
      data: report,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching report by id",
      error: error.message,
    });
  }
};

// Update report
export const updateInspectionReport = async (req, res) => {
  try {
    const { id } = req.params;

    const updatedReport = await InspectionReport.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!updatedReport) {
      return res.status(404).json({
        success: false,
        message: "Inspection report not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Inspection report updated successfully",
      data: updatedReport,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error updating inspection report",
      error: error.message,
    });
  }
};

// Delete report
export const deleteInspectionReport = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedReport = await InspectionReport.findByIdAndDelete(id);

    if (!deletedReport) {
      return res.status(404).json({
        success: false,
        message: "Inspection report not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Inspection report deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error deleting inspection report",
      error: error.message,
    });
  }
};



export const downloadStyledReport = async (req, res) => {
  try {
    const { id } = req.params;

    const report = await InspectionReport.findById(id);
    if (!report) {
      return res.status(404).json({ message: "Inspection report not found" });
    }

    const car = await Car.findById(report.carId);

    const doc = new PDFDocument({
      size: "A4",
      margin: 50,
    });

    res.setHeader("Content-Type", "application/pdf");
    res.setHeader(
      "Content-Disposition",
      `attachment; filename=inspection-report-${id}.pdf`
    );

    doc.pipe(res);

    const pageWidth = doc.page.width;
    const usableWidth = pageWidth - 100;
    const left = 50;

    const primary = "#0f172a";
    const accent = "#2563eb";
    const lightBg = "#f8fafc";
    const border = "#cbd5e1";
    const success = "#16a34a";

    // ===== Header Logo =====
    const logoPath = path.join(__dirname, "../assets/logo.png");

    try {
      doc.image(logoPath, left, 35, { width: 60 });
    } catch (err) {
      // logo optional
    }

    // ===== Title =====
    doc
      .fillColor(primary)
      .fontSize(22)
      .font("Helvetica-Bold")
      .text("Certified Inspection Report", 120, 40);

    doc
      .fontSize(11)
      .font("Helvetica")
      .fillColor("#475569")
      .text("Car Scout Vehicle Verification Summary", 120, 68);

    // ===== Status Badge =====
    doc
      .roundedRect(pageWidth - 150, 40, 90, 28, 8)
      .fillColor(success)
      .fill();

    doc
      .fillColor("white")
      .fontSize(11)
      .font("Helvetica-Bold")
      .text("CERTIFIED", pageWidth - 135, 48, { width: 60, align: "center" });

    // Divider
    doc
      .moveTo(left, 105)
      .lineTo(pageWidth - 50, 105)
      .strokeColor(border)
      .lineWidth(1)
      .stroke();

    // ===== Car Info Card =====
    let y = 125;

    doc
      .roundedRect(left, y, usableWidth, 110, 12)
      .fillColor(lightBg)
      .fill()
      .strokeColor(border)
      .stroke();

    doc
      .fillColor(primary)
      .fontSize(15)
      .font("Helvetica-Bold")
      .text("Vehicle Information", left + 15, y + 12);

    doc
      .fontSize(11)
      .font("Helvetica")
      .fillColor("#111827");

    const carName = car?.name || "N/A";
    const carBrand = car?.brand || "N/A";
    const carModel = car?.model || "N/A";
    const carYear = car?.year || "N/A";
    const carFuel = car?.fuel || "N/A";
    const carPrice = car?.price || "N/A";

    doc.text(`Name: ${carName}`, left + 15, y + 42);
    doc.text(`Brand: ${carBrand}`, left + 15, y + 64);
    doc.text(`Model: ${carModel}`, left + 15, y + 86);

    doc.text(`Year: ${carYear}`, left + 290, y + 42);
    doc.text(`Fuel: ${carFuel}`, left + 290, y + 64);
    doc.text(`Price: Rs. ${carPrice}`, left + 290, y + 86);

    // ===== Report Meta =====
    y += 140;

    doc
      .fillColor(primary)
      .fontSize(15)
      .font("Helvetica-Bold")
      .text("Inspection Summary", left, y);

    y += 18;

    doc
      .moveTo(left, y)
      .lineTo(pageWidth - 50, y)
      .strokeColor(border)
      .stroke();

    y += 15;

    const metaRows = [
      ["Inspector Name", report.inspectorName || "N/A"],
      ["Inspection Date", report.inspectionDate || "N/A"],
      ["Status", report.status || "N/A"],
      ["Overall Rating", report.overallRating || "N/A"],
      ["Odometer Verified", report.odometerVerified || "N/A"],
      ["Accident History", report.accidentHistory || "N/A"],
      ["Service History", report.serviceHistory || "N/A"],
    ];

    metaRows.forEach(([label, value], index) => {
      const rowY = y + index * 28;

      doc
        .roundedRect(left, rowY, usableWidth, 24, 4)
        .fillColor(index % 2 === 0 ? "#ffffff" : "#f8fafc")
        .fill()
        .strokeColor("#e2e8f0")
        .stroke();

      doc
        .fillColor(primary)
        .font("Helvetica-Bold")
        .fontSize(10.5)
        .text(label, left + 12, rowY + 7, { width: 180 });

      doc
        .fillColor("#111827")
        .font("Helvetica")
        .text(String(value), left + 210, rowY + 7, { width: 300 });
    });

    y += metaRows.length * 28 + 28;

    // ===== Detailed Condition Table =====
    doc
      .fillColor(primary)
      .fontSize(15)
      .font("Helvetica-Bold")
      .text("Detailed Condition Report", left, y);

    y += 20;

    const tableX = left;
    const col1 = 220;
    const col2 = usableWidth - col1;
    const rowHeight = 30;

    // table header
    doc
      .roundedRect(tableX, y, usableWidth, rowHeight, 6)
      .fillColor(accent)
      .fill();

    doc
      .fillColor("white")
      .font("Helvetica-Bold")
      .fontSize(11)
      .text("Inspection Item", tableX + 12, y + 9);

    doc.text("Result", tableX + col1 + 12, y + 9);

    y += rowHeight;

    const conditionRows = [
      ["Engine Condition", report.engineCondition || "N/A"],
      ["Brake Condition", report.brakeCondition || "N/A"],
      ["Tyre Condition", report.tyreCondition || "N/A"],
      ["Battery Status", report.batteryStatus || "N/A"],
      ["Comments", report.comments || "N/A"],
    ];

    conditionRows.forEach(([item, result], index) => {
      const bg = index % 2 === 0 ? "#ffffff" : "#f8fafc";

      doc
        .rect(tableX, y, usableWidth, rowHeight)
        .fillColor(bg)
        .fill()
        .strokeColor("#cbd5e1")
        .stroke();

      doc
        .moveTo(tableX + col1, y)
        .lineTo(tableX + col1, y + rowHeight)
        .strokeColor("#cbd5e1")
        .stroke();

      doc
        .fillColor(primary)
        .font("Helvetica-Bold")
        .fontSize(10.5)
        .text(item, tableX + 12, y + 9, { width: col1 - 20 });

      doc
        .fillColor("#111827")
        .font("Helvetica")
        .text(String(result), tableX + col1 + 12, y + 9, {
          width: col2 - 20,
        });

      y += rowHeight;
    });

    // ===== Footer Note =====
    y += 30;

    doc
      .roundedRect(left, y, usableWidth, 55, 10)
      .fillColor("#eff6ff")
      .fill()
      .strokeColor("#bfdbfe")
      .stroke();

    doc
      .fillColor(primary)
      .font("Helvetica-Bold")
      .fontSize(10.5)
      .text("Note", left + 12, y + 10);

    doc
      .fillColor("#334155")
      .font("Helvetica")
      .fontSize(10)
      .text(
        "This report is generated for reference purposes based on the submitted inspection data. Buyers are advised to verify important vehicle details independently before final purchase.",
        left + 12,
        y + 25,
        { width: usableWidth - 24 }
      );

    // ===== Footer =====
    doc
      .fontSize(9)
      .fillColor("#64748b")
      .text(
        "Generated by Car Scout - Certified Vehicle Inspection System",
        left,
        doc.page.height - 40,
        { align: "center", width: usableWidth }
      );

    doc.end();
  } catch (error) {
    console.error("Error generating styled PDF:", error);
    res.status(500).json({
      message: "Error generating styled PDF",
      error: error.message,
    });
  }
};