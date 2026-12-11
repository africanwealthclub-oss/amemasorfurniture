// Amemasor Furniture Works — verified facts only (see RESEARCH.md, kept out of repo).
export const BIZ = {
  name: 'Amemasor Furniture Works',
  city: 'Takoradi, Ghana',
  phoneDisplay: '+233 26 850 2552',
  phoneHref: 'tel:+233268502552',
  whatsapp: '233268502552',
  facebook: 'https://facebook.com/spendiflexqwesi.noahamemasor',
  reel: 'https://www.facebook.com/reel/990737350006061/',
};

export function waLink(message) {
  return `https://wa.me/${BIZ.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const PRODUCTS = [
  {
    slug: 'built-in-wardrobes',
    name: 'Built-in Wardrobes',
    short: 'Floor-to-ceiling fitted wardrobes, made to measure for your room.',
    photo: 'wardrobe1',
    gallery: ['wardrobe1', 'wardrobe2', 'wardrobe3'],
    description:
      'Our signature work. Custom built-in wardrobes fitted floor to ceiling, with hanging space, open shelving, drawers and mirrored doors — designed around your room and how you store your clothes, then built and fitted in your home.',
    features: [
      'Made to measure for your exact wall and ceiling height',
      'Hanging rails, shelving columns and deep drawers',
      'Mirrored or panelled doors, your choice of finish',
      'Upper cabinets for extra storage',
    ],
  },
  {
    slug: 'kitchen-cabinets',
    name: 'Kitchen Cabinets',
    short: 'Custom kitchen cabinets built around your space and your cooking.',
    photo: 'kitchen1',
    gallery: ['kitchen1', 'kitchen2', 'kitchen3'],
    description:
      'Kitchen cabinets designed and built to fit your kitchen — wall units, base cabinets and worktop space planned around your layout, so everything has its place and the room works the way you cook.',
    features: [
      'Wall and base cabinets made to your measurements',
      'Layouts planned around your sink, cooker and fridge',
      'Choice of door styles and finishes',
      'Built strong for everyday family use',
    ],
  },
  {
    slug: 'beds',
    name: 'Beds',
    short: 'Solid custom beds, built strong and finished clean.',
    photo: 'bed1',
    gallery: ['bed1', 'bed2', 'bed3'],
    description:
      'Custom beds built to the size you need — single, double, queen or king — with headboards and finishes to match your bedroom. Built solid, so it stays quiet and firm for years.',
    features: [
      'Single to king size, made to order',
      'Headboard styles to match your room',
      'Strong frame construction',
      'Finish and colour of your choice',
    ],
  },
  {
    slug: 'tv-stands',
    name: 'TV Stands',
    short: 'TV stands and wall units that finish the living room.',
    photo: 'tv1',
    gallery: ['tv1', 'tv2', 'tv3'],
    description:
      'TV stands and wall units built to your wall and your screen size — with shelving and closed storage for decoders, consoles and cables, so the living room looks clean and finished.',
    features: [
      'Sized to your TV and your wall',
      'Open shelving plus closed storage',
      'Cable space planned in, no wires everywhere',
      'Wall-mounted or floor-standing designs',
    ],
  },
  {
    slug: 'interior-decoration',
    name: 'Interior Decoration',
    short: 'Fitted furniture and finishing that pull a whole room together.',
    photo: 'interior1',
    gallery: ['interior1', 'interior2', 'interior3'],
    description:
      'Beyond single pieces: fitted shelving, wall units and furniture combinations that pull a whole room together. Tell us the room and the feeling you want — we build the pieces to match.',
    features: [
      'Fitted shelving and wall units',
      'Furniture sets matched across a room',
      'Finishes coordinated with your existing pieces',
      'Advice on layout before we build',
    ],
  },
];

export const GALLERY = [
  { photo: 'hero', label: 'Bedroom finish' },
  { photo: 'wardrobe1', label: 'Wardrobe' },
  { photo: 'kitchen1', label: 'Kitchen cabinets' },
  { photo: 'tv1', label: 'TV wall unit' },
  { photo: 'bed1', label: 'Bed and headboard' },
  { photo: 'interior1', label: 'Living room' },
  { photo: 'wardrobe2', label: 'Built-in shelving' },
  { photo: 'kitchen3', label: 'Kitchen island' },
  { photo: 'tv3', label: 'TV wall panel' },
  { photo: 'bed3', label: 'Bedroom' },
  { photo: 'interior2', label: 'Interior finish' },
  { photo: 'craft', label: 'Cabinet detail' },
];
