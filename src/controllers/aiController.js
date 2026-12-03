import Conversation from '../models/Conversation.js';
import Message from '../models/Message.js';
import Document from '../models/Document.js';
import DocumentAnalysis from '../models/DocumentAnalysis.js';
import { generateAIResponse } from '../services/groqService.js';

// Reusable function to find a user's document
const findUserDocument = async (documentId, userId) => {
  return Document.findOne({
    where: {
      id: documentId,
      userId
    }
  });
};

// 1. Summarize a document
export const summarizeDocument = async (req, res, next) => {
  try {
    const document = await findUserDocument(
      req.params.documentId,
      req.user.id
    );

    if (!document) {
      return res.status(404).json({
        status: 'error',
        message: 'Document not found.'
      });
    }

    const summary = await generateAIResponse({
      systemPrompt: 'You are DOCUMIND, an expert document summarization assistant. Produce clear, accurate and well-organized summaries.',
      userPrompt: `Summarize the following document. Include its main purpose, important ideas and conclusion:\n\n${document.extractedText}`
    });

    await DocumentAnalysis.create({
      documentId: document.id,
      analysisType: 'summary',
      result: summary
    });

    return res.status(200).json({
      status: 'success',
      message: 'Document summarized successfully.',
      data: { summary }
    });
  } catch (error) {
    next(error);
  }
};


// 2. Ask questions about a document

export const askDocument = async (req, res, next) => {
  try {
    const { question, conversationId } = req.body;

    if (!question || !question.trim()) {
      return res.status(400).json({
        status: 'error',
        message: 'Please provide a question.'
      });
    }

    const document = await findUserDocument(
      req.params.documentId,
      req.user.id
    );

    if (!document) {
      return res.status(404).json({
        status: 'error',
        message: 'Document not found.'
      });
    }

    let conversation = null;

    // Reuse an existing conversation if its ID is provided
    if (conversationId) {
      conversation = await Conversation.findOne({
        where: {
          id: conversationId,
          userId: req.user.id,
          documentId: document.id
        }
      });

      if (!conversation) {
        return res.status(404).json({
          status: 'error',
          message: 'Conversation not found.'
        });
      }
    }

    // Retrieve previous messages for context
    let previousMessages = [];

    if (conversation) {
      previousMessages = await Message.findAll({
        where: { conversationId: conversation.id },
        order: [['createdAt', 'ASC']]
      });
    }

    const chatHistory = previousMessages.map(message => {
      return `${message.role}: ${message.content}`;
    }).join('\n');

    const answer = await generateAIResponse({
      systemPrompt: 'You are DOCUMIND, an assistant that answers questions using only the supplied document. If the answer is not in the document, clearly say so. Do not invent information.',
      userPrompt: `DOCUMENT:\n${document.extractedText}\n\nPREVIOUS CONVERSATION:\n${chatHistory || 'No previous messages.'}\n\nNEW QUESTION:\n${question}`
    });

    // Create a new conversation when necessary
    if (!conversation) {
      conversation = await Conversation.create({
        userId: req.user.id,
        documentId: document.id,
        title: question.trim().substring(0, 100)
      });
    }

    // Save the user's question
    await Message.create({
      conversationId: conversation.id,
      role: 'user',
      content: question.trim()
    });

    // Save the AI's answer
    await Message.create({
      conversationId: conversation.id,
      role: 'assistant',
      content: answer
    });

    return res.status(200).json({
      status: 'success',
      message: 'Question answered successfully.',
      data: {
        conversationId: conversation.id,
        question,
        answer
      }
    });

  } catch (error) {
    next(error);
  }
};



// 3. Generate questions from a document
export const generateQuestions = async (req, res, next) => {
  try {
    const document = await findUserDocument(
      req.params.documentId,
      req.user.id
    );

    if (!document) {
      return res.status(404).json({
        status: 'error',
        message: 'Document not found.'
      });
    }

    const questions = await generateAIResponse({
      systemPrompt: 'You are DOCUMIND, an educational assistant. Generate useful questions based strictly on the supplied document.',
      userPrompt: `Generate 10 relevant questions from this document. Include a mixture of basic understanding and critical-thinking questions. Number each question:\n\n${document.extractedText}`
    });

    await DocumentAnalysis.create({
      documentId: document.id,
      analysisType: 'questions',
      result: questions
    });

    return res.status(200).json({
      status: 'success',
      message: 'Questions generated successfully.',
      data: { questions }
    });
  } catch (error) {
    next(error);
  }
};


// 4. Explain a document
export const explainDocument = async (req, res, next) => {
  try {
    const document = await findUserDocument(
      req.params.documentId,
      req.user.id
    );

    if (!document) {
      return res.status(404).json({
        status: 'error',
        message: 'Document not found.'
      });
    }

    const explanation = await generateAIResponse({
      systemPrompt: 'You are DOCUMIND, a patient educational tutor. Explain difficult ideas in simple, clear language without changing their meaning.',
      userPrompt: `Explain the important concepts in this document in simple language. Use examples where helpful:\n\n${document.extractedText}`
    });

    await DocumentAnalysis.create({
      documentId: document.id,
      analysisType: 'explanation',
      result: explanation
    });

    return res.status(200).json({
      status: 'success',
      message: 'Document explained successfully.',
      data: { explanation }
    });
  } catch (error) {
    next(error);
  }
};


// 5. Extract key points
export const extractKeyPoints = async (req, res, next) => {
  try {
    const document = await findUserDocument(
      req.params.documentId,
      req.user.id
    );

    if (!document) {
      return res.status(404).json({
        status: 'error',
        message: 'Document not found.'
      });
    }

    const keyPoints = await generateAIResponse({
      systemPrompt: 'You are DOCUMIND, an assistant that identifies the most important information in documents.',
      userPrompt: `Extract the main points, important facts, dates, names and conclusions from this document. Present them as clear bullet points:\n\n${document.extractedText}`
    });

    await DocumentAnalysis.create({
      documentId: document.id,
      analysisType: 'key-points',
      result: keyPoints
    });

    return res.status(200).json({
      status: 'success',
      message: 'Key points extracted successfully.',
      data: { keyPoints }
    });
  } catch (error) {
    next(error);
  }
};
