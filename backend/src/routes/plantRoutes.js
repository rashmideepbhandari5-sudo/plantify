import { Router } from "express";
import {
  listPlants,
  getPlant,
  addPlant,
  editPlant,
  removePlant,
} from "../controllers/plantController.js";
import { protect, requireAdmin } from "../middleware/authMiddleware.js";

const router = Router();

router.get("/", listPlants);
router.get("/:id", getPlant);
router.post("/", protect, requireAdmin, addPlant);
router.put("/:id", protect, requireAdmin, editPlant);
router.delete("/:id", protect, requireAdmin, removePlant);

export default router;
