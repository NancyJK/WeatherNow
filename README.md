# WeatherNow

A simple weather app I built to learn Angular. Search any city and see current weather, 3-day forecast, and interactive maps!

[live demo](https://weathernow-nk.vercel.app/)

![Weather Dashboard](https://img.shields.io/badge/Angular-19.2-red)
![TypeScript](https://img.shields.io/badge/TypeScript-5.7-blue)
![RxJS](https://img.shields.io/badge/RxJS-7.8-purple)

## Features

- **Automatic Location Detection** - Gets weather for your current location
- **City Search** - Search weather for any city worldwide
- **Real-time Weather Data** - Current temperature, conditions, humidity, wind speed, and more
- **3-Day Forecast** - See upcoming weather
- **Interactive Maps** - View location on street, satellite, or weather maps
- **Fully Responsive** - Works seamlessly on desktop, tablet, and mobile

## Technologies Used

- **Angular 19.2** - Latest version of Angular framework
- **TypeScript 5.7** - Strongly typed JavaScript
- **RxJS 7.8** - Reactive programming with Observables
- **SCSS** - Modular styling with Sass
- **Wttr.in API** - Weather data provider (free, no API key required)
- **Geolocation API** - Browser location services
- **HttpClient** - Angular's HTTP service for API requests

## Project Structure

```
weather-app/
├── src/
│   ├── app/
│   │   ├── services/
│   │   │   └── weather.service.ts          # HTTP service for weather API
│   │   ├── weather-display/
│   │   │   ├── weather-display.component.ts
│   │   │   ├── weather-display.component.html
│   │   │   └── styles/
│   │   │       ├── base.scss
│   │   │       ├── cards.scss
│   │   │       ├── forecast.scss
│   │   │       ├── header.scss
│   │   │       ├── map.scss
│   │   │       ├── notificstions.scss
│   │   │       └── search.scss
│   │   ├── app.component.ts
│   │   └── app.config.ts
│   ├── index.html
│   └── main.ts
├── angular.json
├── package.json
└── tsconfig.json
```

## Installation

### Prerequisites

- Node.js (v18 or higher recommended)
- npm (v9 or higher)

### Setup

1. **Clone the repository**

   ```bash
   git clone <repo-url>
   cd weather-app
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Run development server**

   ```bash
   npm start
   ```

   Navigate to `http://localhost:4200/`

4. **Build for production**
   ```bash
   npm run build
   ```
   Build artifacts will be stored in the `dist/` directory

## API Reference

This project uses the [Wttr.in API](https://wttr.in) for weather data - a free, no-registration-required weather API.

**Endpoints used:**

- Get weather by city: `https://wttr.in/{city}?format=j1`
- Get weather by coordinates: `https://wttr.in/{lat},{lon}?format=j1`

**Response includes:**

- Current conditions (temperature, humidity, wind, pressure, UV, visibility)
- 3-day forecast with hourly data
- Location information (city, country, coordinates)
- Weather descriptions and conditions

**Smart City Validation:**
The service includes a custom Levenshtein distance algorithm to validate that the returned city matches the search query, preventing false positives from the API.

## Features Breakdown

### Weather Display Component

- **Location Card**: Shows city name, country, and coordinates
- **Weather Card**: Displays current temperature and conditions
- **Metrics Grid**: Shows humidity, wind speed, pressure, UV index, visibility, and "feels like" temperature
- **Forecast Section**: 3-day weather forecast with high/low temps
- **Map Section**: Interactive maps with street, satellite, and weather views

### Search Functionality

- Real-time city search with validation
- Smart city matching using Levenshtein distance algorithm
- Error handling for invalid cities
- Loading states and spinners
- Prevents false positives from the API

### Responsive Design

- Mobile-first approach
- Breakpoints: 480px, 768px, 1024px
- Touch-friendly interface
- Optimized layouts for all screen sizes

## Common Issues & Solutions

### Build Budget Exceeded

If you see budget warnings, update `angular.json`:

```json
"budgets": [
  {
    "type": "anyComponentStyle",
    "maximumWarning": "10kB",
    "maximumError": "15kB"
  }
]
```

## Future Enhancements

Ideas to extend this project for more practice:

- [ ] Add hourly forecast view
- [ ] Implement favorite cities feature
- [ ] Add weather alerts and warnings
- [ ] Include historical weather data
- [ ] Internationalization (i18n)

## Resources

- [Angular Documentation](https://angular.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [RxJS Guide](https://rxjs.dev/guide/overview)
- [Wttr.in API](https://github.com/chubin/wttr.in)

## License

This project is created for learning purposes. Feel free to use and modify as needed.

## Contributing

This is a learning project, but contributions are welcome! Feel free to:

- Report bugs
- Suggest new features
- Submit pull requests
- Improve documentation

---

**Happy Learning! 🚀**

Made with ❤️ for learning Angular
