import { Router } from "express";
import { addCategoryController, getCategoriesController, getCategoriesPaginatedController } from "../controllers/categores.controllers";
import { authMiddleware } from "../middleware/auth.middleware";

const router = Router()

router.get('/categories', authMiddleware, getCategoriesController)
router.get('/categories/pagination', authMiddleware, getCategoriesPaginatedController)
router.post('/category', authMiddleware, addCategoryController)

export default router