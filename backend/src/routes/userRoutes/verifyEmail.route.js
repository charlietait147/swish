import express from "express";
import { verifyEmailController } from "../../controllers/user.controller.js";

const router = express.Router();

router.route("/verify-email/:token")
    .post(verifyEmailController);

export { router as verifyEmailRouter };
