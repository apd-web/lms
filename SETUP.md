# Atlas LMS - Complete Setup Guide

This guide walks you through setting up and running the complete Atlas LMS system locally and in production.

## ⚡ Quick Start (5 minutes)

### 1. Clone & Install Dependencies

```powershell
# Backend
cd backend
npm install

# Frontend (separate terminal)
cd frontend
npm install
```

### 2. Configure Environment Variables

**Backend** (`.env`):
```
NODE_ENV=development
PORT=8080
FIREBASE_PROJECT_ID=lms-apd
LOG_LEVEL=info
CORS_ORIGINS=http://localhost:5173
```

**Frontend** (`.env`):
```
VITE_FIREBASE_API_KEY=AIzaSyAaLqCgnVSaXZ8LAe6k87CN2tBUNpVM91M
VITE_FIREBASE_AUTH_DOMAIN=lms-apd.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=lms-apd
VITE_FIREBASE_STORAGE_BUCKET=lms-apd.firebasestorage.app
VITE_FIREBASE_MESSAGING_SENDER_ID=517653688012
VITE_FIREBASE_APP_ID=1:517653688012:web:39dc716db95f1702f61c69
VITE_BACKEND_URL=http://localhost:8080
```

### 3. Start Both Services

**Backend** (Terminal 1):
```powershell
cd backend
npm run dev
# Server listening on http://localhost:8080
```

**Frontend** (Terminal 2):
```powershell
cd frontend
npm run dev
# App available on http://localhost:5173
```

### 4. Access the Application

1. Open http://localhost:5173 in your browser
2. Click **"Sign Up"** to create a new institution
3. Fill in:
   - Institution Name: `My Library`
   - Admin Email: `admin@mylibrary.com`
   - Password: Any secure password
4. You're authenticated! Start exploring the dashboard

---

## 🔐 Security Configuration

### Firebase App Check Setup

To enable ReCAPTCHA v3 protection:

1. Go to [Firebase Console](https://console.firebase.google.com) → Project `lms-apd`
2. Select **App Check** from left menu
3. Click **"Get Started"** if not already set up
4. Select your web app
5. Choose **ReCAPTCHA v3** provider
6. Copy the **Site Key** into your frontend `.env`:
   ```
   VITE_APP_CHECK_SITE_KEY=your_site_key_here
   ```

### Firebase Service Account (Backend)

For production, use Application Default Credentials (ADC):

```powershell
# Authenticate with gcloud
gcloud auth application-default login

# Or set service account JSON directly
$env:FIREBASE_SERVICE_ACCOUNT_JSON = '{...}'
```

---

## 📊 Testing the System

### 1. Create Institution & Admin User

```bash
curl -X POST http://localhost:8080/api/institutions/onboard \
  -H "Authorization: Bearer {firebase_id_token}" \
  -H "X-Firebase-AppCheck: {app_check_token}" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Central Library",
    "slug": "central-library"
  }'
```

### 2. Add Book to Catalog

```bash
curl -X POST http://localhost:8080/api/catalog/books \
  -H "Authorization: Bearer {firebase_id_token}" \
  -H "X-Firebase-AppCheck: {app_check_token}" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "The Great Gatsby",
    "author": "F. Scott Fitzgerald",
    "isbn": "978-0743273565",
    "category": "Fiction"
  }'
```

### 3. Get Catalog

```bash
curl http://localhost:8080/api/catalog/books \
  -H "Authorization: Bearer {firebase_id_token}" \
  -H "X-Firebase-AppCheck: {app_check_token}"
```

---

## 🚀 Production Deployment

### Backend: Google Cloud Run

```bash
cd backend

# Build Docker image
docker build -t lms-backend:latest .

# Push to Google Container Registry
docker tag lms-backend:latest gcr.io/lms-apd/lms-backend:latest
docker push gcr.io/lms-apd/lms-backend:latest

# Deploy to Cloud Run
gcloud run deploy lms-backend \
  --image gcr.io/lms-apd/lms-backend:latest \
  --platform managed \
  --region us-central1 \
  --set-env-vars FIREBASE_PROJECT_ID=lms-apd,NODE_ENV=production \
  --allow-unauthenticated

# Set backend URL in frontend
VITE_BACKEND_URL=https://lms-backend-xxxxx.run.app
```

### Frontend: Vercel Deployment

```bash
cd frontend

# Install Vercel CLI
npm install -g vercel

# Deploy
vercel --prod

# Set environment variables in Vercel dashboard:
# VITE_BACKEND_URL=https://lms-backend-xxxxx.run.app
# VITE_APP_CHECK_SITE_KEY=your_recaptcha_site_key
```

### Frontend: Firebase Hosting

```bash
cd frontend

# Build
npm run build

# Deploy
firebase deploy --only hosting
```

---

## 🔧 Development Workflow

### Adding a New Page

1. Create page component in `frontend/src/pages/{feature}/index.tsx`:

```tsx
export function FeaturePage() {
  return (
    <div className="space-y-8">
      <h1 className="text-4xl font-bold text-white">Feature</h1>
      {/* Page content */}
    </div>
  );
}
```

2. Import in `frontend/src/App.tsx`:

```tsx
import { FeaturePage } from '@/pages/feature';
```

3. Add to routing in `renderPage()`:

```tsx
case 'feature':
  return <FeaturePage />;
```

### Adding a Backend Endpoint

1. Create route file in `backend/src/routes/feature.js`:

```js
import { Router } from 'express';
import { authenticateRequest } from '@/middleware/authenticate.js';
import { asyncHandler } from '@/utils/asyncHandler.js';

export const featureRouter = Router();

featureRouter.get(
  '/',
  authenticateRequest,
  asyncHandler(async (request, response) => {
    const { institutionId } = request.authContext;
    // Your logic here
    response.status(200).json({ /* data */ });
  })
);
```

2. Import and mount in `backend/src/routes/index.js`:

```js
import { featureRouter } from './feature.js';

apiRouter.use('/feature', featureRouter);
```

---

## 🐛 Troubleshooting

### Backend Won't Start

**Error**: `Error: unable to connect`

**Solution**:
```powershell
# Check Node version (needs 22+)
node --version

# Clear cache and reinstall
cd backend
npm cache clean --force
Remove-Item -Path "node_modules", "package-lock.json" -Force -Recurse
npm install

# Verify Firebase credentials
$env:FIREBASE_PROJECT_ID

# Check port 8080 is available
netstat -ano | findstr :8080
```

### CORS Errors

**Error**: `Access to XMLHttpRequest at 'http://localhost:8080/...' from origin 'http://localhost:5173' has been blocked by CORS policy`

**Solution**: Verify frontend `.env`:
```
VITE_BACKEND_URL=http://localhost:8080
```

And backend `.env`:
```
CORS_ORIGINS=http://localhost:5173
```

### App Check Errors

**Error**: `Firebase App Check token is invalid`

**Solution**:
1. Verify `VITE_APP_CHECK_SITE_KEY` is set in frontend `.env`
2. Check Firebase console App Check is enabled
3. Clear browser cache and localStorage
4. Get fresh tokens

### Firestore Security Errors

**Error**: `Missing or insufficient permissions`

**Solution**: Check Firestore Security Rules allow your action:
```
match /institutions/{institutionId} {
  allow read, write: if request.auth.uid != null && 
    request.auth.token.institutionId == institutionId;
}
```

---

## 📈 Monitoring & Logs

### View Backend Logs

```powershell
# In development (nodemon shows logs)
npm run dev

# Production (Google Cloud Run)
gcloud run logs read lms-backend --limit 50
```

### View Frontend Errors

```powershell
# Browser DevTools Console (F12)
# Check for Firebase errors and network issues
```

### Request Tracking

Each request has a unique ID for tracing:
```
request.requestId = 550e8400-e29b-41d4-a716-446655440000
```

Check logs for this ID to trace requests across services.

---

## 📚 API Reference

### Authentication

All protected endpoints require:
```
Authorization: Bearer {firebase_id_token}
X-Firebase-AppCheck: {app_check_token}
```

### Response Format

Success:
```json
{
  "id": "doc-id",
  "title": "Example",
  "data": {}
}
```

Error:
```json
{
  "error": "Error message",
  "requestId": "550e8400-e29b-41d4-a716-446655440000"
}
```

### Pagination

```bash
GET /api/members?page=1&limit=20
```

---

## 🔄 Workflow Examples

### Add Book Workflow

1. **Frontend**: User fills form and clicks "Add Book"
2. **Frontend**: Get Firebase ID token
3. **Frontend**: POST to `VITE_BACKEND_URL/api/catalog/books` with auth headers
4. **Backend**: Middleware validates token and App Check token
5. **Backend**: Extract `institutionId` from custom claims
6. **Backend**: Create book in `institutions/{institutionId}/books`
7. **Frontend**: Refresh book list
8. **Frontend**: Show success toast

### Member Registration Workflow

1. **Backend**: POST to `/api/members` with member details
2. **Backend**: Store in Firestore under institution
3. **Frontend**: Update member table
4. **Frontend**: Show confirmation

---

## 💡 Best Practices

1. **Always validate input** on backend with Zod schemas
2. **Use custom claims** for authorization decisions
3. **Isolate data** by `institutionId` in all queries
4. **Log important events** with request IDs
5. **Handle errors gracefully** with try-catch and proper HTTP status codes
6. **Use pagination** for large datasets
7. **Cache frequently accessed data** on frontend
8. **Test authentication flows** before deployment

---

## 📞 Support

- Check logs with request ID for tracing
- Review [Firebase Documentation](https://firebase.google.com/docs)
- Consult [Express.js Guide](https://expressjs.com)
- Read [React Documentation](https://react.dev)

---

**Version**: 0.1.0  
**Last Updated**: 2024
