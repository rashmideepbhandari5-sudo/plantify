import "dotenv/config";
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import { logger } from "./src/middleware/logger.js";
import { notFound } from "./src/middleware/notFound.js";
import { errorHandler } from "./src/middleware/errorHandler.js";
import { initDb } from "./src/config/initDb.js";
import authRoutes from "./src/routes/authRoutes.js";

const app = express();
const PORT = process.env.PORT || 8000;

// Middleware first, routes after
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
  }),
);
app.use(express.json());
app.use(cookieParser());
app.use(logger);

// Routes
app.use("/api/auth", authRoutes);

app.get("/", (req, res) => {
  res.send("Plantify backend says hello");
});

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "server is healthy" });
});

app.get("/api/about", (req, res) => {
  res.json({ project: "Plantify", version: "1.0.0" });
});

// These two must stay last
app.use(notFound);
app.use(errorHandler);

async function start() {
  try {
    await initDb();
    app.listen(PORT, "127.0.0.1", () => {
      console.log(`Server started on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error.message);
    process.exit(1);
  }
}

start();
