import { PHOTO_DATA } from '@/lib/photos';

// Serves sample photos as real cached image responses instead of inline
// base64 in every HTML page / JS bundle (that bloated pages to several MB
// and could crash low-end phones).
export function GET(_request, { params }) {
  return params.then(({ name }) => {
    const key = String(name || '').replace(/\.jpg$/i, '');
    const b64 = PHOTO_DATA[key];
    if (!b64) return new Response('Not found', { status: 404 });
    return new Response(Buffer.from(b64, 'base64'), {
      headers: {
        'Content-Type': 'image/jpeg',
        'Cache-Control': 'public, max-age=31536000, immutable',
      },
    });
  });
}
