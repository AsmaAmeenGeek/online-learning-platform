import express from 'express';
import { getCourses, createCourse } from '../controllers/courseController.js';
import { verifyToken } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', getCourses);
router.post('/', verifyToken, createCourse);

export default router;
