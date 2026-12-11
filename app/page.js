import Link from 'next/link';
import Photo from '@/components/Photo';
import { Icon, I, WhatsAppIcon } from '@/components/Icons';
import { BIZ, PRODUCTS, waLink } from '@/lib/data';

export default function Home() {
  return (
    <>
      <div className="hero">
        <div className="wrap hero-grid">
          <div>
            <p className="eyebrow" style={{ color: 'var(--brass)' }}>Takoradi · Custom Furniture</p>
            <h1>Furniture built for your home, <span className="gold">made to measure.</span></h1>
            <p>
              Amemasor Furniture Works builds custom wardrobes, kitchen cabinets, beds and
              TV stands in Takoradi — fitted to your exact space, finished clean, and
              delivered across Ghana.
            </p>
            <div className="hero-actions">
              <a className="btn btn-wa" target="_blank" rel="noreferrer"
                href={waLink('Hello Amemasor Furniture Works, I would like to order custom furniture. Please send me details.')}>
                <WhatsAppIcon size={19} /> Order on WhatsApp
              </a>
              <Link className="btn btn-brass" href="/products">See what we make</Link>
            </div>
            <div className="hero-points">
              <div><strong>Made to measure</strong>Built for your exact space</div>
              <div><strong>Fitted in your home</strong>Built-ins installed for you</div>
              <div><strong>Delivery across Ghana</strong>From Takoradi to your door</div>
            </div>
          </div>
          <Photo name="hero" alt="Bedroom with custom furniture finish" className="hero-photo" />
        </div>
      </div>

      <section>
        <div className="wrap">
          <p className="eyebrow">What we make</p>
          <h2 className="section-title">Custom pieces for every room</h2>
          <p className="lead" style={{ marginBottom: 36 }}>
            Every piece is made to order. Send us your measurements and the style you want
            on WhatsApp, and we will quote you for your exact job.
          </p>
          <div className="grid grid-3">
            {PRODUCTS.map((p) => (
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
            <article className="card" style={{ background: 'var(--charcoal)', borderColor: 'var(--charcoal)' }}>
              <div className="card-body" style={{ justifyContent: 'center', padding: 30 }}>
                <h3 style={{ color: 'var(--white)' }}>Have something else in mind?</h3>
                <p style={{ color: '#d9cfc0' }}>
                  Send us a photo of what you want on WhatsApp. If it is woodwork,
                  we will tell you honestly whether we can build it.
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

      <section className="band-dark">
        <div className="wrap">
          <p className="eyebrow" style={{ color: 'var(--brass)' }}>Seen on Facebook</p>
          <p className="proof-quote">
            “Beautiful works” — viewers praising the quality and affordability of our
            floor-to-ceiling built-in wardrobe.
          </p>
          <p className="proof-note">
            Watch the real wardrobe we built and fitted, filmed in the client&apos;s home:{' '}
            <a href={BIZ.reel} target="_blank" rel="noreferrer">see the video on Facebook</a>.
            Glossy finish, mirrored doors, shelving, drawers and hanging space — that is
            the standard we build to.
          </p>
        </div>
      </section>

      <section className="band-deep">
        <div className="wrap">
          <p className="eyebrow">How ordering works</p>
          <h2 className="section-title">From WhatsApp message to fitted furniture</h2>
          <div className="steps">
            <div className="step">
              <div className="step-num">1</div>
              <h3>Tell us what you need</h3>
              <p>Message us on WhatsApp with the item, your room measurements if you have them, and any photo of the style you like.</p>
            </div>
            <div className="step">
              <div className="step-num">2</div>
              <h3>Get your quote</h3>
              <p>We price your exact job — size, materials and finish — and agree the design with you before any work starts.</p>
            </div>
            <div className="step">
              <div className="step-num">3</div>
              <h3>We build it</h3>
              <p>Your furniture is built to measure in our Takoradi workshop, finished clean and checked before it leaves.</p>
            </div>
            <div className="step">
              <div className="step-num">4</div>
              <h3>Delivery &amp; fitting</h3>
              <p>We deliver across Ghana, and built-in pieces are fitted in your home so everything sits exactly right.</p>
            </div>
          </div>
          <div style={{ marginTop: 36, display: 'flex', gap: 14, flexWrap: 'wrap' }}>
            <a className="btn btn-wa" target="_blank" rel="noreferrer"
              href={waLink('Hello Amemasor Furniture Works, I would like to start an order. Here is what I need:')}>
              <WhatsAppIcon size={19} /> Start your order
            </a>
            <a className="btn btn-outline" href={BIZ.phoneHref}>
              <Icon d={I.phone} size={17} /> Call {BIZ.phoneDisplay}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
