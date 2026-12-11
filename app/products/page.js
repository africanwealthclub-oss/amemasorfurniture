import Link from 'next/link';
import Photo from '@/components/Photo';
import { PRODUCTS, waLink } from '@/lib/data';

export const metadata = { title: 'Products — Amemasor Furniture Works' };

export default function Products() {
  return (
    <>
      <div className="page-hero">
        <div className="wrap">
          <p className="eyebrow" style={{ color: 'var(--brass)' }}>Products</p>
          <h1>What we make</h1>
          <p>
            Everything is custom and made to order in Takoradi, so every price depends on
            your size, materials and finish. Message us on WhatsApp for a quote on your
            exact job.
          </p>
        </div>
      </div>
      <section>
        <div className="wrap">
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
          </div>
          <p style={{ marginTop: 28, color: 'var(--muted)', fontSize: 14.5 }}>
            Photos on this page are sample photos showing the styles we build. Our own work
            photos will replace them — meanwhile, see a real wardrobe we built on{' '}
            <a href="https://www.facebook.com/reel/990737350006061/" target="_blank" rel="noreferrer" style={{ color: 'var(--oak)', textDecoration: 'underline' }}>
              Facebook
            </a>.
          </p>
        </div>
      </section>
    </>
  );
}
