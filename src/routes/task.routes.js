import express from "express";
import {
  createTask,
  getTasks,
  updateTask,
  deleteTask,
} from "../controllers/task.controller.js";
import { isAuthenticated } from "../middleware/auth.middleware.js";

const router = express.Router();

// all routes below require authentication
router.use(isAuthenticated);

router.post("/", createTask);
router.get("/", getTasks);
router.patch("/:id", updateTask);
router.delete("/:id", deleteTask);

export default router;
