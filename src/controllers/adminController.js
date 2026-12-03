import User from '../models/User.js';
import Document from '../models/Document.js';

export const getAllUsers = async (req, res, next) => {
  try {
    const users = await User.findAll({
      attributes: {
        exclude: ['password', 'resetPasswordToken', 'resetPasswordExpires']
      },
      order: [['createdAt', 'DESC']]
    });

    return res.status(200).json({
      status: 'success',
      message: 'Users retrieved successfully.',
      data: {
        totalUsers: users.length,
        users
      }
    });

  } catch (error) {
    next(error);
  }
};

export const getAllDocuments = async (req, res, next) => {
  try {
    const documents = await Document.findAll({
      attributes: {
        exclude: ['extractedText', 'filePath']
      },
      order: [['createdAt', 'DESC']]
    });

    return res.status(200).json({
      status: 'success',
      message: 'Documents retrieved successfully.',
      data: {
        totalDocuments: documents.length,
        documents
      }
    });

  } catch (error) {
    next(error);
  }
};
