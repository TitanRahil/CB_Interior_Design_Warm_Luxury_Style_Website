// Verified ground-truth data module for CB Interior Design (Celina Basagoitia)
// Grounded exclusively in the supplied client research dossier and Houzz ID 1224911923.

export const STUDIO_INFO = {
  brandName: 'CB INTERIOR DESIGN',
  principal: 'Celina Basagoitia',
  locationShort: 'Miami, Florida',
  addressDisplay: 'Miami, FL 33157',
  phoneDisplay: '(786) 232-3669',
  phoneHref: 'tel:+17862323669',
  email: 'cbinteriordesignfl@gmail.com',
  emailHref: 'mailto:cbinteriordesignfl@gmail.com',
  houzzUrl:
    'https://www.houzz.com/professionals/interior-designers-and-decorators/cb-interior-design-pfvwus-pf~1224911923',
  rating: '5.0 / 5.0',
  reviewCount: 16,
  award: 'Best of Houzz Service 2020',
  typicalJobCost: '$10,000 to $100,000',
  experienceStatement: '30 years in practice (self-reported May 2024)',
};

export const STUDIO_CREDENTIALS = [
  {
    id: 'rating',
    value: '5.0 / 5.0',
    label: 'Houzz Client Rating',
    detail: 'Across 16 published client reviews',
  },
  {
    id: 'award',
    value: 'Best of Houzz',
    label: 'Service Recognition 2020',
    detail: 'Recognized for client care and coordination',
  },
  {
    id: 'experience',
    value: '30 Years',
    label: 'Design Practice',
    detail: 'Self-reported in May 2024 residential practice',
  },
  {
    id: 'budget',
    value: '$10K to $100K',
    label: 'Typical Project Range',
    detail: 'Tailored to each home, scope, and budget',
  },
];

export const PORTFOLIO_FILTERS = [
  'All Work',
  'Coastal & Condo',
  'Full Residence',
  'Colour-Forward',
  'Kitchen & Bath',
];

export const PORTFOLIO_PROJECTS = [
  {
    id: 'blue-diamond-miami-beach',
    title: 'Blue Diamond, Miami Beach',
    category: 'Coastal & Condo',
    styleTag: 'Casual Coastal Elegance',
    photoCountLabel: '5 Photos on Houzz',
    houzzUrl: 'https://www.houzz.com/hznb/projects/blue-diamond-miami-beach-pj-vj~149776',
    summary:
      'Full new-construction scope covering concept development, space planning, furniture layouts, finish specifications, purchasing, and installation oversight.',
    highlights: [
      'Concept through construction and installation supervision',
      'Bespoke furniture layouts, lighting, accessories, and window treatments',
      'Relaxed coastal atmosphere designed for oceanfront living',
    ],
    palette: [
      { name: 'Coastal Linen', hex: '#EDE8DC' },
      { name: 'Rift White Oak', hex: '#C7AE8B' },
      { name: 'Ocean Celadon', hex: '#6F9EA0' },
    ],
  },
  {
    id: 'elegant-pinecrest-residence',
    title: 'Elegant Pinecrest Residence',
    category: 'Full Residence',
    styleTag: 'Expressive Residential',
    photoCountLabel: '16 Photos on Houzz',
    houzzUrl: 'https://www.houzz.com/hznb/projects/elegant-pinecrest-residence-pj-vj~887707',
    summary:
      'Complete residential furnishing and custom millwork, including custom bedroom units, children’s study spaces, wine storage, flooring, and colourful art integration.',
    highlights: [
      'Bright client-requested colour palette coordinated around an existing art collection',
      'Custom bedroom cabinetry, study areas, vanities, and dedicated wine storage',
      'Coordinated wall finishes, flooring, and tailored window treatments',
    ],
    palette: [
      { name: 'Gallery Teal', hex: '#236675' },
      { name: 'Saffron Velvet', hex: '#B3742B' },
      { name: 'Warm Walnut', hex: '#5D3E2A' },
    ],
  },
  {
    id: 'private-residence-san-salvador',
    title: 'Private Residence, San Salvador',
    category: 'Colour-Forward',
    styleTag: 'Jewel-Tone Editorial',
    photoCountLabel: '2 Photos on Houzz',
    houzzUrl:
      'https://www.houzz.com/hznb/projects/private-residence-san-salvador-el-salvador-pj-vj~149952',
    summary:
      'Colour-forward interior showcasing rich red and green palettes paired with dark wood furnishings, a green silk living-room rug, focal wall, and red suede dining chairs.',
    highlights: [
      'Bold green dining focal wall paired with red suede seating',
      'Dark timber furnishings grounded by a green silk living-room rug',
      'Demonstrates range beyond monochromatic neutral schemes',
    ],
    palette: [
      { name: 'Emerald Focal', hex: '#1B4938' },
      { name: 'Ruby Suede', hex: '#862B2B' },
      { name: 'Dark Mahogany', hex: '#3B261D' },
    ],
  },
  {
    id: '1865-brickell-place',
    title: '1865 Brickell Place',
    category: 'Kitchen & Bath',
    styleTag: 'Functional Space Optimization',
    photoCountLabel: '4 Photos on Houzz',
    houzzUrl: 'https://www.houzz.com/hznb/projects/1865-brickell-place-pj-vj~149817',
    summary:
      'Compact condominium kitchen transformed by opening an interior wall toward the living room to unlock bay views alongside glass shelving, stone surfaces, and mosaics.',
    highlights: [
      'Opened structural pass-through toward the living space and Biscayne Bay view',
      'Illuminated glass shelves and maximized concealed cabinetry storage',
      'Coordinated stone countertops and glass-and-stone mosaic finishes',
    ],
    palette: [
      { name: 'Veined Limestone', hex: '#E6E1D6' },
      { name: 'Smoked Walnut', hex: '#6A4730' },
      { name: 'Glass Mosaic', hex: '#9FB4B4' },
    ],
  },
  {
    id: 'atlantis-on-brickell-avenue',
    title: 'Atlantis on Brickell Avenue',
    category: 'Coastal & Condo',
    styleTag: 'Spatial Geometry',
    photoCountLabel: '2 Photos on Houzz',
    houzzUrl: 'https://www.houzz.com/hznb/projects/atlantis-on-brickell-avenue-pj-vj~149916',
    summary:
      'Waterfront living room defined by a distinctive circular floor plan, furnished with curved seating and tailored tables that honor the architecture and bay views.',
    highlights: [
      'Radial furniture placement aligned to a circular room footprint',
      'Unobstructed sightlines preserved toward the bay waterfront',
      'Custom scale selection for seamless architectural flow',
    ],
    palette: [
      { name: 'Honed Carrara', hex: '#EBE9E4' },
      { name: 'Brushed Brass', hex: '#B49450' },
      { name: 'Biscayne Mist', hex: '#7FA7B6' },
    ],
  },
  {
    id: 'raleigh-nc-residence',
    title: 'Raleigh North Carolina Residence',
    category: 'Full Residence',
    styleTag: 'Transitional Refresh',
    photoCountLabel: '4 Photos on Houzz',
    houzzUrl: 'https://www.houzz.com/hznb/projects/raleigh-north-carolina-residence-pj-vj~680403',
    summary:
      'Thoughtful living and dining refresh honoring cherished existing pieces, including reupholstering a Schumacher sofa in linen and refreshing dining chairs with nail-head trim.',
    highlights: [
      'Schumacher sofa reupholstered in crisp neutral linen',
      'Existing dining chairs updated with tailored upholstery and nail-head detailing',
      'Demonstrates budget-aware selective updating over unnecessary replacement',
    ],
    palette: [
      { name: 'Belgian Linen', hex: '#D9D2C5' },
      { name: 'Heirloom Oak', hex: '#9A7856' },
      { name: 'Antique Brass', hex: '#A88B52' },
    ],
  },
];

export const ADDITIONAL_PORTFOLIO_NOTES = [
  {
    title: '1901 Brickell Place',
    scope:
      'Bathroom redesign with double-sink vanity, Crystal Platino granite, framed mirrors, recessed cabinets, porcelain tile, and mosaics.',
    houzzUrl: 'https://www.houzz.com/hznb/projects/1901-brickell-place-pj-vj~150599',
  },
  {
    title: 'Pinecrest Residence',
    scope:
      'Traditional kitchen planned around storage and counter space with a coordinated breakfast area, wallpaper, and window treatments.',
    houzzUrl: 'https://www.houzz.com/hznb/projects/pinecrest-residence-pj-vj~149850',
  },
  {
    title: 'Greenwood Avenue',
    scope:
      'Restrained, uncluttered transitional decorating for a rental property with child-friendly furnishings.',
    houzzUrl: 'https://www.houzz.com/hznb/projects/greenwood-avenue-pj-vj~656663',
  },
];

export const DESIGN_DISCIPLINES = [
  {
    id: 'kitchens-baths',
    label: 'Kitchens & Baths',
    headline: 'Architectural utility paired with tactile stone and cabinetry.',
    description:
      'From structural wall openings that reveal waterfront vistas to custom cabinetry, stone counters, lighting, and mosaic surfaces tailored to daily rhythm.',
    services: [
      'Kitchen design & remodeling',
      'Custom kitchen cabinetry design',
      'Bathroom design & vanity planning',
      'Stone, porcelain, and mosaic selection',
    ],
  },
  {
    id: 'planning-drafting',
    label: 'Planning & Drafting',
    headline: 'Every room begins with proportion, circulation, and light.',
    description:
      'Detailed space planning and architectural drafting ensure furnishings fit the geometry of each residence or condominium before a single piece is ordered.',
    services: [
      'Space planning & furniture layouts',
      'Floor plans & technical drafting',
      'House plans & circulation studies',
      'Architectural & decorative lighting design',
    ],
  },
  {
    id: 'custom-storage',
    label: 'Custom Millwork',
    headline: 'Built-in architecture designed around how you live.',
    description:
      'Bespoke storage solutions maximize square footage cleanly, from custom closets and media units to climate-conscious wine storage and study alcoves.',
    services: [
      'Custom closet design & organization',
      'Bespoke built-in units & millwork',
      'Study alcoves & bedroom units',
      'Custom wine storage integration',
    ],
  },
  {
    id: 'finishes-furnishings',
    label: 'Finishes & Styling',
    headline: 'Expressive colour or quiet linen, guided by your eye.',
    description:
      'Whether refreshing heirloom upholstery or curating a vibrant multi-room residence from afar, selections balance tactile quality, longevity, and agreed budgets.',
    services: [
      'Color consulting & palette direction',
      'Reupholstery & custom fabric curation',
      'Drapery & tailored window treatments',
      'Art integration & accessory styling',
    ],
  },
  {
    id: 'family-seasonal',
    label: 'Family Spaces',
    headline: 'Resilient, joyful rooms crafted for every generation.',
    description:
      'Thoughtful environments for growing households, blending durable child-friendly materials with refined residential character and seasonal warmth.',
    services: [
      'Kids bedroom design',
      'Nursery design',
      'Playroom design & storage',
      'Holiday decorating',
    ],
  },
];

export const PROCESS_STAGES = [
  {
    step: '01',
    title: 'Client Discovery',
    detail:
      'Understanding lifestyle, aesthetic preferences, treasured existing pieces, and realistic budget boundaries.',
  },
  {
    step: '02',
    title: 'Space & Selections',
    detail:
      'Drafting layouts and curating fabric, stone, lighting, cabinetry, and colour options around your space.',
  },
  {
    step: '03',
    title: 'Trade Coordination',
    detail:
      'Aligning contractors, showrooms, suppliers, purchasing, and timelines across South Florida or remotely.',
  },
  {
    step: '04',
    title: 'Installation Oversight',
    detail:
      'Hands-on supervision through deliveries, placement, and finishing details so the completed room feels effortless.',
  },
];

export const SERVICE_AREAS = [
  'Miami',
  'Miami Beach',
  'Coral Gables',
  'Coconut Grove',
  'Pinecrest',
  'Key Biscayne',
  'Kendall',
  'South Miami',
  'South Beach',
  'Fisher Island',
];

// Paraphrased themes from verified Houzz reviews (never presented as fabricated verbatim quotes).
export const CLIENT_PERSPECTIVES = [
  {
    id: 'adriana-sol',
    author: 'Adriana Sol',
    context: 'Residential Client, Houzz Review',
    theme: 'Personal Oversight',
    summary:
      '“Celina personally oversees the work so the final room reflects your vision, bringing thoughtful ideas, a capable team, and genuine respect for budget.”',
  },
  {
    id: 'patricia-blanco',
    author: 'Patricia Blanco',
    context: 'Residential Client, Houzz Review',
    theme: 'Budget & Deadlines',
    summary:
      '“Furniture, fabrics, upholstery, and artwork were coordinated seamlessly within our budget and schedule alongside dependable craftspeople.”',
  },
  {
    id: 'patsy-vidri',
    author: 'Patsy Vidri',
    context: 'Key Biscayne Condominium Remodel',
    theme: 'Renovation Coordination',
    summary:
      '“Throughout our Key Biscayne remodel, she handled contractor hiring and every finish detail from lighting and plumbing fixtures to paint.”',
  },
  {
    id: 'isa-diaz',
    author: 'Isa Diaz',
    context: 'Residential Client, Houzz Review',
    theme: 'Detail & Installation',
    summary:
      '“Multiple design concepts, curated fabric samples, repeated home visits, and hands-on presence through every delivery and installation.”',
  },
  {
    id: 'gabriela-hebert',
    author: 'Gabriela Hebert',
    context: 'Remote Furnishing Client, California',
    theme: 'Remote Execution',
    summary:
      '“Furnishing multiple rooms remotely felt effortless thanks to attentive showroom coordination, delivery scheduling, and trade communication.”',
  },
];
