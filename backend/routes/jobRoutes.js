import express from "express";
import {createJob} from "../controllers/jobController.js";
import {viewJobs} from "../controllers/jobController.js";
import {viewMyJobs} from "../controllers/jobController.js";
import {updateJob} from "../controllers/jobController.js";
import {deleteJob} from "../controllers/jobController.js";
import {verifyToken} from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";

const jobRouter = express.Router();

jobRouter.post("/create-job", verifyToken, authorizeRoles("admin", "superadmin"), createJob);
jobRouter.get("/view-jobs", verifyToken, authorizeRoles("superadmin", "user"), viewJobs );
jobRouter.get("/view-myjobs", verifyToken, authorizeRoles("admin", "superadmin"), viewMyJobs );
jobRouter.put("/update-job/:jobId", verifyToken, authorizeRoles("admin", "superadmin"), updateJob);
jobRouter.delete("/delete-job/:jobId", verifyToken, authorizeRoles("admin", "superadmin"), deleteJob);

export default jobRouter;