import {
  Waves,
  Dumbbell,
  Wine,
  ShieldCheck,
  Car,
  Trees,
  Zap,
  Wifi,
  ConciergeBell,
  Baby,
  Theater,
  Sun,
  type LucideIcon,
} from 'lucide-react';

export interface Property {
  id: string;
  name: string;
  price: string;
  bhk: string;
  area: string;
  location: string;
  tag: string;
  gradient: string;
  lineArt: 'tower' | 'villa' | 'penthouse';
}

export const featuredProperties: Property[] = [
  {
    id: 'sky-penthouse',
    name: 'The Sky Penthouse',
    price: '₹8.4 Cr',
    bhk: '5 BHK',
    area: '6,200 sq.ft.',
    location: 'Sky Deck, Tower A',
    tag: 'Signature',
    gradient: 'linear-gradient(150deg, #1a1a2e 0%, #3d2f1f 55%, #0a0a0b 100%)',
    lineArt: 'penthouse',
  },
  {
    id: 'marina-villa',
    name: 'Marina Grand Villa',
    price: '₹12.0 Cr',
    bhk: '6 BHK',
    area: '9,450 sq.ft.',
    location: 'Private Estate Row',
    tag: 'Ultra Luxury',
    gradient: 'linear-gradient(150deg, #07120f 0%, #123328 55%, #0a0a0b 100%)',
    lineArt: 'villa',
  },
  {
    id: 'aurum-residence',
    name: 'Aurum Residence',
    price: '₹5.9 Cr',
    bhk: '4 BHK',
    area: '4,800 sq.ft.',
    location: 'Tower B, Level 18',
    tag: 'Ready to Move',
    gradient: 'linear-gradient(150deg, #060b18 0%, #17284a 55%, #0a0a0b 100%)',
    lineArt: 'tower',
  },
  {
    id: 'cedar-court',
    name: 'Cedar Court Duplex',
    price: '₹4.2 Cr',
    bhk: '3 BHK',
    area: '3,350 sq.ft.',
    location: 'Tower C, Level 9',
    tag: 'New Launch',
    gradient: 'linear-gradient(150deg, #14100a 0%, #4a3a17 55%, #0a0a0b 100%)',
    lineArt: 'tower',
  },
  {
    id: 'obsidian-villa',
    name: 'Obsidian Garden Villa',
    price: '₹9.6 Cr',
    bhk: '5 BHK',
    area: '7,100 sq.ft.',
    location: 'Central Greens',
    tag: 'Limited',
    gradient: 'linear-gradient(150deg, #0c0c12 0%, #2b2140 55%, #0a0a0b 100%)',
    lineArt: 'villa',
  },
  {
    id: 'celeste-suite',
    name: 'Celeste Sky Suite',
    price: '₹3.8 Cr',
    bhk: '3 BHK',
    area: '2,980 sq.ft.',
    location: 'Tower A, Level 24',
    tag: 'Panoramic View',
    gradient: 'linear-gradient(150deg, #0a0f14 0%, #1b3a4a 55%, #0a0a0b 100%)',
    lineArt: 'penthouse',
  },
];

export interface Stat {
  value: number;
  suffix: string;
  label: string;
}

export const stats: Stat[] = [
  { value: 15, suffix: '+', label: 'Years of Legacy' },
  { value: 500, suffix: '+', label: 'Happy Families' },
  { value: 25, suffix: '+', label: 'Landmark Projects' },
  { value: 100, suffix: '%', label: 'Legal Clarity' },
];

export interface Amenity {
  icon: LucideIcon;
  title: string;
  description: string;
}

export const amenities: Amenity[] = [
  { icon: Waves, title: 'Infinity Pool', description: 'Temperature-controlled rooftop infinity edge.' },
  { icon: Dumbbell, title: 'Fitness Studio', description: 'Fully-equipped gym with private trainers.' },
  { icon: Wine, title: 'Clubhouse Lounge', description: 'Residents-only lounge and tasting cellar.' },
  { icon: Trees, title: 'Sky Gardens', description: 'Landscaped terraces on every third level.' },
  { icon: Car, title: 'Valet Parking', description: 'Dedicated valet with EV charging bays.' },
  { icon: ShieldCheck, title: '24×7 Security', description: 'Three-tier security with biometric access.' },
  { icon: ConciergeBell, title: 'Concierge Desk', description: 'Five-star concierge at your service.' },
  { icon: Theater, title: 'Private Theatre', description: '12-seat Dolby Atmos screening room.' },
  { icon: Baby, title: 'Kids Play Zone', description: 'Supervised indoor and outdoor play areas.' },
  { icon: Zap, title: 'Power Backup', description: '100% underground power, full backup.' },
  { icon: Wifi, title: 'Smart Living', description: 'App-controlled home automation suite.' },
  { icon: Sun, title: 'Yoga Deck', description: 'Sunrise deck overlooking the gardens.' },
];

export interface GalleryTile {
  id: string;
  title: string;
  gradient: string;
  art: 'facade' | 'lobby' | 'pool' | 'skyline' | 'interior' | 'terrace';
}

export const galleryTiles: GalleryTile[] = [
  { id: 'g1', title: 'The Glass Facade', gradient: 'linear-gradient(150deg, #060b18 0%, #17284a 60%, #0a0a0b 100%)', art: 'facade' },
  { id: 'g2', title: 'Marble Lobby', gradient: 'linear-gradient(150deg, #14100a 0%, #4a3a17 60%, #0a0a0b 100%)', art: 'lobby' },
  { id: 'g3', title: 'Infinity Pool', gradient: 'linear-gradient(150deg, #0a0f14 0%, #1b4a5e 60%, #0a0a0b 100%)', art: 'pool' },
  { id: 'g4', title: 'City Skyline', gradient: 'linear-gradient(150deg, #0c0c12 0%, #2b2140 60%, #0a0a0b 100%)', art: 'skyline' },
  { id: 'g5', title: 'Living Suite', gradient: 'linear-gradient(150deg, #07120f 0%, #123328 60%, #0a0a0b 100%)', art: 'interior' },
  { id: 'g6', title: 'Sky Terrace', gradient: 'linear-gradient(150deg, #1a1a2e 0%, #3d2f1f 60%, #0a0a0b 100%)', art: 'terrace' },
];

export interface Testimonial {
  name: string;
  role: string;
  quote: string;
}

export const testimonials: Testimonial[] = [
  {
    name: 'Ananya Deshmukh',
    role: 'Homeowner, Aurum Residence',
    quote:
      'From the first site visit to handover, everything felt effortless. The finish quality is something I have only seen in five-star hotels.',
  },
  {
    name: 'Rajesh Malhotra',
    role: 'Investor',
    quote:
      'Complete legal clarity and on-time possession. Shivam Estate is the only builder I recommend to my portfolio clients without hesitation.',
  },
  {
    name: 'Priya & Karan Shah',
    role: 'Homeowners, Sky Penthouse',
    quote:
      'The penthouse views actually feel like the walkthrough on their website. Every evening on the sky terrace is a celebration.',
  },
];

export const contactInfo = {
  address: 'Shivam Estate House, Golf Course Road, Sector 42, Gurugram 122002',
  phone: '+91 98100 00000',
  email: 'hello@shivamestate.com',
  hours: [
    { days: 'Monday – Saturday', time: '10:00 AM – 7:00 PM' },
    { days: 'Sunday', time: 'By Appointment' },
  ],
  whatsapp: 'https://wa.me/919810000000',
};
