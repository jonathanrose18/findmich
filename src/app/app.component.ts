import { Component, inject, signal } from '@angular/core';

import { GeoService } from './geo.service';
import type { GeoLocation } from './geo.interface';

@Component({
  selector: 'app-root',
  template: `
    <div class="container">
      <h1>findmich 📍</h1>

      @if (loading()) {
        <p class="loading">Standort wird gesucht...</p>
      }

      @if (error()) {
        <p class="error">{{ error() }}</p>
      }

      @if (geo()) {
        <div class="card">
          <div class="location">{{ geo()!.city }}, {{ geo()!.region }}</div>
          <div class="country">{{ geo()!.country }}</div>
          <div class="coords">{{ geo()!.latitude }}° N, {{ geo()!.longitude }}° E</div>
          <div class="ip">IP: {{ geo()!.ip }}</div>
        </div>
      }
    </div>
  `,
  styles: [
    `
      .container {
        min-height: 100vh;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        font-family: system-ui, sans-serif;
        background: #0a0a0a;
        color: #fafafa;
      }
      h1 {
        font-size: 2rem;
        margin-bottom: 2rem;
      }
      .card {
        background: #1a1a1a;
        border: 1px solid #333;
        border-radius: 12px;
        padding: 2rem;
        text-align: center;
        min-width: 300px;
      }
      .location {
        font-size: 1.5rem;
        font-weight: 600;
      }
      .country {
        font-size: 1.1rem;
        color: #888;
        margin-top: 0.5rem;
      }
      .coords {
        font-family: monospace;
        color: #666;
        margin-top: 1rem;
        font-size: 0.9rem;
      }
      .ip {
        color: #444;
        margin-top: 0.5rem;
        font-size: 0.8rem;
      }
      .loading {
        color: #888;
      }
      .error {
        color: #ff6b6b;
      }
    `,
  ],
})
export class AppComponent {
  private geoService = inject(GeoService);

  geo = signal<GeoLocation | null>(null);
  loading = signal(true);
  error = signal('');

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
