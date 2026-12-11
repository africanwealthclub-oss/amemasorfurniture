'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Icon, I, WhatsAppIcon } from './Icons';
import { waLink } from '@/lib/data';
import { LOGO_URL } from '@/lib/assets';

// Client logo: horizontal lockup on white header, on-dark version in footer.
export function Logo({ footer = false }) {
  return footer
    ? <img src={LOGO_URL.onDark} alt="Amemasor Furniture Works" className="logo-img-footer" />
    : <img src={LOGO_URL.horizontal} alt="Amemasor Furniture Works" className="logo-img-header" />;
}

const NAV = [
  ['Home', '/'],
  ['Products', '/products'],
  ['Gallery', '/gallery'],
  ['About', '/about'],
  ['Contact', '/contact'],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link href="/" aria-label="Amemasor Furniture Works home"><Logo /></Link>
        <nav className="main-nav" aria-label="Main">
          {NAV.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
        </nav>
        <a className="btn btn-wa header-cta" href={waLink('Hello Amemasor Furniture Works, I would like to enquire about custom furniture.')} target="_blank" rel="noreferrer">
          <WhatsAppIcon size={18} /> Order on WhatsApp
        </a>
        <button className="menu-btn" aria-label="Open menu" onClick={() => setOpen(!open)}>
          <Icon d={open ? I.x : I.menu} size={26} />
        </button>
      </div>
      <nav className={`mobile-nav${open ? ' open' : ''}`} aria-label="Mobile">
        {NAV.map(([label, href]) => (
          <Link key={href} href={href} onClick={() => setOpen(false)}>{label}</Link>
        ))}
        <a href={waLink('Hello Amemasor Furniture Works, I would like to enquire about custom furniture.')} target="_blank" rel="noreferrer">
          Order on WhatsApp
        </a>
      </nav>
    </header>
  );
}
