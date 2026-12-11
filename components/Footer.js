import Link from 'next/link';
import { Logo } from './Header';
import { BIZ, PRODUCTS } from '@/lib/data';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <Logo footer />
            <p style={{ marginTop: 16, maxWidth: 340 }}>
              Custom furniture made in Takoradi — built-in wardrobes, kitchen cabinets,
              beds, TV stands and interior decoration. Delivery across Ghana.
            </p>
          </div>
          <div>
            <h4>What we make</h4>
            {PRODUCTS.map((p) => (
              <Link key={p.slug} href={`/products/${p.slug}`}>{p.name}</Link>
            ))}
          </div>
          <div>
            <h4>Contact</h4>
            <a href={BIZ.phoneHref}>{BIZ.phoneDisplay}</a>
            <a href={`https://wa.me/${BIZ.whatsapp}`} target="_blank" rel="noreferrer">WhatsApp us</a>
            <a href={BIZ.facebook} target="_blank" rel="noreferrer">Facebook</a>
            <span style={{ display: 'block', padding: '4px 0' }}>{BIZ.city}</span>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Amemasor Furniture Works, Takoradi.</span>
          <span>Preview website — sample photos shown until our own work photos are added.</span>
        </div>
      </div>
    </footer>
  );
}
