import express from 'express';
import {
  summarizeDocument,
  askDocument,
  generateQuestions,
  explainDocument,
  extractKeyPoints
} from '../controllers/aiController.js';

import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect);

/**
 * @swagger
 * tags:
 *   name: AI Features
 *   description: AI-powered document intelligence using Groq
 */

/**
 * @swagger
 * /ai/summarize/{documentId}:
 *   post:
 *     summary: Generate a summary of a document
 *     tags: [AI Features]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: documentId
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Document ID
 *     responses:
 *       200:
 *         description: Document summary generated successfully
 *       404:
 *         description: Document not found
 */
router.post('/summarize/:documentId', summarizeDocument);

/**
 * @swagger
 * /ai/ask/{documentId}:
 *   post:
 *     summary: Ask a question about a document
 *     tags: [AI Features]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: documentId
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Document ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - question
 *             properties:
 *               question:
 *                 type: string
 *                 example: What is the main purpose of this document?
 *               conversationId:
 *                 type: string
 *                 format: uuid
 *                 description: Optional ID for continuing an existing conversation
 *     responses:
 *       200:
 *         description: Question answered successfully
 *       400:
 *         description: Question is missing
 *       404:
 *         description: Document or conversation not found
 */
router.post('/ask/:documentId', askDocument);

/**
 * @swagger
 * /ai/generate-questions/{documentId}:
 *   post:
 *     summary: Generate questions based on a document
 *     tags: [AI Features]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: documentId
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Document ID
 *     responses:
 *       200:
 *         description: Questions generated successfully
 *       404:
 *         description: Document not found
 */
router.post('/generate-questions/:documentId', generateQuestions);

/**
 * @swagger
 * /ai/explain/{documentId}:
 *   post:
 *     summary: Explain the content of a document
 *     tags: [AI Features]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: documentId
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Document ID
 *     responses:
 *       200:
 *         description: Document explanation generated successfully
 *       404:
 *         description: Document not found
 */
router.post('/explain/:documentId', explainDocument);

/**
 * @swagger
 * /ai/extract-key-points/{documentId}:
 *   post:
 *     summary: Extract key points from a document
 *     tags: [AI Features]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: documentId
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Document ID
 *     responses:
 *       200:
 *         description: Key points extracted successfully
 *       404:
 *         description: Document not found
 */
router.post('/extract-key-points/:documentId', extractKeyPoints);

export default router;
