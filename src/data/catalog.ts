import orientbellLogo from '../assets/brands/orientbell.png'
import johnsonLogo from '../assets/brands/johnson.png'
import somanyLogo from '../assets/brands/somany.svg'
import simpoloLogo from '../assets/brands/simpolo.png'
import nitcoLogo from '../assets/brands/nitco.png'

export type Product = {
  id: string
  name: string
  slug: string
  brand: string
  category: string
  categoryIds: string[]
  description: string
  pricePerSqFt: number
  images: string[]
  size: string
  thickness: string
  finish: string
  material: string
  colour: string
  application: string
  sku: string
  availability: string
  featured: boolean
  collection: string
  specifications: { label: string; value: string }[]
}

export type Category = {
  name: string
  slug: string
  detail: string
  image: string
}

const image = (id: string, width = 1100) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`

export const products: Product[] = [
  {
    id: 'p-01', name: 'Calacatta Veil', slug: 'calacatta-veil', brand: 'Simpolo', category: 'Marble look', categoryIds: ['floor-tiles', 'wall-tiles', 'vitrified-tiles', 'marble-finish-tiles'],
    description: 'A quiet interpretation of Italian marble, with fine graphite veining and a luminous polished surface.',
    pricePerSqFt: 189, images: [image('photo-1600607687939-ce8a6c25118c'), image('photo-1600210492486-724fe5c67fb0')],
    size: '120 × 240 cm', thickness: '9 mm', finish: 'Polished', material: 'Full-body porcelain', colour: 'Warm white',
    application: 'Floor & wall', sku: 'AT-CLV-1224', availability: 'Demo availability', featured: true,
    collection: 'Italian Marble', specifications: [{ label: 'Water absorption', value: '< 0.5%' }, { label: 'Slip rating', value: 'R9' }, { label: 'Edge', value: 'Rectified' }],
  },
  {
    id: 'p-02', name: 'Dune Limestone', slug: 'dune-limestone', brand: 'Kajaria', category: 'Stone look', categoryIds: ['floor-tiles', 'wall-tiles', 'outdoor-tiles', 'vitrified-tiles'],
    description: 'Soft, sun-warmed mineral tones create an easy foundation for pared-back, tactile interiors.',
    pricePerSqFt: 142, images: [image('photo-1600566753086-00f18fb6b3ea'), image('photo-1600607687920-4e2a09cf159d')],
    size: '60 × 120 cm', thickness: '9 mm', finish: 'Matt', material: 'Vitrified porcelain', colour: 'Sand',
    application: 'Floor & wall', sku: 'AT-DUN-0612', availability: 'Demo availability', featured: true,
    collection: 'Natural Stone', specifications: [{ label: 'Water absorption', value: '< 0.5%' }, { label: 'Slip rating', value: 'R10' }, { label: 'Edge', value: 'Rectified' }],
  },
  {
    id: 'p-03', name: 'No. 08 Travertine', slug: 'no-08-travertine', brand: 'Somany', category: 'Stone look', categoryIds: ['floor-tiles', 'wall-tiles', 'vitrified-tiles', 'marble-finish-tiles'],
    description: 'A gently linear travertine texture that brings warmth and a sense of permanence to the room.',
    pricePerSqFt: 165, images: [image('photo-1600607687920-4e2a09cf159d'), image('photo-1600607687939-ce8a6c25118c')],
    size: '80 × 160 cm', thickness: '10 mm', finish: 'Satin', material: 'Porcelain', colour: 'Ivory',
    application: 'Floor & wall', sku: 'AT-TRV-0816', availability: 'Demo availability', featured: true,
    collection: 'Natural Stone', specifications: [{ label: 'Water absorption', value: '< 0.5%' }, { label: 'Slip rating', value: 'R9' }, { label: 'Edge', value: 'Rectified' }],
  },
  {
    id: 'p-04', name: 'Atelier Concrete', slug: 'atelier-concrete', brand: 'Nitco', category: 'Concrete look', categoryIds: ['floor-tiles', 'outdoor-tiles', 'parking-tiles', 'vitrified-tiles'],
    description: 'An understated cement surface with tonal movement, made for modern and eclectic spaces alike.',
    pricePerSqFt: 128, images: [image('photo-1600566753190-17f0baa2a6c3'), image('photo-1600566753190-17f0baa2a6c3')],
    size: '60 × 120 cm', thickness: '9 mm', finish: 'Matt', material: 'Vitrified porcelain', colour: 'Pale grey',
    application: 'Floor', sku: 'AT-ATC-0612', availability: 'Demo availability', featured: true,
    collection: 'Modern Concrete', specifications: [{ label: 'Water absorption', value: '< 0.5%' }, { label: 'Slip rating', value: 'R10' }, { label: 'Edge', value: 'Rectified' }],
  },
  {
    id: 'p-05', name: 'Sable Oak', slug: 'sable-oak', brand: 'Orientbell', category: 'Wood look', categoryIds: ['floor-tiles', 'wall-tiles', 'wooden-finish-tiles', 'bedroom-tiles'],
    description: 'The grain and warmth of natural oak, reimagined as an easy-care porcelain plank.',
    pricePerSqFt: 115, images: [image('photo-1600607687939-ce8a6c25118c'), image('photo-1600210492486-724fe5c67fb0')],
    size: '20 × 120 cm', thickness: '8 mm', finish: 'Matt', material: 'Ceramic', colour: 'Smoked oak',
    application: 'Floor & wall', sku: 'AT-SAO-0212', availability: 'Demo availability', featured: false,
    collection: 'Woodland', specifications: [{ label: 'Water absorption', value: '< 3%' }, { label: 'Slip rating', value: 'R10' }, { label: 'Edge', value: 'Pressed' }],
  },
  {
    id: 'p-06', name: 'Pearl Tide Mosaic', slug: 'pearl-tide-mosaic', brand: 'Varmora', category: 'Ceramic', categoryIds: ['wall-tiles', 'bathroom-tiles', 'kitchen-tiles', 'designer-tiles', 'ceramic-tiles'],
    description: 'A delicate glazed surface that catches the light like water at the edge of a quiet shore.',
    pricePerSqFt: 210, images: [image('photo-1600607687920-4e2a09cf159d'), image('photo-1600566753086-00f18fb6b3ea')],
    size: '30 × 60 cm', thickness: '8 mm', finish: 'Gloss', material: 'Glazed ceramic', colour: 'Pearl',
    application: 'Wall', sku: 'AT-PTM-0306', availability: 'Demo availability', featured: false,
    collection: 'Quiet Waters', specifications: [{ label: 'Water absorption', value: '6–10%' }, { label: 'Finish', value: 'Glazed' }, { label: 'Edge', value: 'Pressed' }],
  },
]

export const categories: Category[] = [
  { name: 'Floor Tiles', slug: 'floor-tiles', detail: 'Foundations, made beautiful.', image: image('photo-1600607687939-ce8a6c25118c') },
  { name: 'Wall Tiles', slug: 'wall-tiles', detail: 'A new point of view.', image: image('photo-1600566753086-00f18fb6b3ea') },
  { name: 'Bathroom Tiles', slug: 'bathroom-tiles', detail: 'A slower kind of ritual.', image: image('photo-1600607687920-4e2a09cf159d') },
  { name: 'Kitchen Tiles', slug: 'kitchen-tiles', detail: 'The heart of the home, considered.', image: image('photo-1600566753190-17f0baa2a6c3') },
  { name: 'Outdoor Tiles', slug: 'outdoor-tiles', detail: 'A little more open air.', image: image('photo-1600566753086-00f18fb6b3ea') },
  { name: 'Parking Tiles', slug: 'parking-tiles', detail: 'Made for the everyday arrival.', image: image('photo-1600607687920-4e2a09cf159d') },
  { name: 'Vitrified Tiles', slug: 'vitrified-tiles', detail: 'Everyday resilience, refined.', image: image('photo-1600607687920-4e2a09cf159d') },
  { name: 'Wooden Finish Tiles', slug: 'wooden-finish-tiles', detail: 'Warmth, without compromise.', image: image('photo-1600210492486-724fe5c67fb0') },
  { name: 'Marble Finish Tiles', slug: 'marble-finish-tiles', detail: 'The poetry of natural stone.', image: image('photo-1600607687939-ce8a6c25118c') },
  { name: 'Elevation Tiles', slug: 'elevation-tiles', detail: 'A beautiful first impression.', image: image('photo-1600607687920-4e2a09cf159d') },
  { name: 'Designer Tiles', slug: 'designer-tiles', detail: 'A little room for expression.', image: image('photo-1600566753190-17f0baa2a6c3') },
  { name: 'Ceramic Tiles', slug: 'ceramic-tiles', detail: 'Colour, craft and character.', image: image('photo-1600566753190-17f0baa2a6c3') },
]

export const collections = [
  { title: 'Italian Marble', count: 'Sample collection', description: 'Quietly expressive veining. A lasting study in natural beauty.', image: image('photo-1600607687939-ce8a6c25118c') },
  { title: 'Natural Stone', count: 'Sample collection', description: 'Earth-born textures, selected for spaces that slow you down.', image: image('photo-1600566753086-00f18fb6b3ea') },
  { title: 'Modern Concrete', count: 'Sample collection', description: 'Architectural restraint with a softer, human touch.', image: image('photo-1600566753190-17f0baa2a6c3') },
]

export const brands = [
  { name: 'Kajaria', description: 'A considered mix of expressive and enduring surfaces.', logo: 'https://www.kajariaceramics.com/images/logo-dark.svg' },
  { name: 'Somany', description: 'Material-led ideas for everyday architecture.', logo: somanyLogo },
  { name: 'Orientbell', description: 'Thoughtful formats for modern Indian homes.', logo: orientbellLogo, logoTone: 'light' },
  { name: 'Johnson Tiles', description: 'A broad language of colour, pattern and finish.', logo: johnsonLogo },
  { name: 'Simpolo', description: 'Distinctive surfaces with a sculptural sensibility.', logo: simpoloLogo },
  { name: 'Nitco', description: 'Understated materials, made for lasting spaces.', logo: nitcoLogo },
  { name: 'Varmora', description: 'Contemporary ceramics with a tactile point of view.', logo: 'https://varmora.com/media/logo-white.webp', logoTone: 'light' },
  { name: 'Asian Granito', description: 'A versatile palette of architectural surfaces.', logo: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/83/AGL_Logo.jpg/250px-AGL_Logo.jpg' },
]

export const testimonials = [
  { quote: 'The team helped us find a surface that brought the whole home together. The experience was as considered as the collection.', name: 'Aarav Mehta', role: 'Homeowner, Melvisharam' },
  { quote: 'A beautiful range, and thoughtful guidance at every step. We could see how each material would work in the space.', name: 'Nisha Patel', role: 'Interior designer' },
]

export const gallery = [
  { title: 'Rooms to gather in', kind: 'Living', image: image('photo-1600210492486-724fe5c67fb0') },
  { title: 'A slower morning', kind: 'Bathing', image: image('photo-1600607687920-4e2a09cf159d') },
  { title: 'The everyday table', kind: 'Kitchen', image: image('photo-1600566753190-17f0baa2a6c3') },
  { title: 'An open invitation', kind: 'Outdoors', image: image('photo-1600607687939-ce8a6c25118c') },
  { title: 'A softer landing', kind: 'Bedroom', image: image('photo-1600566753086-00f18fb6b3ea') },
  { title: 'Made for more', kind: 'Commercial', image: image('photo-1600607687920-4e2a09cf159d') },
]

export const showroom = {
  name: 'Diya Traders',
  address: 'Arcot - Kannamangalam Rd, opp. to C Abdul Hakeem College, Melvisharam, Tamil Nadu 632509',
  phone: '+91 98765 43210',
  email: 'hello@diyatraders.example',
  hours: 'Mon – Sat, 10:00 am – 7:00 pm',
  mapUrl: 'https://maps.google.com/maps?q=Arcot%20Kannamangalam%20Road%20opposite%20C%20Abdul%20Hakeem%20College%20Melvisharam%20Tamil%20Nadu%20632509&t=&z=15&ie=UTF8&iwloc=&output=embed',
  whatsapp: '919876543210',
}
