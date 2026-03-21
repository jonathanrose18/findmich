# standort

A minimal web app that detects your location based on your IP address and displays it on an interactive 3D globe. It shows your city, country, region, coordinates, and IP address — no permissions required.

## How it works

On the server side, the app reads geolocation headers injected by the infrastructure and passes them to the client via Angular's transfer state — meaning the location is resolved during SSR with zero client-side requests on the initial load. If transfer state is unavailable (e.g. direct client-side navigation), the app falls back to fetching `/api/location` from the Express server.

The globe animates smoothly to your coordinates using an easing function on top of [cobe](https://github.com/shuding/cobe).

## Stack

- Angular 21 with SSR (Express)
- [cobe](https://github.com/shuding/cobe) for the WebGL globe
- TypeScript, SCSS

## Development

```bash
npm install
ng serve
```

App runs at `http://localhost:4200`.

Note: Geolocation headers are only available in the deployed environment. Locally, all location fields will be empty.

## Build

```bash
ng build
```

Output is placed in `dist/standort/`.
