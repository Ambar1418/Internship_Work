# TaskFlow — Premium Full-Stack Agenda & Productivity Portal

TaskFlow is a state-of-the-art, high-fidelity Full-Stack To-Do List application. Crafted with a gorgeous purple-indigo glassmorphism dark theme, smooth micro-animations, and a highly robust MERN stack architecture. It is built strictly using modern ES Modules and React 19.

---

## 🎨 Premium UI Theme & Visual Highlights

* **Dark-Mode Glassmorphism:** Semi-transparent containers featuring `backdrop-filter: blur(24px)` against a deep zinc (`#09090b`) canvas.
* **Organic Glow Fields:** Beautiful glowing background blur blobs that pulse dynamically using custom keyframe CSS animations.
* **Micro-Interactions:** Hover lifts, compression-click reactions, trash can hover wiggles, and responsive checkbox scale-pops.
* **Custom Toast Notification System:** A completely custom, lightweight Multi-Toast Notification System engineered for React 19, bypasses traditional peer-dependency issues while preserving a luxurious visual style.
* **Statistics tracker:** An integrated header card showing real-time task counts and a dynamic circular completion tracker.
* **Adaptive Empty State & Skeletons:** Premium placeholder cards during loading phases and clean vector-like illustrations when no entries exist.

---

## 🏗️ Technical Architecture & Stability Guarantees

We have resolved all standard deployment pain points natively:
* **Port Lock Strategy:** The Vite Dev server is strictly bound to `http://127.0.0.1:5173` to align perfectly with the backend's allowed CORS origins. No more random port-drifting (e.g. to 5174/5175).
* **CORS Block Defeated:** Node/Express CORS middleware is strictly set to allow credentials and cross-origin transactions from `http://localhost:5173`.
* **Zero Localhost DNS Overhead:** Axios is locked directly to `http://127.0.0.1:5000` to prevent MacOS DNS-resolution delays (`localhost` resolving to IPv6 first).
* **MongoDB Atlas Listener:** The Express server listens only AFTER a successful database connection is established, avoiding immediate runtime failures if the MongoDB credentials are invalid.

---

## 📂 Project Structure

```
todo-app/
 ├── client/                 # React 19 Frontend (Vite)
 │    ├── src/
 │    │    ├── api/          # Axios configuration (http://127.0.0.1:5000)
 │    │    ├── components/   # Modular, styled React UI elements
 │    │    ├── App.jsx       # Root dashboard, custom Toasts portal
 │    │    └── index.css     # Premium animations & glassmorphic declarations
 │    └── vite.config.js     # Locked Port 5173 & Host configuration
 │
 └── server/                 # Express Backend (ES Modules)
      ├── models/            # Mongoose Schema Definitions
      ├── routes/            # CRUD express router with robust validation
      └── server.js          # Entrypoint, CORS configurations, health-check
```

---

## 🚀 Setup & Installation

Get TaskFlow up and running in minutes:

### 1. Prerequisites
Make sure you have **Node.js** (v18+) and an active internet connection to connect to **MongoDB Atlas**.

### 2. Configure Environment Variables
Navigate into the `server/` directory:
```bash
cd server
```
Create a `.env` file (there is a `.env.example` in place). Make sure it contains:
```env
PORT=5000
MONGODB_URI=your_mongodb_atlas_connection_string
```
*(Note: Your environment is already pre-configured with a working MongoDB connection string in `.env`!)*

### 3. Quickstart Dev servers

Open two terminal windows:

#### Terminal 1: Backend Server
```bash
cd server
npm install
npm run dev
```
*Your backend will boot up and establish a MongoDB handshake before starting the listener on `http://127.0.0.1:5000`.*

#### Terminal 2: Frontend Client
```bash
cd client
npm install
npm run dev
```
*Your React server will launch on `http://localhost:5173`.*

---

## 📡 API Reference Documentation

All endpoints return strict JSON payloads:

| Method | Endpoint | Description | Payload Example |
| :--- | :--- | :--- | :--- |
| **GET** | `/tasks` | Retrieve all tasks, newest first | None |
| **POST** | `/tasks` | Create a new task (Validates title) | `{ "taskName": "Draft plan", "description": "Notes..." }` |
| **PUT** | `/tasks/:id` | Update task status or modify fields | `{ "completed": true }` |
| **DELETE** | `/tasks/:id` | Remove a task permanently | None |

---

## 🛠️ Troubleshoot Guide
* **Network Error / Spinner Spins Infinitely:** Double-check if the backend is actively listening. Try pinging `http://127.0.0.1:5000/health` in your browser.
* **CORS Error:** Verify you loaded the frontend from `http://localhost:5173`. Our locked configurations in `vite.config.js` avoid this automatically.
