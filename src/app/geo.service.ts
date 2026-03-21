import { HttpClient } from '@angular/common/http';
import {
  Injectable,
  inject,
  PLATFORM_ID,
  makeStateKey,
  TransferState,
  REQUEST,
} from '@angular/core';
import { isPlatformServer } from '@angular/common';
import { Observable, of } from 'rxjs';
import { tap } from 'rxjs/operators';

import type { GeoLocation } from './geo.interface';

const GEO_KEY = makeStateKey<GeoLocation>('geo-location');

@Injectable({ providedIn: 'root' })
export class GeoService {
  private http = inject(HttpClient);
  private platformId = inject(PLATFORM_ID);
  private transferState = inject(TransferState);
  private request = inject(REQUEST, { optional: true });

  getLocation(): Observable<GeoLocation> {
    if (isPlatformServer(this.platformId)) {
      const request = this.request;
      const geo: GeoLocation = {
        city: decodeURIComponent(request?.headers.get('x-vercel-ip-city') ?? ''),
        country: request?.headers.get('x-vercel-ip-country') ?? '',
        ip: request?.headers.get('x-forwarded-for') ?? '',
        latitude: parseFloat(request?.headers.get('x-vercel-ip-latitude') ?? '0'),
        longitude: parseFloat(request?.headers.get('x-vercel-ip-longitude') ?? '0'),
        region: request?.headers.get('x-vercel-ip-country-region') ?? '',
      };
      this.transferState.set(GEO_KEY, geo);
      return of(geo);
    }

    if (this.transferState.hasKey(GEO_KEY)) {
      const geo = this.transferState.get(GEO_KEY, null)!;
      this.transferState.remove(GEO_KEY);
      return of(geo);
    }

    return this.http
      .get<GeoLocation>('/api/location')
      .pipe(tap((geo) => this.transferState.set(GEO_KEY, geo)));
  }
}
