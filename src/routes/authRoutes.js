import express from "express";
import { register, login, logout } from "../controllers/authController.js";
import { protect } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.post("/logout", logout);

// Example protected route
router.get("/profile", protect, (req, res) => {
  res.json({ message: "Access granted to protected route", userId: req.userId });
});

export default router;
