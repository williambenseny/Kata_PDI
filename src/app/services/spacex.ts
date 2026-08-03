import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Launch } from './launch.model';

@Injectable({
  providedIn: 'root'
})
export class SpacexService {
  private localUrl = 'launches.json';

  constructor(private http: HttpClient) {}

  getPastLaunches(): Observable<Launch[]> {
    return this.http.get<Launch[]>(this.localUrl);
  }

  getLaunchById(id: string): Observable<Launch | undefined> {
    const flightNumber = Number(id);

    return this.http.get<Launch[]>(this.localUrl).pipe(
      map(launches => launches.find(launch => launch.flight_number === flightNumber))
    );
  }
}