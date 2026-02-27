import express from 'express';
import { upload } from '../config/cloudinary.js';
import { protect } from '../middleware/authMiddleware.js';
import { createFolder, getItems, getRootItems, uploadFile } from '../controllers/driveController.js';
const router = express.Router();

router.use(protect);

router.post('/folder', createFolder as any);
router.post('/upload', upload.single('file'), uploadFile);
router.get('/:folderId', getItems);
router.get('/', getRootItems);

export default router;