'use client';
import { useEffect, useState } from 'react';
import './admin.css';
import { Icon, I } from '@/components/Icons';
import Photo from '@/components/Photo';
import { BIZ, PRODUCTS, GALLERY } from '@/lib/data';
import { LOGO_URL } from '@/lib/assets';

const DEMO_USER = 'amemasor';
const DEMO_PASS = 'amemasor-demo-2026';
const LS_KEY = 'amemasor-admin-v1';

const SEED_ENQUIRIES = [
  { id: 1, name: 'Sample — Ama S.', item: 'Built-in Wardrobes', detail: '3m wall, floor to ceiling, mirrored doors. Takoradi.', status: 'new', date: 'Sample' },
  { id: 2, name: 'Sample — Kwame M.', item: 'Kitchen Cabinets', detail: 'Small kitchen, wall + base units. Sekondi.', status: 'quoted', date: 'Sample' },
  { id: 3, name: 'Sample — Efua A.', item: 'Beds', detail: 'Queen size bed with tall headboard.', status: 'building', date: 'Sample' },
  { id: 4, name: 'Sample — Yaw D.', item: 'TV Stands', detail: 'Wall unit for 55 inch TV, Accra delivery.', status: 'delivered', date: 'Sample' },
];

const NAV = [
  ['overview', 'Overview', I.grid],
  ['products', 'Products', I.box],
  ['enquiries', 'Enquiries', I.inbox],
  ['gallery', 'Gallery', I.image],
  ['settings', 'Settings', I.settings],
];
const TAB_KEYS = ['overview', 'products', 'enquiries', 'gallery'];

export default function Admin() {
  const [authed, setAuthed] = useState(false);
  const [user, setUser] = useState(DEMO_USER);
  const [pass, setPass] = useState(DEMO_PASS);
  const [error, setError] = useState('');
  const [section, setSection] = useState('overview');
  const [moreOpen, setMoreOpen] = useState(false);
  const [state, setState] = useState(null);

  useEffect(() => {
    const seed = {
      products: PRODUCTS.map((p) => ({ slug: p.slug, name: p.name, photo: p.photo, status: 'live' })),
      enquiries: SEED_ENQUIRIES,
      gallery: GALLERY.map((g, i) => ({ id: i + 1, photo: g.photo, label: g.label, visible: true })),
      settings: { name: BIZ.name, city: BIZ.city, phone: BIZ.phoneDisplay, whatsapp: BIZ.whatsapp },
    };
    try {
      const saved = JSON.parse(localStorage.getItem(LS_KEY) || 'null');
      // Merge over the seed so stale/corrupt saved state can never crash the admin.
      if (saved && typeof saved === 'object') {
        setState({
          products: Array.isArray(saved.products) && saved.products.length ? saved.products : seed.products,
          enquiries: Array.isArray(saved.enquiries) ? saved.enquiries : seed.enquiries,
          gallery: Array.isArray(saved.gallery) && saved.gallery.length ? saved.gallery : seed.gallery,
          settings: { ...seed.settings, ...(saved.settings || {}) },
        });
        return;
      }
    } catch (e) { /* fresh seed below */ }
    setState(seed);
  }, []);

  useEffect(() => {
    if (!state) return;
    try { localStorage.setItem(LS_KEY, JSON.stringify(state)); } catch (e) { /* storage unavailable — demo still works */ }
  }, [state]);

  if (!authed) {
    return (
      <div className="login-shell">
        <form className="login-card" onSubmit={(e) => {
          e.preventDefault();
          if (user.trim() === DEMO_USER && pass === DEMO_PASS) setAuthed(true);
          else setError('Wrong username or password. Demo details are pre-filled — just press Sign in.');
        }}>
          <img src={LOGO_URL.primary} alt="Amemasor Furniture Works" className="login-logo" />
          <h1 className="serif">Admin sign in</h1>
          <p className="sub">Manage products, enquiries and gallery.</p>
          {error && <div className="login-error">{error}</div>}
          <div className="field">
            <label htmlFor="u">Username</label>
            <input id="u" value={user} onChange={(e) => setUser(e.target.value)} autoComplete="username" />
          </div>
          <div className="field">
            <label htmlFor="p">Password</label>
            <input id="p" type="password" value={pass} onChange={(e) => setPass(e.target.value)} autoComplete="current-password" />
          </div>
          <button className="btn btn-dark" type="submit" style={{ width: '100%', justifyContent: 'center' }}>Sign in</button>
          <p style={{ textAlign: 'center', marginTop: 16, fontSize: 14 }}>
            <a href="/" style={{ color: 'var(--oak)', textDecoration: 'underline' }}>← Back to website</a>
          </p>
        </form>
      </div>
    );
  }

  if (!state) return null;
  const newCount = state.enquiries.filter((e) => e.status === 'new').length;
  const go = (key) => { setSection(key); setMoreOpen(false); };
  const signOut = () => { setAuthed(false); setMoreOpen(false); };

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <div className="admin-brand">
          <img src={LOGO_URL.onDark} alt="Amemasor Furniture Works" />
        </div>
        <nav className="admin-nav" aria-label="Admin">
          {NAV.map(([key, label, icon]) => (
            <button key={key} className={section === key ? 'active' : ''} onClick={() => go(key)}>
              <Icon d={icon} size={19} /> {label}
              {key === 'enquiries' && newCount > 0 && (
                <span style={{ marginLeft: 'auto', background: '#b3402a', color: '#fff', borderRadius: 12, padding: '0 8px', fontSize: 12, fontWeight: 700 }}>{newCount}</span>
              )}
            </button>
          ))}
        </nav>
        <div className="admin-side-foot">
          <a href="/"><Icon d={I.eye} size={19} /> View live site</a>
          <button onClick={signOut}><Icon d={I.logout} size={19} /> Sign out</button>
        </div>
      </aside>

      <main className="admin-main">
        {section === 'overview' && (
          <>
            <div className="admin-head">
              <div><h1 className="serif">Overview</h1><p>Welcome back. Here is your workshop at a glance.</p></div>
              <span className="sample-pill">Demo — sample data</span>
            </div>
            <div className="stat-grid">
              <div className="stat-card"><div className="num">{state.products.filter((p) => p.status === 'live').length}</div><div className="lbl">Products live on site</div></div>
              <div className="stat-card"><div className="num">{newCount}</div><div className="lbl">New enquiries</div></div>
              <div className="stat-card"><div className="num">{state.enquiries.filter((e) => e.status === 'building').length}</div><div className="lbl">Jobs being built</div></div>
              <div className="stat-card"><div className="num">{state.gallery.filter((g) => g.visible).length}</div><div className="lbl">Gallery photos showing</div></div>
            </div>
            <div className="panel">
              <h2 className="serif">Latest enquiries</h2>
              <EnquiryTable rows={state.enquiries.slice(0, 4)} state={state} setState={setState} compact />
            </div>
          </>
        )}

        {section === 'products' && (
          <>
            <div className="admin-head">
              <div><h1 className="serif">Products</h1><p>Show or hide product lines on the website.</p></div>
              <span className="sample-pill">Demo — sample data</span>
            </div>
            <div className="panel">
              <div className="table-wrap">
                <table>
                  <thead><tr><th>Product</th><th>Price shown</th><th>Status</th><th></th></tr></thead>
                  <tbody>
                    {state.products.map((p) => (
                      <tr key={p.slug}>
                        <td><strong>{p.name}</strong></td>
                        <td>Price on enquiry</td>
                        <td><span className={`status status-${p.status}`}>{p.status}</span></td>
                        <td style={{ textAlign: 'right' }}>
                          <button className="small-btn" onClick={() => setState({
                            ...state,
                            products: state.products.map((x) => x.slug === p.slug
                              ? { ...x, status: x.status === 'live' ? 'hidden' : 'live' } : x),
                          })}>{p.status === 'live' ? 'Hide' : 'Show'}</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p style={{ marginTop: 16, color: 'var(--muted)', fontSize: 14.5 }}>
                Prices are quoted per job on WhatsApp. When you are ready, we can add
                starting prices here.
              </p>
            </div>
          </>
        )}

        {section === 'enquiries' && (
          <>
            <div className="admin-head">
              <div><h1 className="serif">Enquiries</h1><p>Quote requests from the website and WhatsApp.</p></div>
              <span className="sample-pill">Demo — sample data</span>
            </div>
            <div className="panel">
              <EnquiryTable rows={state.enquiries} state={state} setState={setState} />
            </div>
          </>
        )}

        {section === 'gallery' && (
          <>
            <div className="admin-head">
              <div><h1 className="serif">Gallery</h1><p>Sample photos for now — your own work photos replace these.</p></div>
              <span className="sample-pill">Demo — sample data</span>
            </div>
            <div className="panel">
              <div className="admin-gallery">
                {state.gallery.map((g) => (
                  <figure key={g.id}>
                    <Photo name={g.photo} alt={g.label} />
                    <figcaption>
                      <span>{g.label}</span>
                      <button className="small-btn" onClick={() => setState({
                        ...state,
                        gallery: state.gallery.map((x) => x.id === g.id ? { ...x, visible: !x.visible } : x),
                      })}>{g.visible ? 'Hide' : 'Show'}</button>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </>
        )}

        {section === 'settings' && (
          <>
            <div className="admin-head">
              <div><h1 className="serif">Settings</h1><p>Business details shown on the website.</p></div>
              <span className="sample-pill">Demo — sample data</span>
            </div>
            <div className="panel admin-form">
              <div className="form-row">
                <div className="field">
                  <label>Business name</label>
                  <input value={state.settings.name} onChange={(e) => setState({ ...state, settings: { ...state.settings, name: e.target.value } })} />
                </div>
                <div className="field">
                  <label>Location</label>
                  <input value={state.settings.city} onChange={(e) => setState({ ...state, settings: { ...state.settings, city: e.target.value } })} />
                </div>
                <div className="field">
                  <label>Phone</label>
                  <input value={state.settings.phone} onChange={(e) => setState({ ...state, settings: { ...state.settings, phone: e.target.value } })} />
                </div>
                <div className="field">
                  <label>WhatsApp number</label>
                  <input value={state.settings.whatsapp} onChange={(e) => setState({ ...state, settings: { ...state.settings, whatsapp: e.target.value } })} />
                </div>
              </div>
              <p style={{ color: 'var(--muted)', fontSize: 14.5 }}>
                Changes save automatically in this demo. Exact workshop address and your
                own photos can be added at handover.
              </p>
            </div>
          </>
        )}
      </main>

      <nav className="admin-tabbar" aria-label="Admin mobile">
        {NAV.filter(([k]) => TAB_KEYS.includes(k)).map(([key, label, icon]) => (
          <button key={key} className={section === key ? 'active' : ''} onClick={() => go(key)}>
            <Icon d={icon} size={21} />{label}
          </button>
        ))}
        <button className={section === 'settings' ? 'active' : ''} onClick={() => setMoreOpen(true)}>
          <Icon d={I.more} size={21} />More
        </button>
      </nav>

      {moreOpen && (
        <div className="more-sheet-backdrop" onClick={() => setMoreOpen(false)}>
          <div className="more-sheet" onClick={(e) => e.stopPropagation()}>
            <h3 className="serif">More</h3>
            <button onClick={() => go('settings')}><Icon d={I.settings} size={20} /> Settings</button>
            <a href="/"><Icon d={I.eye} size={20} /> View live site</a>
            <button onClick={signOut}><Icon d={I.logout} size={20} /> Sign out</button>
            <button onClick={() => setMoreOpen(false)}><Icon d={I.x} size={20} /> Close</button>
          </div>
        </div>
      )}
    </div>
  );
}

function EnquiryTable({ rows, state, setState, compact = false }) {
  const cycle = (id) => {
    const order = ['new', 'quoted', 'building', 'delivered'];
    setState({
      ...state,
      enquiries: state.enquiries.map((e) => e.id === id
        ? { ...e, status: order[(order.indexOf(e.status) + 1) % order.length] } : e),
    });
  };
  return (
    <div className="table-wrap">
      <table>
        <thead><tr><th>Customer</th><th>Item</th>{!compact && <th>Details</th>}<th>Status</th><th></th></tr></thead>
        <tbody>
          {rows.map((e) => (
            <tr key={e.id}>
              <td><strong>{e.name}</strong></td>
              <td>{e.item}</td>
              {!compact && <td style={{ color: 'var(--muted)' }}>{e.detail}</td>}
              <td><span className={`status status-${e.status}`}>{e.status}</span></td>
              <td style={{ textAlign: 'right' }}>
                <button className="small-btn" onClick={() => cycle(e.id)}>Move stage</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
