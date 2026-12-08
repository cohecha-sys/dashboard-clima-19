import { GEOCODING_URL } from "../config.js";

export async function searchCities(cityName) {
    const normalizedName = cityName.trim();

    if (normalizedName.length < 2) {
        throw new Error("Escribe al menos dos caracteres para buscar una ciudad.");
    }

    const url = new URL(GEOCODING_URL);

    url.searchParams.set("name", normalizedName);
    url.searchParams.set("count", "10");
    url.searchParams.set("language", "es");
    url.searchParams.set("format", "json");

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("No se pudo consultar el servicio de ciudades.");
    }

    const data = await response.json();

    return data.results ?? [];
}
