import { Router } from "express";
import {
  addOrder,
  listMyOrders,
  listAllOrders,
  getOrder,
  changeOrderStatus,
} from "../controllers/orderController.js";
import { protect, requireAdmin } from "../middleware/authMiddleware.js";

const router = Router();

router.post("/", protect, addOrder);
router.get("/my", protect, listMyOrders);
router.get("/", protect, requireAdmin, listAllOrders);
router.get("/:id", protect, getOrder);
router.patch("/:id/status", protect, requireAdmin, changeOrderStatus);

export default router;
