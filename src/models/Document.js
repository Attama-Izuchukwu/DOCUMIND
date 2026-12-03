
import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const Document = sequelize.define('Document', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },

  userId: {
    type: DataTypes.UUID,
    allowNull: false
  },

  title: {
    type: DataTypes.STRING,
    allowNull: false
  },

  originalName: {
    type: DataTypes.STRING,
    allowNull: false
  },

  storedName: {
    type: DataTypes.STRING,
    allowNull: false
  },

  filePath: {
    type: DataTypes.STRING,
    allowNull: false
  },

  mimeType: {
    type: DataTypes.STRING,
    allowNull: false,
    defaultValue: 'application/pdf'
  },

  fileSize: {
    type: DataTypes.BIGINT,
    allowNull: false
  },

  extractedText: {
    type: DataTypes.TEXT('long'),
    allowNull: true
  },

  pageCount: {
    type: DataTypes.INTEGER,
    allowNull: true
  },

  status: {
    type: DataTypes.ENUM(
      'pending',
      'processing',
      'completed',
      'failed'
    ),
    defaultValue: 'pending',
    allowNull: false
  },

  processingError: {
    type: DataTypes.TEXT,
    allowNull: true
  }

}, {
  tableName: 'documents',
  timestamps: true,
  indexes: [
    { fields: ['userId'] },
    { fields: ['createdAt'] }
  ]
});

export default Document;