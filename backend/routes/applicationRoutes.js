import express from "express";
import { verifyToken } from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";
import { applyJob } from "../controllers/applicationController.js";
import {viewApplications } from "../controllers/applicationController.js";
import { updateApplicationStatus } from "../controllers/applicationController.js";

const applicationRouter = express.Router();

applicationRouter.post("/apply-job", verifyToken, authorizeRoles("admin", "user", "superadmin"), applyJob);
applicationRouter.get("/view-applications", verifyToken, authorizeRoles("admin", "superadmin", "user"), viewApplications);
applicationRouter.put("/update-status/:applicationId", verifyToken, authorizeRoles("admin", "superadmin"), updateApplicationStatus);

export default applicationRouter;