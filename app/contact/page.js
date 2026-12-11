'use client';
import { useState } from 'react';
import { Icon, I, WhatsAppIcon } from '@/components/Icons';
import { BIZ, PRODUCTS, waLink } from '@/lib/data';

export default function Contact() {
  const [form, setForm] = useState({ name: '', item: 'Built-in Wardrobes', details: '' });
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const message =
    `Hello Amemasor Furniture Works, my name is ${form.name || '...'}. ` +
    `I would like a quote for: ${form.item}.` +
    (form.details ? ` Details / measurements: ${form.details}` : '');

  return (
    <>
      <div className="page-hero">
        <div className="wrap">
          <p className="eyebrow" style={{ color: 'var(--brass)' }}>Contact / Order</p>
          <h1>Start your order</h1>
          <p>
            Tell us what you need and we will quote your exact job. The fastest way is
            WhatsApp — fill this in and it opens WhatsApp with your message ready.
          </p>
        </div>
      </div>

      <section>
        <div className="wrap detail-grid">
          <form className="form-card" onSubmit={(e) => { e.preventDefault(); window.open(waLink(message), '_blank'); }}>
            <h2 className="serif" style={{ fontSize: 26, marginBottom: 20 }}>Request a quote</h2>
            <div className="field">
              <label htmlFor="name">Your name</label>
              <input id="name" value={form.name} onChange={set('name')} placeholder="e.g. Ama Serwaa" required />
            </div>
            <div className="field">
              <label htmlFor="item">What do you need?</label>
              <select id="item" value={form.item} onChange={set('item')}>
                {PRODUCTS.map((p) => <option key={p.slug}>{p.name}</option>)}
                <option>Something else (I will send a photo)</option>
              </select>
            </div>
            <div className="field">
              <label htmlFor="details">Measurements / details</label>
              <textarea id="details" value={form.details} onChange={set('details')}
                placeholder="e.g. Wardrobe for a 3m wall, floor to ceiling, mirrored doors. I am in Takoradi." />
            </div>
            <button className="btn btn-wa" type="submit" style={{ width: '100%', justifyContent: 'center' }}>
              <WhatsAppIcon size={19} /> Send on WhatsApp
            </button>
            <p style={{ marginTop: 14, color: 'var(--muted)', fontSize: 14 }}>
              No payment now — we agree the design and price with you first.
            </p>
          </form>

          <div className="contact-cards">
            <div className="contact-card">
              <h3><Icon d={I.phone} size={18} /> Call or WhatsApp</h3>
              <p><a href={BIZ.phoneHref} style={{ color: 'var(--oak)', fontWeight: 600 }}>{BIZ.phoneDisplay}</a></p>
              <p>Message us any time with your measurements or a photo of what you want.</p>
            </div>
            <div className="contact-card">
              <h3><Icon d={I.pin} size={18} /> Workshop</h3>
              <p>{BIZ.city}</p>
              <p>Delivery across Ghana. Built-in pieces are fitted in your home.</p>
            </div>
            <div className="contact-card">
              <h3><Icon d={I.eye} size={18} /> See our work</h3>
              <p>
                Watch our built-in wardrobe video and follow new work on{' '}
                <a href={BIZ.facebook} target="_blank" rel="noreferrer" style={{ color: 'var(--oak)', textDecoration: 'underline' }}>Facebook</a>.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
