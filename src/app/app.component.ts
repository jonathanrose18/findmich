import {
  Component,
  inject,
  signal,
  OnInit,
  ChangeDetectionStrategy,
  computed,
} from '@angular/core';

import { GeoService } from './geo.service';
import { GlobeComponent } from './globe/globe';
import type { GeoLocation } from './geo.interface';

@Component({
  selector: 'app-root',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [GlobeComponent],
  template: `
    <div class="container">
      <p class="label">du bist in</p>

      @if (loading()) {
        <h2 class="location">Standort wird gesucht…</h2>
      } @else if (error()) {
        <h2 class="location error">{{ error() }}</h2>
      } @else {
        <h2 class="location">{{ cityCountry() }}</h2>
      }

      <app-globe [lat]="lat()" [lon]="lon()" />

      @if (!loading() && !error() && geo()) {
        <p class="coords">
          {{ coordsLabel() }}
        </p>
        <p class="ip">IP: {{ geo()!.ip }}</p>
      }
    </div>
  `,
  styles: [
    `
      :host {
        display: block;
      }
      .container {
        min-height: 100svh;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        padding: 0 1.5rem;
        font-family: system-ui, sans-serif;
        background: #0a0a0a;
        color: #fafafa;
      }
      .label {
        font-family: monospace;
        font-size: 0.65rem;
        color: #666;
        text-transform: uppercase;
        letter-spacing: 0.12em;
        margin: 0;
      }
      .location {
        font-size: min(10vw, 2.4rem);
        font-weight: 600;
        letter-spacing: 0.04em;
        margin: 0.25rem 0 1rem;
        text-align: center;
        color: #fafafa;
      }
      .error {
        color: #ff6b6b;
      }
      .coords {
        font-family: monospace;
        font-size: 0.75rem;
        color: #666;
        letter-spacing: 0.08em;
        margin-top: 1rem;
        text-align: center;
      }
      .ip {
        font-family: monospace;
        font-size: 0.65rem;
        color: #444;
        margin-top: 0.25rem;
        text-align: center;
      }
    `,
  ],
})
export class AppComponent implements OnInit {
  private geoService = inject(GeoService);

  geo = signal<GeoLocation | null>(null);
  loading = signal(true);
  error = signal('');

  lat = computed(() => {
    const v = this.geo()?.latitude;
    return v ? parseFloat(v) : null;
  });
  lon = computed(() => {
    const v = this.geo()?.longitude;
    return v ? parseFloat(v) : null;
  });

  cityCountry = computed(() => {
    const g = this.geo();
    if (!g) return '';
    return g.city && g.country ? `${g.city}, ${g.country}` : 'Unbekannter Standort';
  });

  coordsLabel = computed(() => {
    const lat = this.lat();
    const lon = this.lon();
    if (lat === null || lon === null) return '';
    return (
      `${Math.abs(lat).toFixed(4)}°${lat >= 0 ? 'N' : 'S'}` +
      `, ${Math.abs(lon).toFixed(4)}°${lon >= 0 ? 'E' : 'W'}`
    );
  });

  ngOnInit() {
    this.geoService.getLocation().subscribe({
      next: (data) => {
        this.geo.set(data);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Standort konnte nicht ermittelt werden.');
        this.loading.set(false);
      },
    });
  }
}
