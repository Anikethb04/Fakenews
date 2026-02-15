# Setup Guide for Fake News Detector

Complete step-by-step guide to set up and run the application.

## Prerequisites

1. **Node.js & npm**: Download from https://nodejs.org/
2. **MongoDB**: 
   - Option A: Local installation from https://www.mongodb.com/try/download/community
   - Option B: MongoDB Atlas (Cloud) - https://www.mongodb.com/cloud/atlas
3. **OpenAI API Key**: Get from https://platform.openai.com/account/api-keys
4. **Git** (optional): For version control

## Installation Steps

### Step 1: Clone/Extract Project

Navigate to your project directory:
```bash
cd c:\Users\anike\Videos\aiproject
```

### Step 2: Backend Setup

1. Navigate to backend:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```bash
copy .env.example .env
```

4. Edit `.env` with your settings:
```
MONGODB_URI=mongodb://localhost:27017/fake-news-detector
JWT_SECRET=your_secure_random_key_here_min_32_chars
JWT_EXPIRE=7d
PORT=5000
NODE_ENV=development
OPENAI_API_KEY=sk-your-openai-key-here
CORS_ORIGIN=http://localhost:5173
```

**Important**: 
- If using MongoDB Atlas, replace the MONGODB_URI with your connection string
- Never commit `.env` to version control

### Step 3: Frontend Setup

1. Navigate to frontend:
```bash
cd ../frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```bash
copy .env.example .env
```

4. Verify `.env` content:
```
VITE_API_URL=http://localhost:5000/api
```

### Step 4: MongoDB Setup

**Option A: Local MongoDB**
```bash
# Start MongoDB service
mongod
```

**Option B: MongoDB Atlas (Cloud)**
- Create account at https://www.mongodb.com/cloud/atlas
- Create a cluster
- Get connection string
- Add to backend `.env` as MONGODB_URI

### Step 5: Run the Application

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

Expected output:
```
Server running on port 5000
MongoDB Connected: localhost
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

Expected output:
```
VITE v4.4.5 ready in xxx ms

➜  Local:   http://localhost:5173/
```

## First Run Testing

### 1. Open Application
Navigate to: `http://localhost:5173`

### 2. Register New Account
- Click "Get Started" or "Register"
- Fill in: Name, Email, Password
- Click "Create Account"

### 3. Test Analysis
- Go to Dashboard
- Try with sample text or URL
- Example URL: `https://www.bbc.com/news`

### 4. Check History
- Click "History" in navbar
- View your analysis results

## Troubleshooting

### MongoDB Connection Error
**Problem**: `Failed to connect to MongoDB`

**Solution**:
- Check if MongoDB is running: `mongod` in terminal
- For Atlas: Verify connection string in `.env`
- Whitelist your IP in Atlas settings

### API Connection Error
**Problem**: `Failed to fetch from API` or CORS errors

**Solution**:
- Ensure backend is running on port 5000
- Check CORS_ORIGIN in backend `.env`
- Verify VITE_API_URL in frontend `.env`

### OpenAI API Error
**Problem**: `Failed to analyze text - API error`

**Solution**:
- Verify OpenAI API key is valid
- Check API key has credits
- The app has a fallback analysis mode if AI fails

### Port Already in Use
**Problem**: `Error: listen EADDRINUSE :::5000`

**Solution**:
- Change PORT in backend `.env` to different port (e.g., 5001)
- Update CORS_ORIGIN to match new port

### npm install Fails
**Problem**: Permission errors or package conflicts

**Solution**:
```bash
# Clear npm cache
npm cache clean --force

# Try install again
npm install

# Or use yarn if npm fails
npm install -g yarn
yarn install
```

## Development Commands

### Backend
```bash
npm run dev          # Development with hot reload
npm start            # Production mode
npm test             # Run tests
```

### Frontend
```bash
npm run dev          # Development server
npm run build        # Production build
npm run preview      # Preview production build
npm run lint         # Check code quality
```

### Root Directory
```bash
npm run install:all  # Install both backend and frontend
npm run dev:all      # Run both servers simultaneously
```

## Project Structure Overview

```
aiproject/
├── backend/
│   ├── models/              # Database schemas
│   ├── controllers/         # API logic
│   ├── routes/             # API endpoints
│   ├── services/           # Business logic
│   ├── middleware/         # Auth, validation
│   ├── utils/              # Helpers
│   ├── config/             # Configuration
│   ├── .env                # Environment variables
│   └── server.js           # Entry point
│
├── frontend/
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── pages/         # Page components
│   │   ├── context/       # Auth context
│   │   ├── services/      # API services
│   │   ├── utils/         # Helpers
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── .env
│   └── vite.config.js
│
├── README.md               # Main documentation
└── package.json            # Root package.json
```

## Testing Credentials

For testing, you can use:
- **Email**: test@example.com
- **Password**: test123456

## Sample Analysis Texts

Test these in the dashboard:

**Real News Sample:**
```
The United Nations released a report today showing 
that renewable energy adoption has increased by 25% 
globally. According to the UN Environmental Programme, 
solar and wind power installations reached record levels 
in 2024. This growth is attributed to government incentives 
and technological improvements in efficiency.
```

**Fake News Sample:**
```
SHOCKING: Scientists discover hidden truth about health! 
This one weird trick doctors DON'T want you to know about. 
Exclusive sources say the government is hiding information. 
You won't BELIEVE what they found! Call now for free information!
```

## Deployment Notes

For production deployment:

1. **Backend**:
   - Use production MongoDB (Atlas)
   - Set NODE_ENV=production
   - Use strong JWT_SECRET
   - Configure proper CORS_ORIGIN
   - Deploy to Heroku, Railway, or similar

2. **Frontend**:
   - Run `npm run build`
   - Deploy `dist/` folder to Vercel, Netlify, etc.
   - Update API_URL to production backend

## Additional Resources

- [React Documentation](https://react.dev)
- [Express Documentation](https://expressjs.com)
- [MongoDB Documentation](https://docs.mongodb.com)
- [Tailwind CSS Documentation](https://tailwindcss.com)
- [OpenAI API Documentation](https://platform.openai.com/docs)

## Support & Issues

If you encounter issues:
1. Check the troubleshooting section
2. Review console logs (browser & terminal)
3. Verify all `.env` variables are set correctly
4. Ensure all services are running (MongoDB, Backend, Frontend)

## Next Steps

1. ✓ Install dependencies
2. ✓ Configure environment variables
3. ✓ Start MongoDB
4. ✓ Run backend & frontend
5. ✓ Test the application
6. ✓ Review code and customize
7. ✓ Deploy to production (optional)

Happy analyzing!
