import express from "express";
import { resendVerificationController } from "../../controllers/user.controller.js";
import { resendVerificationLimiter } from "../../middleware/rate.limit.js";

const router = express.Router();

router.route("/resend-verification")
    .post(resendVerificationLimiter, resendVerificationController);

export { router as resendVerificationRouter };
