import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import taskRoutes from './routes/tasks.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI;

// Ensure MONGODB_URI is provided
if (!MONGODB_URI) {
  console.error('FATAL ERROR: MONGODB_URI is not defined in the environment variables (.env file).');
  process.exit(1);
}

// CORS Setup (Strictly supports both localhost and 127.0.0.1 to avoid macOS loopback crossover blocks)
app.use(
  cors({
    origin: ['http://localhost:5173', 'http://127.0.0.1:5173'],
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    credentials: true,
  })
);

app.use(express.json());

// API Health Check
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok', message: 'TaskFlow API is running smoothly' });
});

// Task Routes
app.use('/tasks', taskRoutes);

// Global Error Handler
app.use((err, req, res, next) => {
  console.error('Global Error Handler Triggered:', err);
  res.status(500).json({
    message: 'An unexpected internal server error occurred',
    error: process.env.NODE_ENV === 'production' ? {} : err.message,
  });
});

// Connect to MongoDB Atlas and then spin up the server
console.log('Attempting to connect to MongoDB Atlas...');
mongoose
  .connect(MONGODB_URI)
  .then(() => {
    console.log('🚀 Successfully connected to MongoDB Atlas database.');
    app.listen(PORT, '127.0.0.1', () => {
      console.log(`📡 Backend Server listening on http://127.0.0.1:${PORT}`);
    });
  })
  .catch((error) => {
    console.error('❌ Connection error to MongoDB Atlas database failed:', error.message);
    console.error('Please verify your connection credentials in the server/.env file.');
  });
