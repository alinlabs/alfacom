export const ALLOWED_ORIGINS = [
  'https://alfacom.vercel.app',
  'https://www.alfacom.vercel.app',
  'https://proposal-alfacom.vercel.app',
  'http://localhost:3000',
  'http://127.0.0.1:3000',
];

export interface CorsRequestLike {
  method?: string;
  headers?: Record<string, string | string[] | undefined>;
}

export interface CorsResponseLike {
  statusCode?: number;
  setHeader(name: string, value: string): void;
  end(body?: string): void;
}

export function resolveCorsOrigin(originHeader?: string | string[]): string {
  const origin = Array.isArray(originHeader) ? originHeader[0] : originHeader;
  if (!origin) return ALLOWED_ORIGINS[0];

  if (ALLOWED_ORIGINS.includes(origin)) {
    return origin;
  }

  try {
    const parsed = new URL(origin);
    if (
      parsed.protocol === 'https:' &&
      (parsed.hostname === 'alfacom.vercel.app' || parsed.hostname.endsWith('.vercel.app'))
    ) {
      return origin;
    }
    if (
      parsed.protocol === 'http:' &&
      (parsed.hostname === 'localhost' || parsed.hostname === '127.0.0.1')
    ) {
      return origin;
    }
  } catch {
    return ALLOWED_ORIGINS[0];
  }

  return ALLOWED_ORIGINS[0];
}

export function applyCorsHeaders(req: CorsRequestLike, res: CorsResponseLike): void {
  const allowedOrigin = resolveCorsOrigin(req.headers?.origin);
  res.setHeader('Access-Control-Allow-Origin', allowedOrigin);
  res.setHeader('Vary', 'Origin');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader(
    'Access-Control-Allow-Headers',
    'Content-Type, Authorization, X-Requested-With, Accept'
  );
  res.setHeader('Access-Control-Max-Age', '86400');
}

export function handleCorsPreflight(req: CorsRequestLike, res: CorsResponseLike): boolean {
  applyCorsHeaders(req, res);
  if (req.method?.toUpperCase() === 'OPTIONS') {
    res.statusCode = 204;
    res.end();
    return true;
  }
  return false;
}
