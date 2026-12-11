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

// Extra honest, generic craft content (no invented specs/prices/claims).
export const WHY_US = [
  {
    title: 'Made to measure',
    text: 'Every piece is sized to your wall, your room and how you live — no forcing standard shop sizes into your space.',
  },
  {
    title: 'Quality people notice',
    text: 'Viewers of our built-in wardrobe video praised the quality and affordability of the work. That is the standard on every job.',
  },
  {
    title: 'Delivery across Ghana',
    text: 'Built in our Takoradi workshop and delivered across Ghana. Built-in pieces are fitted in your home.',
  },
  {
    title: 'Order on WhatsApp',
    text: 'Send measurements or a photo of what you want, agree the design and price first — no payment before we agree your job.',
  },
];

export const MATERIALS = [
  {
    title: 'Boards & finishes',
    text: 'Gloss, matte and wood-grain finishes, matched to your room. Tell us the look you want and we will show you options before we build.',
  },
  {
    title: 'Handles & hardware',
    text: 'Silver, brass-tone and modern bar handles, soft-close fittings where you want them — the small details that finish a piece.',
  },
  {
    title: 'Mirrors & glass',
    text: 'Mirrored wardrobe doors and glass shelving for pieces that need light and space, like the wardrobe in our Facebook video.',
  },
  {
    title: 'Built strong',
    text: 'Frames and carcasses built for everyday family use — solid, level and finished clean inside and out.',
  },
];

export const ORDER_STEPS = [
  { title: 'Tell us what you need', text: 'Message us on WhatsApp with the item, your room measurements if you have them, and any photo of the style you like.' },
  { title: 'Get your quote', text: 'We price your exact job — size, materials and finish — and agree the design with you before any work starts.' },
  { title: 'We build it', text: 'Your furniture is built to measure in our Takoradi workshop, finished clean and checked before it leaves.' },
  { title: 'Delivery & fitting', text: 'We deliver across Ghana, and built-in pieces are fitted in your home so everything sits exactly right.' },
];

export const FAQS = [
  {
    q: 'How much does a wardrobe / kitchen / bed cost?',
    a: 'Every job is custom, so the price depends on your size, materials and finish. Send us your measurements and the style you want on WhatsApp and we will quote your exact job — price on enquiry, agreed before we start.',
  },
  {
    q: 'Where are you based, and do you deliver?',
    a: 'Our workshop is in Takoradi, Ghana, and we deliver across Ghana. Tell us your town when you enquire so delivery is included in your quote.',
  },
  {
    q: 'Can you build from a photo I send?',
    a: 'Yes — send a photo of the style you like on WhatsApp. We will tell you honestly whether we can build it, and quote it for your space.',
  },
  {
    q: 'Do you fit built-in furniture in the home?',
    a: 'Built-in pieces like wardrobes are fitted in your home so everything sits exactly right, floor to ceiling.',
  },
  {
    q: 'How do I start an order?',
    a: 'Message us on WhatsApp with what you need and your measurements if you have them. We agree the design and price with you first — no payment before that.',
  },
];

export const PRODUCT_EXTRAS = {
  'built-in-wardrobes': {
    materials: ['Gloss, matte or wood-grain door finishes', 'Mirrored or panelled doors', 'Silver or brass-tone handles', 'Shelving, drawers and hanging rails inside'],
    faqs: [
      { q: 'What measurements do you need?', a: 'The width of the wall and the ceiling height if you have them. If not, send a photo of the space and we will guide you.' },
      { q: 'Can it go floor to ceiling?', a: 'Yes — floor-to-ceiling fitted wardrobes with upper cabinets are our signature work, like the one in our Facebook video.' },
    ],
  },
  'kitchen-cabinets': {
    materials: ['Gloss, matte or wood-grain cabinet doors', 'Worktop options to match your kitchen', 'Handles in silver, brass-tone or black', 'Wall units and base cabinets'],
    faqs: [
      { q: 'Do you plan around my sink and cooker?', a: 'Yes — the layout is planned around your sink, cooker and fridge so the kitchen works the way you cook.' },
      { q: 'What should I send for a quote?', a: 'Your kitchen measurements if you have them, plus a photo of the space and the style you like.' },
    ],
  },
  beds: {
    materials: ['Solid frame construction', 'Headboard styles to match your room', 'Finish and colour of your choice', 'Single, double, queen and king sizes'],
    faqs: [
      { q: 'What sizes do you build?', a: 'Single to king size, made to order. Tell us your mattress size when you enquire.' },
      { q: 'Can you match my bedroom furniture?', a: 'Send a photo of your room or existing pieces and we will match the finish as closely as we can.' },
    ],
  },
  'tv-stands': {
    materials: ['Wall-mounted or floor-standing designs', 'Open shelving and closed storage', 'Cable space planned in', 'Finishes to match your living room'],
    faqs: [
      { q: 'What size TV can it hold?', a: 'We size the stand or wall unit to your TV and your wall — tell us your screen size when you enquire.' },
      { q: 'Where do the decoder and cables go?', a: 'Shelving and closed storage are planned in, with cable space so wires stay hidden.' },
    ],
  },
  'interior-decoration': {
    materials: ['Fitted shelving and wall units', 'Furniture sets matched across a room', 'Finishes coordinated with your pieces', 'Layout advice before we build'],
    faqs: [
      { q: 'Can you do a whole room?', a: 'Yes — fitted shelving, wall units and furniture combinations that pull a whole room together. Send photos of the room to start.' },
      { q: 'Where do we start?', a: 'Tell us the room and the feeling you want on WhatsApp, with photos if you have them. We will suggest pieces and quote them.' },
    ],
  },
};

export const GALLERY_GROUPS = [
  { title: 'Wardrobes & storage', items: [
    { photo: 'wardrobe1', label: 'Wardrobe' },
    { photo: 'wardrobe2', label: 'Built-in shelving' },
    { photo: 'wardrobe3', label: 'Wardrobe interior' },
  ]},
  { title: 'Kitchen cabinets', items: [
    { photo: 'kitchen1', label: 'Kitchen cabinets' },
    { photo: 'kitchen2', label: 'Kitchen units' },
    { photo: 'kitchen3', label: 'Kitchen island' },
  ]},
  { title: 'Beds & bedrooms', items: [
    { photo: 'bed1', label: 'Bed and headboard' },
    { photo: 'bed3', label: 'Bedroom' },
    { photo: 'hero', label: 'Bedroom finish' },
  ]},
  { title: 'TV stands & living rooms', items: [
    { photo: 'tv1', label: 'TV wall unit' },
    { photo: 'tv3', label: 'TV wall panel' },
    { photo: 'interior1', label: 'Living room' },
  ]},
  { title: 'Interior decoration & craft', items: [
    { photo: 'interior2', label: 'Interior finish' },
    { photo: 'interior3', label: 'Room finish' },
    { photo: 'craft', label: 'Cabinet detail' },
  ]},
];
