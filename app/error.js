'use client';
import { useEffect } from 'react';

// Friendly fallback so a client-side hiccup never shows a blank
// "Application error" page to the client.
export default function Error({ error, reset }) {
  useEffect(() => { console.error(error); }, [error]);
  return (
    <section>
      <div className="wrap" style={{ textAlign: 'center', padding: '40px 20px' }}>
        <p className="eyebrow">Amemasor Furniture Works</p>
        <h1 className="section-title">Something hiccuped — sorry about that</h1>
        <p className="lead" style={{ margin: '0 auto 26px' }}>
          Please tap below to reload the page. If it keeps happening, message us
          directly on WhatsApp and we will help you there.
        </p>
        <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
          <button className="btn btn-dark" onClick={() => reset()}>Reload this page</button>
          <a className="btn btn-wa" target="_blank" rel="noreferrer"
            href="https://wa.me/233268502552?text=Hello%20Amemasor%20Furniture%20Works%2C%20I%20would%20like%20to%20enquire%20about%20custom%20furniture.">
            Chat on WhatsApp
          </a>
          <a className="btn btn-outline" href="/">Go to homepage</a>
        </div>
      </div>
    </section>
  );
}
