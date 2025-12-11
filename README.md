🌐 Chirp — A Real-Time Micro-Content Social Platform

A fast, expressive space where short ideas create big impact.

✨ Overview

Chirp is a modern full-stack web platform designed for sharing quick updates, following interesting people, and exploring trending conversations.

Built with a performance-focused frontend and a secure, scalable backend, Chirp delivers a smooth social experience powered by real-time updates, clean UI, and fast APIs.

🚀 Features
🔐 Authentication & Security

User registration and login

Password hashing using bcrypt

JWT-based authentication with secure HttpOnly cookies

Auto-login using /me endpoint

Protected routes via custom auth middleware

📝 Core Social Features

Create short posts

Global public timeline

Personalized home feed

Like & unlike

Follow & unfollow creators

User profile (name, bio, avatar URL)

📡 API Design

RESTful endpoints

Well-structured controllers

Clean request/response patterns

Error-safe responses

💨 Frontend Experience

React + Vite for blazing-fast development

Axios for API calls

Component-based UI

Responsive layouts

🧱 Tech Stack
Frontend

React

Vite

Axios

Modern CSS

Backend

Node.js

Express.js

MongoDB + Mongoose

JWT

Cookie-parser

CORS

Helmet (optional for production)

📂 Project Structure
root/
│
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   └── server.js
│
└── frontend/
    ├── src/
    │   ├── components/
    │   ├── pages/
    │   ├── api/
    │   └── hooks/
    ├── index.html
    └── vite.config.js

⚙️ Environment Variables

Create a .env file inside /backend:

MONGO_URI=mongodb://127.0.0.1:27017/chirp
JWT_SECRET=your-secret-key
JWT_EXPIRES_IN=1d
PORT=5000

🏃‍♂️ Getting Started
🖥️ Clone the repository
git clone https://github.com/your-username/chirp.git
cd chirp

🔧 Backend Setup
cd backend
npm install
npm start


Backend runs on:
👉 http://localhost:5000

🎨 Frontend Setup
cd frontend
npm install
npm run dev


Frontend runs on:
👉 http://localhost:5173

🧪 API Endpoints Overview
Auth
Method	Route	Description
POST	/api/auth/register	Create account
POST	/api/auth/login	Login + cookie
GET	/api/auth/me	Current logged-in user
User
Method	Route	Description
GET	/api/users/:id	Get user profile
POST	/api/users/follow/:id	Follow user
POST	/api/users/unfollow/:id	Unfollow user
Posts
Method	Route	Description
POST	/api/posts	Create post
GET	/api/posts	Get global feed
GET	/api/posts/user/:id	Posts by user
🧭 Development Flow

User signs up / logs in

Backend sets secure JWT cookie

Frontend requests /me to fetch logged-in user

User interacts: create posts, like, follow

Backend handles data + returns structured JSON

UI updates instantly via React state

💡 Future Enhancements

Real-time notifications via WebSockets

Media uploads with Cloudinary

Trending hashtags

Comment system

Push notifications

Explore feed algorithm

🧑‍💻 Author

Built with passion, focus, and clean code.
Anway Sawarkar

⭐ Support

If you like this project, leave a ⭐ and share suggestions!