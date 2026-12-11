import Link from 'next/link';

export default function NotFound() {
  return (
    <section>
      <div className="wrap" style={{ textAlign: 'center', padding: '40px 20px' }}>
        <p className="eyebrow">Amemasor Furniture Works</p>
        <h1 className="section-title">That page is not here</h1>
        <p className="lead" style={{ margin: '0 auto 26px' }}>
          The page you are looking for may have moved. Browse what we make, or
          message us on WhatsApp.
        </p>
        <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link className="btn btn-dark" href="/products">See what we make</Link>
          <Link className="btn btn-outline" href="/">Go to homepage</Link>
        </div>
      </div>
    </section>
  );
}
