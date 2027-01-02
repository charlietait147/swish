import express from "express";
import { loginUserController } from "../../controllers/user.controller.js";
import { loginLimiter } from "../../middleware/rate.limit.js";

const router = express.Router();

router.route("/login")
    .post(loginLimiter, loginUserController);

export { router as loginUserRouter };