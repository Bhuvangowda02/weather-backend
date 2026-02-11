const axios = require("../utils/axios");

const FORECAST_PATH = "/data/2.5/forecast";
const GEO_PATH = "/geo/1.0/direct";

// ================================
// Format response for frontend
// ================================
const formatWeatherData = (data, locationName) => {
    const current = data.list[0];

    return {
        location: locationName,
        current: {
            temperature: current.main.temp,
            feels_like: current.main.feels_like,
            humidity: current.main.humidity,
            pressure: current.main.pressure,
            wind_speed: current.wind.speed,
            weather: current.weather[0],
        },
        forecast: data.list,
    };
};

// ================================
// Get weather by coordinates
// ================================
exports.getWeatherByCoords = async (lat, lon) => {
    try {
        console.log("🌍 Fetching weather by coordinates:");
        console.log("Latitude:", lat, "Longitude:", lon);

        const response = await axios.get(FORECAST_PATH, {
            params: {
                lat,
                lon,
                appid: process.env.OPENWEATHER_API_KEY,
                units: "metric",
            },
        });

        console.log("✅ OpenWeather Forecast Success");
        console.log("City:", response.data.city?.name);
        console.log("Temperature:", response.data.list[0]?.main?.temp);
        console.log("Weather:", response.data.list[0]?.weather?.[0]?.description);

        return formatWeatherData(
            response.data,
            response.data.city.name
        );

    } catch (error) {
        console.error("❌ OpenWeather Forecast Error:");
        console.error(error.message);
        throw new Error(error.message || "Failed to fetch weather data");
    }
};

// ================================
// Convert city → coordinates
// ================================
const getCoordinatesFromCity = async (city) => {
    try {
        console.log("📍 Converting city to coordinates:", city);

        const response = await axios.get(GEO_PATH, {
            params: {
                q: city,
                limit: 1,
                appid: process.env.OPENWEATHER_API_KEY,
            },
        });

        if (!response.data || response.data.length === 0) {
            console.error("❌ City not found:", city);
            throw new Error("City not found");
        }

        console.log("✅ Geo Success:");
        console.log("Lat:", response.data[0].lat);
        console.log("Lon:", response.data[0].lon);

        return response.data[0];

    } catch (error) {
        console.error("❌ Geo API Error:", error.message);
        throw new Error(error.message);
    }
};

// ================================
// Get weather by city
// ================================
exports.getWeatherByCity = async (city) => {
    try {
        console.log("🌆 Fetching weather by city:", city);

        const geoData = await getCoordinatesFromCity(city);

        const weatherResponse = await axios.get(FORECAST_PATH, {
            params: {
                lat: geoData.lat,
                lon: geoData.lon,
                appid: process.env.OPENWEATHER_API_KEY,
                units: "metric",
            },
        });

        console.log("✅ Forecast Success for:", `${geoData.name}, ${geoData.country}`);
        console.log("Current Temp:", weatherResponse.data.list[0]?.main?.temp);
        console.log("Description:", weatherResponse.data.list[0]?.weather?.[0]?.description);

        return formatWeatherData(
            weatherResponse.data,
            `${geoData.name}, ${geoData.country}`
        );

    } catch (error) {
        console.error("❌ Weather Service Error:", error.message);
        throw new Error(error.message || "Weather service error");
    }
};
