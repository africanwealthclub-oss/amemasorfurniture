'use client';
import { use, useState } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Photo from '@/components/Photo';
import { Icon, I, WhatsAppIcon } from '@/components/Icons';
import { BIZ, PRODUCTS, waLink } from '@/lib/data';

export default function ProductDetail({ params }) {
  const { slug } = use(params);
  const product = PRODUCTS.find((p) => p.slug === slug);
  const [active, setActive] = useState(0);
  if (!product) notFound();
  const others = PRODUCTS.filter((p) => p.slug !== product.slug).slice(0, 3);

  return (
    <>
      <div className="page-hero">
        <div className="wrap">
          <p className="eyebrow" style={{ color: 'var(--brass)' }}>
            <Link href="/products" style={{ color: 'var(--brass)' }}>Products</Link> / {product.name}
          </p>
          <h1>{product.name}</h1>
          <p>{product.short}</p>
        </div>
      </div>

      <section>
        <div className="wrap detail-grid">
          <div>
            <Photo name={product.gallery[active]} alt={product.name} className="detail-main-photo" />
            <div className="thumb-row">
              {product.gallery.map((g, i) => (
                <div key={g} onClick={() => setActive(i)} role="button" aria-label={`View photo ${i + 1}`}>
                  <Photo name={g} alt={`${product.name} style ${i + 1}`} className={i === active ? 'active' : ''} />
                </div>
              ))}
            </div>
            <p style={{ marginTop: 12, color: 'var(--muted)', fontSize: 14 }}>
              Sample photos showing styles we build. Send us a photo of the exact style
              you want and we will quote it.
            </p>
          </div>

          <div>
            <h2 className="section-title" style={{ fontSize: 30 }}>{product.name}, made to measure</h2>
            <p className="lead">{product.description}</p>
            <ul className="feature-list">
              {product.features.map((f) => <li key={f}>{f}</li>)}
            </ul>
            <p className="price-line" style={{ fontSize: 18, marginBottom: 18 }}>
              Price on enquiry — quoted for your size, materials and finish.
            </p>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <a className="btn btn-wa" target="_blank" rel="noreferrer"
                href={waLink(`Hello Amemasor Furniture Works, I would like a quote for ${product.name.toLowerCase()}. My measurements / details are:`)}>
                <WhatsAppIcon size={19} /> Get a quote on WhatsApp
              </a>
              <a className="btn btn-outline" href={BIZ.phoneHref}>
                <Icon d={I.phone} size={17} /> Call us
              </a>
            </div>
            <p style={{ marginTop: 20, color: 'var(--muted)', fontSize: 15 }}>
              Based in {BIZ.city}. Delivery across Ghana; built-in pieces are fitted in
              your home.
            </p>
          </div>
        </div>
      </section>

      <section className="band-deep">
        <div className="wrap">
          <p className="eyebrow">Also from our workshop</p>
          <h2 className="section-title">You may also need</h2>
          <div className="grid grid-3" style={{ marginTop: 30 }}>
            {others.map((p) => (
              <article className="card" key={p.slug}>
                <Photo name={p.photo} alt={p.name} />
                <div className="card-body">
                  <h3>{p.name}</h3>
                  <p>{p.short}</p>
                  <span className="price-line">Price on enquiry</span>
                  <div className="card-actions">
                    <Link className="btn btn-dark" href={`/products/${p.slug}`}>View details</Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
