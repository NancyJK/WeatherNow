import { Component } from '@angular/core';
import { WeatherService } from '../services/weather.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-weather-display',
  imports: [CommonModule, FormsModule],
  templateUrl: './weather-display.component.html',
  styleUrls: [
    './styles/base.scss',
    './styles/header.scss',
    './styles/search.scss',
    './styles/cards.scss',
    './styles/forecast.scss',
    './styles/map.scss',
    './styles/notifications.scss',
  ],
})
export class WeatherDisplayComponent {
  weatherData: any = null;
  loading = false;
  isUpdating = false;
  cityInput = '';
  errorMessage = '';
  private errorTimeout: any;

  mapView: 'street' | 'satellite' | 'weather' = 'street';

  constructor(
    private weatherService: WeatherService,
    private sanitizer: DomSanitizer
  ) {}

  ngOnInit() {
    this.getUserLocation();
  }

  getUserLocation() {
    if (navigator.geolocation) {
      this.loading = true;
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const lat = position.coords.latitude;
          const lon = position.coords.longitude;
          this.searchWeatherByCoords(lat, lon);
        },
        (error) => {
          this.cityInput = 'Berlin';
          this.searchWeather('Berlin');
        }
      );
    } else {
      this.cityInput = 'Berlin';
      this.searchWeather('Berlin');
    }
  }

  searchWeatherByCoords(lat: number, lon: number) {
    this.loading = true;
    this.errorMessage = '';
    this.weatherService.getWeatherByCoords(lat, lon).subscribe({
      next: (data) => {
        if (this.isValidWeatherData(data)) {
          this.weatherData = data;
          this.cityInput = data.nearest_area[0].areaName[0].value;
          this.loading = false;
        } else {
          this.handleInvalidData();
        }
      },
      error: (error) => {
        this.handleInvalidData();
      },
    });
  }

  searchWeather(city: string) {
    if (!city.trim()) {
      this.errorMessage = 'Please enter a valid city name';
      return;
    }

    if (this.weatherData) {
      this.isUpdating = true;
    } else {
      this.loading = true;
    }

    this.errorMessage = '';

    this.weatherService.getWeather(city).subscribe({
      next: (data) => {
        this.weatherData = data;
        this.loading = false;
        this.isUpdating = false;
        this.errorMessage = '';
      },
      error: (error) => {
        this.handleInvalidData();
      },
    });
  }

  //  Validate weather data response
  private isValidWeatherData(data: any): boolean {
    // Check if data exists and has required properties
    if (!data || !data.nearest_area || !Array.isArray(data.nearest_area)) {
      return false;
    }

    // Check if nearest_area array is empty
    if (data.nearest_area.length === 0) {
      return false;
    }

    // Check if the area has required properties
    const area = data.nearest_area[0];
    if (
      !area.areaName ||
      !area.areaName[0] ||
      !area.areaName[0].value ||
      area.areaName[0].value.trim() === ''
    ) {
      return false;
    }

    // Check if current_condition exists and has data
    if (!data.current_condition || data.current_condition.length === 0) {
      return false;
    }

    return true;
  }

  //  Handle invalid data
  private handleInvalidData() {
    this.loading = false;
    this.isUpdating = false;

    this.errorMessage = 'City not found! Please try another search.';
  }

  setMapView(view: 'street' | 'satellite' | 'weather') {
    this.mapView = view;
  }

  getMapUrl(): SafeResourceUrl {
    if (!this.weatherData) return '';

    const lat = this.weatherData.nearest_area[0].latitude;
    const lon = this.weatherData.nearest_area[0].longitude;
    const city = this.weatherData.nearest_area[0].areaName[0].value;

    let url = '';

    if (this.mapView === 'street') {
      url = `https://www.openstreetmap.org/export/embed.html?bbox=${
        Number(lon) - 0.1
      },${Number(lat) - 0.1},${Number(lon) + 0.1},${
        Number(lat) + 0.1
      }&layer=mapnik&marker=${lat},${lon}`;
    } else if (this.mapView === 'satellite') {
      url = `https://maps.google.com/maps?q=${lat},${lon}&t=k&z=13&output=embed`;
    } else if (this.mapView === 'weather') {
      url = `https://openweathermap.org/weathermap?basemap=map&cities=true&layer=temperature&lat=${lat}&lon=${lon}&zoom=10`;
    }

    return this.sanitizer.bypassSecurityTrustResourceUrl(url);
  }

  getForecastDays() {
    if (!this.weatherData || !this.weatherData.weather) return [];

    return this.weatherData.weather.map((day: any, index: number) => {
      const date = new Date(day.date);

      let dayName;
      if (index === 0) {
        dayName = 'Today';
      } else if (index === 1) {
        dayName = 'Tomorrow';
      } else {
        dayName = date.toLocaleString('en-US', {
          weekday: 'short',
          month: 'short',
          day: 'numeric',
        });
      }

      return {
        date: dayName,
        maxTemp: day.maxtempC,
        minTemp: day.mintempC,
        description: day.hourly[4].weatherDesc[0].value,
      };
    });
  }

  getCurrentTime(): string {
    const now = new Date();
    return now.toLocaleString('en-US', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  }
}
