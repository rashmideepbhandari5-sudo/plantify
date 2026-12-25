import { AppError } from "../utils/AppError.js";
import {
  createInquiry,
  findAllInquiries,
} from "../models/inquiryModel.js";

const TOPICS = ["order", "care", "damaged", "wholesale", "other"];

export async function submitInquiry(req, res) {
  const body = req.body ?? {};
  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email =
    typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const topic = typeof body.topic === "string" ? body.topic.trim() : "";
  const message =
    typeof body.message === "string" ? body.message.trim() : "";

  if (!name) throw new AppError("Name is required", 400);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new AppError("Enter a valid email address", 400);
  }
  if (!TOPICS.includes(topic)) {
    throw new AppError(
      "Topic must be order, care, damaged, wholesale or other",
      400,
    );
  }
  if (!message) throw new AppError("Message is required", 400);

  let orderId = null;
  if (body.order_id !== undefined && body.order_id !== null && body.order_id !== "") {
    const raw = String(body.order_id).replace(/^#/, "").trim();
    const parsed = Number(raw);
    if (!Number.isInteger(parsed) || parsed < 1) {
      throw new AppError("Order number is not valid", 400);
    }
    orderId = parsed;
  }

  const inquiry = await createInquiry({
    userId: req.userId ?? null,
    orderId,
    name,
    email,
    topic,
    message,
  });
  res.status(201).json({ message: "Message sent", inquiry });
}

export async function listInquiries(req, res) {
  const inquiries = await findAllInquiries();
  res.json({ inquiries });
}
