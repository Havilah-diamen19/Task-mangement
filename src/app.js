import dotenv from "dotenv";
import express from "express";
import session from "express-session";
import expressLayouts from "express-ejs-layouts";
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

// ✅ STATIC FILES (public is OUTSIDE src)
app.use(express.static(path.join(__dirname, "../public")));

// ===== Session =====
// ===== Session =====
app.use(
  session({
    secret: process.env.SESSION_SECRET || "secret123",
    resave: false,
    saveUninitialized: false
  })
);

// ✅ Make user global
app.use((req, res, next) => {
  res.locals.user = req.session.user || null;
  next();
});


// ===== View Engine =====
app.set("view engine", "ejs");

// ✅ VIEWS PATH (views is OUTSIDE src)
app.set("views", path.join(__dirname, "../views"));

// ✅ Layout Middleware
app.use(expressLayouts);
app.set("layout", "layout"); // uses views/layout.ejs

// ===== Routes =====
app.use("/", indexRoutes);
app.use("/", authRoutes);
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
