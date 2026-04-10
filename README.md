# 🎓 AlumniHub — Full Stack Setup Guide

## Project Structure
```
alumni-final/
├── backend/          ← Node.js + Express + MongoDB
│   ├── .env          ← Edit this first!
│   ├── server.js     ← Run this to start backend
│   ├── config/
│   ├── models/
│   ├── routes/
│   └── middleware/
│
└── frontend/         ← HTML + CSS + JS
    ├── index.html    ← Open this in browser
    ├── css/
    ├── js/
    └── pages/
```

---

## STEP 1 — Start MongoDB
Mac:
  brew services start mongodb-community

Windows:
  Start MongoDB from Services or run: mongod

---

## STEP 2 — Setup Backend
  cd backend
  npm install
  node server.js

You should see:
  ✅ MongoDB Connected
  🚀 Server running on port 5000

---

## STEP 3 — Open Frontend
  Right click index.html → Open with Live Server

OR in terminal:
  Mac: open frontend/index.html
  Windows: start frontend/index.html

---

## STEP 4 — Use the App
  1. Register → create account
  2. Login → dashboard opens
  3. Add alumni → saved to MongoDB
  4. Search, edit, delete → all working

---

## If Port 5000 is busy (Mac AirPlay issue)
  1. Open .env file
  2. Change PORT=5000 to PORT=5001
  3. Open frontend/js/utils.js
  4. Change http://localhost:5000/api to http://localhost:5001/api

---

## API Endpoints
  POST /api/auth/register
  POST /api/auth/login
  GET  /api/alumni
  POST /api/alumni
  GET  /api/alumni/search?name=&batch=&company=
  PUT  /api/alumni/:id
  DELETE /api/alumni/:id
