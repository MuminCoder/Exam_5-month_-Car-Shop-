import { Router } from "express";
import authController from "../controllers/auth.controller.js";
import { checkRefreshToken } from "../middlewares/checkRefreshToken.js";

export const authRouter = Router();

authRouter.post("/register", authController.REGISTER);
authRouter.post("/verify", authController.VERIFY);
authRouter.post("/resendPassword", authController.RESEND_PASSWORD)
authRouter.post("/login", authController.LOGIN);
authRouter.post("/forgotPassword", authController.FORGOT_PASSWORD);
authRouter.post("/changePassword", authController.CHANGE_PASSWORD);
authRouter.post("/refreshToken", checkRefreshToken)