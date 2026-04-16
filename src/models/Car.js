import mongoose from "mongoose";

const CarSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    brand: {
      type: String,
      required: true,
      trim: true,
    },
    model: {
      type: String,
      required: true,
      trim: true,
    },
    year: {
      type: Number,
      required: true,
    },
    price: {
      type: Number,
      required: true,
    },
    fuel: {
      type: String,
      required: true,
      trim: true,
    },
    transmission: {
      type: String,
      required: true,
      trim: true,
    },
    kmDriven: {
      type: Number,
      required: true,
    },
    location: {
      type: String,
      required: true,
      trim: true,
    },
    owner: {
      type: String,
      required: true,
      trim: true,
    },

    images: {
      type: [String],
      default: [],
    },

    view360Url: {
      type: String,
      default: "",
      trim: true,
    },

    engine: {
      type: String,
      default: "",
      trim: true,
    },
    mileage: {
      type: String,
      default: "",
      trim: true,
    },
    power: {
      type: String,
      default: "",
      trim: true,
    },
    seats: {
      type: Number,
      default: 0,
    },
    bodyType: {
      type: String,
      default: "",
      trim: true,
    },
    color: {
      type: String,
      default: "",
      trim: true,
    },

    accidentHistory: {
      type: Boolean,
      default: false,
    },
    insuranceValid: {
      type: Boolean,
      default: false,
    },
    sellerId: {
  type: mongoose.Schema.Types.ObjectId,
  ref: "user",
  required: true,
},

    sellerName: {
      type: String,
      required: true,
      trim: true,
    },
    sellerPhone: {
      type: String,
      required: true,
      trim: true,
    },
    status: {
  type: String,
  enum: ["available", "reserved", "sold"],
  default: "available",
},
  },
  { timestamps: true }
);

export default mongoose.model("Car", CarSchema);