import express from "express";
import { resendVerificationController } from "../../controllers/user.controller.js";

const router = express.Router();

router.route("/resend-verification")
    .post(resendVerificationController);

export { router as resendVerificationRouter };
