const GEOCODE_URL = "https://geocoding-api.open-meteo.com/v1/search";
const WEATHER_URL = "https://api.open-meteo.com/v1/forecast";

// Turns a place name like "Nairobi" into latitude and longitude numbers
export async function geocodeLocation(query) {
    const url = new URL(GEOCODE_URL);
    url.searchParams.set("name", query); // which place to search
    url.searchParams.set("count", "5"); // return upto 5 matches
    url.searchParams.set("language", "en"); // results in english
    url.searchParams.set("format", "json"); // JSON back

    const response = await fetch(url);
    if (!response.ok) throw new Error("Geocoding failed");
    const data = await response.json();

    console.log("[geocode] raw:", data); // just to see the raw data
    const results = Array.isArray(data?.results) ? data.results : [];
    return results.map((r) => ({
        name: r.name,
        country: r.country,
        admin1: r.admin1,
        latitude: r.latitude,
        longitude: r.longitude,
    }));
}

// uses longitude and latitude to get current weather

export async function fetchWeatherByCoords(latitude, longitude) {
    const url = new URL(WEATHER_URL);
    url.searchParams.set("latitude", String(latitude));
    url.searchParams.set("longitude", String(longitude));
    url.searchParams.set("current_weather", "true");
    url.searchParams.set(
        "daily",
        [
            "weathercode",
            "temperature_2m_max",
            "temperature_2m_min",
            "sunrise",
            "sunset",
        ].join(",")
    );

    url.searchParams.set("timezone", "auto");

    const response = await fetch(url);
    if (!response.ok) throw new Error("weather fetch failed");
    const data = await response.json();

    console.log("[weather] raw:", data); // just to see the raw data
    return data;
}
