# Weather Website

A location-based weather application built with Node.js and Express. Users can search for a location and retrieve current weather information through geocoding and weather API integrations.

## Features

- **Location Search:** Search for weather information using an address.
- **Geocoding:** Convert addresses into geographic coordinates using Mapbox.
- **Current Weather:** Retrieve current weather conditions through Weatherstack.
- **Weather Details:** Display temperature, feels-like temperature, humidity, precipitation, and weather descriptions.
- **Dynamic Pages:** Render Home, About, and Help pages using Handlebars.
- **Error Handling:** Handle missing addresses, invalid locations, and API connection failures.

## Technology Stack

- Node.js
- Express.js
- Handlebars
- JavaScript
- Mapbox Geocoding API
- Weatherstack API

## Project Structure

```text
nodejs-weather-website/
├── public/
│   ├── css/
│   ├── img/
│   └── js/
├── src/
│   ├── utils/
│   │   ├── forecast.js
│   │   └── geocode.js
│   └── app.js
├── templates/
│   ├── partials/
│   └── views/
├── package.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js
- npm
- Mapbox access token
- Weatherstack API key

### Installation

```bash
npm install
```

### Environment Configuration

Create a `.env` file in the project root:

```env
MAPBOX_ACCESS_TOKEN=your_mapbox_token
WEATHERSTACK_API_KEY=your_weatherstack_api_key
```

Never commit `.env` or expose API credentials in source code.

### Run in Development

```bash
npm run dev
```

### Start the Application

```bash
npm start
```

Open:

http://localhost:3000

## Application Routes

| Route | Description |
|---|---|
| `/` | Weather search homepage |
| `/about` | About page |
| `/help` | Help page |
| `/weather?address=London` | Weather data for a searched location |

## How It Works

1. The user enters a location.
2. Mapbox converts the address into latitude and longitude.
3. Weatherstack retrieves the current weather information.
4. Express returns the weather data to the application.

## Project Focus

Demonstrates Node.js backend development, Express routing, third-party API integration, geocoding, asynchronous request handling, and server-rendered pages.
