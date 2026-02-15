# Fake News Detector for Students

A full-stack web application for detecting fake news and analyzing article credibility using AI/NLP.

## Project Overview

**Goal**: Help students identify misinformation by analyzing article content and providing credibility scores, suspicious patterns, and detailed explanations.

**Tech Stack**:
- **Frontend**: React 18 (Vite) + Tailwind CSS
- **Backend**: Node.js + Express
- **Database**: MongoDB + Mongoose
- **Authentication**: JWT + bcrypt
- **AI/NLP**: OpenAI API
- **URL Scraping**: axios + cheerio

## Quick Start

### Prerequisites
- Node.js v16+
- MongoDB (local or cloud)
- OpenAI API key

### Backend Setup

```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your credentials
npm run dev
```

Server runs on `http://localhost:5000`

### Frontend Setup

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

App runs on `http://localhost:5173`

## Features

### 1. Article Analysis
- Paste article text or provide URL
- Automatic web scraping for URLs
- Text preprocessing and normalization

### 2. AI-Powered Detection
- OpenAI GPT-3.5 for deep analysis
- Fallback analysis when AI unavailable
- Suspicious pattern detection

### 3. Results & Scoring
- **Credibility Score**: 0-100%
- **Label**: Real / Fake / Uncertain
- **Summary**: 3-5 line overview
- **Suspicious Sentences**: Highlighted problematic content
- **Detailed Explanation**: Why it's classified as such

### 4. User Features
- JWT-based authentication
- User history tracking
- Pagination support
- Responsive UI

## API Endpoints

### Authentication
- `POST /api/auth/register` - Create account
- `POST /api/auth/login` - Sign in

### Analysis (Protected)
- `POST /api/analyze` - Analyze article
- `GET /api/history` - Get user's history
- `DELETE /api/history/:id` - Delete analysis

## Database Schema

### User
```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  role: String (user|admin),
  createdAt: Date
}
```

### Article
```javascript
{
  userId: ObjectId (ref User),
  originalText: String,
  sourceURL: String,
  label: String (Real|Fake|Uncertain),
  credibilityScore: Number (0-100),
  summary: String,
  suspiciousSentences: [{
    sentence: String,
    reason: String,
    suspicionLevel: String
  }],
  explanation: String,
  createdAt: Date
}
```

## Project Structure

```
aiproject/
├── backend/
│   ├── config/              # Configuration files
│   ├── controllers/         # Request handlers
│   ├── models/             # MongoDB schemas
│   ├── routes/             # API routes
│   ├── middleware/         # Auth, validation
│   ├── services/           # Business logic
│   ├── utils/              # Helpers
│   ├── server.js           # Entry point
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── components/     # Reusable components
    │   ├── pages/         # Page components
    │   ├── context/       # React context
    │   ├── services/      # API calls
    │   ├── utils/         # Helpers
    │   └── App.jsx
    ├── index.html
    └── package.json
```

## Key Components

### Backend
- **MVC Architecture**: Models, Controllers, Routes
- **JWT Middleware**: Protected endpoint authentication
- **Text Preprocessing**: Sentence extraction, metrics
- **Suspicious Pattern Detection**: Emotional words, clickbait
- **URL Scraping**: Content extraction from URLs
- **Fallback Analysis**: Works without AI API

### Frontend
- **Protected Routes**: AuthContext-based access control
- **Auth Pages**: Register, Login with form validation
- **Dashboard**: Dual input (text/URL) with analysis
- **History Page**: Paginated results with delete
- **Responsive Design**: Mobile-friendly layout
- **Error Handling**: Alert components for feedback

## Security Features

- ✓ Password hashing with bcrypt
- ✓ JWT token-based authentication
- ✓ Protected API routes
- ✓ Input validation & sanitization
- ✓ CORS configuration
- ✓ Environment variable protection

## Performance

- Lazy loading for routes
- Pagination on history (default 10 per page)
- Text truncation (5000 char limit)
- Efficient database indexing
- API response caching ready

## Future Enhancements

- [ ] Multiple AI provider support
- [ ] User subscription tiers
- [ ] Admin dashboard
- [ ] Browser extension
- [ ] API rate limiting
- [ ] Social sharing features
- [ ] Real-time notifications
- [ ] Advanced filtering/search

## Environment Configuration

### Backend (.env)
```
MONGODB_URI=mongodb://localhost:27017/fake-news-detector
JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRE=7d
PORT=5000
NODE_ENV=development
OPENAI_API_KEY=your_openai_api_key
CORS_ORIGIN=http://localhost:5173
```

### Frontend (.env)
```
VITE_API_URL=http://localhost:5000/api
```

## Installation & Deployment Notes

1. **Local Development**: Follow Quick Start above
2. **MongoDB Setup**: 
   - Local: `mongod`
   - Cloud: Use MongoDB Atlas connection string
3. **OpenAI API**: Get key from https://platform.openai.com
4. **CORS**: Configured for localhost, update for production

## License

MIT

## Support

For issues or questions, please open a GitHub issue.
