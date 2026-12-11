import Link from 'next/link';
import { notFound } from 'next/navigation';
import Photo from '@/components/Photo';
import GallerySwitcher from '@/components/GallerySwitcher';
import { CtaBand, Faq } from '@/components/Sections';
import { Icon, I, WhatsAppIcon } from '@/components/Icons';
import { BIZ, PRODUCTS, PRODUCT_EXTRAS, waLink } from '@/lib/data';

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = PRODUCTS.find((p) => p.slug === slug);
  return { title: product ? `${product.name} — Amemasor Furniture Works` : 'Products — Amemasor Furniture Works' };
}

export default async function ProductDetail({ params }) {
  const { slug } = await params;
  const product = PRODUCTS.find((p) => p.slug === slug);
  if (!product) notFound();
  const extras = PRODUCT_EXTRAS[product.slug] || { materials: [], faqs: [] };
  const others = PRODUCTS.filter((p) => p.slug !== product.slug).slice(0, 3);
  const quoteLink = waLink(
    `Hello Amemasor Furniture Works, I would like a quote for ${product.name.toLowerCase()}. My measurements / details are:`
  );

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
          <GallerySwitcher photos={product.gallery} name={product.name} />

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
              <a className="btn btn-wa" target="_blank" rel="noreferrer" href={quoteLink}>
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
        <div className="wrap detail-grid">
          <div>
            <p className="eyebrow">Materials &amp; finishes</p>
            <h2 className="section-title" style={{ fontSize: 32 }}>Chosen with you before we build</h2>
            <p className="lead">
              Finishes, handles and details are agreed with you first, so the finished
              piece matches your room — not a catalogue photo.
            </p>
          </div>
          <ul className="feature-list" style={{ margin: 0 }}>
            {extras.materials.map((m) => <li key={m}>{m}</li>)}
          </ul>
        </div>
      </section>

      <section>
        <div className="wrap">
          <p className="eyebrow">How to order</p>
          <h2 className="section-title">Ordering {product.name.toLowerCase()}</h2>
          <div className="steps">
            <div className="step">
              <div className="step-num">1</div>
              <h3>Send measurements</h3>
              <p>Message us on WhatsApp with your measurements and a photo of the style you like, if you have one.</p>
            </div>
            <div className="step">
              <div className="step-num">2</div>
              <h3>Agree design &amp; price</h3>
              <p>We quote your exact job — size, materials and finish — and agree everything before work starts.</p>
            </div>
            <div className="step">
              <div className="step-num">3</div>
              <h3>We build it</h3>
              <p>Built to measure in our Takoradi workshop, finished clean and checked before it leaves.</p>
            </div>
            <div className="step">
              <div className="step-num">4</div>
              <h3>Delivery &amp; fitting</h3>
              <p>Delivered across Ghana; built-in pieces are fitted in your home.</p>
            </div>
          </div>
          <div style={{ marginTop: 32 }}>
            <a className="btn btn-wa" target="_blank" rel="noreferrer" href={quoteLink}>
              <WhatsAppIcon size={19} /> Start with your measurements
            </a>
          </div>
        </div>
      </section>

      {extras.faqs.length > 0 && <Faq items={extras.faqs} title={`${product.name} questions`} />}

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
                    <a className="btn btn-outline" target="_blank" rel="noreferrer"
                      href={waLink(`Hello Amemasor Furniture Works, I am interested in ${p.name.toLowerCase()}. Please send me details and a price.`)}>
                      Enquire
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBand heading={`Ready to order ${product.name.toLowerCase()}?`} />
    </>
  );
}
