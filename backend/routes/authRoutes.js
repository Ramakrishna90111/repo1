import express from "express";
import { register, login } from "../controllers/authController.js";
import { verifyToken } from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";

const router = express.Router();

// ✅ PUBLIC
router.post("/register", register);
router.post("/login", login);

// ✅ PROTECTED (TEST ROUTES)
router.get(
  "/admin-dashboard",
  verifyToken,
  authorizeRoles("admin", "superadmin"),
  (req, res) => {
    res.json({ message: "Admin Dashboard" });
  }
);

router.get(
  "/user-dashboard",
  verifyToken,
  authorizeRoles("user"),
  (req, res) => {
    res.json({ message: "User Dashboard" });
  }
);

export default router;