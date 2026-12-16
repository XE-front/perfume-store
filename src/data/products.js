export const families = ['Floral', 'Woody', 'Fresh', 'Amber']

// Prices are in Philippine pesos, keyed by bottle size in ml.
export const products = [
  {
    id: 'morning-fig', name: 'Morning Fig', family: 'Fresh', intensity: 'light',
    tagline: 'Green leaves and ripe fruit before the heat.',
    description: 'A crisp, green scent that opens with torn fig leaf and settles into soft, milky wood.',
    notes: { top: ['Fig Leaf', 'Bergamot'], heart: ['Fig', 'Violet Leaf'], base: ['Cedar', 'Musk'] },
    prices: { 30: 2650, 50: 3950, 100: 6050 },
  },
  {
    id: 'salt-air', name: 'Salt Air', family: 'Fresh', intensity: 'light',
    tagline: 'A cold swim and sun on skin.',
    description: 'Mineral and bright, with sea salt and sage over sun-bleached driftwood.',
    notes: { top: ['Sea Salt', 'Lemon'], heart: ['Sage', 'Neroli'], base: ['Driftwood', 'Musk'] },
    prices: { 50: 3750, 100: 5700 },
  },
  {
    id: 'paper-rose', name: 'Paper Rose', family: 'Floral', intensity: 'light',
    tagline: 'Rose pressed between book pages.',
    description: 'A dry, quiet rose with pink pepper on top and a powdery iris finish.',
    notes: { top: ['Pink Pepper', 'Bergamot'], heart: ['Rose', 'Iris'], base: ['Musk', 'Cedar'] },
    prices: { 30: 2850, 50: 4300, 100: 6600 },
  },
  {
    id: 'night-jasmine', name: 'Night Jasmine', family: 'Floral', intensity: 'strong',
    tagline: 'A garden after dark.',
    description: 'Full and heady jasmine with tuberose, warmed by vanilla and sandalwood.',
    notes: { top: ['Pear', 'Mandarin'], heart: ['Jasmine', 'Tuberose'], base: ['Vanilla', 'Sandalwood'] },
    prices: { 30: 3200, 50: 4850, 100: 7500 },
  },
  {
    id: 'cedar-study', name: 'Cedar Study', family: 'Woody', intensity: 'strong',
    tagline: 'Old shelves, pencil shavings, black tea.',
    description: 'Dry cedar and smoked tea with a leather base that lasts all day.',
    notes: { top: ['Black Tea', 'Cardamom'], heart: ['Cedar', 'Iris'], base: ['Leather', 'Vetiver'] },
    prices: { 50: 5050, 100: 7800 },
  },
  {
    id: 'vetiver-rain', name: 'Vetiver Rain', family: 'Woody', intensity: 'light',
    tagline: 'Wet earth and green stems.',
    description: 'Earthy vetiver lifted by grapefruit, clean enough for every day.',
    notes: { top: ['Grapefruit', 'Ginger'], heart: ['Vetiver', 'Sage'], base: ['Oakmoss', 'Cedar'] },
    prices: { 30: 2750, 50: 4200, 100: 6400 },
  },
  {
    id: 'amber-hour', name: 'Amber Hour', family: 'Amber', intensity: 'strong',
    tagline: 'The last warm light of the day.',
    description: 'Resinous amber and tonka with a little orange peel to keep it lively.',
    notes: { top: ['Orange', 'Cinnamon'], heart: ['Labdanum', 'Rose'], base: ['Amber', 'Tonka Bean'] },
    prices: { 30: 3300, 50: 5150, 100: 8150 },
  },
  {
    id: 'soft-vanilla', name: 'Soft Vanilla', family: 'Amber', intensity: 'light',
    tagline: 'Warm milk and clean linen.',
    description: 'A gentle, skin-close vanilla that is sweet without being sugary.',
    notes: { top: ['Pear', 'Almond'], heart: ['Vanilla', 'Iris'], base: ['Musk', 'Sandalwood'] },
    prices: { 30: 2550, 50: 3850 },
  },
]

export const getProduct = (id) => products.find((p) => p.id === id)
export const getNotes = (p) => [...p.notes.top, ...p.notes.heart, ...p.notes.base]
export const getSizes = (p) => Object.keys(p.prices).map(Number)
export const getFromPrice = (p) => Math.min(...Object.values(p.prices))
