import { CorsRequestLike, CorsResponseLike, handleCorsPreflight } from './_cors.js';

export default function handler(req: CorsRequestLike, res: CorsResponseLike): void {
  if (handleCorsPreflight(req, res)) {
    return;
  }

  res.statusCode = 200;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(
    JSON.stringify({
      ok: true,
      service: 'proposal-kerja-sama-alfacom',
      domain: 'https://alfacom.vercel.app',
    })
  );
}
