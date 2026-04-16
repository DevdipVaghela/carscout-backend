import mongoose from "mongoose";
import Offer from "../models/Offer.js";
import OfferMessage from "../models/OfferMessage.js";

export const sendOfferMessage = async (req, res) => {
  try {
    const { offerId, senderId, senderRole, price, message } = req.body;

    console.log("REQ BODY:", req.body);

    if (!offerId || !senderId || !senderRole) {
      return res.status(400).json({
        message: "offerId, senderId and senderRole are required",
      });
    }

    if (!mongoose.Types.ObjectId.isValid(offerId)) {
      return res.status(400).json({
        message: "Invalid offerId",
      });
    }

    if (!mongoose.Types.ObjectId.isValid(senderId)) {
      return res.status(400).json({
        message: "Invalid senderId",
      });
    }

    if (!["buyer", "seller"].includes(senderRole)) {
      return res.status(400).json({
        message: "senderRole must be buyer or seller",
      });
    }

    const offer = await Offer.findById(offerId);
    if (!offer) {
      return res.status(404).json({
        message: "Offer not found",
      });
    }

    const offerBuyerId = offer.buyerId?.toString();
    const offerSellerId = offer.sellerId?.toString();
    const currentSenderId = senderId?.toString();

    console.log("offerBuyerId:", offerBuyerId);
    console.log("offerSellerId:", offerSellerId);
    console.log("currentSenderId:", currentSenderId);
    console.log("senderRole:", senderRole);

    // buyer hoy to buyerId match thavu joiye
    if (senderRole === "buyer" && currentSenderId !== offerBuyerId) {
      return res.status(403).json({
        message: "Buyer is not allowed for this offer",
      });
    }

    // seller hoy to sellerId match thavu joiye
    if (senderRole === "seller" && currentSenderId !== offerSellerId) {
      return res.status(403).json({
        message: "Seller is not allowed for this offer",
      });
    }

    // accepted / rejected / completed deal ma reply bandh
    if (["accepted", "rejected", "completed"].includes(offer.status)) {
      return res.status(400).json({
        message: "This negotiation is closed",
      });
    }

    const newMessage = new OfferMessage({
      offerId,
      senderId,
      senderRole,
      price: price ? Number(price) : null,
      message: message || "",
    });

    await newMessage.save();

    if (offer.status === "pending") {
      offer.status = "negotiating";
      await offer.save();
    }

    res.status(201).json({
      message: "Message sent successfully",
      data: newMessage,
    });
  } catch (error) {
    console.error("sendOfferMessage error:", error);

    res.status(500).json({
      message: "Error sending message",
      error: error.message,
    });
  }
};

export const getOfferMessages = async (req, res) => {
  try {
    const { offerId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(offerId)) {
      return res.status(400).json({
        message: "Invalid offerId",
      });
    }

    const messages = await OfferMessage.find({ offerId })
      .populate("senderId", "name email")
      .sort({ createdAt: 1 });

    res.status(200).json({
      message: "Offer messages fetched successfully",
      data: messages,
    });
  } catch (error) {
    console.error("getOfferMessages error:", error);

    res.status(500).json({
      message: "Error fetching messages",
      error: error.message,
    });
  }
};