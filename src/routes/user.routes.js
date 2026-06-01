import { Router } from "express";
import userController from "../controllers/user.controller.js";

const router = Router();

// GET /users - Lista todos os usuários
router.get("/", userController.getAll);

export default router;
