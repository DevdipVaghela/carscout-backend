import express from "express";
import {
  createOffer,
  getSellerOffers,
  getBuyerOffers,
  updateOfferStatus,
  markOfferCompleted,
} from "../controller/offerController.js";

const router = express.Router();

router.post("/create", createOffer);
router.get("/seller/:sellerId", getSellerOffers);
router.get("/buyer/:buyerId", getBuyerOffers);
router.put("/update-status/:offerId", updateOfferStatus);
router.put("/complete/:offerId", markOfferCompleted);


export default router;