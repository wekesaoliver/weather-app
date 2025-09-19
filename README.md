# Weather App

A simple client-side app that lets you enter a location, fetches weather data from Open‑Meteo, and displays current conditions plus today’s high/low and sunrise/sunset.

## Features
- Search by city name (geocoding to lat/lon)
- Current temperature, wind speed/direction, timezone
- Today’s high/low, sunrise, and sunset
- Basic loading state while fetching
- Built with Webpack (dev server, asset handling)

## Tech Stack
- JavaScript (ES Modules)
- Webpack 5, webpack-dev-server
- Open‑Meteo APIs (Geocoding + Forecast)

## Getting Started

1) Install dependencies
```bash
npm install
```

2) Start the dev server
```bash
npm start
```

3) Open the local URL shown in the terminal (usually `http://localhost:8080`).

## Usage
1. Type a city (e.g., "Nairobi") into the search box.
2. Click "Get weather".
3. Watch the console for raw API responses (useful for learning).
4. The page displays current weather and today’s summary.

## Project Structure
```
weather-app/
  ├─ src/
  │  ├─ index.js         # App entry; form handling, rendering
  │  ├─ template.html    # HTML template used by HtmlWebpackPlugin
  │  ├─ style.css        # Styles (existing and optional additions)
  │  ├─ api.js           # (You create) API calls to Open‑Meteo
  │  └─ weather.js       # (You create) Process/shape the API response
  ├─ webpack.config.js   # Webpack config (dev mode)
  ├─ package.json        # Scripts and dev dependencies
  └─ README.md
```

## Environment & APIs
- No API key required. Open‑Meteo is free and public.
- Endpoints used:
  - Geocoding: `https://geocoding-api.open-meteo.com/v1/search`
  - Forecast: `https://api.open-meteo.com/v1/forecast`
- Request includes `current_weather=true` and daily fields for weather code, min/max temp, sunrise/sunset.

## Common Pitfalls
- Field names from Open‑Meteo are camel-ish, e.g. `weathercode`, `windspeed`, `winddirection` (not snake_case).
- Typos like `descripton` will render as `undefined`. Use `description`.
- Always guard against missing data. Check arrays exist before indexing.

## Development Notes
- The project started as a blank Webpack template; you can build the app incrementally.
- If you add weather icons, consider dynamic `import()` so Webpack bundles only what’s needed.
- Use DevTools Network throttling to test the loading state.

## Deployment
You can deploy the static build to any static host (e.g., GitHub Pages, Netlify, Vercel). For a production build, you may add a build script and configure Webpack for production mode.

## License
MIT
