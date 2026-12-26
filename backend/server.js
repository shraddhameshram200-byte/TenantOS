const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Home route
app.get("/", (req, res) => {
  res.send("TenantOS Authentication API is running!");
});

// Health check
app.get("/health", (req, res) => {
  res.status(200).json({
    status: "success",
    message: "TenantOS backend is healthy"
  });
});

// API routes
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);

// Start server after MongoDB connection
const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`TenantOS server running on port ${PORT}`);
  });
};

startServer();