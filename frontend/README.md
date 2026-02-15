# Fake News Detector - Frontend

Modern React frontend for the Fake News Detector application built with Vite, React Router, and Tailwind CSS.

## Setup

### Prerequisites
- Node.js v16+
- npm or yarn

### Installation

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file from `.env.example`:
```bash
cp .env.example .env
```

4. Update `.env` with backend URL:
```
VITE_API_URL=http://localhost:5000/api
```

### Running

Development server:
```bash
npm run dev
```

The app will be available at `http://localhost:5173`

Build for production:
```bash
npm run build
```

## Features

- **Landing Page**: Hero section with feature overview
- **Authentication**: Register and login with JWT
- **Dashboard**: Analyze articles via text or URL
- **Real-time Analysis**: AI-powered fake news detection
- **History**: View and manage past analyses
- **Responsive Design**: Works on all devices
- **Protected Routes**: Secure access to authenticated pages

## Project Structure

```
src/
  ├── components/          # Reusable React components
  │   ├── Navbar.jsx
  │   ├── Alert.jsx
  │   ├── LoadingSpinner.jsx
  │   ├── ProtectedRoute.jsx
  │   └── AnalysisResult.jsx
  ├── pages/              # Page components
  │   ├── LandingPage.jsx
  │   ├── LoginPage.jsx
  │   ├── RegisterPage.jsx
  │   ├── DashboardPage.jsx
  │   └── HistoryPage.jsx
  ├── context/            # React context
  │   └── AuthContext.jsx
  ├── services/           # API integration
  │   ├── api.js
  │   └── authService.js
  ├── utils/              # Helper functions
  │   └── helpers.js
  ├── App.jsx
  └── main.jsx
```

## API Integration

Uses axios for API calls with automatic JWT token handling and 401 interceptor.

Base URL: `http://localhost:5000/api`

### Authentication Flow
1. User registers/logs in
2. JWT token stored in localStorage
3. Token automatically attached to requests
4. Invalid tokens trigger logout and redirect

## Technologies

- **React 18**: UI library
- **Vite**: Build tool & dev server
- **React Router v6**: Client-side routing
- **Tailwind CSS**: Utility-first CSS
- **Axios**: HTTP client
- **Lucide React**: Icon library

## Styling

Uses Tailwind CSS with custom utility classes:
- `.btn`, `.btn-primary`, `.btn-secondary`, `.btn-danger`
- `.card`: White container with shadow
- `.input-field`: Styled input elements
- `.badge`: Inline badges with color variants

## Environment Variables

- `VITE_API_URL`: Backend API base URL
