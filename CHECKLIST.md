# Quick Reference & Checklist

## Project Files Overview

### Root Directory Files
- **README.md** - Main project documentation
- **SETUP_GUIDE.md** - Step-by-step setup instructions
- **ARCHITECTURE.md** - System architecture & design
- **API_DOCUMENTATION.md** - Complete API reference
- **package.json** - Root package with dev scripts

### Backend Files
```
backend/
├── server.js                      # Main entry point
├── package.json                   # Dependencies
├── .env.example                   # Template env file
│
├── config/
│   ├── database.js               # MongoDB connection
│   └── constants.js              # App constants & thresholds
│
├── models/
│   ├── User.js                   # User schema + password hashing
│   └── Article.js                # Article analysis schema
│
├── controllers/
│   ├── authController.js         # Register/login handlers
│   └── analysisController.js     # Analysis & history handlers
│
├── routes/
│   ├── authRoutes.js             # Auth endpoints
│   └── analysisRoutes.js         # Analysis endpoints
│
├── middleware/
│   ├── auth.js                   # JWT verification & error handling
│   └── validation.js             # Input validation
│
├── services/
│   ├── authService.js            # Auth business logic
│   └── aiService.js              # AI analysis & fallback
│
└── utils/
    ├── textPreprocessing.js      # Text analysis utilities
    └── urlScraper.js             # URL scraping with Cheerio
```

### Frontend Files
```
frontend/
├── index.html                     # HTML entry point
├── package.json                   # Dependencies
├── vite.config.js                 # Vite configuration
├── tailwind.config.js             # Tailwind CSS config
├── postcss.config.js              # PostCSS plugins
├── .env.example                   # Template env file
├── .eslintrc.cjs                  # ESLint rules
│
├── src/
│   ├── main.jsx                   # React app entry
│   ├── App.jsx                    # Main App component
│   ├── index.css                  # Global styles & Tailwind
│   │
│   ├── pages/
│   │   ├── LandingPage.jsx        # Home page
│   │   ├── LoginPage.jsx          # Login form
│   │   ├── RegisterPage.jsx       # Registration form
│   │   ├── DashboardPage.jsx      # Analysis interface
│   │   └── HistoryPage.jsx        # Past analyses
│   │
│   ├── components/
│   │   ├── Navbar.jsx             # Navigation bar
│   │   ├── ProtectedRoute.jsx     # Route protection
│   │   ├── Alert.jsx              # Alert messages
│   │   ├── LoadingSpinner.jsx     # Loading indicator
│   │   └── AnalysisResult.jsx     # Results display
│   │
│   ├── context/
│   │   └── AuthContext.jsx        # Global auth state
│   │
│   ├── services/
│   │   ├── api.js                 # Axios instance
│   │   └── authService.js         # API calls
│   │
│   └── utils/
│       └── helpers.js             # Utility functions
```

---

## Setup Checklist

### Prerequisites
- [ ] Node.js v16+ installed
- [ ] npm installed
- [ ] MongoDB running (local or Atlas)
- [ ] OpenAI API key obtained

### Backend Setup
- [ ] Navigate to `backend/` directory
- [ ] Run `npm install`
- [ ] Copy `.env.example` to `.env`
- [ ] Fill in `.env` variables:
  - [ ] MONGODB_URI
  - [ ] JWT_SECRET
  - [ ] OPENAI_API_KEY
  - [ ] PORT=5000
  - [ ] CORS_ORIGIN=http://localhost:5173
- [ ] Run `npm run dev`
- [ ] Verify: `http://localhost:5000/api/health` returns success

### Frontend Setup
- [ ] Navigate to `frontend/` directory
- [ ] Run `npm install`
- [ ] Copy `.env.example` to `.env`
- [ ] Verify VITE_API_URL is set
- [ ] Run `npm run dev`
- [ ] Verify: Browser opens `http://localhost:5173`

### Database Setup
- [ ] MongoDB running
- [ ] Connection string in backend `.env`
- [ ] Database auto-created on first connection

---

## Key Features Checklist

### Authentication
- [ ] User registration with validation
- [ ] User login with JWT
- [ ] Password hashing with bcrypt
- [ ] Token persistence in localStorage
- [ ] Automatic logout on 401 errors
- [ ] Protected routes with AuthContext

### Analysis
- [ ] Text input analysis
- [ ] URL input analysis
- [ ] URL scraping with Cheerio
- [ ] Text preprocessing
- [ ] OpenAI integration
- [ ] Fallback analysis
- [ ] Credibility scoring (0-100)
- [ ] Label classification (Real/Fake/Uncertain)
- [ ] Suspicious sentence detection
- [ ] Summary generation
- [ ] Explanation generation

### History
- [ ] Save analyses to database
- [ ] Display history with pagination
- [ ] Delete analyses
- [ ] Filter by user
- [ ] Sort by date

### UI/UX
- [ ] Responsive design
- [ ] Loading indicators
- [ ] Error messages
- [ ] Success notifications
- [ ] Navigation
- [ ] Mobile menu

---

## Environment Variables Checklist

### Backend (.env)
```
✓ MONGODB_URI=mongodb://localhost:27017/fake-news-detector
✓ JWT_SECRET=your_secure_random_key_min_32_chars
✓ JWT_EXPIRE=7d
✓ PORT=5000
✓ NODE_ENV=development
✓ OPENAI_API_KEY=sk-your-key
✓ CORS_ORIGIN=http://localhost:5173
```

### Frontend (.env)
```
✓ VITE_API_URL=http://localhost:5000/api
```

---

## Common Commands

### Backend
```bash
npm install                # Install dependencies
npm run dev               # Development with hot reload
npm start                 # Production mode
```

### Frontend
```bash
npm install               # Install dependencies
npm run dev              # Development server
npm run build            # Production build
npm run preview          # Preview build locally
npm run lint             # Check code quality
```

### Root Directory
```bash
npm run install:all      # Install both backend and frontend
npm run dev:all          # Run both simultaneously
npm run backend:dev      # Just backend
npm run frontend:dev     # Just frontend
```

---

## Testing Flows

### Test Registration
1. Go to `http://localhost:5173/register`
2. Fill form with valid data
3. Should redirect to dashboard

### Test Login
1. Go to `http://localhost:5173/login`
2. Use registered credentials
3. Should redirect to dashboard

### Test Analysis (Text)
1. Go to Dashboard
2. Select "Paste Text"
3. Paste sample article
4. Click "Analyze Article"
5. View results

### Test Analysis (URL)
1. Go to Dashboard
2. Select "Paste URL"
3. Enter URL: `https://www.bbc.com/news`
4. Click "Analyze Article"
5. View results

### Test History
1. Go to History page
2. See all past analyses
3. Try delete button
4. Test pagination if > 10 items

---

## Troubleshooting Quick Guide

| Issue | Solution |
|-------|----------|
| MongoDB Connection Error | Check MongoDB running: `mongod` |
| CORS Error | Verify CORS_ORIGIN in backend `.env` |
| API 404 Error | Check backend running on port 5000 |
| Token Expired | Re-login to get new token |
| OpenAI Error | Check API key and account credits |
| Port Already in Use | Change PORT in `.env` |
| npm install Fails | Run `npm cache clean --force` |
| Hot Reload Not Working | Restart dev server |

---

## API Endpoints Quick Reference

### Auth
```
POST   /api/auth/register     # Create account
POST   /api/auth/login        # Sign in
```

### Analysis (Protected)
```
POST   /api/analyze           # Analyze article
GET    /api/history           # Get user history
DELETE /api/history/:id       # Delete analysis
```

### Health
```
GET    /api/health            # Check server status
```

---

## Database Collections

### Users Collection
```
{
  _id: ObjectId,
  name: String,
  email: String (unique),
  password: String (hashed),
  role: String,
  createdAt: Date
}
```

### Articles Collection
```
{
  _id: ObjectId,
  userId: ObjectId,
  originalText: String,
  sourceURL: String,
  label: String,
  credibilityScore: Number,
  summary: String,
  suspiciousSentences: Array,
  explanation: String,
  createdAt: Date
}
```

---

## Credibility Score Scale

| Score | Label | Description |
|-------|-------|-------------|
| 70-100 | Real | Likely genuine content |
| 40-69 | Uncertain | Needs verification |
| 0-39 | Fake | Likely misinformation |

---

## Code Quality Standards

### Frontend
- [ ] Use functional components
- [ ] Use React hooks
- [ ] Prop validation
- [ ] Error boundaries
- [ ] Loading states
- [ ] Responsive design

### Backend
- [ ] MVC architecture
- [ ] Input validation
- [ ] Error handling
- [ ] Async/await
- [ ] No console.log (use logging)
- [ ] Environment variables

### General
- [ ] Comments for complex logic
- [ ] Meaningful variable names
- [ ] No hardcoded values
- [ ] DRY (Don't Repeat Yourself)
- [ ] Single responsibility

---

## Performance Metrics

### Frontend
- [ ] Lighthouse Score > 80
- [ ] First Contentful Paint < 2s
- [ ] Time to Interactive < 3.5s

### Backend
- [ ] API Response < 500ms
- [ ] Analysis < 5s (with AI)
- [ ] Database Query < 100ms

---

## Security Checklist

- [ ] Password hashed with bcrypt
- [ ] JWT tokens signed
- [ ] CORS configured
- [ ] Input validation
- [ ] SQL injection protection (Mongoose)
- [ ] XSS protection (React)
- [ ] No sensitive data in logs
- [ ] .env not in version control

---

## Deployment Checklist

### Before Deployment
- [ ] All .env variables configured
- [ ] No console.log statements
- [ ] No hardcoded URLs
- [ ] API error handling working
- [ ] Database backups enabled
- [ ] Tests passing
- [ ] Build size optimized
- [ ] HTTPS configured
- [ ] CORS for production domain
- [ ] Rate limiting enabled

### After Deployment
- [ ] Health check endpoint working
- [ ] Login/Register functioning
- [ ] Analysis processing correctly
- [ ] Database queries working
- [ ] Error tracking enabled
- [ ] Monitoring active
- [ ] Backups running

---

## File Size Guidelines

| File | Guideline |
|------|-----------|
| Frontend Build | < 500KB |
| Text Limit | 5000 characters |
| History Page | 10 items default |
| API Timeout | 30 seconds |

---

## Next Steps

1. ✓ Follow SETUP_GUIDE.md for installation
2. ✓ Review ARCHITECTURE.md for design
3. ✓ Check API_DOCUMENTATION.md for endpoints
4. ✓ Test all features with provided flows
5. ✓ Deploy to production (optional)
