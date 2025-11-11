import { Injectable } from "@angular/core";
import { HttpClient, HttpHeaders, HttpParams } from "@angular/common/http";

@Injectable()
export class MoviesService {
  constructor(private http: HttpClient) {}
  searchFor(searchInput: string) {
    const params = new HttpParams().set("query", searchInput);
    const headers = new HttpHeaders({
      "X-RapidAPI-Key": "RapidApiKey",
      "X-RapidAPI-Host": "movies-api14.p.rapidapi.com",
    });
    return this.http.get("https://movies-api14.p.rapidapi.com/search", {
      headers,
      params,
    });
  }
}
