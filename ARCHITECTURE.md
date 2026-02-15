# Architecture Overview

Comprehensive guide to the Fake News Detector application architecture.

## System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                     FAKE NEWS DETECTOR                           │
└─────────────────────────────────────────────────────────────────┘

┌──────────────────────────────┐       ┌──────────────────────────────┐
│      FRONTEND (React/Vite)   │       │   BACKEND (Node/Express)     │
├──────────────────────────────┤       ├──────────────────────────────┤
│ • Landing Page               │       │ • Authentication Routes      │
│ • Auth Pages (Login/Reg)     │◄─────►│ • Analysis Routes            │
│ • Dashboard                  │ HTTPS │ • User Management            │
│ • History Page               │       │ • Analysis Logic             │
│ • Components                 │       │ • AI Integration             │
│ • Context (AuthContext)      │       │ • URL Scraping               │
│ • API Services               │       │ • Text Processing            │
└──────────────────────────────┘       └──────────────────────────────┘
          ▲ localhost:5173                      ▲ localhost:5000
          │                                      │
          └──────────────────┬───────────────────┘
                             │
                    Port 5000: REST API
                    JSON over HTTPS
                    JWT Authentication

┌──────────────────────────────┐       ┌──────────────────────────────┐
│   EXTERNAL SERVICES          │       │   DATABASE LAYER             │
├──────────────────────────────┤       ├──────────────────────────────┤
│ • OpenAI API (GPT-3.5)       │       │ • MongoDB                    │
│   - Text Analysis            │       │ • Collections:               │
│   - Credibility Scoring      │       │   - Users                    │
│   - Explanation Generation   │       │   - Articles                 │
│                              │       │ • Indexes:                   │
│ • External Websites          │       │   - userId, createdAt        │
│   (URL Scraping via Cheerio) │       │                              │
└──────────────────────────────┘       └──────────────────────────────┘
```

## Frontend Architecture

### Component Hierarchy

```
App
├── Navbar
│   ├── Navigation Links
│   └── User Menu
├── Routes
│   ├── LandingPage
│   │   ├── Hero Section
│   │   ├── Features Section
│   │   ├── How It Works
│   │   └── CTA Section
│   │
│   ├── LoginPage
│   │   └── Login Form
│   │
│   ├── RegisterPage
│   │   └── Registration Form
│   │
│   ├── ProtectedRoute
│   │   ├── DashboardPage
│   │   │   ├── Input Selector (Text/URL)
│   │   │   ├── Textarea or URL Input
│   │   │   ├── Analyze Button
│   │   │   ├── AnalysisResult (conditional)
│   │   │   └── Tips & Legend Sidebar
│   │   │
│   │   └── HistoryPage
│   │       ├── Analysis List
│   │       ├── AnalysisResult (multiple)
│   │       └── Pagination
│   │
│   └── Shared Components
│       ├── Alert
│       ├── LoadingSpinner
│       └── AnalysisResult
└── AuthContext Provider
    └── Authentication State
```

### State Management

**Global State (Context API):**
```javascript
AuthContext = {
  user: { name, email, id, role },
  token: string,
  loading: boolean,
  error: string,
  methods: { register(), login(), logout() }
}
```

**Component State:**
- DashboardPage: { text, url, result, loading, error }
- HistoryPage: { articles, pagination, loading, deleting }
- LoginPage/RegisterPage: { formData, loading, error }

### Data Flow

```
User Action
    ↓
Component State Update
    ↓
API Call (via authService)
    ↓
Backend Response
    ↓
State Update
    ↓
Component Re-render
    ↓
UI Update
```

## Backend Architecture (MVC)

### Directory Structure

```
backend/
├── server.js              # Express app & server setup
├── package.json           # Dependencies
├── .env                   # Environment variables
│
├── config/
│   ├── database.js        # MongoDB connection
│   └── constants.js       # App constants
│
├── models/
│   ├── User.js            # User schema
│   └── Article.js         # Article schema
│
├── controllers/
│   ├── authController.js  # Auth handlers
│   └── analysisController.js # Analysis handlers
│
├── routes/
│   ├── authRoutes.js      # Auth endpoints
│   └── analysisRoutes.js  # Analysis endpoints
│
├── middleware/
│   ├── auth.js            # JWT & error handling
│   └── validation.js      # Input validation
│
├── services/
│   ├── authService.js     # Auth business logic
│   └── aiService.js       # AI & analysis logic
│
└── utils/
    ├── textPreprocessing.js  # Text utilities
    └── urlScraper.js         # URL scraping
```

### Request Flow

```
HTTP Request
    ↓
Router (matches route)
    ↓
Middleware (validation, auth)
    ↓
Controller (request handling)
    ↓
Service (business logic)
    ↓
Model (database query)
    ↓
Response (JSON)
    ↓
HTTP Response
```

### Middleware Chain

```
Express App
    ↓
CORS Middleware
    ↓
JSON Parser
    ↓
Route Handler
    ↓
[For Protected Routes]
    ├─ Auth Middleware (JWT verification)
    ├─ Validation Middleware
    ├─ Controller Logic
    └─ Error Handler
```

## Data Flow Diagram

### Analysis Flow

```
1. User Input (Text/URL)
    ↓
2. Frontend Validation
    ↓
3. API Request (POST /analyze)
    ↓
4. Backend Receives Data
    ↓
5. URL Scraping (if URL input)
    │   └─ Cheerio extracts content
    ↓
6. Text Preprocessing
    │   ├─ Lowercase
    │   ├─ Extract sentences
    │   ├─ Calculate metrics
    │   └─ Detect patterns
    ↓
7. AI Analysis (OpenAI)
    │   ├─ Send to GPT-3.5
    │   ├─ Get credibility score
    │   ├─ Identify suspicious sentences
    │   └─ Generate explanation
    ↓
8. Fallback Analysis (if AI fails)
    │   └─ Local pattern matching
    ↓
9. Score Adjustment
    │   ├─ Combine AI + local scores
    │   └─ Determine label
    ↓
10. Save to Database
    │   └─ Article document
    ↓
11. Return Response
    │   ├─ Label
    │   ├─ Score
    │   ├─ Summary
    │   ├─ Suspicious sentences
    │   └─ Explanation
    ↓
12. Frontend Displays Results
```

## Technology Stack Details

### Frontend Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| Runtime | Node.js | JS runtime |
| Framework | React 18 | UI library |
| Build Tool | Vite 4 | Fast bundler |
| Routing | React Router v6 | Client routing |
| Styling | Tailwind CSS | Utility CSS |
| HTTP Client | Axios | API calls |
| Icons | Lucide React | Icon library |
| State | Context API | Global state |

### Backend Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| Runtime | Node.js | JS runtime |
| Framework | Express | Web framework |
| Database | MongoDB | NoSQL DB |
| ODM | Mongoose | Schema validation |
| Auth | JWT | Token auth |
| Security | bcrypt | Password hashing |
| HTTP | CORS | Cross-origin |
| Validation | express-validator | Input validation |
| AI | OpenAI API | NLP analysis |
| Web Scraping | Cheerio | HTML parsing |
| HTTP Client | Axios | External requests |

## Security Architecture

### Authentication Flow

```
1. User Registration
   └─ Password hashed with bcrypt (10 rounds)
   └─ User stored in database
   └─ JWT token generated
   └─ Token returned to frontend

2. User Login
   └─ Email lookup in database
   └─ Password comparison (bcrypt)
   └─ JWT token generated
   └─ Token stored in localStorage

3. Protected Request
   └─ Token sent in Authorization header
   └─ Backend verifies JWT signature
   └─ Extract user ID from token
   └─ Process request

4. Token Expiration
   └─ 7-day expiration
   └─ Frontend redirects to login
   └─ User re-authenticates
```

### Security Measures

```
✓ Password Hashing: bcrypt with 10 salt rounds
✓ JWT Tokens: HS256 algorithm
✓ CORS: Whitelist specific origins
✓ Input Validation: express-validator
✓ Error Messages: Generic for security
✓ HTTPS Ready: URL-based architecture
✓ SQL Injection: Protected by Mongoose
✓ XSS Protection: React escaping
✓ CSRF: Token-based auth
```

## Database Schema

### Collections

**users**
```
{
  _id: ObjectId,
  name: String,
  email: String (unique),
  password: String (hashed),
  role: String,
  createdAt: Date,
  updatedAt: Date
}

Indexes:
- email (unique)
- createdAt
```

**articles**
```
{
  _id: ObjectId,
  userId: ObjectId (ref: users),
  originalText: String,
  sourceURL: String,
  label: String (Real/Fake/Uncertain),
  credibilityScore: Number,
  summary: String,
  suspiciousSentences: Array,
  explanation: String,
  textMetrics: Object,
  suspiciousPatterns: Array,
  createdAt: Date,
  updatedAt: Date
}

Indexes:
- userId + createdAt (compound)
- userId (for queries)
```

## API Architecture

### RESTful Endpoints

```
GET  /health                 # Health check (public)

POST /auth/register          # Register user (public)
POST /auth/login             # Login user (public)

POST /analyze                # Analyze article (protected)
GET  /history                # Get user history (protected)
DELETE /history/:id          # Delete analysis (protected)
```

### Response Format

**Success (2xx)**
```json
{
  "success": true,
  "data": { ... }
}
```

**Error (4xx, 5xx)**
```json
{
  "success": false,
  "message": "Error description",
  "errors": [ ... ] // For validation
}
```

## Performance Optimization

### Frontend
- **Code Splitting**: React.lazy() for routes
- **Lazy Loading**: Components load on demand
- **Caching**: axios + localStorage tokens
- **CSS Purging**: Tailwind production build

### Backend
- **Database Indexing**: userId, createdAt
- **Query Optimization**: Lean queries
- **Pagination**: 10 results per page
- **Text Truncation**: 5000 char limit
- **Connection Pooling**: MongoDB default

## Scaling Considerations

### Current Limitations
- Single server process
- Local file storage (env)
- No caching layer
- Linear text processing

### Scaling Strategies
- **Horizontal**: Load balancer + multiple servers
- **Vertical**: Upgrade server resources
- **Caching**: Redis for frequently accessed data
- **Database**: MongoDB sharding
- **Queue**: Bull/Kue for async analysis
- **CDN**: Static assets on Cloudflare
- **Microservices**: Separate AI service

## Deployment Architecture

### Development
```
Developer Machine
├─ Frontend (localhost:5173)
├─ Backend (localhost:5000)
└─ MongoDB (localhost:27017)
```

### Production
```
Internet
    ↓
CDN (Static Assets)
    ↓
Load Balancer
    ├─ Frontend (Vercel/Netlify)
    └─ Backend (Heroku/Railway/AWS)
        ├─ Node.js Cluster
        └─ MongoDB Atlas
```

## Environment Configuration

### Backend Env Vars
- MONGODB_URI: Database connection
- JWT_SECRET: Token signing key
- OPENAI_API_KEY: AI service
- PORT: Server port
- NODE_ENV: Environment mode
- CORS_ORIGIN: Frontend URL

### Frontend Env Vars
- VITE_API_URL: Backend URL

## Monitoring & Logging

### Recommended Tools
- **Error Tracking**: Sentry
- **Performance**: New Relic
- **Logging**: Winston/Morgan
- **Monitoring**: DataDog
- **Alerting**: PagerDuty

## Disaster Recovery

### Backup Strategy
- MongoDB automatic backups
- GitHub version control
- Environment variable backup
- Database snapshots

### Recovery Plan
- Restore MongoDB from backup
- Redeploy code from GitHub
- Verify API health check
- Test critical flows
