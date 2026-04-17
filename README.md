# 💬 QuickChatApp

A full-stack real-time chat application built with the **MERN stack** and **Socket.IO**. QuickChatApp enables users to sign up, log in, and exchange text and image messages instantly with online presence indicators.

---

## ✨ Features

- **Real-Time Messaging** — Instant text & image messages powered by Socket.IO
- **JWT Authentication** — Secure signup/login with hashed passwords (bcryptjs) and token-based auth
- **Online Presence** — See who's online in real time
- **Image Sharing** — Upload and send images via Cloudinary
- **Profile Management** — Update profile picture and bio
- **Message Read Receipts** — Track seen/unseen message status
- **Responsive UI** — Mobile-friendly design with Tailwind CSS v4
- **Deployment Ready** — Configured for Vercel (both client and server)

---

## 🛠️ Tech Stack

| Layer        | Technology                                                    |
| ------------ | ------------------------------------------------------------- |
| **Frontend** | React 19, Vite, Tailwind CSS v4, React Router v7, Axios      |
| **Backend**  | Node.js, Express 5, Mongoose, Socket.IO, JWT, bcryptjs        |
| **Database** | MongoDB Atlas                                                 |
| **Storage**  | Cloudinary (image uploads)                                    |
| **Hosting**  | Vercel                                                        |

---

## 📁 Project Structure

```
QuickChatApp/
├── client/                     # React frontend (Vite)
│   ├── context/                # Auth & Chat context providers
│   │   ├── AuthContext.jsx
│   │   └── ChatContext.jsx
│   ├── public/                 # Static assets
│   ├── src/
│   │   ├── assets/             # Images & media
│   │   ├── components/         # Reusable UI components
│   │   │   ├── ChatContainer.jsx
│   │   │   ├── RightSidebar.jsx
│   │   │   └── Sidebar.jsx
│   │   ├── lib/                # Utility functions
│   │   ├── pages/              # Route pages
│   │   │   ├── HomePage.jsx
│   │   │   ├── LoginPage.jsx
│   │   │   └── ProfilePage.jsx
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   ├── vite.config.js
│   ├── vercel.json
│   └── package.json
│
├── server/                     # Express backend
│   ├── controllers/
│   │   ├── messageController.js
│   │   └── userController.js
│   ├── lib/
│   │   ├── cloudinary.js       # Cloudinary config
│   │   ├── db.js               # MongoDB connection
│   │   └── utils.js            # JWT helper
│   ├── middleware/
│   │   └── auth.js             # Authentication middleware
│   ├── models/
│   │   ├── Message.js
│   │   └── User.js
│   ├── routes/
│   │   ├── messageRoutes.js
│   │   └── userRoutes.js
│   ├── server.js               # Entry point
│   ├── vercel.json
│   └── package.json
│
├── .gitignore
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18+
- [MongoDB Atlas](https://www.mongodb.com/atlas) account (or local MongoDB)
- [Cloudinary](https://cloudinary.com/) account

### 1. Clone the repository

```bash
git clone https://github.com/<your-username>/QuickChatApp.git
cd QuickChatApp
```

### 2. Set up the Server

```bash
cd server
npm install
```

Create a `.env` file in the `server/` directory:

```env
MONGODB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/<dbname>
JWT_SECRET=your_jwt_secret_key
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
PORT=5000
```

Start the server:

```bash
npm run server        # Development (with nodemon)
# or
npm start             # Production
```

### 3. Set up the Client

```bash
cd client
npm install
```

Create a `.env` file in the `client/` directory:

```env
VITE_BACKEND_URL=http://localhost:5000
```

Start the client:

```bash
npm run dev
```

The app will be available at **http://localhost:5173** by default.

---

## 🔌 API Endpoints

### Auth (`/api/auth`)

| Method | Endpoint    | Description             | Auth |
| ------ | ----------- | ----------------------- | ---- |
| POST   | `/signup`   | Register a new user     | ❌    |
| POST   | `/login`    | Login & receive JWT     | ❌    |
| PUT    | `/update-profile` | Update profile pic & bio | ✅ |
| GET    | `/check`    | Verify auth status      | ✅    |

### Messages (`/api/messages`)

| Method | Endpoint       | Description                      | Auth |
| ------ | -------------- | -------------------------------- | ---- |
| GET    | `/users`       | Get all users except current     | ✅    |
| GET    | `/:id`         | Get messages with a specific user | ✅   |
| POST   | `/send/:id`    | Send a message to a user         | ✅    |

### Status

| Method | Endpoint       | Description        |
| ------ | -------------- | ------------------ |
| GET    | `/api/status`  | Health check       |

---

## 🔒 Environment Variables

| Variable                 | Location   | Description                    |
| ------------------------ | ---------- | ------------------------------ |
| `MONGODB_URI`            | `server`   | MongoDB connection string      |
| `JWT_SECRET`             | `server`   | Secret key for JWT signing     |
| `CLOUDINARY_CLOUD_NAME`  | `server`   | Cloudinary cloud name          |
| `CLOUDINARY_API_KEY`     | `server`   | Cloudinary API key             |
| `CLOUDINARY_API_SECRET`  | `server`   | Cloudinary API secret          |
| `PORT`                   | `server`   | Server port (default: 5000)    |
| `VITE_BACKEND_URL`       | `client`   | Backend API base URL           |

---

## 🌐 Deployment (Vercel)

Both `client/` and `server/` include a `vercel.json` for seamless deployment.

1. Push your code to GitHub
2. Import each directory as a separate Vercel project
3. Set the corresponding environment variables in Vercel's dashboard
4. Deploy

---

## 📄 License

This project is licensed under the [ISC License](https://opensource.org/licenses/ISC).
