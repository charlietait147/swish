import express from "express";
import { registerUserController } from "../../controllers/user.controller.js";
import { userRegisterValidation } from "../../middleware/user.validation.js";
import { registerLimiter } from "../../middleware/rate.limit.js";

const router = express.Router();

router.route("/register")
    .post(registerLimiter, userRegisterValidation, registerUserController);

export { router as registerUserRouter };