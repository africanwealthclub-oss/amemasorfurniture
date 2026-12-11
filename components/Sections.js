import Link from 'next/link';
import Photo from './Photo';
import { Icon, I, WhatsAppIcon } from './Icons';
import { BIZ, FAQS, MATERIALS, ORDER_STEPS, WHY_US, waLink } from '@/lib/data';

export function WhyUs() {
  const icons = [I.ruler, I.hammer, I.truck, I.check];
  return (
    <section className="band-deep">
      <div className="wrap">
        <p className="eyebrow">Why Amemasor</p>
        <h2 className="section-title">Why customers choose our workshop</h2>
        <div className="grid grid-2" style={{ marginTop: 32 }}>
          {WHY_US.map((w, i) => (
            <div className="step" key={w.title}>
              <Icon d={icons[i] || I.check} size={30} />
              <h3>{w.title}</h3>
              <p>{w.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Materials() {
  return (
    <section>
      <div className="wrap detail-grid">
        <Photo name="craft" alt="Cabinet making detail" className="detail-main-photo" />
        <div>
          <p className="eyebrow">Materials &amp; craft</p>
          <h2 className="section-title" style={{ fontSize: 34 }}>Finishes chosen with you, before we build</h2>
          <div className="material-list">
            {MATERIALS.map((m) => (
              <div className="material-item" key={m.title}>
                <h3>{m.title}</h3>
                <p>{m.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function HowOrdering() {
  return (
    <section className="band-deep">
      <div className="wrap">
        <p className="eyebrow">How ordering works</p>
        <h2 className="section-title">From WhatsApp message to fitted furniture</h2>
        <div className="steps">
          {ORDER_STEPS.map((s, i) => (
            <div className="step" key={s.title}>
              <div className="step-num">{i + 1}</div>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function DeliveryBand() {
  return (
    <section className="band-dark">
      <div className="wrap delivery-band">
        <div>
          <p className="eyebrow" style={{ color: 'var(--brass)' }}>Delivery</p>
          <h2 className="section-title">Built in Takoradi, delivered across Ghana</h2>
          <p className="proof-note" style={{ maxWidth: 620 }}>
            Wherever you are in Ghana, tell us your town when you enquire and delivery
            will be included in your quote. Built-in pieces are fitted in your home so
            everything sits exactly right.
          </p>
        </div>
        <a className="btn btn-wa" target="_blank" rel="noreferrer"
          href={waLink('Hello Amemasor Furniture Works, I would like to order custom furniture. I am in:')}>
          <WhatsAppIcon size={19} /> Ask about delivery
        </a>
      </div>
    </section>
  );
}

export function Faq({ items = FAQS, title = 'Questions, answered' }) {
  return (
    <section>
      <div className="wrap faq-wrap">
        <p className="eyebrow">FAQ</p>
        <h2 className="section-title">{title}</h2>
        <div className="faq-list">
          {items.map((f) => (
            <details className="faq-item" key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CtaBand({ heading = 'Ready to start your order?' }) {
  return (
    <section className="band-dark">
      <div className="wrap" style={{ textAlign: 'center' }}>
        <h2 className="section-title">{heading}</h2>
        <p className="proof-note" style={{ margin: '0 auto 26px', maxWidth: 560 }}>
          Send us your measurements or a photo of what you want. We agree the design
          and price with you first — price on enquiry, no payment before that.
        </p>
        <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
          <a className="btn btn-wa" target="_blank" rel="noreferrer"
            href={waLink('Hello Amemasor Furniture Works, I would like to start an order. Here is what I need:')}>
            <WhatsAppIcon size={19} /> Start on WhatsApp
          </a>
          <Link className="btn btn-brass" href="/contact">Request a quote</Link>
          <a className="btn btn-outline btn-outline-light" href={BIZ.phoneHref}>
            <Icon d={I.phone} size={17} /> Call {BIZ.phoneDisplay}
          </a>
        </div>
      </div>
    </section>
  );
}

export function FeaturedWork() {
  const items = [
    { photo: 'wardrobe1', label: 'Built-in wardrobes', href: '/products/built-in-wardrobes' },
    { photo: 'kitchen1', label: 'Kitchen cabinets', href: '/products/kitchen-cabinets' },
    { photo: 'interior1', label: 'Interior decoration', href: '/products/interior-decoration' },
  ];
  return (
    <section>
      <div className="wrap">
        <p className="eyebrow">Featured work</p>
        <h2 className="section-title">Styles customers ask us for</h2>
        <p className="lead" style={{ marginBottom: 32 }}>
          Sample photos of the styles we build. For our real work, watch the
          floor-to-ceiling wardrobe we built and fitted on{' '}
          <a href={BIZ.reel} target="_blank" rel="noreferrer" style={{ color: 'var(--oak)', textDecoration: 'underline' }}>Facebook</a>.
        </p>
        <div className="grid grid-3">
          {items.map((it) => (
            <article className="card" key={it.photo}>
              <Photo name={it.photo} alt={it.label} />
              <div className="card-body">
                <h3>{it.label}</h3>
                <span className="price-line">Price on enquiry</span>
                <div className="card-actions">
                  <Link className="btn btn-dark" href={it.href}>View details</Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
