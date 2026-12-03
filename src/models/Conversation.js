
import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const Conversation = sequelize.define('Conversation', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },

  userId: {
    type: DataTypes.UUID,
    allowNull: false
  },

  documentId: {
    type: DataTypes.UUID,
    allowNull: false
  },

  title: {
    type: DataTypes.STRING,
    allowNull: false,
    defaultValue: 'New Conversation'
  }

}, {
  tableName: 'conversations',
  timestamps: true,
  indexes: [
    { fields: ['userId'] },
    { fields: ['documentId'] }
  ]
});

export default Conversation;
