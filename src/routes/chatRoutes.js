import express from 'express';
import {
  getChatHistory,
  deleteChatHistory
} from '../controllers/chatController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect);

/**
 * @swagger
 * tags:
 *   name: Chat
 *   description: Document conversation history
 */

/**
 * @swagger
 * /chat/history/{documentId}:
 *   get:
 *     summary: Retrieve chat history for a document
 *     tags: [Chat]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: documentId
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       200:
 *         description: Chat history retrieved successfully
 *       404:
 *         description: Document not found
 */
router.get('/history/:documentId', getChatHistory);

/**
 * @swagger
 * /chat/history/{documentId}:
 *   delete:
 *     summary: Delete chat history for a document
 *     tags: [Chat]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: documentId
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       200:
 *         description: Chat history deleted successfully
 *       404:
 *         description: Document not found
 */
router.delete('/history/:documentId', deleteChatHistory);

export default router;
