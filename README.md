# DOCUMIND – AI Document Intelligence System

DOCUMIND is an AI-powered document intelligence system that allows users to upload PDF documents, extract their contents, and interact with them using artificial intelligence.

The system uses the Groq API to provide intelligent document analysis, including summarization, question answering, key-point extraction, explanations, and question generation.

## Features

- **User Authentication:** Secure registration and login using JWT and password hashing.
- **Password Recovery:** Forgot password and reset password functionality using email verification.
- **PDF Upload:** Upload PDF documents and automatically extract their text.
- **Document Management:** View, retrieve, search, and delete uploaded documents.
- **AI Summarization:** Generate summaries of uploaded documents.
- **AI Question Answering:** Ask questions about document contents.
- **Question Generation:** Automatically generate questions from uploaded documents.
- **AI Explanations:** Get simplified explanations of document content.
- **Key Point Extraction:** Extract important information from documents.
- **Chat History:** Save, retrieve, and delete conversations associated with documents.
- **Email Notifications:** Send email notifications using Nodemailer.
- **Role-Based Access Control:** Restrict administrative features to authorized administrators.
- **API Documentation:** Interactive API documentation using Swagger UI.

## Technologies Used

### Backend
- Node.js
- Express.js
- JavaScript

### Database
- MySQL
- Sequelize ORM

### Artificial Intelligence
- Groq API

### Authentication and Security
- JSON Web Token (JWT)
- bcryptjs
- Express Validator

### Other Tools and Libraries
- Multer – PDF file uploads
- pdf-parse – PDF text extraction
- Nodemailer – Email notifications
- Swagger – API documentation
- Postman – API testing

## Project Structure

```text
DOCUMIND/
├── src/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── app.js
│   └── server.js
├── uploads/
├── .env
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate into the project directory

```bash
cd DOCUMIND
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the root directory and provide the required configuration:

```env
PORT=3000

JWT_SECRET=your_jwt_secret
JWT_EXPIRATION=90d

GROQ_API_KEY=your_groq_api_key
GROQ_MODEL=openai/gpt-oss-120b

EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_email_app_password
```

Add your MySQL database configuration using the variable names required by your Sequelize configuration.

### 5. Set up the database

Create a MySQL database and configure its connection details in your environment variables.

Ensure MySQL is running before starting the application.

### 6. Start the application

Use the development or start command configured in your `package.json`.

For example:

```bash
npm run dev
```

## API Documentation

DOCUMIND provides interactive API documentation through Swagger UI.

After starting the server, visit:

```text
http://localhost:3000/api-docs/
```

## API Endpoints

All API endpoints are prefixed with `/api`.

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/auth/register` | Register a user |
| POST | `/auth/login` | Login |
| POST | `/auth/forgot-password` | Request password reset |
| PUT | `/auth/reset-password` | Reset password |

### Users

| Method | Endpoint | Description |
|---|---|---|
| GET | `/users/profile` | Retrieve user profile |

### Documents

| Method | Endpoint | Description |
|---|---|---|
| POST | `/documents/upload` | Upload a PDF |
| GET | `/documents` | Retrieve user documents |
| GET | `/documents/:id` | Retrieve a document |
| DELETE | `/documents/:id` | Delete a document |
| GET | `/documents/:id/search` | Search document content |

### AI Services

| Method | Endpoint | Description |
|---|---|---|
| POST | `/ai/summarize/:documentId` | Summarize a document |
| POST | `/ai/ask/:documentId` | Ask questions about a document |
| POST | `/ai/generate-questions/:documentId` | Generate questions |
| POST | `/ai/explain/:documentId` | Explain document content |
| POST | `/ai/extract-key-points/:documentId` | Extract key points |

### Chat History

| Method | Endpoint | Description |
|---|---|---|
| GET | `/chat/history/:documentId` | Retrieve chat history |
| DELETE | `/chat/history/:documentId` | Delete chat history |

### Notifications

| Method | Endpoint | Description |
|---|---|---|
| POST | `/notifications/email` | Send email notification |

### Administration

| Method | Endpoint | Description |
|---|---|---|
| GET | `/admin/users` | Retrieve all users |
| GET | `/admin/documents` | Retrieve all documents |

## Security

- Passwords are securely hashed before storage.
- JWT authentication protects private endpoints.
- Role-based authorization restricts administrative access.
- Environment variables are used to protect sensitive configuration.
- Users can access only their own documents.

## Testing

API endpoints were tested using Postman and Swagger UI.

Testing covers authentication, document management, AI services, chat history, email notifications, and administrative access.

## Author

**Attama Izuchukwu Promise**

Project: AI Document Intelligence System (DOCUMIND)

## License

This project was developed for academic purposes.
