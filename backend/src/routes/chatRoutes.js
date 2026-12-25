import { Router } from "express";
import {
  sendChatMessage,
  listChatMessages,
} from "../controllers/chatController.js";
import { optionalProtect } from "../middleware/authMiddleware.js";

const router = Router();

router.post("/messages", optionalProtect, sendChatMessage);
router.get("/messages/:sessionId", optionalProtect, listChatMessages);

export default router;
