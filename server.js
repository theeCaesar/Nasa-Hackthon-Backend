// Entry point of the Space Biology Knowledge Engine backend.
//
// This file creates a connection to MongoDB, configures global
// exception handlers and starts the Express application defined in
// `app.js`.  It closely follows the structure of the provided
// bayttech-backend to ease familiarity for developers who have
// previously worked on that codebase.

process.on('uncaughtException', err => {
  console.error(err.name, err.message, err.stack);
  console.error('UNCAUGHT EXCEPTION! 🔥 Shutting down the server…');
  process.exit(1);
});

const dotenv = require('dotenv');
const mongoose = require('mongoose');

// Load environment variables from config.env.  See README for details
// about each value.  The path is relative to this file.
dotenv.config({ path: './config.env' });

const app = require('./app');

// Database connection
const DB = process.env.MONGODB_URI;
mongoose
  .connect(DB)
  .then(() => {
    console.log('MongoDB connection established');
  })
  .catch(err => {
    console.error('MongoDB connection error:', err);
    process.exit(1);
  });

// Start server
const port = process.env.PORT || 5001;
const server = app.listen(port, () => {
  console.log(`Space Biology Engine listening on port ${port}`);
});

// Gracefully shut down on unhandled promise rejections
process.on('unhandledRejection', err => {
  console.error(err.name, err.message);
  console.error('UNHANDLED REJECTION! 🔥 Shutting down the server…');
  server.close(() => {
    process.exit(1);
  });
});