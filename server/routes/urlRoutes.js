import express from 'express';
import { shortenUrl, getAllUrls, deleteUrl } from '../controllers/urlController.js';

const router = express.Router();

router.post('/', shortenUrl);
router.get('/', getAllUrls);
router.delete('/:id', deleteUrl);

export default router;