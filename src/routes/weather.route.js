const express = require("express");
const router = express.Router();
const weatherController = require("../controllers/weather.controller");

router.get("/coords", weatherController.getWeatherByCoords);
router.get("/city", weatherController.getWeatherByCity);

module.exports = router;
