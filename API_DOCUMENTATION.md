# API Documentation

Complete API reference for the Fake News Detector application.

## Base URL

```
http://localhost:5000/api
```

## Authentication

All protected endpoints require a JWT token in the Authorization header:

```
Authorization: Bearer <your_jwt_token>
```

Tokens are received after successful login/registration and expire after 7 days.

---

## Authentication Endpoints

### Register User

**POST** `/auth/register`

Create a new user account.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "securePassword123"
}
```

**Success Response (201):**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "user_id_here",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "user"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

**Error Response (400):**
```json
{
  "success": false,
  "message": "Email already in use"
}
```

**Validation Rules:**
- Name: Required, non-empty
- Email: Valid email format, unique
- Password: Minimum 6 characters

---

### Login User

**POST** `/auth/login`

Authenticate with existing credentials.

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "securePassword123"
}
```

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "user_id_here",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "user"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

**Error Response (401):**
```json
{
  "success": false,
  "message": "Invalid credentials"
}
```

---

## Analysis Endpoints

### Analyze Article

**POST** `/analyze`

Analyze article text or URL for fake news indicators.

**Authentication:** Required ✓

**Request Body (Text Input):**
```json
{
  "text": "Article text here... minimum 10 characters",
  "url": null
}
```

**Request Body (URL Input):**
```json
{
  "text": null,
  "url": "https://example.com/article"
}
```

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "id": "analysis_id_here",
    "label": "Real",
    "credibilityScore": 78,
    "summary": "This article discusses...",
    "suspiciousSentences": [
      {
        "sentence": "Exclusive sources say...",
        "reason": "Vague sources",
        "suspicionLevel": "high"
      }
    ],
    "explanation": "The article contains..."
  }
}
```

**Error Response (400):**
```json
{
  "success": false,
  "message": "Content must be at least 10 characters"
}
```

**Response Fields:**
- `id`: Unique analysis ID
- `label`: "Real", "Fake", or "Uncertain"
- `credibilityScore`: 0-100 percentage
- `summary`: 3-5 line summary
- `suspiciousSentences`: Array of problematic sentences
- `explanation`: Detailed analysis explanation

**Credibility Score Scale:**
- 70-100: Likely Real
- 40-69: Uncertain
- 0-39: Likely Fake

---

### Get Analysis History

**GET** `/history`

Retrieve user's previous analyses with pagination.

**Authentication:** Required ✓

**Query Parameters:**
- `limit` (optional): Results per page, default 10
- `page` (optional): Page number, default 1

**Example Request:**
```
GET /history?limit=10&page=1
```

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "articles": [
      {
        "_id": "analysis_id",
        "userId": "user_id",
        "originalText": "Article text...",
        "sourceURL": "https://example.com",
        "label": "Real",
        "credibilityScore": 78,
        "summary": "...",
        "suspiciousSentences": [],
        "explanation": "...",
        "createdAt": "2024-02-14T10:30:00Z"
      }
    ],
    "pagination": {
      "total": 25,
      "page": 1,
      "limit": 10,
      "pages": 3
    }
  }
}
```

**Parameters in Response:**
- `total`: Total number of analyses
- `page`: Current page number
- `limit`: Results per page
- `pages`: Total number of pages

---

### Delete Analysis

**DELETE** `/history/:id`

Remove a specific analysis from history.

**Authentication:** Required ✓

**URL Parameters:**
- `id`: Analysis ID to delete

**Example Request:**
```
DELETE /history/60f7b3f1c8e4a0001a2b3c4d
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Analysis deleted successfully"
}
```

**Error Response (403):**
```json
{
  "success": false,
  "message": "Not authorized to delete this analysis"
}
```

**Error Response (404):**
```json
{
  "success": false,
  "message": "Analysis not found"
}
```

---

## Health Check

**GET** `/health`

Check if the API is running.

**Response:**
```json
{
  "success": true,
  "message": "Server is running"
}
```

---

## Error Responses

### Common Error Codes

**400 - Bad Request:**
```json
{
  "success": false,
  "message": "Validation error description",
  "errors": [
    {
      "msg": "Email must be a valid email",
      "param": "email"
    }
  ]
}
```

**401 - Unauthorized:**
```json
{
  "success": false,
  "message": "No token, authorization denied"
}
```

**403 - Forbidden:**
```json
{
  "success": false,
  "message": "Not authorized to perform this action"
}
```

**404 - Not Found:**
```json
{
  "success": false,
  "message": "Route /api/invalid not found"
}
```

**500 - Internal Server Error:**
```json
{
  "success": false,
  "message": "Internal Server Error"
}
```

---

## Rate Limiting

Currently no rate limiting. Recommended for production:
- 100 requests per minute per IP
- 50 analyses per day per user

---

## Request/Response Examples

### Complete Flow Example

**1. Register**
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"John","email":"john@test.com","password":"test123"}'
```

**2. Login**
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@test.com","password":"test123"}'
```

**3. Analyze**
```bash
curl -X POST http://localhost:5000/api/analyze \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{"text":"Article text here...","url":null}'
```

**4. Get History**
```bash
curl -X GET "http://localhost:5000/api/history?limit=10&page=1" \
  -H "Authorization: Bearer <token>"
```

---

## Data Models

### User Schema
```javascript
{
  _id: ObjectId,
  name: String,
  email: String (unique),
  password: String (hashed),
  role: String (enum: ['user', 'admin']),
  createdAt: Date,
  updatedAt: Date
}
```

### Article Schema
```javascript
{
  _id: ObjectId,
  userId: ObjectId (ref: User),
  originalText: String (max 5000 chars),
  sourceURL: String (optional),
  label: String (enum: ['Real', 'Fake', 'Uncertain']),
  credibilityScore: Number (0-100),
  summary: String,
  suspiciousSentences: [{
    sentence: String,
    reason: String,
    suspicionLevel: String (enum: ['low', 'medium', 'high'])
  }],
  explanation: String,
  textMetrics: {
    wordCount: Number,
    sentenceCount: Number,
    avgWordsPerSentence: Number
  },
  suspiciousPatterns: [{
    pattern: String,
    count: Number,
    weight: Number
  }],
  createdAt: Date,
  updatedAt: Date
}
```

---

## Notes

- All timestamps are in ISO 8601 format (UTC)
- JWT tokens expire after 7 days
- Passwords are hashed with bcrypt (10 salt rounds)
- URLs are scraped using Cheerio for content extraction
- Text is limited to first 5000 characters for analysis
- MongoDB indexes are created for userId and createdAt for performance

---

## Testing the API

### Using Postman

1. Create collection "Fake News Detector"
2. Set base URL: `http://localhost:5000/api`
3. Add requests for each endpoint
4. Save token from login response
5. Use token in Authorization header for protected routes

### Using cURL

See examples in Request/Response Examples section above.

### Using JavaScript/Fetch

```javascript
const token = 'your_jwt_token_here';

// Analyze article
const response = await fetch('http://localhost:5000/api/analyze', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`
  },
  body: JSON.stringify({
    text: 'Article text here...',
    url: null
  })
});

const result = await response.json();
console.log(result);
```

---

## Deployment Considerations

1. **HTTPS**: Use HTTPS in production
2. **CORS**: Configure CORS_ORIGIN for production domain
3. **Rate Limiting**: Implement rate limiting
4. **Caching**: Add Redis caching for frequent queries
5. **Monitoring**: Set up error tracking (Sentry)
6. **Backups**: Regular MongoDB backups

---

For more information, see the main README.md or SETUP_GUIDE.md
