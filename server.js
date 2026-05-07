require("dotenv").config();

const express = require("express");

const connectDB = require("./config/db");

const demoRoutes = require("./routes/demo.route");

const app = express();

// Middleware
app.use(express.json());

// Database Connection
connectDB();

// Routes
app.use("/api/demo", demoRoutes);

// Default Route
app.get("/", (req, res) => {
  res.send("API Running...");
});

// Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
