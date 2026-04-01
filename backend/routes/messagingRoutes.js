import express from "express";
import {createconversation,sendmessage,getconversation,getuserConversations,getadminConversations} from "../controllers/messagingController.js";
import { verifyToken } from "../middleware/authMiddleware.js";

const router=express.Router();

router.post("/create-conv", verifyToken, createconversation);
router.post("/sendmessage",verifyToken, sendmessage);
router.get("/con", verifyToken, getconversation);
router.get("/getusercon/:id", verifyToken, getuserConversations);
router.get("/getadmincon/:id", verifyToken, getadminConversations);
export default router;