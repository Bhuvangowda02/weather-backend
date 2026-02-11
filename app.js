const express = require("express");
const cors = require("cors");
require("dotenv").config();

const weatherRoutes = require("./src/routes/weather.route");

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/weather", weatherRoutes);

// Health check route
app.get("/", (req, res) => {
    res.send("Weather API is running...");
});

module.exports = app;
