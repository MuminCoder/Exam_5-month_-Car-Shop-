import { Router } from "express";
import { checkToken } from "../middlewares/checkToken.js";
import viewsController from "../controllers/views.controller.js";

export const viewsRouter = Router();

viewsRouter.get("/", viewsController.HOME_PAGE);
viewsRouter.get("/register", viewsController.REGISTER_PAGE);
viewsRouter.get("/login", viewsController.LOGIN_PAGE);
viewsRouter.get("/forgotPassword", viewsController.FORGOT_PASSWORD_PAGE);
viewsRouter.get("/changePassword", viewsController.CHANGE_PASSWORD_PAGE);