import { Router } from "express";
import { authMiddleware } from "../middleware/auth.middleware";
import { addBanksController, getBanksController, updateBankController } from "../controllers/banks.controllers";

const router = Router();

router.get('/banks', authMiddleware, getBanksController);
router.post('/banks', authMiddleware, addBanksController);
router.patch('/banks/:id', authMiddleware, updateBankController)

export default router;