import express from "express";
import { addAdmin, getAdmins, deleteAdmin, getUsers, updateAdmin } from "../controllers/superAdminController.js";
import { verifyToken } from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";

const router = express.Router();

router.post("/add-admin",verifyToken, authorizeRoles("superadmin"), addAdmin);
router.get("/admins",verifyToken, authorizeRoles("superadmin"), getAdmins);
router.delete("/delete-admin/:id", verifyToken, authorizeRoles("superadmin"), deleteAdmin);
router.put("/update-admin/:id", verifyToken, authorizeRoles("superadmin"), updateAdmin);
router.get("/users", verifyToken, authorizeRoles("superadmin"), getUsers);

export default router;