import express from 'express';
import {createProfile, getProfile, updateProfile } from '../controllers/userController.js';
import { verifyToken } from '../middleware/authMiddleware.js';

const userrouter = express.Router();

userrouter.post('/profile',verifyToken, createProfile);
userrouter.get('/profile', verifyToken, getProfile);
userrouter.put('/profile', verifyToken, updateProfile);

export default userrouter;