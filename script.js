const form = document.getElementById("weatherForm");
const cityInput = document.getElementById("cityInput");
const resultDiv = document.getElementById("result");

form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const city = cityInput.value.trim();
    if (!city) return;

    resultDiv.textContent = "Loading...";

    try {
        //Call *your backend*, not OpenWeatherMap directly
        const response = await fetch(`/api/weather?city=${encodeURIComponent(city)}`);
        const data = await response.json();

        if (!response.ok) {
            resultDiv.textContent = `Error: ${data.error || "Unknown error"}`;
            return;
        }

        resultDiv.innerHTML = `
            <h2>${data.city}</h2>
            <p><strong>Temperature:</strong> ${data.tempF}°F</p>
            <p><strong>Feels like:</strong> ${data.feelsLikeF}°F</p>
            <p><strong>Description:</strong> ${data.description}</p>
            <p><strong>Humidity:</strong> ${data.humidity}%</p>
            <p><strong>Wind:</strong> ${data.windMph} mph</p> 
        `;
    } catch (err) {
        resultDiv.textContent = `Network error: ${err.message}`;
    }
});