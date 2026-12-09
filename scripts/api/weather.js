import { WEATHER_URL } from "../config.js";

export async function getWeather(latitude, longitude) {
    const url = new URL(WEATHER_URL);

    url.searchParams.set("latitude", latitude);
    url.searchParams.set("longitude", longitude);

    url.searchParams.set(
        "current",
        "temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m"
    );

    url.searchParams.set(
        "daily",
        "precipitation_sum,precipitation_hours"
    );

    url.searchParams.set("timezone", "auto");

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("No se pudo consultar el clima.");
    }

    return await response.json();
}
