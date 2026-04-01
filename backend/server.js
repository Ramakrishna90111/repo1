import express from "express";
import cors from "cors";
import db from "./models/index.js";
import dotenv from "dotenv";
import authRoutes from "./routes/authRoutes.js";
import superAdminRoutes from "./routes/superAdminRoutes.js";
import messagingRoutes from "./routes/messagingRoutes.js";
import jobRoutes from "./routes/jobRoutes.js"
import applicationRoutes from "./routes/applicationRoutes.js";
import { seedAdmin } from "./controllers/authController.js";
import userRoutes from "./routes/userRoutes.js";

const app = express();
app.use(express.json());
dotenv.config();
app.use(cors());    
const PORT = process.env.PORT || 5000;

// Auth Routes
app.use("/api/auth", authRoutes);
app.use("/api/conversation", messagingRoutes);

// Super Admin Routes
app.use("/api/superadmin", superAdminRoutes);

// Job Routes
app.use("/api/jobs", jobRoutes);

// Application Routes
app.use("/api/applications", applicationRoutes);

//User Routes
app.use("/api/user", userRoutes);

db.sequelize.sync()
  .then(async () => {
    console.log("Database connected");
    await seedAdmin();
    app.listen(process.env.PORT, () => {
      console.log(`Server running on port ${process.env.PORT}`);
    });
  })
  .catch((err) => {
    console.error(" DB connection failed:", err);
dotenv.config();
  });
