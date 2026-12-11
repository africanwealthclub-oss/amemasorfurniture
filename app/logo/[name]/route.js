import { LOGO_DATA } from '@/lib/logo';

// Serves logo PNGs as cached image responses (see app/img/[name]/route.js).
export function GET(_request, { params }) {
  return params.then(({ name }) => {
    const key = String(name || '').replace(/\.png$/i, '');
    const b64 = LOGO_DATA[key];
    if (!b64) return new Response('Not found', { status: 404 });
    return new Response(Buffer.from(b64, 'base64'), {
      headers: {
        'Content-Type': 'image/png',
        'Cache-Control': 'public, max-age=31536000, immutable',
      },
    });
  });
}
