import Conversation from '../models/Conversation.js';
import Message from '../models/Message.js';
import Document from '../models/Document.js';

export const getChatHistory = async (req, res, next) => {
  try {
    const { documentId } = req.params;

    const document = await Document.findOne({
      where: {
        id: documentId,
        userId: req.user.id
      }
    });

    if (!document) {
      return res.status(404).json({
        status: 'error',
        message: 'Document not found.'
      });
    }

    const conversations = await Conversation.findAll({
      where: {
        documentId,
        userId: req.user.id
      },
      include: [{
        model: Message,
        as: 'messages',
        attributes: ['id', 'role', 'content', 'createdAt']
      }],
      order: [
        ['createdAt', 'DESC'],
        [{ model: Message, as: 'messages' }, 'createdAt', 'ASC']
      ]
    });

    return res.status(200).json({
      status: 'success',
      message: 'Chat history retrieved successfully.',
      data: {
        totalConversations: conversations.length,
        conversations
      }
    });

  } catch (error) {
    next(error);
  }
};


export const deleteChatHistory = async (req, res, next) => {
  try {
    const { documentId } = req.params;

    const document = await Document.findOne({
      where: {
        id: documentId,
        userId: req.user.id
      }
    });

    if (!document) {
      return res.status(404).json({
        status: 'error',
        message: 'Document not found.'
      });
    }

    const conversations = await Conversation.findAll({
      where: {
        documentId,
        userId: req.user.id
      }
    });

    for (const conversation of conversations) {
      await Message.destroy({
        where: {
          conversationId: conversation.id
        }
      });
    }

    await Conversation.destroy({
      where: {
        documentId,
        userId: req.user.id
      }
    });

    return res.status(200).json({
      status: 'success',
      message: 'Chat history deleted successfully.'
    });

  } catch (error) {
    next(error);
  }
};
