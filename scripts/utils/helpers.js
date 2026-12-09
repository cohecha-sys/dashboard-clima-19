export function getWeatherDescription(code) {
    const descriptions = {
        0: "Despejado",
        1: "Mayormente despejado",
        2: "Parcialmente nublado",
        3: "Nublado",
        45: "Niebla",
        48: "Niebla con escarcha",
        51: "Llovizna ligera",
        53: "Llovizna moderada",
        55: "Llovizna intensa",
        61: "Lluvia ligera",
        63: "Lluvia moderada",
        65: "Lluvia intensa",
        71: "Nevada ligera",
        73: "Nevada moderada",
        75: "Nevada intensa",
        80: "Chubascos ligeros",
        81: "Chubascos moderados",
        82: "Chubascos violentos",
        95: "Tormenta eléctrica",
        96: "Tormenta con granizo ligero",
        99: "Tormenta con granizo intenso"
    };

    return descriptions[code] || "Condición climática desconocida";
}

export function convertTemperature(temperature, unit) {
    if (unit === "fahrenheit") {
        return (temperature * 9 / 5) + 32;
    }

    return temperature;
}

export function formatTemperature(temperature, unit) {
    const converted = convertTemperature(temperature, unit);
    const symbol = unit === "fahrenheit" ? "°F" : "°C";

    return `${Math.round(converted)}${symbol}`;
}
