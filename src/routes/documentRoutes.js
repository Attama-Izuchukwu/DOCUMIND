import express from 'express';
import {
  uploadDocument,
  getDocuments,
  getDocument,
  deleteDocument,
  searchDocument
} from '../controllers/documentController.js';
import { protect } from '../middleware/authMiddleware.js';
import upload from '../config/multer.js';

const router = express.Router();

router.use(protect);

/**
 * @swagger
 * tags:
 *   name: Documents
 *   description: PDF document management
 */

/**
 * @swagger
 * /documents/upload:
 *   post:
 *     summary: Upload and process a PDF document
 *     tags: [Documents]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required:
 *               - document
 *             properties:
 *               document:
 *                 type: string
 *                 format: binary
 *                 description: PDF file to upload
 *               title:
 *                 type: string
 *                 description: Optional document title
 *     responses:
 *       201:
 *         description: PDF uploaded and processed successfully
 *       400:
 *         description: No PDF file provided
 *       422:
 *         description: No readable text found in PDF
 */
router.post('/upload', upload.single('document'), uploadDocument);

/**
 * @swagger
 * /documents:
 *   get:
 *     summary: Get all documents belonging to the logged-in user
 *     tags: [Documents]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Documents retrieved successfully
 *       401:
 *         description: Unauthorized
 */
router.get('/', getDocuments);

/**
 /**
 * @swagger
 * /documents/{id}/search:
 *   get:
 *     summary: Search within an uploaded document
 *     tags: [Documents]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: The ID of the document.
 *       - in: query
 *         name: query
 *         required: true
 *         schema:
 *           type: string
 *         description: The word or phrase to search for in the document.
 *     responses:
 *       200:
 *         description: Search results retrieved successfully
 *       400:
 *         description: Search query is missing or invalid
 *       404:
 *         description: Document not found
 */
router.get('/:id/search', searchDocument);

/**
 * @swagger
 * /documents/{id}:
 *   get:
 *     summary: Get a specific document
 *     tags: [Documents]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Document ID
 *     responses:
 *       200:
 *         description: Document retrieved successfully
 *       404:
 *         description: Document not found
 */
router.get('/:id', getDocument);

/**
 * @swagger
 * /documents/{id}:
 *   delete:
 *     summary: Delete a document
 *     tags: [Documents]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Document ID
 *     responses:
 *       200:
 *         description: Document deleted successfully
 *       404:
 *         description: Document not found
 */
router.delete('/:id', deleteDocument);

export default router;
