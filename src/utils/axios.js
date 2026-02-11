const axios = require("axios");

// Create reusable axios instance
const weatherAxios = axios.create({
    baseURL: process.env.OPEN_WEATHER_URL, 
    timeout: 5000,
    headers: {
        "Content-Type": "application/json",
    },
});


// Request Interceptor
weatherAxios.interceptors.request.use((config) => {
    console.log("FULL URL:", config.baseURL + config.url);
    return config;
});



// Response Interceptor
weatherAxios.interceptors.response.use(
    (response) => {
        return response;
    },
    (error) => {
        // Standardize error handling
        if (error.response) {
            return Promise.reject(
                new Error(error.response.data?.message || "Weather API error")
            );
        }

        if (error.request) {
            return Promise.reject(new Error("No response from Weather API"));
        }

        return Promise.reject(new Error("Unexpected Axios error"));
    }
);

module.exports = weatherAxios;
