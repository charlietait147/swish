import express from "express";
import { forgotPasswordController } from '../../controllers/user.controller.js';
import { forgotPasswordLimiter } from "../../middleware/rate.limit.js";

const router = express.Router();

router.route("/forgot-password")
    .post(forgotPasswordLimiter, forgotPasswordController);

export { router as forgotPasswordRouter };