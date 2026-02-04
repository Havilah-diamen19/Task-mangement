import express from "express";
import Task from "../models/Task.js";
import { isAuthenticated } from "../middleware/auth.middleware.js";

const router = express.Router();

// Public homepage
router.get("/", (req, res) => {
  res.render("index", { tasks: [], filter: "" });
});


// Protected dashboard
router.get("/dashboard", isAuthenticated, async (req, res, next) => {
  try {
    const filter = req.query.filter || "";
    const query = { user: req.session.userId };

    if (filter) query.status = filter;

    const tasks = await Task.find(query).sort({ createdAt: -1 });
    res.render("index", { tasks, filter });
  } catch (err) {
    next(err);
  }
});

export default router;
