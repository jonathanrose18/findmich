import type { IncomingMessage, ServerResponse } from 'node:http';

export default function handler(req: IncomingMessage, res: ServerResponse) {
  const geo = {
    city: decodeURIComponent((req.headers['x-vercel-ip-city'] as string) || ''),
    country: (req.headers['x-vercel-ip-country'] as string) || '',
    ip: (req.headers['x-forwarded-for'] as string) || '',
    latitude: parseFloat((req.headers['x-vercel-ip-latitude'] as string) || '0'),
    longitude: parseFloat((req.headers['x-vercel-ip-longitude'] as string) || '0'),
    region: (req.headers['x-vercel-ip-country-region'] as string) || '',
  };

  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify(geo));
}
