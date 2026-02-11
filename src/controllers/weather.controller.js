const weatherService = require("../services/weather.services");

// Validate coordinates
const isValidCoordinates = (lat, lon) => {
    return (
        !isNaN(lat) &&
        !isNaN(lon) &&
        lat >= -90 &&
        lat <= 90 &&
        lon >= -180 &&
        lon <= 180
    );
};

// Get weather by coordinates
exports.getWeatherByCoords = async (req, res) => {
    try {
        const lat = parseFloat(req.query.lat);
        const lon = parseFloat(req.query.lon);

        if (!isValidCoordinates(lat, lon)) {
            return res.status(400).json({
                success: false,
                message: "Invalid latitude or longitude",
            });
        }

        const weatherData = await weatherService.getWeatherByCoords(lat, lon);

        return res.status(200).json({
            success: true,
            data: weatherData,
        });
    } catch (error) {
        console.error("Weather Controller Error:", error.message);

        return res.status(500).json({
            success: false,
            message: error.message || "Failed to fetch weather data",
        });
    }
};

// Get weather by city
exports.getWeatherByCity = async (req, res) => {
    try {
        const { city } = req.query;

        if (!city || city.trim() === "") {
            return res.status(400).json({
                success: false,
                message: "City name is required",
            });
        }

        const weatherData = await weatherService.getWeatherByCity(city.trim());

        return res.status(200).json({
            success: true,
            data: weatherData,
        });
    } catch (error) {
        console.error("Weather Controller Error:", error.message);

        return res.status(500).json({
            success: false,
            message: error.message || "Failed to fetch weather data",
        });
    }
};
