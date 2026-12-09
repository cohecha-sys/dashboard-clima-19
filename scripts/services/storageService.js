import { HISTORY_KEY, UNIT_KEY, MAX_HISTORY } from "../config.js";

export function getHistory() {
    try {
        const history = JSON.parse(localStorage.getItem(HISTORY_KEY));
        return Array.isArray(history) ? history : [];
    } catch {
        return [];
    }
}

export function saveCityToHistory(city) {
    const history = getHistory();

    const updatedHistory = [
        city,
        ...history.filter(
            item =>
                item.latitude !== city.latitude ||
                item.longitude !== city.longitude
        )
    ].slice(0, MAX_HISTORY);

    localStorage.setItem(HISTORY_KEY, JSON.stringify(updatedHistory));
}

export function removeCityFromHistory(latitude, longitude) {
    const updatedHistory = getHistory().filter(
        city =>
            city.latitude !== latitude ||
            city.longitude !== longitude
    );

    localStorage.setItem(HISTORY_KEY, JSON.stringify(updatedHistory));
}

export function getUnit() {
    return localStorage.getItem(UNIT_KEY) || "celsius";
}

export function saveUnit(unit) {
    localStorage.setItem(UNIT_KEY, unit);
}
