import express from "express";
import {
  sendOfferMessage,
  getOfferMessages,
} from "../controller/offerMessageController.js";

const router = express.Router();

router.post("/send", sendOfferMessage);
router.get("/:offerId", getOfferMessages);

export default router;