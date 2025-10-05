const express = require("express");
const path = require("path");
const helmet = require("helmet");
const mongoSanitize = require("express-mongo-sanitize");
const xss = require("xss-clean");
const hpp = require("hpp");
const cors = require("cors");
const bodyParser = require("body-parser");

const summarizerRoutes = require("./routes/summarizerRoutes");
const searchRoutes = require("./routes/searchRoutes");
const chatRoutes = require("./routes/chatRoutes");
const cardRoutes = require("./routes/cardRoutes");
const analysisRoutes = require("./routes/analysisRoutes");
const userRoutes = require("./routes/userRoutes");
const contactRoutes = require("./routes/contactRoutes");

const errorController = require("./controllers/errorController");
const AppError = require("./utils/appError");

const app = express();

// Set security HTTP headers
app.use(helmet());

// Parse body
app.use(bodyParser.json({ limit: "10kb" }));

// Data sanitisation against NoSQL query injection
app.use(mongoSanitize());

// Data sanitisation against XSS
app.use(xss());

// Prevent parameter pollution
app.use(hpp());

// Enable CORS for all origins (for hackathon demonstration). For
// production restrict this to your front‑end domain.
app.use(
  cors({
    origin: "*",
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
    credentials: false,
  })
);

// Static files (e.g. generated PDFs) can be served from the public folder
app.use(express.static(path.join(__dirname, "public")));

// Test route
app.get("/", (req, res) => {
  res.json({ message: "Space Biology Knowledge Engine backend is running" });
});

// API routes
app.use("/api/v1/summarize", summarizerRoutes);
app.use("/api/v1/search", searchRoutes);
app.use("/api/v1/chat", chatRoutes);
app.use("/api/v1/cards", cardRoutes);
app.use("/api/v1/analysis", analysisRoutes);
app.use("/api/v1", userRoutes);
app.use("/api/v1/contact", contactRoutes);

// 404 handler for unknown routes
app.all("*", (req, res, next) => {
  next(new AppError(`Can't find ${req.originalUrl} on this server!`, 404));
});

// Global error handler
app.use(errorController);

module.exports = app;
