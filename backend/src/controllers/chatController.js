import { AppError } from "../utils/AppError.js";
import {
  createChatExchange,
  findMessagesBySession,
} from "../models/chatModel.js";

export async function sendChatMessage(req, res) {
  const body = req.body ?? {};
  const sessionId =
    typeof body.session_id === "string" ? body.session_id.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";
  const imageUrl =
    typeof body.image_url === "string" && body.image_url.trim()
      ? body.image_url.trim()
      : null;

  if (!sessionId) throw new AppError("session_id is required", 400);
  if (!message && !imageUrl) {
    throw new AppError("Message is required", 400);
  }

  const messages = await createChatExchange({
    userId: req.userId ?? null,
    sessionId,
    message: message || "Image attached",
    imageUrl,
  });
  res.status(201).json({ messages });
}

export async function listChatMessages(req, res) {
  const messages = await findMessagesBySession(req.params.sessionId);
  res.json({ messages });
}
