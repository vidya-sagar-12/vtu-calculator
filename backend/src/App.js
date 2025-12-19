const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/auth-Routes");
const publicRoutes = require("./routes/publicRoutes");
const calculateRoutes = require("./routes/calculateRoutes");
const historyRoutes = require("./routes/historyRoutes");
const adminRoutes = require("./routes/adminRoutes")

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/public", publicRoutes);
app.use("/api/public/calculate", calculateRoutes);
app.use("/api/history", historyRoutes);
app.use("/api/admin", adminRoutes);

// Health check
app.get("/", (req, res) => {
  res.send("VTU SGPA & CGPA API is running 🚀");
});

module.exports = app;
