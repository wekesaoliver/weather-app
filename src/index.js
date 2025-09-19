import "./style.css";
import { geocodeLocation, fetchWeatherByCoords } from "./api";
import { processWeatherResponse } from "./weather";

function $(selector) {
    return document.querySelector(selector); // shortcut to find elements
}

function setLoading(isLoading) {
    const loadingEl = $("#loading");
    if (!loadingEl) return;
    if (isLoading) loadingEl.removeAttribute("hidden");
    else loadingEl.setAttribute("hidden", "");
}

function renderWeather(result) {
    const container = $("#results");
    if (!container) return;
    if (!result) {
        container.innerHTML = "";
        return;
    }

    const { current, today, timezone } = result;

    container.innerHTML = `
        <section class="card">
            <div class="card_row">
                <div class="card_main">
                    <div class="temp">${current.temperature}°</div>
                    <div class="desc">${current.description}</div>
                    <div class="meta">Wind: ${current.windSpeed} km/h · Dir: ${
        current.windDirection
    }°</div>
                    <div class="tz">Timezone: ${timezone}</div>
                </div>
            </div>

        ${
            today
                ? `
            <div class="card_row">
            <div>High: ${today.tempMax}° · Low: ${today.tempMin}° </div>
            <div>Sunrise: ${today.sunrise} </div>
            <div>Sunset: ${today.sunset} </div>
            </div>
            `
                : ""
        }
        </section>
    `;
}

async function handleSubmit(event) {
    event.preventDefault(); //stop page refresh
    const form = event.currentTarget;
    const input = form.querySelector("#locationInput");
    const query = input?.value?.trim();
    if (!query) return;

    setLoading(true);
    renderWeather(null); //clear old results

    try {
        const places = await geocodeLocation(query);
        console.log("[submit] geocode candidates:", places);
        if (!places.length) {
            alert("No matching places found. Try another search.");
            return;
        }

        const { longitude, latitude, name, country, admin1 } = places[0];
        const rawWeather = await fetchWeatherByCoords(latitude, longitude);
        console.log("[submit] raw weather:", rawWeather);

        const simplified = processWeatherResponse(rawWeather);
        console.log("[submit] simplified:", simplified);

        const header = $(".app_header h1");
        if (header)
            header.textContent = `Weather - ${name}${
                admin1 ? ", " + admin1 : ""
            }, ${country}`;

        renderWeather(simplified);
    } catch (err) {
        console.error(err);
        alert("Something went wrong fetching weather. Check console.");
    } finally {
        setLoading(false);
    }
}

document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("locationForm");
    if (form) form.addEventListener("submit", handleSubmit);
});
