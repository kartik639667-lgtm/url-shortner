# SnapURL — URL Shortener

A full-stack URL shortener built with the MERN stack. Paste a long URL, get a short shareable link, and track how many times it's been clicked.

## Features
- Shorten any URL instantly
- Click analytics — see how many times each link was visited
- Copy short link to clipboard
- Delete links
- Duplicate detection — same URL always returns same short code
- HTTP 301 redirect

## Tech Stack
- **Frontend:** React, Tailwind CSS, Vite
- **Backend:** Node.js, Express.js
- **Database:** MongoDB (Mongoose)
- **Deployment:** Vercel (frontend) + Render (backend)

## Folder Structure
```
url-shortener/
├── client/                  # React frontend
│   ├── src/
│   │   ├── App.jsx
│   │   ├── utils/api.js
│   │   └── index.css
│   ├── index.html
│   └── package.json
└── server/                  # Node.js backend
    ├── controllers/
    │   ├── urlController.js
    │   └── redirectController.js
    ├── models/
    │   └── url.js
    ├── routes/
    │   ├── urlRoutes.js
    │   └── redirectRoutes.js
    ├── lib/
    │   └── db.js
    └── server.js
```

## Local Setup

### Backend
```bash
cd server
npm install
cp .env.example .env   # fill in your MONGODB_URI
npm run dev
```

### Frontend
```bash
cd client
npm install
cp .env.example .env   # set VITE_BACKEND_URL=http://localhost:5000
npm run dev
```

## Deployment

### Backend → Render
- Root Directory: `server`
- Start Command: `node server.js`
- Environment Variables: `MONGODB_URI`, `FRONTEND_URL`

### Frontend → Vercel
- Root Directory: `client`
- Environment Variables: `VITE_BACKEND_URL` = your Render URL

### After deploying both:
- Add `FRONTEND_URL` on Render = your Vercel URL