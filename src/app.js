import dotenv from "dotenv";
import express from "express";
import session from "express-session";
import path from "path";
import { fileURLToPath } from "url";

import { connectDB } from "./config/db.js";
import logger from "./utils/logger.js";

// Routes
import indexRoutes from "./routes/indexRoutes.js";
import authRoutes from "./routes/auth.routes.js";
import taskRoutes from "./routes/task.routes.js";

dotenv.config();
connectDB();

const app = express();
const PORT = process.env.PORT || 5000;

// ===== ESM dirname fix =====
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ===== Middleware =====
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ✅ STATIC FILES (FIXED)
app.use(express.static(path.join(__dirname, "public")));

// ===== Session =====
app.use(
  session({
    secret: process.env.SESSION_SECRET || "secret123",
    resave: false,
    saveUninitialized: false
  })
);

// ===== View Engine =====
app.set("view engine", "ejs");

// ✅ VIEWS PATH (FIXED)
app.set("views", path.join(__dirname, "../views"));

// ===== Routes =====
app.use("/", indexRoutes);
app.use("/auth", authRoutes);
app.use("/tasks", taskRoutes);

// ===== Global Error Handler =====
app.use((err, req, res, next) => {
  logger.error(err.stack);
  res.status(500).render("error", {
    message: "Something went wrong!"
  });
});

// ===== Start Server =====
app.listen(PORT, () => {
  logger.info(`Server running on port ${PORT}`);
});
