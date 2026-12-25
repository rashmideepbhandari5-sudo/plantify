import { Router } from "express";
import {
  getAllUsers,
  changeUserStatus,
  changeUserRole,
  removeUser,
} from "../controllers/userController.js";
import { protect, requireAdmin } from "../middleware/authMiddleware.js";

const router = Router();

router.use(protect, requireAdmin);
router.get("/", getAllUsers);
router.patch("/:id/status", changeUserStatus);
router.patch("/:id/role", changeUserRole);
router.delete("/:id", removeUser);

export default router;
