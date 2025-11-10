import { Router } from "express";
import { createUserController, getUserController, loginUserController } from "../controllers/user.controllers";

const router = Router();

router.post('/register', createUserController)
router.post('/auth/login', loginUserController)
router.get('/users/me', getUserController)

export default router;