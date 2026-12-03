import fs from 'node:fs/promises';
import path from 'node:path';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const pdf = require('pdf-parse/lib/pdf-parse.js');
import Document from '../models/Document.js';

export const uploadDocument = async (req, res, next) => {
  let uploadedFilePath;

  try {
    if (!req.file) {
      return res.status(400).json({
        status: 'error',
        message: 'Please upload a PDF document.'
      });
    }

    uploadedFilePath = req.file.path;

    // Read the uploaded PDF
    const fileBuffer = await fs.readFile(uploadedFilePath);

    // Extract PDF text
    const pdfData = await pdf(fileBuffer);
    const extractedText = pdfData.text.trim();

    if (!extractedText) {
      await fs.unlink(uploadedFilePath);
      return res.status(422).json({
        status: 'error',
        message: 'No readable text was found in this PDF.'
      });
    }

    // Save document information in MySQL
    const document = await Document.create({
      userId: req.user.id,
      title: req.body.title || path.parse(req.file.originalname).name,
      originalName: req.file.originalname,
      storedName: req.file.filename,
      filePath: uploadedFilePath,
      mimeType: req.file.mimetype,
      fileSize: req.file.size,
      extractedText,
      pageCount: pdfData.numpages,
      status: 'completed'
    });

    return res.status(201).json({
      status: 'success',
      message: 'PDF uploaded and processed successfully.',
      data: {
        document
      }
    });

  } catch (error) {
    if (uploadedFilePath) {
      await fs.unlink(uploadedFilePath).catch(() => {});
    }

    next(error);
  }
};

// Get all documents belonging to the logged-in user
export const getDocuments = async (req, res, next) => {
  try {
    const documents = await Document.findAll({
      where: { userId: req.user.id },
      attributes: { exclude: ['extractedText', 'filePath'] },
      order: [['createdAt', 'DESC']]
    });

    return res.status(200).json({
      status: 'success',
      results: documents.length,
      data: { documents }
    });
  } catch (error) {
    next(error);
  }
};


// Get one document by ID
export const getDocument = async (req, res, next) => {
  try {
    const document = await Document.findOne({
      where: {
        id: req.params.id,
        userId: req.user.id
      }
    });

    if (!document) {
      return res.status(404).json({
        status: 'error',
        message: 'Document not found.'
      });
    }

    return res.status(200).json({
      status: 'success',
      data: { document }
    });
  } catch (error) {
    next(error);
  }
};


// Delete a document
export const deleteDocument = async (req, res, next) => {
  try {
    const document = await Document.findOne({
      where: {
        id: req.params.id,
        userId: req.user.id
      }
    });

    if (!document) {
      return res.status(404).json({
        status: 'error',
        message: 'Document not found.'
      });
    }

    await fs.unlink(document.filePath).catch(() => {});
    await document.destroy();

    return res.status(200).json({
      status: 'success',
      message: 'Document deleted successfully.'
    });
  } catch (error) {
    next(error);
  }
};


export const searchDocument = async (req, res, next) => {
  try {
    const { query } = req.query;

    if (!query || !query.trim()) {
      return res.status(400).json({
        status: 'error',
        message: 'Please provide a search query.'
      });
    }

    const document = await Document.findOne({
      where: {
        id: req.params.id,
        userId: req.user.id
      }
    });

    if (!document) {
      return res.status(404).json({
        status: 'error',
        message: 'Document not found.'
      });
    }

    const text = document.extractedText || '';
    const searchTerm = query.trim();
    const lowerText = text.toLowerCase();
    const lowerQuery = searchTerm.toLowerCase();

    const matches = [];
    let position = 0;

    while ((position = lowerText.indexOf(lowerQuery, position)) !== -1) {
      const start = Math.max(0, position - 80);
      const end = Math.min(
        text.length,
        position + searchTerm.length + 80
      );

      matches.push({
        match: text.substring(start, end),
        position
      });

      position += lowerQuery.length;

      if (matches.length >= 50) break;
    }

    return res.status(200).json({
      status: 'success',
      message: 'Document search completed.',
      data: {
        query: searchTerm,
        totalMatches: matches.length,
        matches
      }
    });

  } catch (error) {
    next(error);
  }
};
