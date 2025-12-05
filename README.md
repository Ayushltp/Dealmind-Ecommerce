# DealMind - AI-Powered E-Commerce Negotiation Platform

DealMind is a production-grade MERN stack e-commerce platform featuring real-time AI negotiation. Users can browse premium products and negotiate prices with an AI agent powered by Gemini/OpenAI (with deterministic fallback).

## Features
- **Landing Page**: Professional hero section with "Skip & Explore" option.
- **AI Negotiation**: Real-time chat using Socket.IO and Gemini/OpenAI.
- **Cloudinary Integration**: Product images hosted on Cloudinary (with fallback).
- **Authentication**: Secure JWT-based auth with role management.
- **Responsive UI**: Built with React, Vite, Tailwind CSS, and Framer Motion.

## Tech Stack
- **Backend**: Node.js, Express, MongoDB, Socket.IO, Cloudinary
- **Frontend**: React, Vite, Tailwind CSS, Zustand, Framer Motion
- **AI**: Google Gemini / OpenAI (Optional)

## Local Setup

### Prerequisites
- Node.js (v16+)
- MongoDB (Local or Atlas)
- Cloudinary Account (Optional)

### 1. Backend Setup
```bash
cd backend
npm install
cp .env.example .env
# Update .env with your MongoDB URI and keys
npm run seed  # Populate database with 50 products (uploads to Cloudinary if creds present)
npm run dev   # Start server on port 5000
```

### 2. Frontend Setup
```bash
cd frontend
npm install
cp .env.example .env
npm run dev   # Start client on port 5173
```

## Deployment

### Backend (Render)
1. Create a new Web Service on Render connected to your repo.
2. Set Root Directory to `backend`.
3. Build Command: `npm install`.
4. Start Command: `npm start`.
5. Add Environment Variables from `.env.example`.

### Frontend (Vercel)
1. Import project to Vercel.
2. Set Root Directory to `frontend`.
3. Build Command: `npm run build`.
4. Output Directory: `dist`.
5. Add Environment Variable: `VITE_API_URL` pointing to your Render backend URL.

### Database (MongoDB Atlas)
1. Create a Cluster.
2. Whitelist `0.0.0.0/0` (or specific IPs).
3. Get connection string and set as `MONGODB_URI` in backend env.

## Testing
Run backend integration tests:
```bash
cd backend
npm test
```

## API Endpoints
- `POST /api/auth/register` - Create account
- `POST /api/auth/login` - Login
- `GET /api/products` - List products (pagination, search, filter)
- `POST /api/products/:id/negotiate` - Negotiate price
