import express from 'express';
import { sendNotification } from '../controllers/notificationController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect);

/**
 * @swagger
 * tags:
 *   name: Notifications
 *   description: Email notification services
 */

/**
 * @swagger
 * /notifications/email:
 *   post:
 *     summary: Send an email notification
 *     tags: [Notifications]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - subject
 *               - message
 *             properties:
 *               subject:
 *                 type: string
 *                 example: DOCUMIND Notification
 *               message:
 *                 type: string
 *                 example: Your document has been processed successfully.
 *     responses:
 *       200:
 *         description: Notification email sent successfully
 *       400:
 *         description: Subject or message is missing
 *       401:
 *         description: Unauthorized
 */
router.post('/email', sendNotification);

export default router;
