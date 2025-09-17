import { Router } from "express";
import { me } from "../controllers/users-controller.js";
import authMiddleware from "../middlewares/auth-middleware.js";

const userRoutes = Router();

userRoutes.get("/me", authMiddleware, me);

export default userRoutes;
