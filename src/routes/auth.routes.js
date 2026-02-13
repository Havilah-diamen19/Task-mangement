import express from "express";
import {
  register,
  login,
  logout,
} from "../controllers/auth.controller.js";

const router = express.Router();

/* =========================
   GET ROUTES (Render Pages)
========================= */

// Show Register Page
router.get("/register", (req, res) => {
  res.render("auth/signup", { title: "Sign Up" });
});

// Show Login Page
router.get("/login", (req, res) => {
  res.render("auth/login", { title: "Login" });
});


/* =========================
   POST ROUTES (Handle Forms)
========================= */

router.post("/register", register);
router.post("/login", login);
router.post("/logout", logout);

export default router;
