'use client';
import { useState } from 'react';
import Photo from './Photo';

export default function GallerySwitcher({ photos, name }) {
  const [active, setActive] = useState(0);
  const safe = Math.min(active, photos.length - 1);
  return (
    <div>
      <Photo name={photos[safe]} alt={name} className="detail-main-photo" />
      <div className="thumb-row">
        {photos.map((g, i) => (
          <button
            key={g}
            type="button"
            className="thumb-btn"
            onClick={() => setActive(i)}
            aria-label={`View photo ${i + 1}`}
            aria-pressed={i === safe}
          >
            <Photo name={g} alt={`${name} style ${i + 1}`} className={i === safe ? 'active' : ''} />
          </button>
        ))}
      </div>
      <p style={{ marginTop: 12, color: 'var(--muted)', fontSize: 14 }}>
        Sample photos showing styles we build. Send us a photo of the exact style
        you want and we will quote it.
      </p>
    </div>
  );
}
