# Fake News Detector - Backend

Backend for the Fake News Detector application built with Node.js, Express, and MongoDB.

## Setup

### Prerequisites
- Node.js v16+
- MongoDB (local or Atlas)
- OpenAI API Key or HuggingFace API Key

### Installation

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file from `.env.example`:
```bash
cp .env.example .env
```

4. Update `.env` with your credentials:
```
MONGODB_URI=mongodb://localhost:27017/fake-news-detector
JWT_SECRET=your_secure_jwt_secret_key
JWT_EXPIRE=7d
PORT=5000
NODE_ENV=development
OPENAI_API_KEY=your_openai_api_key
CORS_ORIGIN=http://localhost:5173
```

### Running

Development mode (with hot reload):
```bash
npm run dev
```

Production mode:
```bash
npm start
```

## API Endpoints

### Authentication

**POST** `/api/auth/register`
- Register a new user
- Body: `{ name, email, password }`

**POST** `/api/auth/login`
- Login user
- Body: `{ email, password }`

### Analysis (Requires JWT Token)

**POST** `/api/analyze`
- Analyze article text or URL
- Body: `{ text?, url? }` (at least one required)
- Returns: `{ label, credibilityScore, summary, suspiciousSentences, explanation }`

**GET** `/api/history`
- Get user's analysis history
- Query params: `limit=10, page=1`

**DELETE** `/api/history/:id`
- Delete specific analysis

## Architecture

- **Models**: User and Article schemas
- **Controllers**: Request handlers for auth and analysis
- **Routes**: API endpoint definitions
- **Services**: Business logic (auth, AI analysis)
- **Middleware**: Authentication, validation, error handling
- **Utils**: Text preprocessing, URL scraping

## Features

- JWT-based authentication
- Text preprocessing and analysis
- URL scraping and content extraction
- AI-powered fake news detection
- Fallback analysis when AI unavailable
- Suspicious pattern detection
- User history tracking
- Input validation
- Error handling
