import mongoose from "mongoose";

const inspectionReportSchema = new mongoose.Schema(
  {
    carId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Car",
      required: true,
    },

    inspectorName: {
      type: String,
      required: true,
      trim: true,
    },

    inspectionDate: {
      type: Date,
      required: true,
    },

    status: {
      type: String,
      enum: ["Pending", "Completed", "Rejected"],
      default: "Completed",
    },

    overallRating: {
      type: Number,
      min: 0,
      max: 5,
      default: 0,
    },

    engineCondition: {
      type: String,
      default: "",
      trim: true,
    },

    brakeCondition: {
      type: String,
      default: "",
      trim: true,
    },

    tyreCondition: {
      type: String,
      default: "",
      trim: true,
    },

    batteryStatus: {
      type: String,
      default: "",
      trim: true,
    },

    accidentHistory: {
      type: String,
      default: "",
      trim: true,
    },

    odometerVerified: {
      type: Boolean,
      default: false,
    },

    serviceHistory: {
      type: String,
      default: "",
      trim: true,
    },

    comments: {
      type: String,
      default: "",
      trim: true,
    },

    reportPdf: {
      type: String,
      default: "",
      trim: true,
    },
  },
  { timestamps: true }
);

export default mongoose.model("InspectionReport", inspectionReportSchema);