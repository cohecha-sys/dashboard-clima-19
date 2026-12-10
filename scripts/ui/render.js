export function showMessage(message) {
    const messageElement = document.getElementById("message");
    messageElement.textContent = message;
}

export function renderCities(cities, onSelect) {
    const cityResults = document.getElementById("city-results");
    const cityList = document.getElementById("city-list");

    cityList.innerHTML = "";

    if (cities.length === 0) {
        cityResults.classList.add("hidden");
        return;
    }

    cityResults.classList.remove("hidden");

    cities.forEach(city => {
        const item = document.createElement("li");
        const button = document.createElement("button");

        button.textContent = `${city.name}, ${city.admin1 || ""}, ${city.country}`;
        button.addEventListener("click", () => onSelect(city));

        item.appendChild(button);
        cityList.appendChild(item);
    });
}

export function renderWeather(city, weather, unit) {
    const weatherContent = document.getElementById("weather-content");

    const temperature = weather.current.temperature_2m;
    const wind = weather.current.wind_speed_10m;
    const precipitation = weather.daily.precipitation_sum[0];
    const rainHours = weather.daily.precipitation_hours[0];

    const temperatureSymbol = unit === "fahrenheit" ? "°F" : "°C";

    weatherContent.innerHTML = `
        <h2>${city.name}, ${city.country}</h2>
        <p>Temperatura: ${temperature}${temperatureSymbol}</p>
        <p>Viento: ${wind} km/h</p>
    `;

    document.getElementById("precipitation-value").textContent = `${precipitation} mm`;
    document.getElementById("rain-hours-value").textContent = `${rainHours} horas`;
}

export function renderHistory(history, onSelect, onRemove) {
    const historyList = document.getElementById("history-list");

    historyList.innerHTML = "";

    history.forEach(city => {
        const item = document.createElement("li");

        const button = document.createElement("button");
        button.textContent = city.name;
        button.addEventListener("click", () => onSelect(city));

        const removeButton = document.createElement("button");
        removeButton.textContent = "Eliminar";
        removeButton.addEventListener("click", () => {
            onRemove(city.latitude, city.longitude);
        });

        item.append(button, removeButton);
        historyList.appendChild(item);
    });
}
