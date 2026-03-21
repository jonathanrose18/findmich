import type { VercelRequest, VercelResponse } from '@vercel/node';

export default function handler(req: VercelRequest, res: VercelResponse) {
  const geo = {
    city: decodeURIComponent((req.headers['x-vercel-ip-city'] as string) || ''),
    country: (req.headers['x-vercel-ip-country'] as string) || '',
    ip: (req.headers['x-forwarded-for'] as string) || '',
    latitude: (req.headers['x-vercel-ip-latitude'] as string) || '',
    longitude: (req.headers['x-vercel-ip-longitude'] as string) || '',
    region: (req.headers['x-vercel-ip-country-region'] as string) || '',
  };

  res.status(200).json(geo);
  return;
}
