import Photo from '@/components/Photo';
import { CtaBand } from '@/components/Sections';
import { WhatsAppIcon } from '@/components/Icons';
import { BIZ, GALLERY_GROUPS, waLink } from '@/lib/data';

export const metadata = { title: 'Gallery — Amemasor Furniture Works' };

export default function Gallery() {
  return (
    <>
      <div className="page-hero">
        <div className="wrap">
          <p className="eyebrow" style={{ color: 'var(--brass)' }}>Gallery</p>
          <h1>Styles we build</h1>
          <p>
            Sample photos of the styles we build — wardrobes, kitchen cabinets, beds,
            TV stands and full room finishes. Our own work photos go here next.
          </p>
        </div>
      </div>

      {GALLERY_GROUPS.map((group, gi) => (
        <section key={group.title} className={gi % 2 === 1 ? 'band-deep' : ''}>
          <div className="wrap">
            <p className="eyebrow">Gallery</p>
            <h2 className="section-title">{group.title}</h2>
            <div className="gallery-grid" style={{ marginTop: 28 }}>
              {group.items.map((g) => (
                <figure className="gallery-item" key={g.photo + g.label}>
                  <Photo name={g.photo} alt={g.label} />
                  <figcaption>{g.label} — sample photo, our work photos go here</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      ))}

      <section>
        <div className="wrap">
          <div className="form-card" style={{ textAlign: 'center' }}>
            <h2 className="section-title" style={{ fontSize: 28 }}>See our real work</h2>
            <p className="lead" style={{ margin: '0 auto 22px' }}>
              Watch the floor-to-ceiling built-in wardrobe we built and fitted, filmed in
              the client&apos;s home on Facebook.
            </p>
            <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
              <a className="btn btn-dark" href={BIZ.reel} target="_blank" rel="noreferrer">Watch on Facebook</a>
              <a className="btn btn-wa" target="_blank" rel="noreferrer"
                href={waLink('Hello Amemasor Furniture Works, I saw your gallery and I would like something like that. Please send me details.')}>
                <WhatsAppIcon size={18} /> Order something like this
              </a>
            </div>
          </div>
        </div>
      </section>

      <CtaBand heading="Seen a style you like?" />
    </>
  );
}
