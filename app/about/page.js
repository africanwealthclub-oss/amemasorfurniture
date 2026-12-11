import Link from 'next/link';
import Photo from '@/components/Photo';
import { Icon, I, WhatsAppIcon } from '@/components/Icons';
import { BIZ, PRODUCTS, waLink } from '@/lib/data';
import { CtaBand, DeliveryBand, HowOrdering, Materials } from '@/components/Sections';

export const metadata = { title: 'About — Amemasor Furniture Works' };

export default function About() {
  return (
    <>
      <div className="page-hero">
        <div className="wrap">
          <p className="eyebrow" style={{ color: 'var(--brass)' }}>About us</p>
          <h1>Custom furniture, built in Takoradi</h1>
          <p>
            Amemasor Furniture Works is a furniture workshop in Takoradi, Ghana. We build
            custom pieces to order — measured for your space, built strong, finished clean.
          </p>
        </div>
      </div>

      <section>
        <div className="wrap detail-grid">
          <Photo name="craft" alt="Cabinet making detail" className="detail-main-photo" />
          <div>
            <p className="eyebrow">What we do</p>
            <h2 className="section-title" style={{ fontSize: 32 }}>Built for your home, not off a shelf</h2>
            <p className="lead" style={{ marginBottom: 16 }}>
              Our work is custom: built-in wardrobes fitted floor to ceiling, kitchen
              cabinets planned around your layout, beds and TV stands sized to your room,
              and interior decoration that pulls a whole room together.
            </p>
            <p className="lead" style={{ marginBottom: 16 }}>
              Because every job is made to measure, we quote each one individually — send
              us your measurements and the style you want on WhatsApp, and we will price
              your exact job honestly.
            </p>
            <p className="lead">
              We are based in Takoradi and deliver across Ghana. Built-in pieces are
              fitted in your home so everything sits exactly right.
            </p>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 26 }}>
              <a className="btn btn-wa" target="_blank" rel="noreferrer"
                href={waLink('Hello Amemasor Furniture Works, I would like to enquire about custom furniture.')}>
                <WhatsAppIcon size={18} /> Chat on WhatsApp
              </a>
              <Link className="btn btn-outline" href="/products">See what we make</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="band-deep">
        <div className="wrap">
          <div className="grid grid-3">
            <div className="step">
              <Icon d={I.ruler} size={30} />
              <h3>Made to measure</h3>
              <p>Every piece is sized to your wall, your room and how you live — no forcing standard sizes into your space.</p>
            </div>
            <div className="step">
              <Icon d={I.hammer} size={30} />
              <h3>Quality people notice</h3>
              <p>Viewers of our built-in wardrobe video praised the quality and affordability of the work. That is the standard on every job.</p>
            </div>
            <div className="step">
              <Icon d={I.truck} size={30} />
              <h3>Delivery across Ghana</h3>
              <p>From our Takoradi workshop to your door, anywhere in Ghana. Built-ins are fitted in your home.</p>
            </div>
          </div>
          <p style={{ marginTop: 26, color: 'var(--muted)', fontSize: 15 }}>
            Follow our work on{' '}
            <a href={BIZ.facebook} target="_blank" rel="noreferrer" style={{ color: 'var(--oak)', textDecoration: 'underline' }}>Facebook</a>{' '}
            or call us on <a href={BIZ.phoneHref} style={{ color: 'var(--oak)', textDecoration: 'underline' }}>{BIZ.phoneDisplay}</a>.
          </p>
        </div>
      </section>

      <section>
        <div className="wrap">
          <p className="eyebrow">What we make</p>
          <h2 className="section-title">Our collections</h2>
          <div className="grid grid-3" style={{ marginTop: 30 }}>
            {PRODUCTS.map((p) => (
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
            <article className="card" style={{ background: 'var(--charcoal)', borderColor: 'var(--charcoal)' }}>
              <div className="card-body" style={{ justifyContent: 'center', padding: 30 }}>
                <h3 style={{ color: 'var(--white)' }}>Custom work</h3>
                <p style={{ color: '#d9cfc0' }}>
                  Have a photo of what you want? Send it on WhatsApp and we will tell
                  you honestly whether we can build it.
                </p>
                <div className="card-actions">
                  <a className="btn btn-wa" target="_blank" rel="noreferrer"
                    href={waLink('Hello Amemasor Furniture Works, I have a furniture idea I would like you to build. I will send a photo.')}>
                    <WhatsAppIcon size={17} /> Send a photo
                  </a>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      <Materials />
      <HowOrdering />
      <DeliveryBand />
      <CtaBand heading="Visit us on WhatsApp" />
    </>
  );
}
