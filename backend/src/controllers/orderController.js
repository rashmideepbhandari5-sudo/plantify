import { AppError } from "../utils/AppError.js";
import { findById } from "../models/userModel.js";
import {
  createOrder,
  findAllOrders,
  findOrdersByUser,
  findOrderById,
  updateOrderStatus,
} from "../models/orderModel.js";

function validateOrder(body) {
  const items = Array.isArray(body?.items) ? body.items : [];
  if (items.length === 0) {
    return { error: "Order must contain at least one item" };
  }

  const normalized = [];
  const seen = new Set();
  for (const item of items) {
    const plantId =
      typeof item?.plant_id === "string" ? item.plant_id.trim() : "";
    const quantity = Number(item?.quantity);
    if (!plantId) {
      return { error: "Each order item needs a plant_id" };
    }
    if (!Number.isInteger(quantity) || quantity < 1) {
      return { error: "Item quantity must be a positive whole number" };
    }
    if (seen.has(plantId)) {
      return { error: "Duplicate plant in order items" };
    }
    seen.add(plantId);
    normalized.push({ plant_id: plantId, quantity });
  }

  const shippingAddress =
    typeof body?.shipping_address === "string"
      ? body.shipping_address.trim()
      : "";
  if (!shippingAddress) {
    return { error: "Shipping address is required" };
  }
  if (shippingAddress.length > 255) {
    return { error: "Shipping address must be at most 255 characters" };
  }

  return { value: { items: normalized, shippingAddress } };
}

export async function addOrder(req, res) {
  const { error, value } = validateOrder(req.body);
  if (error) {
    throw new AppError(error, 400);
  }
  const order = await createOrder({
    userId: req.userId,
    shippingAddress: value.shippingAddress,
    items: value.items,
  });
  res.status(201).json({ message: "Order placed", order });
}

export async function listMyOrders(req, res) {
  const orders = await findOrdersByUser(req.userId);
  res.json({ orders });
}

export async function listAllOrders(req, res) {
  const orders = await findAllOrders();
  res.json({ orders });
}

export async function getOrder(req, res) {
  const order = await findOrderById(req.params.id);
  if (!order) {
    throw new AppError("Order not found", 404);
  }
  if (order.user_id !== req.userId) {
    const requester = await findById(req.userId);
    if (requester?.role !== "admin") {
      throw new AppError("You cannot view this order", 403);
    }
  }
  res.json({ order });
}

export async function changeOrderStatus(req, res) {
  const status = req.body?.status;
  if (!["to_pack", "delivered"].includes(status)) {
    throw new AppError("Status must be to_pack or delivered", 400);
  }
  const order = await updateOrderStatus(req.params.id, status);
  if (!order) {
    throw new AppError("Order not found", 404);
  }
  res.json({ message: "Order updated", order });
}
