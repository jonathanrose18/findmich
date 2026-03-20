import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { GeoLocation } from './geo.interface';

@Injectable({ providedIn: 'root' })
export class GeoService {
  private http = inject(HttpClient);

  getLocation(): Observable<GeoLocation> {
    return this.http.get<GeoLocation>('/api/location');
  }
}
