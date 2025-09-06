import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { initializeDatabase } from './database/connection.js';
import schoolRoutes from './routes/schoolRoutes.js';

// Load environment variables
dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:3000', 'http://localhost:4173'], // Vite and React dev servers
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files from schoolImages directory
app.use('/images', express.static(path.join(__dirname, 'schoolImages')));

// Routes
app.use('/api/schools', schoolRoutes);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'School Management API is running',
    timestamp: new Date().toISOString()
  });
});

// Error handling middleware
app.use((error, req, res, next) => {
  console.error('Error:', error);
  
  if (error instanceof multer.MulterError) {
    if (error.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({
        success: false,
        message: 'File too large. Maximum size is 5MB.'
      });
    }
  }
  
  res.status(500).json({
    success: false,
    message: error.message || 'Internal server error'
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
});

// Global flag to track database availability
let isDatabaseAvailable = false;

// Initialize database and start server
const startServer = async () => {
  try {
    await initializeDatabase();
    isDatabaseAvailable = true;
    console.log('✅ Database initialized successfully');
  } catch (error) {
    console.error('⚠️  Database initialization failed, starting in fallback mode');
    console.log('📝 The server will use in-memory data for demonstration');
    console.log('🔧 To enable MySQL: Start MySQL server and restart this application');
    isDatabaseAvailable = false;
  }
  
  // Add database status to app locals
  app.locals.isDatabaseAvailable = isDatabaseAvailable;
  
  app.listen(PORT, () => {
    console.log(`\n🚀 Server running on http://localhost:${PORT}`);
    console.log(`📊 API endpoints available at http://localhost:${PORT}/api`);
    console.log(`🖼️  Images served from http://localhost:${PORT}/images`);
    
    if (!isDatabaseAvailable) {
      console.log(`\n⚠️  Running in FALLBACK MODE (no MySQL connection)`);
      console.log(`   Data will not persist between server restarts`);
      console.log(`   To enable MySQL: run "node start-mysql.js" then restart server`);
    }
  });
};

startServer();