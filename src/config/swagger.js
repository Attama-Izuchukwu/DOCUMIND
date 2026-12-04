import swaggerJsdoc from 'swagger-jsdoc';
import dotenv from 'dotenv';

dotenv.config();

const options = {
  definition: {
    openapi: '3.0.0',

    info: {
      title: 'DOCUMIND API',
      version: '1.0.0',
      description:
        'AI Document Intelligence System API. Supports authentication, PDF document management, AI-powered document analysis, chat history, email notifications and administration.'
    },

    servers: [
  {
    url: process.env.RENDER_EXTERNAL_URL
      ? `${process.env.RENDER_EXTERNAL_URL}/api`
      : `http://localhost:${process.env.PORT || 3000}/api`,
    description: 'API Server'
  }
],

    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT'
        }
      }
    },

    security: [
      {
        bearerAuth: []
      }
    ]
  },

  apis: ['./src/routes/*.js']
};

export const specs = swaggerJsdoc(options);
