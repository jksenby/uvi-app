import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { switchMap } from "rxjs";

@Injectable()
export class CityWeatherService {
  _apiKey: string = "WeatherApiKey";
  _apiKeyUnPlash: string = "UnPlashApiKey";
  constructor(private http: HttpClient) {}

  getCity(cityName) {
    return this.http.get(
      `http://api.openweathermap.org/geo/1.0/direct?q=${cityName},&limit=${5}&appid=${
        this._apiKey
      }`
    );
  }
  getWeatherData(cityName: string) {
    return this.getCity(cityName).pipe(
      switchMap((res) => {
        return this.getWeather(res[0].lat, res[0].lon);
      })
    );
  }
  getWeather(lat, lon) {
    return this.http.get(
      `http://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${this._apiKey}`
    );
  }
  getCurrentWeather(lat, lon) {
    return this.http.get(
      `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${this._apiKey}`
    );
  }
  getPhoto(cityName) {
    return this.http.get(
      `https://api.unsplash.com/search/photos?query=${cityName}&client_id=${this._apiKeyUnPlash}&per_page=5
      `
    );
  }
}
