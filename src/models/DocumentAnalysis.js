
import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const DocumentAnalysis = sequelize.define('DocumentAnalysis', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },

  documentId: {
    type: DataTypes.UUID,
    allowNull: false
  },

  analysisType: {
    type: DataTypes.ENUM(
      'summary',
      'questions',
      'explanation',
      'key-points'
    ),
    allowNull: false
  },

  result: {
    type: DataTypes.TEXT('long'),
    allowNull: false
  }

}, {
  tableName: 'document_analyses',
  timestamps: true,
  indexes: [
    { fields: ['documentId'] },
    { fields: ['analysisType'] }
  ]
});

export default DocumentAnalysis;
