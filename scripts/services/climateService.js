import { searchCities } from "../api/geocoding.js";
import { getWeather } from "../api/weather.js";

export async function getCityClimate(cityName) {
    const cities = await searchCities(cityName);

    return cities;
}

export async function getClimateByCoordinates(latitude, longitude) {
    const weather = await getWeather(latitude, longitude);

    return weather;
}
