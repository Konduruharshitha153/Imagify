import express from 'express';
import {
  getAllHistory,
  toggleLike,
  deleteHistoryItem
} from '../controllers/historyController.js';

const router = express.Router();

router.get('/', getAllHistory);
router.post('/like/:id', toggleLike);
router.delete('/:id', deleteHistoryItem);

export default router;
