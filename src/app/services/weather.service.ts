import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { map, catchError } from 'rxjs/operators';

@Injectable({
  providedIn: 'root',
})
export class WeatherService {
  private apiUrl = 'https://wttr.in';

  constructor(private http: HttpClient) {}

  getWeather(city: string): Observable<any> {
    const url = `${this.apiUrl}/${city}?format=j1`;
    return this.http.get(url).pipe(
      map((data: any) => {
        if (!this.isValidResponse(data, city)) {
          throw new Error(`Invalid city: ${city}`);
        }
        return data;
      }),
      catchError((error) => {
        return throwError(() => new Error('City not found'));
      })
    );
  }

  getWeatherByCoords(lat: number, lon: number): Observable<any> {
    const url = `${this.apiUrl}/${lat},${lon}?format=j1`;
    return this.http.get(url).pipe(
      map((data: any) => {
        if (!this.isValidResponse(data)) {
          throw new Error('Invalid coordinates');
        }
        return data;
      }),
      catchError((error) => {
        console.error('Weather API error:', error);
        return throwError(() => new Error('Unable to fetch weather'));
      })
    );
  }

  //  Validate if the API response is actually valid
  private isValidResponse(data: any, searchCity?: string): boolean {
    if (!data || !data.nearest_area || !Array.isArray(data.nearest_area)) {
      return false;
    }

    if (data.nearest_area.length === 0) {
      return false;
    }

    const area = data.nearest_area[0];

    // Check if area name exists
    if (!area.areaName || !area.areaName[0] || !area.areaName[0].value) {
      return false;
    }

    // Check if current condition exists
    if (!data.current_condition || data.current_condition.length === 0) {
      return false;
    }

    //  If a search city was provided, validate similarity
    if (searchCity) {
      const returnedCity = area.areaName[0].value.toLowerCase();
      const searchTerm = searchCity.toLowerCase().trim();

      // Calculate similarity
      const similarity = this.calculateSimilarity(searchTerm, returnedCity);

      // Require at least 40% similarity
      if (similarity < 0.4) {
        return false;
      }
    }

    return true;

    return true;
  }

  // Calculate string similarity using Levenshtein distance
  private calculateSimilarity(str1: string, str2: string): number {
    const longer = str1.length > str2.length ? str1 : str2;
    const shorter = str1.length > str2.length ? str2 : str1;

    if (longer.length === 0) return 1.0;

    const editDistance = this.getLevenshteinDistance(longer, shorter);
    return (longer.length - editDistance) / longer.length;
  }

  // Levenshtein distance algorithm
  private getLevenshteinDistance(str1: string, str2: string): number {
    const matrix: number[][] = [];

    for (let i = 0; i <= str2.length; i++) {
      matrix[i] = [i];
    }

    for (let j = 0; j <= str1.length; j++) {
      matrix[0][j] = j;
    }

    for (let i = 1; i <= str2.length; i++) {
      for (let j = 1; j <= str1.length; j++) {
        if (str2.charAt(i - 1) === str1.charAt(j - 1)) {
          matrix[i][j] = matrix[i - 1][j - 1];
        } else {
          matrix[i][j] = Math.min(
            matrix[i - 1][j - 1] + 1,
            matrix[i][j - 1] + 1,
            matrix[i - 1][j] + 1
          );
        }
      }
    }

    return matrix[str2.length][str1.length];
  }
}
