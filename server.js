const express = require('express');
const cors = require('cors');
const studentData = require('./data/studentData.json');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors()); // Enable CORS for frontend communication
app.use(express.json()); // Parse JSON request bodies

// Routes

/**
 * GET /api/student/report
 * Returns student assessment report data
 */
app.get('/api/student/report', (req, res) => {
  try {
    // Simulate slight delay for realistic API behavior
    setTimeout(() => {
      res.json({
        success: true,
        data: studentData,
        timestamp: new Date().toISOString()
      });
    }, 300);
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch student report',
      message: error.message
    });
  }
});

/**
 * GET /api/health
 * Health check endpoint
 */
app.get('/api/health', (req, res) => {
  res.json({
    status: 'OK',
    message: 'Student Assessment API is running',
    timestamp: new Date().toISOString()
  });
});

/**
 * GET /
 * Root endpoint
 */
app.get('/', (req, res) => {
  res.json({
    message: 'Student Assessment Report API',
    version: '1.0.0',
    endpoints: {
      report: '/api/student/report',
      health: '/api/health'
    }
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    error: 'Internal Server Error',
    message: err.message
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: 'Not Found',
    message: `Cannot ${req.method} ${req.url}`
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`\n🚀 Server is running on port ${PORT}`);
  console.log(`📊 API Base URL: http://localhost:${PORT}`);
  console.log(`📝 Student Report: http://localhost:${PORT}/api/student/report`);
  console.log(`💚 Health Check: http://localhost:${PORT}/api/health\n`);
});

module.exports = app;
