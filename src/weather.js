const WEATHER_CODE_MAP = {
    0: { label: "Clear sky", icon: "clear" },
    1: { label: "Mainly clear", icon: "partly" },
    2: { label: "Partly cloudy", icon: "partly" },
    3: { label: "Overcast", icon: "cloudy" },
    45: { label: "Fog", icon: "fog" },
    48: { label: "Depositing rime fog", icon: "fog" },
    51: { label: "Light drizzle", icon: "drizzle" },
    53: { label: "Moderate drizzle", icon: "drizzle" },
    55: { label: "Dense drizzle", icon: "drizzle" },
    61: { label: "Slight rain", icon: "rain" },
    63: { label: "Moderate rain", icon: "rain" },
    65: { label: "Heavy rain", icon: "rain" },
    71: { label: "Slight snow", icon: "snow" },
    73: { label: "Moderate snow", icon: "snow" },
    75: { label: "Heavy snow", icon: "snow" },
    80: { label: "Rain showers", icon: "showers" },
    81: { label: "Rain showers", icon: "showers" },
    82: { label: "Violent showers", icon: "showers" },
    95: { label: "Thunderstorm", icon: "thunder" },
    96: { label: "Thunderstorm with hail", icon: "thunder" },
    99: { label: "Thunderstorm with hail", icon: "thunder" },
};

export function processWeatherResponse(raw) {
    if (!raw) return null;

    const current = raw.current_weather || {}; // now
    const daily = raw.daily || {}; // todays summary

    const code = Number(current.weathercode ?? daily.weathercode?.[0] ?? 0);
    const codeInfo = WEATHER_CODE_MAP[code] || {
        label: "Unknown",
        icon: "Unknown",
    };

    const processed = {
        current: {
            temperature: current.temperature,
            windSpeed: current.windspeed,
            windDirection: current.winddirection,
            time: current.time,
            code,
            description: codeInfo.label,
            iconKey: codeInfo.icon,
        },

        today: daily.time
            ? {
                  date: daily.time[0],
                  tempMax: daily.temperature_2m_max?.[0],
                  tempMin: daily.temperature_2m_min?.[0],
                  sunrise: daily.sunrise?.[0],
                  sunset: daily.sunset?.[0],
              }
            : null,
        units: raw.daily_units || {},
        timezone: raw.timezone,
    };

    console.log("[process] simplified:", processed);
    return processed;
}
