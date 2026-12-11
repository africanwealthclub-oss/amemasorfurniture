'use client';
import { usePathname } from 'next/navigation';
import Header from './Header';
import Footer from './Footer';
import { WhatsAppIcon } from './Icons';
import { waLink } from '@/lib/data';

// Public chrome (header/footer/WhatsApp float) — hidden inside /admin.
export default function Chrome({ children }) {
  const pathname = usePathname();
  if (pathname && pathname.startsWith('/admin')) return <>{children}</>;
  return (
    <>
      <Header />
      <main>{children}</main>
      <Footer />
      <a className="wa-float" aria-label="Chat on WhatsApp" target="_blank" rel="noreferrer"
        href={waLink('Hello Amemasor Furniture Works, I would like to enquire about custom furniture.')}>
        <WhatsAppIcon size={28} />
      </a>
    </>
  );
}
