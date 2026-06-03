# 📡 Social Media Feed Platform with Real-time Notifications

## Tech Stack
- **Frontend**: React, Socket.io-client, Axios, React Router v6
- **Backend**: Node.js, Express, Socket.io, Multer
- **Database**: MongoDB (Mongoose)
- **Auth**: JWT + bcrypt

---

## ⚡ STEP-BY-STEP SETUP

### STEP 1: Prerequisites
```bash
node -v        # need v16+
mongod --version  # need MongoDB installed
```
Install MongoDB: https://www.mongodb.com/try/download/community

---

### STEP 2: Backend Setup
```bash
cd backend
cp .env.example .env   # edit JWT_SECRET with your own key
npm install
mkdir uploads          # for image uploads
npm run dev
```
Backend runs at: http://localhost:5000

---

### STEP 3: Frontend Setup
```bash
cd frontend
npm install
npm start
```
Frontend runs at: http://localhost:3000

---

## 📁 Project Structure

```
social-feed/
├── backend/
│   ├── models/
│   │   ├── User.js         ← User schema (followers, following)
│   │   ├── Post.js         ← Post schema (likes, comments)
│   │   └── Notification.js ← Notification schema
│   ├── routes/
│   │   ├── auth.js         ← Register / Login
│   │   ├── posts.js        ← CRUD + Like + Comment
│   │   ├── notifications.js← Get + Mark read
│   │   └── users.js        ← Search + Profile + Follow
│   ├── middleware/
│   │   └── auth.js         ← JWT middleware
│   ├── socket/
│   │   └── socket.js       ← Socket.io event handlers
│   ├── uploads/            ← Image storage (auto-created)
│   ├── server.js           ← Entry point
│   └── .env.example
│
└── frontend/
    ├── public/index.html
    └── src/
        ├── context/
        │   ├── AuthContext.js   ← Auth state + token
        │   └── SocketContext.js ← Socket connection
        ├── hooks/
        │   └── useNotifications.js ← Real-time notification hook
        ├── components/
        │   ├── Navbar.js       ← Search + Notifications dropdown
        │   ├── PostCard.js     ← Like, Comment, Delete
        │   └── CreatePost.js   ← Text + image post
        ├── pages/
        │   ├── Home.js         ← Feed page
        │   ├── Auth.js         ← Login / Register
        │   ├── Profile.js      ← User profile + follow
        │   └── Search.js       ← User search
        ├── App.js              ← Routes
        └── App.css             ← Full dark theme styles
```

---

## 🔑 API Endpoints

### Auth
| Method | Path | Description |
|--------|------|-------------|
| POST | /api/auth/register | Create account |
| POST | /api/auth/login | Login |

### Posts
| Method | Path | Description |
|--------|------|-------------|
| GET | /api/posts/feed | Get following feed |
| POST | /api/posts | Create post (multipart) |
| PUT | /api/posts/:id/like | Toggle like |
| POST | /api/posts/:id/comment | Add comment |
| DELETE | /api/posts/:id | Delete post |

### Users
| Method | Path | Description |
|--------|------|-------------|
| GET | /api/users/search?q= | Search users |
| GET | /api/users/:id | Get profile + posts |
| PUT | /api/users/follow/:id | Follow/Unfollow |

### Notifications
| Method | Path | Description |
|--------|------|-------------|
| GET | /api/notifications | Get all |
| PUT | /api/notifications/read-all | Mark all read |

---

## ⚡ Real-time Events (Socket.io)

| Event | Direction | Description |
|-------|-----------|-------------|
| `join` | Client→Server | Register user room |
| `new_post` | Server→All | Broadcast new post |
| `notification` | Server→User | Like/Comment/Follow alert |
| `online_users` | Server→All | Online user list |

---

## 🚀 Features
- ✅ JWT Authentication (register/login)
- ✅ Create posts with image upload
- ✅ Like & comment in real-time
- ✅ Follow/Unfollow users
- ✅ Personal feed (only following)
- ✅ Real-time notifications (toasts + dropdown)
- ✅ User search
- ✅ Profile pages
- ✅ Online users tracking
- ✅ Dark mode UI

---

## 🔧 Common Issues

**MongoDB won't connect** → Start MongoDB: `sudo systemctl start mongod` (Linux) or open MongoDB Compass

**Port 5000 in use** → Change PORT in .env

**Image not showing** → Make sure `uploads/` folder exists in backend
