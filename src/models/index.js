
import User from './User.js';
import Document from './Document.js';
import Conversation from './Conversation.js';
import Message from './Message.js';
import DocumentAnalysis from './DocumentAnalysis.js';

// User relationships
User.hasMany(Document, {
  foreignKey: 'userId',
  as: 'documents',
  onDelete: 'CASCADE'
});

Document.belongsTo(User, {
  foreignKey: 'userId',
  as: 'owner'
});

User.hasMany(Conversation, {
  foreignKey: 'userId',
  as: 'conversations',
  onDelete: 'CASCADE'
});

Conversation.belongsTo(User, {
  foreignKey: 'userId',
  as: 'user'
});

// Document relationships
Document.hasMany(Conversation, {
  foreignKey: 'documentId',
  as: 'conversations',
  onDelete: 'CASCADE'
});

Conversation.belongsTo(Document, {
  foreignKey: 'documentId',
  as: 'document'
});

Document.hasMany(DocumentAnalysis, {
  foreignKey: 'documentId',
  as: 'analyses',
  onDelete: 'CASCADE'
});

DocumentAnalysis.belongsTo(Document, {
  foreignKey: 'documentId',
  as: 'document'
});

// Conversation relationships
Conversation.hasMany(Message, {
  foreignKey: 'conversationId',
  as: 'messages',
  onDelete: 'CASCADE'
});

Message.belongsTo(Conversation, {
  foreignKey: 'conversationId',
  as: 'conversation'
});

export {
  User,
  Document,
  Conversation,
  Message,
  DocumentAnalysis
};
