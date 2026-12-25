import { Router } from "express";
import {
  submitInquiry,
  listInquiries,
} from "../controllers/inquiryController.js";
import {
  protect,
  requireAdmin,
  optionalProtect,
} from "../middleware/authMiddleware.js";

const router = Router();

router.post("/", optionalProtect, submitInquiry);
router.get("/", protect, requireAdmin, listInquiries);

export default router;
