import express from 'express';
import userAuth from '../middleware/userAuth.js';
import { getUserData } from '../Controller/userController.js';

const router = express.Router();

router.get('/data', userAuth, getUserData);

export default router;
