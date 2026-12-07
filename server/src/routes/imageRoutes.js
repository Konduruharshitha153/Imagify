import express from 'express';
import {
  handleGenerateImage,
  handleEnhancePrompt,
  handleGetRandomPrompt,
  handleDownloadProxy
} from '../controllers/imageController.js';

const router = express.Router();

router.post('/generate', handleGenerateImage);
router.post('/enhance', handleEnhancePrompt);
router.get('/random-prompt', handleGetRandomPrompt);
router.get('/download', handleDownloadProxy);

export default router;
