import './globals.css';
import Chrome from '@/components/Chrome';
import { LOGO_URL } from '@/lib/assets';

export const metadata = {
  title: 'Amemasor Furniture Works — Custom Furniture in Takoradi',
  description:
    'Custom built-in wardrobes, kitchen cabinets, beds, TV stands and interior decoration, made in Takoradi, Ghana. Delivery across Ghana. Order on WhatsApp +233 26 850 2552.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" type="image/png" sizes="32x32" href={LOGO_URL.favicon32} />
        <link rel="apple-touch-icon" sizes="180x180" href={LOGO_URL.favicon180} />
      </head>
      <body>
        <Chrome>{children}</Chrome>
      </body>
    </html>
  );
}
