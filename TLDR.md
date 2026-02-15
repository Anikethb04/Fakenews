# ⚡ TL;DR - Too Long; Didn't Read

**Super quick reference for the impatient.**

---

## 📦 What Is This?

Full-stack web app to detect fake news using AI. Students paste article → get credibility score.

**Tech**: React + Express + MongoDB + OpenAI

---

## ⏱️ Installation (5 Minutes)

```bash
# 1. Install backend
cd c:\Users\anike\Videos\aiproject\backend
npm install

# 2. Install frontend  
cd ../frontend
npm install

# 3. Set up .env files (backend and frontend)
# Copy .env.example to .env and fill in values

# 4. Start backend (Terminal 1)
cd backend
npm run dev

# 5. Start frontend (Terminal 2)
cd frontend
npm run dev
```

Visit: http://localhost:5173

---

## 🎯 What You Get

✓ Full-stack app
✓ Authentication system
✓ Article analysis with AI
✓ History tracking
✓ Responsive design
✓ Production-ready code

---

## 🔑 Key Files

| File | Purpose |
|------|---------|
| backend/server.js | Start backend |
| frontend/src/App.jsx | Start frontend |
| backend/.env | Backend config |
| frontend/.env | Frontend config |

---

## 📱 Main Features

1. **Register/Login** - User auth with JWT
2. **Analyze** - Paste text or URL
3. **Get Results** - Credibility score, label, explanation
4. **History** - Save and view past analyses
5. **Mobile Ready** - Works on all devices

---

## 🚀 Quick Commands

```bash
# Run backend
npm run dev        # from backend/

# Run frontend
npm run dev        # from frontend/

# Install all
npm run install:all   # from root

# Run both
npm run dev:all      # from root (need concurrently)
```

---

## 🔐 Setup Credentials

| What | Where | Value |
|-----|-------|-------|
| MongoDB | backend/.env | localhost:27017 |
| JWT Secret | backend/.env | Any random string |
| OpenAI Key | backend/.env | Your API key |
| API URL | frontend/.env | http://localhost:5000/api |

---

## 📊 API Endpoints

```
POST   /api/auth/register
POST   /api/auth/login
POST   /api/analyze              (protected)
GET    /api/history              (protected)
DELETE /api/history/:id          (protected)
```

---

## 🧪 Quick Test

1. Go to http://localhost:5173
2. Click "Register"
3. Create account
4. Go to Dashboard
5. Paste article text
6. Click "Analyze"
7. View results!

---

## ⚠️ Requirements

- Node.js v16+
- MongoDB running
- OpenAI API key

---

## 🐛 Common Issues

| Issue | Fix |
|-------|-----|
| MongoDB error | Run: mongod |
| API error | Backend running on 5000? |
| Token error | Re-login |
| Port busy | Change PORT in .env |

---

## 📚 Docs

- **QUICK_START.md** - Full overview (5 min)
- **SETUP_GUIDE.md** - Detailed setup (20 min)
- **API_DOCUMENTATION.md** - All endpoints
- **ARCHITECTURE.md** - How it works
- **CHECKLIST.md** - Commands & reference

---

## 🎉 Done!

You now have a working fake news detector app!

**Next**: Read SETUP_GUIDE.md for detailed instructions.

---

## 🔗 File Structure

```
backend/              → Node.js server
  ├─ server.js       → Start here
  ├─ .env            → Config
  └─ [models, routes, services...]

frontend/             → React app
  ├─ src/App.jsx     → Main component
  ├─ .env            → Config
  └─ [pages, components...]

database/
  └─ MongoDB         → Data storage
```

---

## ⚡ 60-Second Summary

1. **What**: Full-stack fake news detector
2. **Tech**: React, Express, MongoDB, OpenAI
3. **Install**: `npm install` in backend & frontend
4. **Config**: Fill .env files
5. **Run**: `npm run dev` in both
6. **Use**: http://localhost:5173
7. **Features**: Auth, Analysis, History, Mobile
8. **Status**: ✓ Production-ready

---

## 🚀 Deployment

When ready:
- Backend → Heroku/Railway/AWS
- Frontend → Vercel/Netlify
- Database → MongoDB Atlas

See SETUP_GUIDE.md for details.

---

**Questions?** Check INDEX.md to find the right documentation.
