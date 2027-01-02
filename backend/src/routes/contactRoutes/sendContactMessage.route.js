import express from "express";
import { sendContactMessageController } from "../../controllers/contact.controller.js";
import { contactValidation } from "../../middleware/contact.validation.js";
import { contactLimiter } from "../../middleware/rate.limit.js";

const router = express.Router();

router.route("/")
    .post(contactLimiter, contactValidation, sendContactMessageController);

export { router as sendContactMessageRouter };
