import { AppError } from "../utils/AppError.js";
import {
  listUsers,
  updateUserStatus,
  updateUserRole,
  deleteUser,
} from "../models/userModel.js";

export async function getAllUsers(req, res) {
  const users = await listUsers();
  res.json({ users });
}

export async function changeUserStatus(req, res) {
  const status = req.body?.account_status;
  if (!["active", "disabled"].includes(status)) {
    throw new AppError("Account status must be active or disabled", 400);
  }
  if (Number(req.params.id) === req.userId) {
    throw new AppError("You cannot change your own account status", 400);
  }
  const user = await updateUserStatus(req.params.id, status);
  if (!user) {
    throw new AppError("User not found", 404);
  }
  res.json({ message: "User updated", user });
}

export async function changeUserRole(req, res) {
  const role = req.body?.role;
  if (!["customer", "admin"].includes(role)) {
    throw new AppError("Role must be customer or admin", 400);
  }
  if (Number(req.params.id) === req.userId) {
    throw new AppError("You cannot change your own role", 400);
  }
  const user = await updateUserRole(req.params.id, role);
  if (!user) {
    throw new AppError("User not found", 404);
  }
  res.json({ message: "User updated", user });
}

export async function removeUser(req, res) {
  if (Number(req.params.id) === req.userId) {
    throw new AppError("You cannot remove your own account", 400);
  }
  const deleted = await deleteUser(req.params.id);
  if (!deleted) {
    throw new AppError("User not found or cannot be removed", 404);
  }
  res.json({ message: "User removed" });
}
