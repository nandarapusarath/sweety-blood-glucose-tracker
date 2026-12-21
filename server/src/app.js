
const reportRoutes = require("./routes/reportRoutes");
const readingRoutes = require("./routes/readingRoutes");
const authRoutes = require("./routes/authRoutes");
const express = require("express");
const cors = require("cors");
const pool = require("./config/db");

const app = express();

// Middleware
const allowedOrigins = [
  process.env.CLIENT_URL,
  "http://localhost:5173",
  "https://nandarapusarath.github.io"
].filter(Boolean);

app.use(cors({
  origin(origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      return callback(null, true);
    }

    return callback(new Error("Origin not allowed by CORS"));
  }
}));

app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/readings", readingRoutes);
app.use("/api/reports", reportRoutes);

// Welcome route
app.get("/", (req, res) => {
  res.json({
    message: "Welcome to Sweety Blood Glucose Tracker API"
  });
});

// Health check route
app.get("/api/health", async (req, res) => {
  try {
    const result = await pool.query("SELECT NOW()");

    res.status(200).json({
      success: true,
      message: "Sweety API and PostgreSQL are working!",
      databaseTime: result.rows[0].now
    });
  } catch (error) {
    console.error("Database health check failed:", error.message);

    res.status(500).json({
      success: false,
      message: "Database connection failed"
    });
  }
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found"
  });
});

// Keep malformed JSON and other request parsing errors in the API response format.
app.use((error, req, res, next) => {
  if (res.headersSent) return next(error);

  const status = error.status || 500;
  res.status(status).json({
    success: false,
    message: status === 400 ? "Invalid request body." : "Internal server error."
  });
});

module.exports = app;
