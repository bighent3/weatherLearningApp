const express = require("express");
const path = require("path");
require("dotenv").config();
console.log("Loaded API Key:", process.env.OPENWEATHER_API_KEY ? "YES" : "NO");

const app = express();
const PORT = process.env.PORT || 3000;

// Serve frontend files from /public
app.use(express.static(path.join(__dirname, "public")));

//API endpoint your frontend will call
app.get("/api/weather", async (req, res) => {
    try {
        const city = req.query.city;

        if (!city) {
            return res.status(400).json({ error: "Missing ?city= query parameter"});
        }

        const apiKey = process.env.OPENWEATHER_API_KEY;
        if (!apiKey) {
            return res.status(500).json({error: "Server is missing OPENWEATHER_API_KEY "});
        }

        // Call external API (Openwathermap)
        const url = 
            `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&units=imperial&appid=${apiKey}`;

        const response = await fetch(url);

        //handle errors from the external API
        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            return res.status(response.status).json({
                error: "OpenWeatherMap request failed",
                details: errorData
            });
        }

        const data = await response.json();

        //Send only what we need to the frontend
        return res.json({
            city: data.name,
            tempF: data.main.temp,
            description: data.weather[0].desription,
            feelsLikeF: data.main.feels_like,
            humidity: data.main.humidity,
            windMph: data.wind.speed
        });
    } catch (err) {
        return res.status(500).json({ error: "Server error", details: err.message });
    }
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});