import {
    getCityClimate,
    getClimateByCoordinates
} from "./services/climateService.js";

import {
    getHistory,
    saveCityToHistory,
    removeCityFromHistory,
    getUnit,
    saveUnit
} from "./services/storageService.js";

import {
    showMessage,
    renderCities,
    renderWeather,
    renderHistory
} from "./ui/render.js?v=2";

const searchForm = document.getElementById("search-form");
const cityInput = document.getElementById("city-input");
const searchButton = document.getElementById("search-button");

const celsiusButton = document.getElementById("celsius-button");
const fahrenheitButton = document.getElementById("fahrenheit-button");

let currentUnit = getUnit();

function updateHistory() {
    renderHistory(
        getHistory(),
        loadCityWeather,
        deleteCity
    );
}

async function loadCityWeather(city) {
    try {
        showMessage("Consultando el clima...");

        const weather = await getClimateByCoordinates(
            city.latitude,
            city.longitude
        );

        renderWeather(city, weather, currentUnit);

        saveCityToHistory(city);
        updateHistory();

        showMessage("Clima actualizado correctamente.");
    } catch (error) {
        showMessage(error.message || "No se pudo consultar el clima.");
    }
}

function deleteCity(latitude, longitude) {
    removeCityFromHistory(latitude, longitude);
    updateHistory();
}

searchForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const cityName = cityInput.value.trim();

    if (cityName.length < 2) {
        showMessage("Escribe al menos dos caracteres.");
        return;
    }

    searchButton.disabled = true;
    showMessage("Buscando ciudades...");

    try {
        const cities = await getCityClimate(cityName);

        if (cities.length === 0) {
            showMessage("No se encontraron ciudades.");
            renderCities([], loadCityWeather);
            return;
        }

        showMessage("Selecciona la ciudad correcta.");
        renderCities(cities, loadCityWeather);

    } catch (error) {
        showMessage(error.message || "Error al buscar la ciudad.");
    } finally {
        searchButton.disabled = false;
    }
});

celsiusButton.addEventListener("click", () => {
    currentUnit = "celsius";
    saveUnit(currentUnit);
    showMessage("Unidad cambiada a Celsius.");
});

fahrenheitButton.addEventListener("click", () => {
    currentUnit = "fahrenheit";
    saveUnit(currentUnit);
    showMessage("Unidad cambiada a Fahrenheit.");
});

updateHistory();
