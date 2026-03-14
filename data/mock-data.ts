export type Brand = {
  slug: string;
  name: string;
  story: string;
  banner: string;
  accent: string;
};

export type Product = {
  slug: string;
  name: string;
  brand: string;
  category: string;
  type: string;
  potency: string;
  price: number;
  image: string;
  description: string;
};

export const brands: Brand[] = [
  {
    slug: 'borough-botanics',
    name: 'Borough Botanics',
    story: 'Small-batch flower and pre-rolls crafted in Brooklyn with a design-forward brand ethos.',
    banner: 'https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=1200&q=80',
    accent: 'Brooklyn crafted'
  },
  {
    slug: 'fifth-floor-extracts',
    name: 'Fifth Floor Extracts',
    story: 'Solventless concentrates and premium cartridges inspired by New York nightlife.',
    banner: 'https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=1200&q=80',
    accent: 'Nightlife premium'
  },
  {
    slug: 'hudson-house-edibles',
    name: 'Hudson House Edibles',
    story: 'Low-dose culinary edibles and mints for elevated social moments and relaxed evenings.',
    banner: 'https://images.unsplash.com/photo-1481391032119-d89fee407e44?auto=format&fit=crop&w=1200&q=80',
    accent: 'Chef developed'
  }
];

export const products: Product[] = [
  {
    slug: 'soho-noir-pre-roll-pack',
    name: 'SoHo Noir Pre-Roll Pack',
    brand: 'Borough Botanics',
    category: 'Pre-Rolls',
    type: 'Hybrid',
    potency: '28% THC',
    price: 48,
    image: 'https://images.unsplash.com/photo-1461988091159-192b6df7054f?auto=format&fit=crop&w=900&q=80',
    description: 'Five hand-finished mini pre-rolls with rich diesel aroma and smooth evening lift.'
  },
  {
    slug: 'midnight-live-resin-cart',
    name: 'Midnight Live Resin Cart',
    brand: 'Fifth Floor Extracts',
    category: 'Vapes',
    type: 'Sativa',
    potency: '82% THC',
    price: 62,
    image: 'https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=900&q=80',
    description: 'Single-origin live resin in a ceramic cartridge designed for bold flavor and clarity.'
  },
  {
    slug: 'chelsea-citrus-gummies',
    name: 'Chelsea Citrus Gummies',
    brand: 'Hudson House Edibles',
    category: 'Edibles',
    type: 'Balanced',
    potency: '5mg THC / 5mg CBD',
    price: 36,
    image: 'https://images.unsplash.com/photo-1565031491910-e57fac031c41?auto=format&fit=crop&w=900&q=80',
    description: 'Tangy citrus gummies with balanced cannabinoids for social, all-day elevation.'
  },
  {
    slug: 'uptown-rose-infused-preroll',
    name: 'Uptown Rosé Infused Pre-Roll',
    brand: 'Borough Botanics',
    category: 'Pre-Rolls',
    type: 'Indica',
    potency: '35% THC',
    price: 28,
    image: 'https://images.unsplash.com/photo-1514995669114-b7e684f8c5f2?auto=format&fit=crop&w=900&q=80',
    description: 'A floral infused pre-roll with slow burn and deep relaxing finish.'
  },
  {
    slug: 'tribeca-solventless-badder',
    name: 'TriBeCa Solventless Badder',
    brand: 'Fifth Floor Extracts',
    category: 'Concentrates',
    type: 'Hybrid',
    potency: '76% THC',
    price: 75,
    image: 'https://images.unsplash.com/photo-1470679543672-9f7f0f6f9782?auto=format&fit=crop&w=900&q=80',
    description: 'Cold-cured badder with layered citrus and pine profile for connoisseurs.'
  },
  {
    slug: 'west-village-mint-tablets',
    name: 'West Village Mint Tablets',
    brand: 'Hudson House Edibles',
    category: 'Edibles',
    type: 'Microdose',
    potency: '2.5mg THC',
    price: 30,
    image: 'https://images.unsplash.com/photo-1585435557343-3b092031d4ee?auto=format&fit=crop&w=900&q=80',
    description: 'Fast-acting mint tablets built for discreet on-the-go control and creativity.'
  }
];

export const categories = ['Flower', 'Pre-Rolls', 'Edibles', 'Vapes', 'Concentrates', 'Wellness'];
