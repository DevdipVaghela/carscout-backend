import Offer from "../models/Offer.js";
import Car from "../models/Car.js";
import OfferMessage from "../models/OfferMessage.js";

// create first offer by buyer
export const createOffer = async (req, res) => {
  try {
    const { carId, buyerId, offerPrice, message } = req.body;

    if (!carId || !buyerId || !offerPrice) {
      return res.status(400).json({
        message: "carId, buyerId and offerPrice are required",
      });
    }

    const car = await Car.findById(carId);
    if (!car) {
      return res.status(404).json({
        message: "Car not found",
      });
    }

    if (car.status === "sold") {
      return res.status(400).json({
        message: "This car is already sold",
      });
    }

    if (car.status === "reserved") {
      return res.status(400).json({
        message: "This car is currently reserved",
      });
    }

    const newOffer = new Offer({
      carId,
      buyerId,
      sellerId: car.sellerId,
      offerPrice,
      status: "pending",
    });

    await newOffer.save();

    const firstMessage = new OfferMessage({
      offerId: newOffer._id,
      senderId: buyerId,
      senderRole: "buyer",
      price: offerPrice,
      message: message || "",
    });

    await firstMessage.save();

    res.status(201).json({
      message: "Offer created successfully",
      data: newOffer,
    });
  } catch (error) {
    console.error("createOffer error:", error);
    res.status(500).json({
      message: "Error creating offer",
      error: error.message,
    });
  }
};

export const getSellerOffers = async (req, res) => {
  try {
    const { sellerId } = req.params;

    const offers = await Offer.find({ sellerId })
      .populate("carId")
      .populate("buyerId", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      message: "Seller offers fetched successfully",
      data: offers,
    });
  } catch (error) {
    console.error("getSellerOffers error:", error);
    res.status(500).json({
      message: "Error fetching seller offers",
      error: error.message,
    });
  }
};

export const getBuyerOffers = async (req, res) => {
  try {
    const { buyerId } = req.params;

    const offers = await Offer.find({ buyerId })
      .populate("carId")
      .populate("sellerId", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      message: "Buyer offers fetched successfully",
      data: offers,
    });
  } catch (error) {
    console.error("getBuyerOffers error:", error);
    res.status(500).json({
      message: "Error fetching buyer offers",
      error: error.message,
    });
  }
};

export const updateOfferStatus = async (req, res) => {
  try {
   console.log("updateOfferStatus called");
console.log("params:", req.params);
console.log("body:", req.body);

const { offerId } = req.params;
    const { status } = req.body;

    console.log("updateOfferStatus offerId:", offerId);
    console.log("updateOfferStatus status:", status);

    if (!offerId) {
      return res.status(400).json({
        message: "offerId is required",
      });
    }

    if (!["accepted", "rejected", "negotiating", "pending"].includes(status)) {
      return res.status(400).json({
        message: "Invalid status",
      });
    }

    const offer = await Offer.findById(offerId);
    if (!offer) {
      return res.status(404).json({
        message: "Offer not found",
      });
    }

    const car = await Car.findById(offer.carId);
    if (!car) {
      return res.status(404).json({
        message: "Car not found",
      });
    }

    // accepted hoy to sold car accept na thay
    if (status === "accepted" && car.status === "sold") {
      return res.status(400).json({
        message: "This car is already sold",
      });
    }

    offer.status = status;
    await offer.save();

    if (status === "accepted") {
      car.status = "reserved";
      await car.save();

      await Offer.updateMany(
        {
          carId: offer.carId,
          _id: { $ne: offer._id },
          status: { $in: ["pending", "negotiating"] },
        },
        { $set: { status: "rejected" } }
      );
    }

    if (status === "rejected" && car.status === "reserved") {
      const acceptedOffer = await Offer.findOne({
        carId: offer.carId,
        status: "accepted",
      });

      if (!acceptedOffer) {
        car.status = "available";
        await car.save();
      }
    }

    res.status(200).json({
      message: `Offer ${status} successfully`,
      data: offer,
    });
  } catch (error) {
    console.error("updateOfferStatus error:", error);
    res.status(500).json({
      message: "Error updating offer status",
      error: error.message,
    });
  }
};

export const markOfferCompleted = async (req, res) => {
  try {
    const { offerId } = req.params;

    const offer = await Offer.findById(offerId);
    if (!offer) {
      return res.status(404).json({
        message: "Offer not found",
      });
    }

    const car = await Car.findById(offer.carId);
    if (!car) {
      return res.status(404).json({
        message: "Car not found",
      });
    }

    if (offer.status !== "accepted") {
      return res.status(400).json({
        message: "Only accepted deals can be marked as completed",
      });
    }

    offer.status = "completed";
    await offer.save();

    car.status = "sold";
    await car.save();

    res.status(200).json({
      message: "Deal marked as sold successfully",
      data: {
        offer,
        car,
      },
    });
  } catch (error) {
    console.error("markOfferCompleted error:", error);
    res.status(500).json({
      message: "Error marking deal as sold",
      error: error.message,
    });
  }
};