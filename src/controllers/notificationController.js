import User from '../models/User.js';
import { sendNotificationEmail } from '../services/emailService.js';

export const sendNotification = async (req, res, next) => {
  try {
    const { subject, message } = req.body;

    if (!subject || !message) {
      return res.status(400).json({
        status: 'error',
        message: 'Subject and message are required.'
      });
    }

    const user = await User.findByPk(req.user.id);

    if (!user || !user.email) {
      return res.status(404).json({
        status: 'error',
        message: 'User email address not found.'
      });
    }

    await sendNotificationEmail(
      user.email,
      subject,
      message
    );

    return res.status(200).json({
      status: 'success',
      message: 'Notification email sent successfully.'
    });

  } catch (error) {
    next(error);
  }
};
